import { useState, useEffect, useRef } from "react";
import { useNavigate } from "react-router-dom";
import { motion, AnimatePresence } from "framer-motion";
import { supabase } from "@/integrations/supabase/client";
import { useToast } from "@/hooks/use-toast";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import {
  Clock, CheckCircle2, XCircle, AlertCircle, Send, LogOut, Loader2,
  TicketCheck, User, FileText, Upload, ExternalLink, FilePlus, RefreshCw, Eye,
  HelpCircle, Key, Mail
} from "lucide-react";

const statusConfig: Record<string, { label: string; color: string; icon: any; description: string }> = {
  pending: { label: "Pending", color: "text-yellow-600 bg-yellow-50 border-yellow-200", icon: Clock, description: "Your basic details are saved. Please complete KYC to proceed." },
  under_review: { label: "Under Review", color: "text-blue-600 bg-blue-50 border-blue-200", icon: AlertCircle, description: "Your KYC documents are being reviewed. This takes 24-48 hours." },
  approved: { label: "Approved", color: "text-green-600 bg-green-50 border-green-200", icon: CheckCircle2, description: "Congratulations! Your application has been approved. Welcome to the team!" },
  rejected: { label: "Rejected", color: "text-red-600 bg-red-50 border-red-200", icon: XCircle, description: "Unfortunately your application was not approved. Please contact support for details." },
};

const docRequestStatusColor: Record<string, string> = {
  pending: "bg-yellow-50 text-yellow-700 border-yellow-200",
  submitted: "bg-purple-50 text-purple-700 border-purple-200",
  accepted: "bg-green-50 text-green-700 border-green-200",
  rejected: "bg-red-50 text-red-700 border-red-200",
};

