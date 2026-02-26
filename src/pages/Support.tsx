import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import { TicketCheck, MessageSquare, AlertTriangle, HelpCircle, Send, CheckCircle2 } from "lucide-react";
import { motion } from "framer-motion";
import { useState } from "react";
import { supabase } from "@/integrations/supabase/client";
import { useToast } from "@/hooks/use-toast";

const ticketTypes = [
  { value: "complaint", label: "Complaint", icon: AlertTriangle, desc: "Report an issue with your order or service" },
  { value: "feedback", label: "Feedback", icon: MessageSquare, desc: "Share your experience with us" },
  { value: "query", label: "General Query", icon: HelpCircle, desc: "Ask us anything about CollegeCart" },
];

const Support = () => {
  const { toast } = useToast();
  const [submitted, setSubmitted] = useState(false);
  const [submitting, setSubmitting] = useState(false);
  const [form, setForm] = useState({
    name: "",
    email: "",
    phone: "",
    subject: "",
    description: "",
    ticket_type: "query",
  });

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>) => {
    setForm({ ...form, [e.target.name]: e.target.value });
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();

    if (!form.name.trim() || !form.subject.trim() || !form.description.trim()) {
      toast({ title: "Please fill all required fields", variant: "destructive" });
      return;
    }

    if (form.name.length > 100 || form.email.length > 255 || form.phone.length > 15 || form.subject.length > 200 || form.description.length > 1000) {
      toast({ title: "Input too long", description: "Please shorten your inputs.", variant: "destructive" });
      return;
    }

    setSubmitting(true);

    try {
      const { error } = await supabase.from("support_tickets").insert({
        name: form.name.trim(),
        email: form.email.trim() || null,
        phone: form.phone.trim() || null,
        subject: form.subject.trim(),
        description: form.description.trim(),
        ticket_type: form.ticket_type,
      });

      if (error) throw error;

      setSubmitted(true);
    } catch {
      toast({ title: "Something went wrong", description: "Please try again or contact us directly.", variant: "destructive" });
    } finally {
      setSubmitting(false);
    }
  };

  const inputClass = "w-full px-4 py-3 rounded-lg border border-border bg-background text-foreground placeholder:text-muted-foreground focus:outline-none focus:ring-2 focus:ring-primary/50 transition-colors";

  return (
    <div className="min-h-screen bg-background font-body">
      <Navbar />

      {/* Hero */}
      <section className="py-16 md:py-24" style={{ background: "var(--hero-gradient)" }}>
        <div className="container mx-auto px-4 text-center">
          <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }}>
            <TicketCheck className="h-12 w-12 text-primary mx-auto mb-4" />
            <h1 className="text-4xl md:text-5xl font-heading font-bold text-foreground mb-4">
              Support & <span className="text-primary">Help Center</span>
            </h1>
            <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
              Have an issue, feedback, or question? Raise a ticket and our team will get back to you shortly.
            </p>
          </motion.div>
        </div>
      </section>

      {/* Ticket Types */}
      <section className="py-12">
        <div className="container mx-auto px-4">
          <div className="grid sm:grid-cols-3 gap-6 max-w-3xl mx-auto">
            {ticketTypes.map((t, i) => (
              <motion.div
                key={t.value}
                className={`rounded-xl p-5 text-center border cursor-pointer transition-all ${form.ticket_type === t.value ? "bg-primary/10 border-primary shadow-md" : "bg-card border-border hover:border-primary/40"}`}
                onClick={() => setForm({ ...form, ticket_type: t.value })}
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: i * 0.1 }}
              >
                <t.icon className={`h-8 w-8 mx-auto mb-3 ${form.ticket_type === t.value ? "text-primary" : "text-muted-foreground"}`} />
                <h3 className="font-semibold text-foreground mb-1">{t.label}</h3>
                <p className="text-xs text-muted-foreground">{t.desc}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Form or Success */}
      <section className="py-12 md:py-16 bg-secondary/30">
        <div className="container mx-auto px-4 max-w-2xl">
          {submitted ? (
            <motion.div
              className="bg-card rounded-2xl p-10 shadow-md border border-border text-center"
              initial={{ opacity: 0, scale: 0.95 }}
              animate={{ opacity: 1, scale: 1 }}
            >
              <CheckCircle2 className="h-16 w-16 text-primary mx-auto mb-4" />
              <h2 className="text-2xl font-heading font-bold text-foreground mb-3">Ticket Submitted!</h2>
              <p className="text-muted-foreground mb-6">
                Your ticket has been received successfully. Our team will review it and contact you soon.
              </p>
              <button
                onClick={() => { setSubmitted(false); setForm({ name: "", email: "", phone: "", subject: "", description: "", ticket_type: "query" }); }}
                className="px-6 py-3 bg-primary text-primary-foreground rounded-full font-semibold hover:bg-accent transition-colors"
              >
                Submit Another Ticket
              </button>
            </motion.div>
          ) : (
            <motion.div initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }}>
              <h2 className="text-3xl font-heading font-bold text-center text-foreground mb-3">
                Raise a Ticket
              </h2>
              <p className="text-center text-muted-foreground mb-8">
                Fill in your details and describe your issue. We'll get back to you as soon as possible.
              </p>

              <form onSubmit={handleSubmit} className="bg-card rounded-2xl p-6 md:p-10 shadow-md border border-border space-y-5">
                <div className="grid sm:grid-cols-2 gap-5">
                  <div>
                    <label className="block text-sm font-medium text-foreground mb-1">Name <span className="text-destructive">*</span></label>
                    <input type="text" name="name" value={form.name} onChange={handleChange} required maxLength={100} placeholder="Your name" className={inputClass} />
                  </div>
                  <div>
                    <label className="block text-sm font-medium text-foreground mb-1">Phone</label>
                    <input type="tel" name="phone" value={form.phone} onChange={handleChange} maxLength={15} placeholder="+91 XXXXXXXXXX" className={inputClass} />
                  </div>
                </div>

                <div>
                  <label className="block text-sm font-medium text-foreground mb-1">Email</label>
                  <input type="email" name="email" value={form.email} onChange={handleChange} maxLength={255} placeholder="your@email.com" className={inputClass} />
                </div>

                <div>
                  <label className="block text-sm font-medium text-foreground mb-1">Subject <span className="text-destructive">*</span></label>
                  <input type="text" name="subject" value={form.subject} onChange={handleChange} required maxLength={200} placeholder="Brief summary of your issue" className={inputClass} />
                </div>

                <div>
                  <label className="block text-sm font-medium text-foreground mb-1">Description <span className="text-destructive">*</span></label>
                  <textarea name="description" value={form.description} onChange={handleChange} required rows={4} maxLength={1000} placeholder="Describe your issue in detail..." className={`${inputClass} resize-none`} />
                </div>

                <div>
                  <label className="block text-sm font-medium text-foreground mb-1">Ticket Type</label>
                  <select name="ticket_type" value={form.ticket_type} onChange={handleChange} className={inputClass}>
                    {ticketTypes.map(t => <option key={t.value} value={t.value}>{t.label}</option>)}
                  </select>
                </div>

                <button
                  type="submit" disabled={submitting}
                  className="w-full flex items-center justify-center gap-2 px-8 py-4 bg-primary text-primary-foreground rounded-full font-semibold text-lg hover:bg-accent transition-colors shadow-lg disabled:opacity-50"
                >
                  <Send className="h-5 w-5" />
                  {submitting ? "Submitting..." : "Submit Ticket"}
                </button>
              </form>
            </motion.div>
          )}
        </div>
      </section>

      <Footer />
    </div>
  );
};

export default Support;
