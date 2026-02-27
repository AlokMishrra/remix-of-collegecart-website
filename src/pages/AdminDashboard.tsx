import { useState, useEffect } from "react";
import { useNavigate } from "react-router-dom";
import { supabase } from "@/integrations/supabase/client";
import { useToast } from "@/hooks/use-toast";
import { motion } from "framer-motion";
import {
  Shield, LogOut, Users, TicketCheck, MessageSquare, Loader2,
  CheckCircle2, XCircle, Clock, AlertCircle, Eye, ChevronDown, ChevronUp, FileText, Download
} from "lucide-react";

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

  useEffect(() => {
    const checkAdmin = async () => {
      const { data: { session } } = await supabase.auth.getSession();
      if (!session) { navigate("/admin"); return; }

      const { data: roleData } = await supabase
        .from("user_roles" as any)
        .select("role")
        .eq("user_id", session.user.id)
        .eq("role", "admin")
        .maybeSingle();

      if (!roleData) { navigate("/admin"); return; }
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
    }
  };

  const handleLogout = async () => {
    await supabase.auth.signOut();
    navigate("/admin");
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
            <h1 className="text-lg font-heading font-bold text-foreground">Admin Panel</h1>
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
                        <span className={`text-xs px-2 py-1 rounded-full border font-medium ${statusColor[app.status] || ""}`}>
                          {app.status}
                        </span>
                        {isExpanded ? <ChevronUp className="h-4 w-4 text-muted-foreground" /> : <ChevronDown className="h-4 w-4 text-muted-foreground" />}
                      </div>
                    </button>

                    {isExpanded && (
                      <div className="border-t border-border p-4 space-y-4">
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