const PartnerDashboard = () => {
  const navigate = useNavigate();
  const { toast } = useToast();
  const [loading, setLoading] = useState(true);
  const [application, setApplication] = useState<any>(null);
  const [queries, setQueries] = useState<any[]>([]);
  const [docRequests, setDocRequests] = useState<any[]>([]);
  const [showQueryForm, setShowQueryForm] = useState(false);
  const [queryForm, setQueryForm] = useState({ subject: "", description: "", query_type: "activation" });
  const [submittingQuery, setSubmittingQuery] = useState(false);

  // Document upload state
  const [uploadingDocId, setUploadingDocId] = useState<string | null>(null);
  const [docFile, setDocFile] = useState<File | null>(null);
  const [docPreview, setDocPreview] = useState<string | null>(null);
  const fileInputRef = useRef<HTMLInputElement>(null);
  const [activeUploadReqId, setActiveUploadReqId] = useState<string | null>(null);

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

      const [qRes, docRes] = await Promise.all([
        (supabase as any)
          .from("partner_queries")
          .select("*")
          .eq("user_id", session.user.id)
          .order("created_at", { ascending: false }),
        (supabase as any)
          .from("document_requests")
          .select("*")
          .eq("partner_user_id", session.user.id)
          .order("created_at", { ascending: false }),
      ]);

      setQueries(qRes.data || []);
      setDocRequests(docRes.data || []);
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

  const handleFileSelect = (reqId: string, file: File) => {
    setDocFile(file);
    setActiveUploadReqId(reqId);
    const reader = new FileReader();
    reader.onloadend = () => setDocPreview(reader.result as string);
    reader.readAsDataURL(file);
  };

  const clearFileSelection = () => {
    setDocFile(null);
    setDocPreview(null);
    setActiveUploadReqId(null);
    if (fileInputRef.current) fileInputRef.current.value = "";
  };

  const submitDocument = async (req: any) => {
    if (!docFile) return;
    setUploadingDocId(req.id);
    try {
      const { data: { session } } = await supabase.auth.getSession();
      const ext = docFile.name.split(".").pop();
      const path = `${session!.user.id}/${req.id}_${Date.now()}.${ext}`;

      const { error: uploadErr } = await supabase.storage
        .from("partner-docs")
        .upload(path, docFile, { upsert: true });
      if (uploadErr) throw uploadErr;

      const { error: updateErr } = await (supabase as any)
        .from("document_requests")
        .update({
          submitted_doc_url: path,
          submitted_at: new Date().toISOString(),
          status: "submitted",
          updated_at: new Date().toISOString(),
        })
        .eq("id", req.id);
      if (updateErr) throw updateErr;

      setDocRequests(prev => prev.map(r => r.id === req.id
        ? { ...r, submitted_doc_url: path, status: "submitted", submitted_at: new Date().toISOString() }
        : r
      ));
      clearFileSelection();
      toast({ title: "Document submitted!", description: "Admin will review it shortly." });
    } catch (err: any) {
      toast({ title: "Upload failed", description: err.message, variant: "destructive" });
    } finally {
      setUploadingDocId(null);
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
  const isApproved = application?.status === "approved";
  const inputClass = "w-full px-4 py-3 rounded-lg border border-border bg-background text-foreground placeholder:text-muted-foreground focus:outline-none focus:ring-2 focus:ring-primary/50 transition-colors";

  const pendingDocRequests = docRequests.filter(r => r.status === "pending" || r.status === "rejected");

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
              <div className="flex-1">
                <h2 className="text-xl font-bold mb-1">Application Status: {status.label}</h2>
                <p className="text-sm opacity-80">{status.description}</p>
                {application?.status === "under_review" && (
                  <p className="text-sm font-medium mt-2">⏱ Estimated review time: 24-48 hours</p>
                )}
              </div>
            </div>
          </motion.div>

          {/* ─── Access Delivery Portal ─── */}
          {isApproved && (
            <motion.div
              className="rounded-2xl p-6 border-2 border-green-300 bg-gradient-to-r from-green-50 to-emerald-50"
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.05 }}
            >
              <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4">
                <div>
                  <h2 className="text-xl font-bold text-green-800 flex items-center gap-2">
                    <CheckCircle2 className="h-6 w-6" />
                    You're Activated!
                  </h2>
                  <p className="text-sm text-green-700 mt-1">
                    Your partner account is live. Open the Delivery Portal to start managing your orders.
                  </p>
                </div>
                <a
                  href="https://collegecart.base44.app/Delivery"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex items-center gap-2 px-6 py-3 bg-green-600 text-white rounded-full font-bold text-sm hover:bg-green-700 transition-colors shadow-lg shadow-green-200 whitespace-nowrap"
                >
                  <ExternalLink className="h-4 w-4" />
                  Access Delivery Portal
                </a>
              </div>
            </motion.div>
          )}

          {/* ─── Clarification Request from Admin ─── */}
          {application?.clarification_requested && (
            <motion.div
              className="rounded-2xl p-6 border-2 border-orange-300 bg-gradient-to-r from-orange-50 to-amber-50"
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.06 }}
            >
              <div className="flex items-start gap-3">
                <HelpCircle className="h-6 w-6 text-orange-600 shrink-0 mt-1" />
                <div className="flex-1">
                  <h2 className="text-xl font-bold text-orange-800 mb-2">Admin Needs Clarification</h2>
                  <div className="bg-white/60 rounded-lg p-4 border border-orange-200">
                    <p className="text-sm text-orange-900 font-medium">{application.clarification_message}</p>
                    <p className="text-xs text-orange-600 mt-2">
                      Requested on {new Date(application.clarification_requested_at).toLocaleDateString()}
                    </p>
                  </div>
                  <p className="text-sm text-orange-700 mt-3">
                    Please contact admin or raise a query below to provide the requested information.
                  </p>
                </div>
              </div>
            </motion.div>
          )}

          {/* ─── Portal Credentials from Admin ─── */}
          {application?.credentials_sent && (
            <motion.div
              className="rounded-2xl p-6 border-2 border-blue-300 bg-gradient-to-r from-blue-50 to-cyan-50"
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.07 }}
            >
              <div className="flex items-start gap-3">
                <Key className="h-6 w-6 text-blue-600 shrink-0 mt-1" />
                <div className="flex-1">
                  <h2 className="text-xl font-bold text-blue-800 mb-2 flex items-center gap-2">
                    <Mail className="h-5 w-5" />
                    Portal Login Credentials
                  </h2>
                  <div className="bg-white/60 rounded-lg p-4 border border-blue-200 space-y-2">
                    <div>
                      <p className="text-xs text-blue-600 font-medium">Username</p>
                      <p className="text-sm text-blue-900 font-semibold">{application.portal_username}</p>
                    </div>
                    <div>
                      <p className="text-xs text-blue-600 font-medium">Password</p>
                      <p className="text-sm text-blue-900 font-semibold">{application.portal_password}</p>
                    </div>
                    <p className="text-xs text-blue-600 mt-3">
                      Sent on {new Date(application.credentials_sent_at).toLocaleDateString()}
                    </p>
                  </div>
                  <p className="text-sm text-blue-700 mt-3">
                    Use these credentials to log in to the delivery portal. Keep them secure!
                  </p>
                </div>
              </div>
            </motion.div>
          )}

          {/* ─── Document Requests from Admin ─── */}
          {docRequests.length > 0 && (
            <motion.div
              className="bg-card rounded-2xl p-6 border border-border shadow-sm"
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.1 }}
            >
              <div className="flex items-center gap-2 mb-4">
                <FilePlus className="h-5 w-5 text-primary" />
                <h3 className="text-lg font-bold text-foreground">Documents Requested by Admin</h3>
                {pendingDocRequests.length > 0 && (
                  <span className="text-xs px-2 py-0.5 rounded-full bg-red-100 text-red-700 border border-red-200 font-medium">
                    {pendingDocRequests.length} action{pendingDocRequests.length > 1 ? "s" : ""} needed
                  </span>
                )}
              </div>

              <div className="space-y-4">
                {docRequests.map((req: any) => (
                  <div key={req.id} className={`rounded-xl border p-4 space-y-3 ${req.status === "pending" || req.status === "rejected" ? "border-orange-300 bg-orange-50/50" : "border-border bg-secondary/10"}`}>
                    <div className="flex items-start justify-between gap-2">
                      <div>
                        <p className="font-semibold text-foreground flex items-center gap-1.5">
                          <FileText className="h-4 w-4 text-primary shrink-0" />
                          {req.request_title}
                        </p>
                        <p className="text-sm text-muted-foreground mt-1">{req.request_description}</p>
                        <p className="text-xs text-muted-foreground mt-1">Requested: {new Date(req.created_at).toLocaleDateString()}</p>
                      </div>
                      <span className={`text-xs px-2 py-0.5 rounded-full border font-medium shrink-0 ${docRequestStatusColor[req.status] || ""}`}>
                        {req.status === "submitted" ? "Under Review" : req.status.charAt(0).toUpperCase() + req.status.slice(1)}
                      </span>
                    </div>

                    {/* Resubmit note */}
                    {req.status === "rejected" && (
                      <div className="flex items-center gap-2 p-2 bg-red-50 rounded-lg border border-red-200">
                        <RefreshCw className="h-4 w-4 text-red-600 shrink-0" />
                        <p className="text-xs text-red-700 font-medium">Admin has asked you to resubmit this document. Please upload a new file below.</p>
                      </div>
                    )}

                    {/* Upload area — visible when pending or rejected */}
                    {(req.status === "pending" || req.status === "rejected") && (
                      <div className="space-y-2">
                        {activeUploadReqId !== req.id ? (
                          <button
                            onClick={() => {
                              setActiveUploadReqId(req.id);
                              setDocFile(null);
                              setDocPreview(null);
                            }}
                            className="flex items-center gap-2 w-full px-4 py-3 border-2 border-dashed border-primary/40 rounded-xl text-sm text-primary font-medium hover:border-primary hover:bg-primary/5 transition-colors"
                          >
                            <Upload className="h-4 w-4" />
                            Click to upload {req.request_title}
                          </button>
                        ) : (
                          <AnimatePresence>
                            <motion.div
                              initial={{ opacity: 0 }}
                              animate={{ opacity: 1 }}
                              className="space-y-3"
                            >
                              <input
                                ref={fileInputRef}
                                type="file"
                                accept="image/*,application/pdf"
                                className="hidden"
                                id={`file-input-${req.id}`}
                                onChange={e => {
                                  const f = e.target.files?.[0];
                                  if (f) handleFileSelect(req.id, f);
                                }}
                              />
                              {!docFile || activeUploadReqId !== req.id ? (
                                <label
                                  htmlFor={`file-input-${req.id}`}
                                  className="flex items-center gap-2 w-full px-4 py-3 border-2 border-dashed border-primary/40 rounded-xl text-sm text-primary font-medium hover:border-primary hover:bg-primary/5 transition-colors cursor-pointer"
                                >
                                  <Upload className="h-4 w-4" />
                                  Select file (image or PDF)
                                </label>
                              ) : (
                                <div className="space-y-3">
                                  {docPreview && docFile.type.startsWith("image/") && (
                                    <img src={docPreview} alt="Preview" className="rounded-lg border border-border w-full max-h-48 object-contain bg-secondary/30" />
                                  )}
                                  {docFile && !docFile.type.startsWith("image/") && (
                                    <div className="flex items-center gap-2 p-3 bg-secondary/20 rounded-lg border border-border">
                                      <FileText className="h-5 w-5 text-primary" />
                                      <span className="text-sm text-foreground font-medium">{docFile.name}</span>
                                    </div>
                                  )}
                                  <div className="flex gap-2">
                                    <button
                                      onClick={() => submitDocument(req)}
                                      disabled={uploadingDocId === req.id}
                                      className="flex items-center gap-2 px-5 py-2 bg-primary text-primary-foreground rounded-full text-sm font-semibold hover:bg-accent transition-colors disabled:opacity-50"
                                    >
                                      {uploadingDocId === req.id ? <Loader2 className="h-4 w-4 animate-spin" /> : <Send className="h-4 w-4" />}
                                      {uploadingDocId === req.id ? "Uploading..." : "Submit Document"}
                                    </button>
                                    <button
                                      onClick={clearFileSelection}
                                      className="px-4 py-2 border border-border rounded-full text-sm text-muted-foreground hover:bg-secondary transition-colors"
                                    >
                                      Cancel
                                    </button>
                                  </div>
                                </div>
                              )}
                            </motion.div>
                          </AnimatePresence>
                        )}
                      </div>
                    )}

                    {/* Already submitted */}
                    {req.status === "submitted" && (
                      <div className="flex items-center gap-2 text-xs text-purple-700">
                        <Eye className="h-3.5 w-3.5" />
                        Document submitted on {new Date(req.submitted_at).toLocaleDateString()} — awaiting admin review
                      </div>
                    )}

                    {/* Accepted */}
                    {req.status === "accepted" && (
                      <div className="flex items-center gap-2 text-xs text-green-700">
                        <CheckCircle2 className="h-3.5 w-3.5" />
                        Document accepted by admin ✓
                      </div>
                    )}
                  </div>
                ))}
              </div>
            </motion.div>
          )}

          {/* Application Details */}
          <motion.div
            className="bg-card rounded-2xl p-6 border border-border shadow-sm"
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.15 }}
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
