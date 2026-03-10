import { useState, useEffect } from "react";
import { useNavigate } from "react-router-dom";
import { supabase } from "@/integrations/supabase/client";
import { useToast } from "@/hooks/use-toast";
import { motion, AnimatePresence } from "framer-motion";
import {
  Shield, LogOut, Users, TicketCheck, MessageSquare, Loader2,
  CheckCircle2, XCircle, Clock, AlertCircle, Eye, ChevronDown, ChevronUp,
  FileText, Download, FilePlus, Send, X, FileCheck, RefreshCw, HelpCircle, Key, Mail
} from "lucide-react";
import { AdminClarificationCredentials } from "@/components/AdminClarificationCredentials";

type Tab = "applications" | "tickets" | "queries";

const statusOptions = ["pending", "under_review", "approved", "rejected"];
const ticketStatusOptions = ["open", "in_progress", "resolved", "closed"];
const queryStatusOptions = ["open", "in_progress", "resolved"];

const statusIcon: Record<string, any> = {
  pending: Clock,
  under_review: AlertCircle,
  approved: CheckCircle2,
  rejected: XCircle,
  open: Clock,
  in_progress: AlertCircle,
  resolved: CheckCircle2,
  closed: XCircle,
};

const statusColor: Record<string, string> = {
  pending: "bg-yellow-50 text-yellow-700 border-yellow-200",
  under_review: "bg-blue-50 text-blue-700 border-blue-200",
  approved: "bg-green-50 text-green-700 border-green-200",
  rejected: "bg-red-50 text-red-700 border-red-200",
  open: "bg-yellow-50 text-yellow-700 border-yellow-200",
  in_progress: "bg-blue-50 text-blue-700 border-blue-200",
  resolved: "bg-green-50 text-green-700 border-green-200",
  closed: "bg-muted text-muted-foreground border-border",
  submitted: "bg-purple-50 text-purple-700 border-purple-200",
  accepted: "bg-green-50 text-green-700 border-green-200",
};

