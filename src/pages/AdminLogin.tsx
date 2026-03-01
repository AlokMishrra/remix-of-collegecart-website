import { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import { supabase } from "@/integrations/supabase/client";
import { useToast } from "@/hooks/use-toast";
import { motion } from "framer-motion";
import { Shield, Eye, EyeOff, LogIn } from "lucide-react";

const AdminLogin = () => {
  const navigate = useNavigate();
  const { toast } = useToast();
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [showPassword, setShowPassword] = useState(false);
  const [loading, setLoading] = useState(false);

  useEffect(() => {
    const clearBrokenSession = async () => {
      const { error } = await supabase.auth.getSession();
      if (error) {
        await supabase.auth.signOut({ scope: "local" });
      }
    };

    void clearBrokenSession();
  }, []);

  const handleLogin = async (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);

    const signInWithRetryAndTimeout = async (maxAttempts = 2) => {
      let lastError: any = null;

      for (let attempt = 1; attempt <= maxAttempts; attempt++) {
        try {
          const result = await Promise.race([
            supabase.auth.signInWithPassword({ email, password }),
            new Promise<never>((_, reject) =>
              setTimeout(() => reject(new Error("Request timeout")), 12000)
            ),
          ]);

          if (result.error) throw result.error;
          return result.data;
        } catch (err: any) {
          lastError = err;
          const message = String(err?.message || "").toLowerCase();
          const canRetry = message.includes("failed to fetch") || message.includes("timeout");

          if (attempt < maxAttempts && canRetry) {
            await new Promise((resolve) => setTimeout(resolve, 700));
            continue;
          }
        }
      }

      throw lastError || new Error("Unable to sign in.");
    };

    try {
      // Clear any stale local session before attempting a fresh sign-in
      await supabase.auth.signOut({ scope: "local" }).catch(() => undefined);

      const authData = await signInWithRetryAndTimeout();

      // Check admin role
      const { data: roleData } = await supabase
        .from("user_roles" as any)
        .select("role")
        .eq("user_id", authData.user.id)
        .eq("role", "admin")
        .maybeSingle();

      if (!roleData) {
        await supabase.auth.signOut();
        toast({ title: "Access Denied", description: "You don't have admin privileges.", variant: "destructive" });
        setLoading(false);
        return;
      }

      navigate("/cca/dashboard");
    } catch (err: any) {
      const message = String(err?.message || "").toLowerCase();
      const description =
        message.includes("failed to fetch") || message.includes("timeout")
          ? "Network issue: login request timed out. Please try once again."
          : err?.message || "Unable to sign in.";

      toast({ title: "Login Failed", description, variant: "destructive" });
    } finally {
      setLoading(false);
    }
  };

  const inputClass = "w-full px-4 py-3 rounded-lg border border-border bg-background text-foreground placeholder:text-muted-foreground focus:outline-none focus:ring-2 focus:ring-primary/50 transition-colors";

  return (
    <div className="min-h-screen bg-background flex items-center justify-center px-4">
      <motion.div
        className="w-full max-w-md bg-card rounded-2xl p-8 shadow-lg border border-border"
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
      >
        <div className="text-center mb-8">
          <div className="w-16 h-16 mx-auto mb-4 rounded-full bg-primary/10 flex items-center justify-center">
            <Shield className="h-8 w-8 text-primary" />
          </div>
          <h1 className="text-2xl font-heading font-bold text-foreground">CCA</h1>
          <p className="text-sm text-muted-foreground mt-1">CollegeCart Admin — Sign in with your credentials</p>
        </div>

        <form onSubmit={handleLogin} className="space-y-4">
          <div>
            <label className="block text-sm font-medium text-foreground mb-1">Email</label>
            <input type="email" value={email} onChange={(e) => setEmail(e.target.value)} required placeholder="admin@collegecarts.in" className={inputClass} />
          </div>
          <div>
            <label className="block text-sm font-medium text-foreground mb-1">Password</label>
            <div className="relative">
              <input type={showPassword ? "text" : "password"} value={password} onChange={(e) => setPassword(e.target.value)} required placeholder="••••••••" className={inputClass} />
              <button type="button" onClick={() => setShowPassword(!showPassword)} className="absolute right-3 top-1/2 -translate-y-1/2 text-muted-foreground hover:text-foreground">
                {showPassword ? <EyeOff className="h-4 w-4" /> : <Eye className="h-4 w-4" />}
              </button>
            </div>
          </div>
          <button type="submit" disabled={loading} className="w-full flex items-center justify-center gap-2 px-6 py-3 bg-primary text-primary-foreground rounded-full font-semibold hover:bg-accent transition-colors disabled:opacity-50">
            <LogIn className="h-4 w-4" />
            {loading ? "Signing in..." : "Sign In"}
          </button>
        </form>
      </motion.div>
    </div>
  );
};

export default AdminLogin;
