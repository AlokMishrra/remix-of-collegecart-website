import { useState, useEffect } from "react";
import { useNavigate } from "react-router-dom";
import { motion } from "framer-motion";
import { supabase } from "@/integrations/supabase/client";
import { useToast } from "@/hooks/use-toast";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import { Clock, CheckCircle2, XCircle, AlertCircle, Send, LogOut, Loader2, TicketCheck, User } from "lucide-react";

const statusConfig: Record<string, { label: string; color: string; icon: any; description: string }> = {
  pending: { label: "Pending", color: "text-yellow-600 bg-yellow-50 border-yellow-200", icon: Clock, description: "Your basic details are saved. Please complete KYC to proceed." },
  under_review: { label: "Under Review", color: "text-blue-600 bg-blue-50 border-blue-200", icon: AlertCircle, description: "Your KYC documents are being reviewed. This takes 24-48 hours." },
  approved: { label: "Approved", color: "text-green-600 bg-green-50 border-green-200", icon: CheckCircle2, description: "Congratulations! Your application has been approved. Welcome to the team!" },
  rejected: { label: "Rejected", color: "text-red-600 bg-red-50 border-red-200", icon: XCircle, description: "Unfortunately your application was not approved. Please contact support for details." },
};

const PartnerDashboard = () => {
  const navigate = useNavigate();
  const { toast } = useToast();
  const [loading, setLoading] = useState(true);
  const [application, setApplication] = useState<any>(null);
  const [queries, setQueries] = useState<any[]>([]);
  const [showQueryForm, setShowQueryForm] = useState(false);
  const [queryForm, setQueryForm] = useState({ subject: "", description: "", query_type: "activation" });
  const [submittingQuery, setSubmittingQuery] = useState(false);

  useEffect(() => {
    const load = async () => {
      const { data: { session } } = await supabase.auth.getSession();
      if (!session) { navigate("/partner/auth"); return; }

      const { data: app } = await (supabase as any)
        .from("partner_applications")
        .select("*")
        .eq("user_id", session.user.id)
        .maybeSingle();

      if (!app) { navigate("/partner/apply"); return; }
      setApplication(app);

      const { data: q } = await (supabase as any)
        .from("partner_queries")
        .select("*")
        .eq("user_id", session.user.id)
        .order("created_at", { ascending: false });
      setQueries(q || []);
      setLoading(false);
    };
    load();
  }, [navigate]);

  const submitQuery = async () => {
    if (!queryForm.subject.trim() || !queryForm.description.trim()) {
      toast({ title: "Please fill all fields", variant: "destructive" });
      return;
    }
    setSubmittingQuery(true);
    try {
      const { data: { session } } = await supabase.auth.getSession();
      const { data, error } = await supabase.from("partner_queries").insert({
        user_id: session!.user.id,
        application_id: application.id,
        subject: queryForm.subject.trim(),
        description: queryForm.description.trim(),
        query_type: queryForm.query_type,
      } as any).select().single();
      if (error) throw error;
      setQueries([data as any, ...queries]);
      setQueryForm({ subject: "", description: "", query_type: "activation" });
      setShowQueryForm(false);
      toast({ title: "Query submitted!", description: "Our team will respond soon." });
    } catch (err: any) {
      toast({ title: "Error", description: err.message, variant: "destructive" });
    } finally {
      setSubmittingQuery(false);
    }
  };

  const handleLogout = async () => {
    await supabase.auth.signOut();
    navigate("/partner");
  };

  if (loading) return (
    <div className="min-h-screen bg-background flex items-center justify-center">
      <Loader2 className="h-8 w-8 animate-spin text-primary" />
    </div>
  );

  const status = statusConfig[application?.status] || statusConfig.pending;
  const StatusIcon = status.icon;
  const inputClass = "w-full px-4 py-3 rounded-lg border border-border bg-background text-foreground placeholder:text-muted-foreground focus:outline-none focus:ring-2 focus:ring-primary/50 transition-colors";

  return (
    <div className="min-h-screen bg-background font-body">
      <Navbar />

      <section className="py-8 md:py-12" style={{ background: "var(--hero-gradient)" }}>
        <div className="container mx-auto px-4 flex items-center justify-between">
          <div>
            <h1 className="text-3xl md:text-4xl font-heading font-bold text-foreground">
              Partner <span className="text-primary">Dashboard</span>
            </h1>
            <p className="text-muted-foreground mt-1">Welcome, {application?.full_name}</p>
          </div>
          <button onClick={handleLogout} className="flex items-center gap-2 px-4 py-2 rounded-full border border-border text-foreground hover:bg-secondary transition-colors text-sm">
            <LogOut className="h-4 w-4" /> Logout
          </button>
        </div>
      </section>

      <section className="py-8 md:py-12">
        <div className="container mx-auto px-4 max-w-4xl space-y-6">

          {/* Application Status Card */}
          <motion.div
            className={`rounded-2xl p-6 border-2 ${status.color}`}
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
          >
            <div className="flex items-start gap-4">
              <StatusIcon className="h-10 w-10 shrink-0 mt-1" />
              <div>
                <h2 className="text-xl font-bold mb-1">Application Status: {status.label}</h2>
                <p className="text-sm opacity-80">{status.description}</p>
                {application?.status === "under_review" && (
                  <p className="text-sm font-medium mt-2">⏱ Estimated review time: 24-48 hours</p>
                )}
              </div>
            </div>
          </motion.div>

          {/* Application Details */}
          <motion.div
            className="bg-card rounded-2xl p-6 border border-border shadow-sm"
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.1 }}
          >
            <div className="flex items-center gap-2 mb-4">
              <User className="h-5 w-5 text-primary" />
              <h3 className="text-lg font-bold text-foreground">Your Details</h3>
            </div>
            <div className="grid sm:grid-cols-2 gap-3 text-sm">
              <div><span className="text-muted-foreground">Name:</span> <span className="font-medium text-foreground">{application?.full_name}</span></div>
              <div><span className="text-muted-foreground">Phone:</span> <span className="font-medium text-foreground">{application?.phone}</span></div>
              <div><span className="text-muted-foreground">College:</span> <span className="font-medium text-foreground">{application?.college}</span></div>
              <div><span className="text-muted-foreground">City:</span> <span className="font-medium text-foreground">{(application as any)?.city || "N/A"}</span></div>
              <div><span className="text-muted-foreground">Vehicle:</span> <span className="font-medium text-foreground">{application?.vehicle_type || "N/A"}</span></div>
              <div><span className="text-muted-foreground">KYC:</span> <span className="font-medium text-foreground">{(application as any)?.kyc_submitted ? "✅ Submitted" : "❌ Not submitted"}</span></div>
            </div>
          </motion.div>

          {/* Raise Query Section */}
          <motion.div
            className="bg-card rounded-2xl p-6 border border-border shadow-sm"
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.2 }}
          >
            <div className="flex items-center justify-between mb-4">
              <div className="flex items-center gap-2">
                <TicketCheck className="h-5 w-5 text-primary" />
                <h3 className="text-lg font-bold text-foreground">Your Queries</h3>
              </div>
              <button onClick={() => setShowQueryForm(!showQueryForm)} className="px-4 py-2 bg-primary text-primary-foreground rounded-full text-sm font-semibold hover:bg-accent transition-colors">
                {showQueryForm ? "Cancel" : "+ Raise Query"}
              </button>
            </div>

            {showQueryForm && (
              <motion.div
                initial={{ opacity: 0, height: 0 }}
                animate={{ opacity: 1, height: "auto" }}
                className="bg-secondary/30 rounded-xl p-4 mb-4 space-y-3"
              >
                <div>
                  <label className="block text-sm font-medium text-foreground mb-1">Query Type</label>
                  <select value={queryForm.query_type} onChange={(e) => setQueryForm({ ...queryForm, query_type: e.target.value })} className={inputClass}>
                    <option value="activation">Activation Related</option>
                    <option value="payment">Payment Related</option>
                    <option value="technical">Technical Issue</option>
                    <option value="other">Other</option>
                  </select>
                </div>
                <div>
                  <label className="block text-sm font-medium text-foreground mb-1">Subject</label>
                  <input type="text" value={queryForm.subject} onChange={(e) => setQueryForm({ ...queryForm, subject: e.target.value })} maxLength={200} placeholder="Brief subject" className={inputClass} />
                </div>
                <div>
                  <label className="block text-sm font-medium text-foreground mb-1">Description</label>
                  <textarea value={queryForm.description} onChange={(e) => setQueryForm({ ...queryForm, description: e.target.value })} rows={3} maxLength={1000} placeholder="Describe your query..." className={`${inputClass} resize-none`} />
                </div>
                <button onClick={submitQuery} disabled={submittingQuery} className="flex items-center gap-2 px-6 py-2 bg-primary text-primary-foreground rounded-full text-sm font-semibold hover:bg-accent transition-colors disabled:opacity-50">
                  {submittingQuery ? <Loader2 className="h-4 w-4 animate-spin" /> : <Send className="h-4 w-4" />}
                  {submittingQuery ? "Submitting..." : "Submit Query"}
                </button>
              </motion.div>
            )}

            {queries.length === 0 ? (
              <p className="text-sm text-muted-foreground text-center py-4">No queries raised yet. Click "Raise Query" for activation or other concerns.</p>
            ) : (
              <div className="space-y-3">
                {queries.map((q: any) => (
                  <div key={q.id} className="border border-border rounded-lg p-3">
                    <div className="flex items-center justify-between mb-1">
                      <span className="font-medium text-foreground text-sm">{q.subject}</span>
                      <span className={`text-xs px-2 py-0.5 rounded-full font-medium ${q.status === "open" ? "bg-yellow-50 text-yellow-700" : q.status === "resolved" ? "bg-green-50 text-green-700" : "bg-muted text-muted-foreground"}`}>
                        {q.status}
                      </span>
                    </div>
                    <p className="text-xs text-muted-foreground">{q.description}</p>
                    <p className="text-xs text-muted-foreground mt-1">Type: {q.query_type} • {new Date(q.created_at).toLocaleDateString()}</p>
                  </div>
                ))}
              </div>
            )}
          </motion.div>
        </div>
      </section>

      <Footer />
    </div>
  );
};

export default PartnerDashboard;