const AdminDashboard = () => {
  const navigate = useNavigate();
  const { toast } = useToast();
  const [loading, setLoading] = useState(true);
  const [tab, setTab] = useState<Tab>("applications");
  const [applications, setApplications] = useState<any[]>([]);
  const [tickets, setTickets] = useState<any[]>([]);
  const [queries, setQueries] = useState<any[]>([]);
  const [expandedId, setExpandedId] = useState<string | null>(null);
  const [kycImages, setKycImages] = useState<Record<string, { aadhaar?: string; pan?: string }>>({});

  // Document request state
  const [docRequests, setDocRequests] = useState<Record<string, any[]>>({});
  const [showDocRequestForm, setShowDocRequestForm] = useState<string | null>(null);
  const [docRequestForm, setDocRequestForm] = useState({ title: "", description: "" });
  const [submittingDocReq, setSubmittingDocReq] = useState(false);
  const [docImages, setDocImages] = useState<Record<string, string>>({});

  // Clarification request state
  const [showClarificationForm, setShowClarificationForm] = useState<string | null>(null);
  const [clarificationMessage, setClarificationMessage] = useState("");
  const [submittingClarification, setSubmittingClarification] = useState(false);

  // Credentials state
  const [showCredentialsForm, setShowCredentialsForm] = useState<string | null>(null);
  const [credentialsForm, setCredentialsForm] = useState({ username: "", password: "" });
  const [submittingCredentials, setSubmittingCredentials] = useState(false);

  useEffect(() => {
    const checkAdmin = async () => {
      const { data: { session } } = await supabase.auth.getSession();
      if (!session) { navigate("/cca"); return; }

      const { data: roleData } = await supabase
        .from("user_roles" as any)
        .select("role")
        .eq("user_id", session.user.id)
        .eq("role", "admin")
        .maybeSingle();

      if (!roleData) { navigate("/cca"); return; }
      await loadData();
      setLoading(false);
    };
    checkAdmin();
  }, [navigate]);

  const loadData = async () => {
    const [appsRes, ticketsRes, queriesRes] = await Promise.all([
      supabase.from("partner_applications").select("*").order("created_at", { ascending: false }),
      supabase.from("support_tickets").select("*").order("created_at", { ascending: false }),
      supabase.from("partner_queries").select("*").order("created_at", { ascending: false }),
    ]);
    setApplications((appsRes.data as any[]) || []);
    setTickets((ticketsRes.data as any[]) || []);
    setQueries((queriesRes.data as any[]) || []);
  };

  const loadDocRequests = async (applicationId: string) => {
    if (docRequests[applicationId]) return;
    const { data } = await (supabase as any)
      .from("document_requests")
      .select("*")
      .eq("application_id", applicationId)
      .order("created_at", { ascending: false });
    setDocRequests(prev => ({ ...prev, [applicationId]: data || [] }));
  };

  const submitDocRequest = async (app: any) => {
    if (!docRequestForm.title.trim() || !docRequestForm.description.trim()) {
      toast({ title: "Please fill all fields", variant: "destructive" });
      return;
    }
    setSubmittingDocReq(true);
    try {
      const { data, error } = await (supabase as any).from("document_requests").insert({
        application_id: app.id,
        partner_user_id: app.user_id,
        request_title: docRequestForm.title.trim(),
        request_description: docRequestForm.description.trim(),
      }).select().single();
      if (error) throw error;
      setDocRequests(prev => ({
        ...prev,
        [app.id]: [data, ...(prev[app.id] || [])],
      }));
      setDocRequestForm({ title: "", description: "" });
      setShowDocRequestForm(null);
      toast({ title: "Document request sent!", description: "Partner will see it on their dashboard." });
    } catch (err: any) {
      toast({ title: "Error", description: err.message, variant: "destructive" });
    } finally {
      setSubmittingDocReq(false);
    }
  };

  const loadSubmittedDoc = async (req: any) => {
    if (docImages[req.id] || !req.submitted_doc_url) return;
    const { data } = await supabase.storage.from("partner-docs").createSignedUrl(req.submitted_doc_url, 300);
    if (data) setDocImages(prev => ({ ...prev, [req.id]: data.signedUrl }));
  };

  const updateDocRequestStatus = async (reqId: string, appId: string, status: string) => {
    const { error } = await (supabase as any)
      .from("document_requests")
      .update({ status, updated_at: new Date().toISOString() })
      .eq("id", reqId);
    if (error) { toast({ title: "Error", description: error.message, variant: "destructive" }); return; }
    setDocRequests(prev => ({
      ...prev,
      [appId]: (prev[appId] || []).map(r => r.id === reqId ? { ...r, status } : r),
    }));
    toast({ title: `Document request ${status}` });
  };

  const submitClarificationRequest = async (app: any) => {
    if (!clarificationMessage.trim()) {
      toast({ title: "Please enter a message", variant: "destructive" });
      return;
    }
    setSubmittingClarification(true);
    try {
      const { data: { session } } = await supabase.auth.getSession();
      const { error } = await (supabase as any).from("clarification_requests").insert({
        application_id: app.id,
        user_id: app.user_id,
        message: clarificationMessage.trim(),
        requested_by: session?.user.id,
      });
      if (error) throw error;

      // Update application status
      await supabase.from("partner_applications").update({
        clarification_requested: true,
        clarification_message: clarificationMessage.trim(),
        clarification_requested_at: new Date().toISOString(),
      } as any).eq("id", app.id);

      setApplications(applications.map(a => a.id === app.id ? {
        ...a,
        clarification_requested: true,
        clarification_message: clarificationMessage.trim(),
      } : a));

      setClarificationMessage("");
      setShowClarificationForm(null);
      toast({ title: "Clarification requested!", description: "Partner will see this on their dashboard." });
    } catch (err: any) {
      toast({ title: "Error", description: err.message, variant: "destructive" });
    } finally {
      setSubmittingClarification(false);
    }
  };

  const submitCredentials = async (app: any) => {
    if (!credentialsForm.username.trim() || !credentialsForm.password.trim()) {
      toast({ title: "Please fill all fields", variant: "destructive" });
      return;
    }
    setSubmittingCredentials(true);
    try {
      const { data: { session } } = await supabase.auth.getSession();
      
      // Save credentials
      const { error: credError } = await (supabase as any).from("credential_grants").insert({
        application_id: app.id,
        user_id: app.user_id,
        portal_username: credentialsForm.username.trim(),
        portal_password: credentialsForm.password.trim(),
        granted_by: session?.user.id,
        email_sent: true,
      });
      if (credError) throw credError;

      // Update application
      await supabase.from("partner_applications").update({
        portal_username: credentialsForm.username.trim(),
        portal_password: credentialsForm.password.trim(),
        credentials_sent: true,
        credentials_sent_at: new Date().toISOString(),
      } as any).eq("id", app.id);

      setApplications(applications.map(a => a.id === app.id ? {
        ...a,
        portal_username: credentialsForm.username.trim(),
        portal_password: credentialsForm.password.trim(),
        credentials_sent: true,
      } : a));

      // Send email notification
      if (app.email) {
        console.log("Sending email to:", app.email);
        try {
          const emailResult = await supabase.functions.invoke("send-notification", {
            body: {
              type: "credentials",
              partnerEmail: app.email,
              partnerName: app.full_name,
              username: credentialsForm.username.trim(),
              password: credentialsForm.password.trim(),
            }
          });
          
          console.log("Email result:", emailResult);
          
          if (emailResult.error) {
            console.error("Email send error:", emailResult.error);
            toast({ 
              title: "Credentials saved but email failed", 
              description: `${emailResult.error.message}. Check function logs at: https://supabase.com/dashboard/project/jvkdhfdhmvzrwjwhtyhu/functions/send-notification/logs`,
              variant: "destructive" 
            });
          } else if (emailResult.data?.error) {
            console.error("Email API error:", emailResult.data.error);
            toast({ 
              title: "Credentials saved but email failed", 
              description: emailResult.data.error,
              variant: "destructive" 
            });
          } else {
            console.log("Email sent successfully:", emailResult.data);
            toast({ 
              title: "Success", 
              description: "Credentials saved and email sent successfully!",
            });
          }
        } catch (emailError: any) {
          console.error("Email send failed:", emailError);
          toast({ 
            title: "Email error", 
            description: emailError.message || "Failed to send email",
            variant: "destructive" 
          });
        }
      } else {
        console.warn("No email address for partner:", app.full_name);
        toast({ 
          title: "Warning", 
          description: "Partner has no email address. Credentials saved but not emailed.",
          variant: "destructive" 
        });
      }

      setCredentialsForm({ username: "", password: "" });
      setShowCredentialsForm(null);
      toast({ 
        title: "Credentials sent!", 
        description: `Portal access sent to ${app.email || app.phone}` 
      });
    } catch (err: any) {
      toast({ title: "Error", description: err.message, variant: "destructive" });
    } finally {
      setSubmittingCredentials(false);
    }
  };

  const updateApplicationStatus = async (id: string, status: string) => {
    const { error } = await supabase.from("partner_applications").update({ status, updated_at: new Date().toISOString() } as any).eq("id", id);
    if (error) { toast({ title: "Error", description: error.message, variant: "destructive" }); return; }
    setApplications(applications.map(a => a.id === id ? { ...a, status } : a));
    toast({ title: `Status updated to ${status}` });
  };

  const updateTicketStatus = async (id: string, status: string) => {
    const { error } = await supabase.from("support_tickets").update({ status } as any).eq("id", id);
    if (error) { toast({ title: "Error", description: error.message, variant: "destructive" }); return; }
    setTickets(tickets.map(t => t.id === id ? { ...t, status } : t));
    toast({ title: `Ticket status updated to ${status}` });
  };

  const updateQueryStatus = async (id: string, status: string) => {
    const { error } = await supabase.from("partner_queries").update({ status } as any).eq("id", id);
    if (error) { toast({ title: "Error", description: error.message, variant: "destructive" }); return; }
    setQueries(queries.map(q => q.id === id ? { ...q, status } : q));
    toast({ title: `Query status updated to ${status}` });
  };

  const loadKycImages = async (app: any) => {
    if (kycImages[app.id]) return;
    const urls: { aadhaar?: string; pan?: string } = {};
    if (app.aadhaar_doc_url) {
      const { data } = await supabase.storage.from("kyc-documents").createSignedUrl(app.aadhaar_doc_url, 300);
      if (data) urls.aadhaar = data.signedUrl;
    }
    if (app.pan_doc_url) {
      const { data } = await supabase.storage.from("kyc-documents").createSignedUrl(app.pan_doc_url, 300);
      if (data) urls.pan = data.signedUrl;
    }
    setKycImages(prev => ({ ...prev, [app.id]: urls }));
  };

  const toggleExpand = (app: any) => {
    if (expandedId === app.id) {
      setExpandedId(null);
    } else {
      setExpandedId(app.id);
      if (app.kyc_submitted) loadKycImages(app);
      loadDocRequests(app.id);
    }
  };

  const handleLogout = async () => {
    await supabase.auth.signOut();
    navigate("/");
  };

  if (loading) return (
    <div className="min-h-screen bg-background flex items-center justify-center">
      <Loader2 className="h-8 w-8 animate-spin text-primary" />
    </div>
  );

  const tabItems: { key: Tab; label: string; icon: any; count: number }[] = [
    { key: "applications", label: "Applications", icon: Users, count: applications.length },
    { key: "tickets", label: "Support Tickets", icon: TicketCheck, count: tickets.length },
    { key: "queries", label: "Partner Queries", icon: MessageSquare, count: queries.length },
  ];

  return (
    <div className="min-h-screen bg-background font-body">
      {/* Header */}
      <header className="sticky top-0 z-50 bg-card/95 backdrop-blur-sm border-b border-border">
        <div className="container mx-auto px-4 py-3 flex items-center justify-between">
          <div className="flex items-center gap-3">
            <Shield className="h-6 w-6 text-primary" />
            <h1 className="text-lg font-heading font-bold text-foreground">CCA</h1>
          </div>
          <button onClick={handleLogout} className="flex items-center gap-2 px-4 py-2 rounded-full border border-border text-foreground hover:bg-secondary transition-colors text-sm">
            <LogOut className="h-4 w-4" /> Logout
          </button>
        </div>
      </header>

      {/* Stats */}
      <section className="py-6" style={{ background: "var(--hero-gradient)" }}>
        <div className="container mx-auto px-4">
          <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
            <div className="bg-card rounded-xl p-4 border border-border text-center">
              <p className="text-2xl font-bold text-foreground">{applications.length}</p>
              <p className="text-xs text-muted-foreground">Total Applications</p>
            </div>
            <div className="bg-card rounded-xl p-4 border border-border text-center">
              <p className="text-2xl font-bold text-foreground">{applications.filter(a => a.status === "under_review").length}</p>
              <p className="text-xs text-muted-foreground">Under Review</p>
            </div>
            <div className="bg-card rounded-xl p-4 border border-border text-center">
              <p className="text-2xl font-bold text-foreground">{tickets.length}</p>
              <p className="text-xs text-muted-foreground">Support Tickets</p>
            </div>
            <div className="bg-card rounded-xl p-4 border border-border text-center">
              <p className="text-2xl font-bold text-foreground">{queries.length}</p>
              <p className="text-xs text-muted-foreground">Partner Queries</p>
            </div>
          </div>
        </div>
      </section>

      {/* Tabs */}
      <section className="py-6">
        <div className="container mx-auto px-4">
          <div className="flex gap-2 mb-6 overflow-x-auto pb-2">
            {tabItems.map(t => (
              <button
                key={t.key}
                onClick={() => { setTab(t.key); setExpandedId(null); }}
                className={`flex items-center gap-2 px-4 py-2 rounded-full text-sm font-medium whitespace-nowrap transition-colors ${tab === t.key ? "bg-primary text-primary-foreground" : "bg-secondary text-secondary-foreground hover:bg-secondary/80"}`}
              >
                <t.icon className="h-4 w-4" />
                {t.label} ({t.count})
              </button>
            ))}
          </div>

          {/* Applications Tab */}
          {tab === "applications" && (
            <div className="space-y-3">
              {applications.length === 0 ? (
                <p className="text-center text-muted-foreground py-12">No applications yet.</p>
              ) : applications.map(app => {
                const isExpanded = expandedId === app.id;
                const SIcon = statusIcon[app.status] || Clock;
                const appDocRequests = docRequests[app.id] || [];
                const pendingDocCount = appDocRequests.filter(r => r.status === "submitted").length;
                return (
                  <motion.div
                    key={app.id}
                    className="bg-card rounded-xl border border-border overflow-hidden"
                    initial={{ opacity: 0 }}
                    animate={{ opacity: 1 }}
                  >
                    <button
                      onClick={() => toggleExpand(app)}
                      className="w-full p-4 flex items-center justify-between text-left hover:bg-secondary/20 transition-colors"
                    >
                      <div className="flex items-center gap-3 min-w-0">
                        <SIcon className={`h-5 w-5 shrink-0 ${statusColor[app.status]?.split(" ")[1] || "text-muted-foreground"}`} />
                        <div className="min-w-0">
                          <p className="font-semibold text-foreground truncate">{app.full_name}</p>
                          <p className="text-xs text-muted-foreground">{app.college} • {app.phone}</p>
                        </div>
                      </div>
                      <div className="flex items-center gap-2 shrink-0">
                        {pendingDocCount > 0 && (
                          <span className="text-xs px-2 py-1 rounded-full bg-purple-100 text-purple-700 border border-purple-200 font-medium">
                            {pendingDocCount} doc{pendingDocCount > 1 ? "s" : ""} submitted
                          </span>
                        )}
                        <span className={`text-xs px-2 py-1 rounded-full border font-medium ${statusColor[app.status] || ""}`}>
                          {app.status}
                        </span>
                        {isExpanded ? <ChevronUp className="h-4 w-4 text-muted-foreground" /> : <ChevronDown className="h-4 w-4 text-muted-foreground" />}
                      </div>
                    </button>

                    {isExpanded && (
                      <div className="border-t border-border p-4 space-y-4">
                        {/* Basic Info */}
                        <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 text-sm">
                          <div><span className="text-muted-foreground">Name:</span> <span className="font-medium text-foreground">{app.full_name}</span></div>
                          <div><span className="text-muted-foreground">Phone:</span> <span className="font-medium text-foreground">{app.phone}</span></div>
                          <div><span className="text-muted-foreground">Email:</span> <span className="font-medium text-foreground">{app.email || "N/A"}</span></div>
                          <div><span className="text-muted-foreground">Course:</span> <span className="font-medium text-foreground">{app.course || "N/A"}</span></div>
                          <div><span className="text-muted-foreground">College:</span> <span className="font-medium text-foreground">{app.college}</span></div>
                          <div><span className="text-muted-foreground">Year:</span> <span className="font-medium text-foreground">{app.year_of_study || "N/A"}</span></div>
                          <div><span className="text-muted-foreground">Vehicle:</span> <span className="font-medium text-foreground">{app.vehicle_type || "N/A"}</span></div>
                          <div><span className="text-muted-foreground">City:</span> <span className="font-medium text-foreground">{app.city || "N/A"}</span></div>
                          <div><span className="text-muted-foreground">KYC:</span> <span className="font-medium text-foreground">{app.kyc_submitted ? "✅ Submitted" : "❌ Not submitted"}</span></div>
                          <div><span className="text-muted-foreground">Applied:</span> <span className="font-medium text-foreground">{new Date(app.created_at).toLocaleDateString()}</span></div>
                        </div>

                        {app.message && (
                          <div className="text-sm">
                            <span className="text-muted-foreground">Why join:</span>
                            <p className="font-medium text-foreground mt-1">{app.message}</p>
                          </div>
                        )}

                        {/* KYC Documents */}
                        {app.kyc_submitted && (
                          <div className="space-y-3">
                            <h4 className="font-semibold text-foreground flex items-center gap-2">
                              <FileText className="h-4 w-4 text-primary" /> KYC Documents
                            </h4>
                            <div className="text-sm space-y-1">
                              <p><span className="text-muted-foreground">Aadhaar:</span> <span className="font-medium text-foreground">{app.aadhaar_number}</span></p>
                              <p><span className="text-muted-foreground">PAN:</span> <span className="font-medium text-foreground">{app.pan_number}</span></p>
                            </div>
                            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                              {kycImages[app.id]?.aadhaar && (
                                <div>
                                  <p className="text-xs text-muted-foreground mb-2">Aadhaar Document</p>
                                  <img src={kycImages[app.id].aadhaar} alt="Aadhaar" className="rounded-lg border border-border w-full max-h-48 object-contain bg-secondary/30" />
                                  <a href={kycImages[app.id].aadhaar} target="_blank" rel="noopener noreferrer" className="inline-flex items-center gap-1 text-xs text-primary mt-1 hover:underline">
                                    <Download className="h-3 w-3" /> View Full
                                  </a>
                                </div>
                              )}
                              {kycImages[app.id]?.pan && (
                                <div>
                                  <p className="text-xs text-muted-foreground mb-2">PAN Document</p>
                                  <img src={kycImages[app.id].pan} alt="PAN" className="rounded-lg border border-border w-full max-h-48 object-contain bg-secondary/30" />
                                  <a href={kycImages[app.id].pan} target="_blank" rel="noopener noreferrer" className="inline-flex items-center gap-1 text-xs text-primary mt-1 hover:underline">
                                    <Download className="h-3 w-3" /> View Full
                                  </a>
                                </div>
                              )}
                              {!kycImages[app.id]?.aadhaar && !kycImages[app.id]?.pan && (
                                <p className="text-sm text-muted-foreground col-span-2">Loading documents...</p>
                              )}
                            </div>
                          </div>
                        )}

                        {/* ─── Document Requests Section ─── */}
                        <div className="border border-border rounded-xl p-4 space-y-3 bg-secondary/10">
                          <div className="flex items-center justify-between">
                            <h4 className="font-semibold text-foreground flex items-center gap-2">
                              <FilePlus className="h-4 w-4 text-primary" /> Document Requests
                            </h4>
                            <button
                              onClick={() => setShowDocRequestForm(showDocRequestForm === app.id ? null : app.id)}
                              className="flex items-center gap-1.5 text-xs px-3 py-1.5 bg-primary text-primary-foreground rounded-full font-semibold hover:bg-accent transition-colors"
                            >
                              {showDocRequestForm === app.id ? <X className="h-3 w-3" /> : <FilePlus className="h-3 w-3" />}
                              {showDocRequestForm === app.id ? "Cancel" : "Request Document"}
                            </button>
                          </div>

                          <AnimatePresence>
                            {showDocRequestForm === app.id && (
                              <motion.div
                                initial={{ opacity: 0, height: 0 }}
                                animate={{ opacity: 1, height: "auto" }}
                                exit={{ opacity: 0, height: 0 }}
                                className="bg-card rounded-lg p-3 border border-border space-y-3"
                              >
                                <div>
                                  <label className="block text-xs font-medium text-foreground mb-1">Document Title</label>
                                  <input
                                    type="text"
                                    value={docRequestForm.title}
                                    onChange={e => setDocRequestForm({ ...docRequestForm, title: e.target.value })}
                                    placeholder="e.g. Clearance Certificate, Vehicle RC, etc."
                                    className="w-full px-3 py-2 text-sm rounded-lg border border-border bg-background text-foreground placeholder:text-muted-foreground focus:outline-none focus:ring-2 focus:ring-primary/50"
                                  />
                                </div>
                                <div>
                                  <label className="block text-xs font-medium text-foreground mb-1">Instructions for Partner</label>
                                  <textarea
                                    value={docRequestForm.description}
                                    onChange={e => setDocRequestForm({ ...docRequestForm, description: e.target.value })}
                                    rows={2}
                                    placeholder="Describe exactly what document to upload and any requirements..."
                                    className="w-full px-3 py-2 text-sm rounded-lg border border-border bg-background text-foreground placeholder:text-muted-foreground focus:outline-none focus:ring-2 focus:ring-primary/50 resize-none"
                                  />
                                </div>
                                <button
                                  onClick={() => submitDocRequest(app)}
                                  disabled={submittingDocReq}
                                  className="flex items-center gap-2 px-4 py-2 bg-primary text-primary-foreground rounded-full text-xs font-semibold hover:bg-accent transition-colors disabled:opacity-50"
                                >
                                  {submittingDocReq ? <Loader2 className="h-3 w-3 animate-spin" /> : <Send className="h-3 w-3" />}
                                  {submittingDocReq ? "Sending..." : "Send Request to Partner"}
                                </button>
                              </motion.div>
                            )}
                          </AnimatePresence>

                          {appDocRequests.length === 0 ? (
                            <p className="text-xs text-muted-foreground text-center py-2">No document requests sent yet.</p>
                          ) : (
                            <div className="space-y-2">
                              {appDocRequests.map((req: any) => (
                                <div key={req.id} className="bg-card border border-border rounded-lg p-3 space-y-2">
                                  <div className="flex items-start justify-between gap-2">
                                    <div>
                                      <p className="text-sm font-semibold text-foreground">{req.request_title}</p>
                                      <p className="text-xs text-muted-foreground mt-0.5">{req.request_description}</p>
                                    </div>
                                    <span className={`text-xs px-2 py-0.5 rounded-full border font-medium shrink-0 ${statusColor[req.status] || "bg-muted text-muted-foreground border-border"}`}>
                                      {req.status}
                                    </span>
                                  </div>
                                  <p className="text-xs text-muted-foreground">{new Date(req.created_at).toLocaleDateString()}</p>

                                  {/* Submitted Doc Preview */}
                                  {req.status === "submitted" && req.submitted_doc_url && (
                                    <div className="pt-2 border-t border-border">
                                      <p className="text-xs font-medium text-foreground mb-2 flex items-center gap-1">
                                        <FileCheck className="h-3 w-3 text-purple-600" /> Partner submitted a document
                                      </p>
                                      {!docImages[req.id] && (
                                        <button
                                          onClick={() => loadSubmittedDoc(req)}
                                          className="text-xs text-primary hover:underline flex items-center gap-1"
                                        >
                                          <Eye className="h-3 w-3" /> Load Document
                                        </button>
                                      )}
                                      {docImages[req.id] && (
                                        <div>
                                          <img src={docImages[req.id]} alt="Submitted doc" className="rounded-lg border border-border w-full max-h-48 object-contain bg-secondary/30" />
                                          <a href={docImages[req.id]} target="_blank" rel="noopener noreferrer" className="inline-flex items-center gap-1 text-xs text-primary mt-1 hover:underline">
                                            <Download className="h-3 w-3" /> View Full
                                          </a>
                                        </div>
                                      )}
                                      <div className="flex gap-2 mt-2">
                                        <button
                                          onClick={() => updateDocRequestStatus(req.id, app.id, "accepted")}
                                          className="text-xs px-3 py-1.5 rounded-full bg-green-50 text-green-700 border border-green-200 hover:bg-green-100 font-medium transition-colors"
                                        >
                                          ✓ Accept
                                        </button>
                                        <button
                                          onClick={() => updateDocRequestStatus(req.id, app.id, "rejected")}
                                          className="text-xs px-3 py-1.5 rounded-full bg-red-50 text-red-700 border border-red-200 hover:bg-red-100 font-medium transition-colors"
                                        >
                                          ✕ Reject
                                        </button>
                                      </div>
                                    </div>
                                  )}

                                  {req.status === "rejected" && (
                                    <button
                                      onClick={() => updateDocRequestStatus(req.id, app.id, "pending")}
                                      className="text-xs flex items-center gap-1 text-muted-foreground hover:text-primary transition-colors"
                                    >
                                      <RefreshCw className="h-3 w-3" /> Ask to resubmit
                                    </button>
                                  )}
                                </div>
                              ))}
                            </div>
                          )}
                        </div>

                        {/* ─── Clarification & Credentials Section ─── */}
                        <AdminClarificationCredentials
                          app={app}
                          showClarificationForm={showClarificationForm}
                          setShowClarificationForm={setShowClarificationForm}
                          clarificationMessage={clarificationMessage}
                          setClarificationMessage={setClarificationMessage}
                          submittingClarification={submittingClarification}
                          submitClarificationRequest={submitClarificationRequest}
                          showCredentialsForm={showCredentialsForm}
                          setShowCredentialsForm={setShowCredentialsForm}
                          credentialsForm={credentialsForm}
                          setCredentialsForm={setCredentialsForm}
                          submittingCredentials={submittingCredentials}
                          submitCredentials={submitCredentials}
                        />

                        {/* Status Update */}
                        <div className="flex flex-wrap items-center gap-2 pt-2 border-t border-border">
                          <span className="text-sm font-medium text-foreground">Update Status:</span>
                          {statusOptions.map(s => (
                            <button
                              key={s}
                              onClick={() => updateApplicationStatus(app.id, s)}
                              disabled={app.status === s}
                              className={`text-xs px-3 py-1.5 rounded-full border font-medium transition-colors ${app.status === s ? statusColor[s] + " cursor-default" : "border-border text-muted-foreground hover:border-primary hover:text-primary"}`}
                            >
                              {s.replace("_", " ")}
                            </button>
                          ))}
                        </div>
                      </div>
                    )}
                  </motion.div>
                );
              })}
            </div>
          )}

          {/* Support Tickets Tab */}
          {tab === "tickets" && (
            <div className="space-y-3">
              {tickets.length === 0 ? (
                <p className="text-center text-muted-foreground py-12">No support tickets yet.</p>
              ) : tickets.map(ticket => {
                const isExpanded = expandedId === ticket.id;
                return (
                  <div key={ticket.id} className="bg-card rounded-xl border border-border overflow-hidden">
                    <button onClick={() => setExpandedId(isExpanded ? null : ticket.id)} className="w-full p-4 flex items-center justify-between text-left hover:bg-secondary/20 transition-colors">
                      <div className="min-w-0">
                        <p className="font-semibold text-foreground truncate">{ticket.subject}</p>
                        <p className="text-xs text-muted-foreground">{ticket.name} • {ticket.ticket_type} • {new Date(ticket.created_at).toLocaleDateString()}</p>
                      </div>
                      <div className="flex items-center gap-2 shrink-0">
                        <span className={`text-xs px-2 py-1 rounded-full border font-medium ${statusColor[ticket.status] || ""}`}>
                          {ticket.status}
                        </span>
                        {isExpanded ? <ChevronUp className="h-4 w-4" /> : <ChevronDown className="h-4 w-4" />}
                      </div>
                    </button>
                    {isExpanded && (
                      <div className="border-t border-border p-4 space-y-3">
                        <div className="grid grid-cols-1 sm:grid-cols-2 gap-2 text-sm">
                          <div><span className="text-muted-foreground">Name:</span> <span className="font-medium text-foreground">{ticket.name}</span></div>
                          <div><span className="text-muted-foreground">Email:</span> <span className="font-medium text-foreground">{ticket.email || "N/A"}</span></div>
                          <div><span className="text-muted-foreground">Phone:</span> <span className="font-medium text-foreground">{ticket.phone || "N/A"}</span></div>
                          <div><span className="text-muted-foreground">Type:</span> <span className="font-medium text-foreground">{ticket.ticket_type}</span></div>
                        </div>
                        <div className="text-sm">
                          <span className="text-muted-foreground">Description:</span>
                          <p className="font-medium text-foreground mt-1">{ticket.description}</p>
                        </div>
                        <div className="flex flex-wrap items-center gap-2 pt-2 border-t border-border">
                          <span className="text-sm font-medium text-foreground">Update Status:</span>
                          {ticketStatusOptions.map(s => (
                            <button
                              key={s}
                              onClick={() => updateTicketStatus(ticket.id, s)}
                              disabled={ticket.status === s}
                              className={`text-xs px-3 py-1.5 rounded-full border font-medium transition-colors ${ticket.status === s ? statusColor[s] + " cursor-default" : "border-border text-muted-foreground hover:border-primary hover:text-primary"}`}
                            >
                              {s.replace("_", " ")}
                            </button>
                          ))}
                        </div>
                      </div>
                    )}
                  </div>
                );
              })}
            </div>
          )}

          {/* Partner Queries Tab */}
          {tab === "queries" && (
            <div className="space-y-3">
              {queries.length === 0 ? (
                <p className="text-center text-muted-foreground py-12">No partner queries yet.</p>
              ) : queries.map(q => {
                const isExpanded = expandedId === q.id;
                return (
                  <div key={q.id} className="bg-card rounded-xl border border-border overflow-hidden">
                    <button onClick={() => setExpandedId(isExpanded ? null : q.id)} className="w-full p-4 flex items-center justify-between text-left hover:bg-secondary/20 transition-colors">
                      <div className="min-w-0">
                        <p className="font-semibold text-foreground truncate">{q.subject}</p>
                        <p className="text-xs text-muted-foreground">{q.query_type} • {new Date(q.created_at).toLocaleDateString()}</p>
                      </div>
                      <div className="flex items-center gap-2 shrink-0">
                        <span className={`text-xs px-2 py-1 rounded-full border font-medium ${statusColor[q.status] || ""}`}>
                          {q.status}
                        </span>
                        {isExpanded ? <ChevronUp className="h-4 w-4" /> : <ChevronDown className="h-4 w-4" />}
                      </div>
                    </button>
                    {isExpanded && (
                      <div className="border-t border-border p-4 space-y-3">
                        <div className="text-sm">
                          <span className="text-muted-foreground">Description:</span>
                          <p className="font-medium text-foreground mt-1">{q.description}</p>
                        </div>
                        <div className="flex flex-wrap items-center gap-2 pt-2 border-t border-border">
                          <span className="text-sm font-medium text-foreground">Update Status:</span>
                          {queryStatusOptions.map(s => (
                            <button
                              key={s}
                              onClick={() => updateQueryStatus(q.id, s)}
                              disabled={q.status === s}
                              className={`text-xs px-3 py-1.5 rounded-full border font-medium transition-colors ${q.status === s ? statusColor[s] + " cursor-default" : "border-border text-muted-foreground hover:border-primary hover:text-primary"}`}
                            >
                              {s.replace("_", " ")}
                            </button>
                          ))}
                        </div>
                      </div>
                    )}
                  </div>
                );
              })}
            </div>
          )}
        </div>
      </section>
    </div>
  );
};

export default AdminDashboard;
