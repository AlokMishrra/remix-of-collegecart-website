import { useState, useEffect } from "react";
import { useNavigate } from "react-router-dom";
import { motion } from "framer-motion";
import { supabase } from "@/integrations/supabase/client";
import { useToast } from "@/hooks/use-toast";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import { UserPlus, LogIn, Eye, EyeOff } from "lucide-react";
import logo from "@/assets/logo.png";

const PartnerAuth = () => {
  const navigate = useNavigate();
  const { toast } = useToast();
  const [isLogin, setIsLogin] = useState(true);
  const [showPassword, setShowPassword] = useState(false);
  const [loading, setLoading] = useState(false);
  const [form, setForm] = useState({ email: "", password: "", confirmPassword: "" });

  useEffect(() => {
    const { data: { subscription } } = supabase.auth.onAuthStateChange((event, session) => {
      if (session) {
        // Check if partner already has application
        checkExistingApplication(session.user.id);
      }
    });

    supabase.auth.getSession().then(({ data: { session } }) => {
      if (session) {
        checkExistingApplication(session.user.id);
      }
    });

    return () => subscription.unsubscribe();
  }, []);

  const checkExistingApplication = async (userId: string) => {
    const { data } = await (supabase as any)
      .from("partner_applications")
      .select("id, kyc_submitted")
      .eq("user_id", userId)
      .maybeSingle();

    if (data && data.kyc_submitted) {
      navigate("/partner/dashboard");
    } else {
      navigate("/partner/apply");
    }
  };

  const handleChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    setForm({ ...form, [e.target.name]: e.target.value });
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);

    try {
      if (isLogin) {
        const { error } = await supabase.auth.signInWithPassword({
          email: form.email,
          password: form.password,
        });
        if (error) throw error;
      } else {
        if (form.password !== form.confirmPassword) {
          toast({ title: "Passwords don't match", variant: "destructive" });
          setLoading(false);
          return;
        }
        if (form.password.length < 6) {
          toast({ title: "Password must be at least 6 characters", variant: "destructive" });
          setLoading(false);
          return;
        }
        const { data, error } = await supabase.auth.signUp({
          email: form.email,
          password: form.password,
          options: { 
            emailRedirectTo: window.location.origin + "/partner/apply",
            data: {
              email: form.email
            }
          },
        });
        
        if (error) {
          // Handle rate limit error specifically
          if (error.message.includes('rate limit') || error.message.includes('Email rate limit exceeded') || error.message.includes('Too many')) {
            toast({ 
              title: "Rate limit reached", 
              description: "If you already have an account, please try logging in instead. Otherwise, wait 5 minutes and try again.",
              variant: "destructive" 
            });
            // Auto-switch to login mode to help user
            setTimeout(() => {
              setIsLogin(true);
              setForm({ ...form, confirmPassword: "" });
            }, 2000);
          } else if (error.message.includes('already registered') || error.message.includes('User already registered')) {
            toast({ 
              title: "Account exists", 
              description: "This email is already registered. Please log in instead.",
              variant: "destructive" 
            });
            setIsLogin(true);
          } else {
            throw error;
          }
          setLoading(false);
          return;
        }
        
        // Check if email confirmation is disabled (user is auto-confirmed)
        if (data?.user && data?.session) {
          toast({ title: "Account created!", description: "Redirecting to application..." });
          // User is auto-logged in, redirect to apply
          navigate("/partner/apply");
        } else {
          toast({ title: "Account created!", description: "Please check your email to verify your account, then log in." });
          setIsLogin(true);
        }
      }
    } catch (err: any) {
      toast({ title: "Error", description: err.message, variant: "destructive" });
    } finally {
      setLoading(false);
    }
  };

  const [forgotMode, setForgotMode] = useState(false);
  const [resetEmail, setResetEmail] = useState("");
  const [resetLoading, setResetLoading] = useState(false);

  const handleForgotPassword = async (e: React.FormEvent) => {
    e.preventDefault();
    setResetLoading(true);
    try {
      const { error } = await supabase.auth.resetPasswordForEmail(resetEmail, {
        redirectTo: `${window.location.origin}/reset-password`,
      });
      if (error) throw error;
      toast({ title: "Reset link sent!", description: "Check your email for the password reset link." });
      setForgotMode(false);
    } catch (err: any) {
      toast({ title: "Error", description: err.message, variant: "destructive" });
    } finally {
      setResetLoading(false);
    }
  };

  const inputClass = "w-full px-4 py-3 rounded-lg border border-border bg-background text-foreground placeholder:text-muted-foreground focus:outline-none focus:ring-2 focus:ring-primary/50 transition-colors";

  return (
    <div className="min-h-screen bg-background font-body">
      <Navbar />

      <section className="py-16 md:py-24 flex items-center justify-center">
        <div className="container mx-auto px-4 max-w-md">
          <motion.div
            className="bg-card rounded-2xl p-8 md:p-10 shadow-lg border border-border"
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
          >
            <div className="text-center mb-8">
              <img src={logo} alt="CollegeCart" className="h-12 mx-auto mb-4" />
              <h1 className="text-2xl font-heading font-bold text-foreground">
                {forgotMode ? "Reset Password" : isLogin ? "Partner Login" : "Create Partner Account"}
              </h1>
              <p className="text-sm text-muted-foreground mt-2">
                {forgotMode ? "Enter your email to receive a reset link" : isLogin ? "Sign in to your partner account" : "Sign up to become a delivery partner"}
              </p>
            </div>

            {forgotMode ? (
              <form onSubmit={handleForgotPassword} className="space-y-4">
                <div>
                  <label className="block text-sm font-medium text-foreground mb-1">Email</label>
                  <input type="email" value={resetEmail} onChange={(e) => setResetEmail(e.target.value)} required placeholder="your@email.com" className={inputClass} />
                </div>
                <button type="submit" disabled={resetLoading} className="w-full flex items-center justify-center gap-2 px-6 py-3 bg-primary text-primary-foreground rounded-full font-semibold hover:bg-accent transition-colors disabled:opacity-50">
                  {resetLoading ? "Sending..." : "Send Reset Link"}
                </button>
                <p className="text-center text-sm text-muted-foreground">
                  <button type="button" onClick={() => setForgotMode(false)} className="text-primary font-semibold hover:underline">Back to Sign In</button>
                </p>
              </form>
            ) : (
              <>
                <form onSubmit={handleSubmit} className="space-y-4">
                  <div>
                    <label className="block text-sm font-medium text-foreground mb-1">Email</label>
                    <input type="email" name="email" value={form.email} onChange={handleChange} required placeholder="your@email.com" className={inputClass} />
                  </div>

                  <div>
                    <label className="block text-sm font-medium text-foreground mb-1">Password</label>
                    <div className="relative">
                      <input type={showPassword ? "text" : "password"} name="password" value={form.password} onChange={handleChange} required minLength={6} placeholder="••••••••" className={inputClass} />
                      <button type="button" onClick={() => setShowPassword(!showPassword)} className="absolute right-3 top-1/2 -translate-y-1/2 text-muted-foreground hover:text-foreground">
                        {showPassword ? <EyeOff className="h-4 w-4" /> : <Eye className="h-4 w-4" />}
                      </button>
                    </div>
                    {isLogin && (
                      <button type="button" onClick={() => setForgotMode(true)} className="text-xs text-primary hover:underline mt-1">Forgot Password?</button>
                    )}
                  </div>

                  {!isLogin && (
                    <div>
                      <label className="block text-sm font-medium text-foreground mb-1">Confirm Password</label>
                      <input type="password" name="confirmPassword" value={form.confirmPassword} onChange={handleChange} required minLength={6} placeholder="••••••••" className={inputClass} />
                    </div>
                  )}

                  <button type="submit" disabled={loading} className="w-full flex items-center justify-center gap-2 px-6 py-3 bg-primary text-primary-foreground rounded-full font-semibold hover:bg-accent transition-colors disabled:opacity-50">
                    {isLogin ? <LogIn className="h-4 w-4" /> : <UserPlus className="h-4 w-4" />}
                    {loading ? "Please wait..." : isLogin ? "Sign In" : "Sign Up"}
                  </button>
                </form>

                <p className="text-center text-sm text-muted-foreground mt-6">
                  {isLogin ? "Don't have an account?" : "Already have an account?"}{" "}
                  <button onClick={() => { setIsLogin(!isLogin); setForm({ email: "", password: "", confirmPassword: "" }); }} className="text-primary font-semibold hover:underline">
                    {isLogin ? "Sign Up" : "Sign In"}
                  </button>
                </p>
              </>
            )}
          </motion.div>
        </div>
      </section>

      <Footer />
    </div>
  );
};

export default PartnerAuth;
