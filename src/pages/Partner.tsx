import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import { Truck, DollarSign, Clock, Users, Send, CheckCircle2 } from "lucide-react";
import { motion } from "framer-motion";
import { useState } from "react";
import { useToast } from "@/hooks/use-toast";
import { supabase } from "@/integrations/supabase/client";

const benefits = [
  { icon: DollarSign, title: "Earn on Your Schedule", desc: "Flexible hours — deliver when it suits you and earn competitive pay." },
  { icon: Truck, title: "Easy Deliveries", desc: "Short hostel-to-hostel deliveries within the campus. No long routes." },
  { icon: Clock, title: "Quick Onboarding", desc: "Sign up, get verified, and start delivering within 24 hours." },
  { icon: Users, title: "Join the Community", desc: "Be part of a growing network of student delivery partners." },
];

const Partner = () => {
  const { toast } = useToast();
  const [form, setForm] = useState({
    fullName: "",
    phone: "",
    email: "",
    college: "",
    year: "",
    vehicleType: "",
    city: "",
    message: "",
  });
  const [submitting, setSubmitting] = useState(false);

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>) => {
    setForm({ ...form, [e.target.name]: e.target.value });
  };

  const [submitted, setSubmitted] = useState(false);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();

    if (!form.fullName.trim() || !form.phone.trim() || !form.college.trim()) {
      toast({ title: "Please fill all required fields", variant: "destructive" });
      return;
    }

    if (form.fullName.length > 100 || form.phone.length > 15 || form.email.length > 255 || form.college.length > 150 || form.message.length > 500) {
      toast({ title: "Input too long", description: "Please shorten your inputs.", variant: "destructive" });
      return;
    }

    setSubmitting(true);

    try {
      // Save to database
      await supabase.from("partner_applications").insert({
        full_name: form.fullName.trim(),
        phone: form.phone.trim(),
        email: form.email.trim() || null,
        college: form.college.trim(),
        year_of_study: form.year || null,
        vehicle_type: form.vehicleType || null,
        city: form.city.trim() || null,
        message: form.message.trim() || null,
      });

      // Also send via WhatsApp
      const text = `🚀 *New Partner Application - CollegeCart*%0A%0A👤 *Name:* ${encodeURIComponent(form.fullName.trim())}%0A📞 *Phone:* ${encodeURIComponent(form.phone.trim())}%0A📧 *Email:* ${encodeURIComponent(form.email.trim() || "N/A")}%0A🏫 *College:* ${encodeURIComponent(form.college.trim())}%0A📅 *Year:* ${encodeURIComponent(form.year || "N/A")}%0A🛵 *Vehicle:* ${encodeURIComponent(form.vehicleType || "N/A")}%0A🌆 *City:* ${encodeURIComponent(form.city.trim() || "N/A")}%0A💬 *Message:* ${encodeURIComponent(form.message.trim() || "N/A")}%0A%0A⏳ *Status:* PENDING`;
      const whatsappUrl = `https://wa.me/91724831650?text=${text}`;
      window.open(whatsappUrl, "_blank");

      setSubmitted(true);
      setForm({ fullName: "", phone: "", email: "", college: "", year: "", vehicleType: "", city: "", message: "" });
    } catch {
      toast({ title: "Something went wrong", description: "Please try again.", variant: "destructive" });
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <div className="min-h-screen bg-background font-body">
      <Navbar />

      {/* Hero */}
      <section className="py-16 md:py-24" style={{ background: "var(--hero-gradient)" }}>
        <div className="container mx-auto px-4 text-center">
          <motion.h1
            className="text-4xl md:text-5xl lg:text-6xl font-heading font-bold text-foreground mb-6"
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
          >
            Become a <span className="text-primary">CollegeCart Partner</span>
          </motion.h1>
          <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
            Join our delivery fleet and earn money while helping fellow students get what they need, delivered fast. Fill the form below and we'll get back to you!
          </p>
        </div>
      </section>

      {/* Benefits */}
      <section className="py-16 md:py-20">
        <div className="container mx-auto px-4">
          <h2 className="text-3xl md:text-4xl font-heading font-bold text-center text-foreground mb-12">
            Why Partner With Us?
          </h2>
          <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-8">
            {benefits.map((b, i) => (
              <motion.div
                key={b.title}
                className="bg-card rounded-xl p-6 text-center shadow-sm border border-border"
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: i * 0.1 }}
              >
                <div className="w-14 h-14 mx-auto mb-4 rounded-full bg-secondary flex items-center justify-center">
                  <b.icon className="h-7 w-7 text-primary" />
                </div>
                <h3 className="font-body font-semibold text-foreground mb-2">{b.title}</h3>
                <p className="text-sm text-muted-foreground leading-relaxed">{b.desc}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Partner Application Form */}
      <section className="py-16 md:py-20 bg-secondary/30">
        <div className="container mx-auto px-4 max-w-2xl">
          {submitted ? (
            <motion.div
              className="bg-card rounded-2xl p-10 shadow-md border border-border text-center"
              initial={{ opacity: 0, scale: 0.95 }}
              animate={{ opacity: 1, scale: 1 }}
            >
              <CheckCircle2 className="h-16 w-16 text-primary mx-auto mb-4" />
              <h2 className="text-2xl font-heading font-bold text-foreground mb-3">Application Submitted!</h2>
              <p className="text-muted-foreground mb-2">
                Your application has been received and is marked as <strong className="text-primary">Pending</strong>.
              </p>
              <p className="text-muted-foreground mb-6">
                Our team will review your application and contact you soon. You were also redirected to WhatsApp to confirm.
              </p>
              <button
                onClick={() => { setSubmitted(false); setForm({ fullName: "", phone: "", email: "", college: "", year: "", vehicleType: "", city: "", message: "" }); }}
                className="px-6 py-3 bg-primary text-primary-foreground rounded-full font-semibold hover:bg-accent transition-colors"
              >
                Submit Another Application
              </button>
            </motion.div>
          ) : (
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
          >
            <h2 className="text-3xl md:text-4xl font-heading font-bold text-center text-foreground mb-3">
              Apply to Be a Partner
            </h2>
            <p className="text-center text-muted-foreground mb-10">
              Fill in your details below. Your application will be saved and sent to us via WhatsApp, marked as <strong className="text-primary">Pending</strong> for review.
            </p>

            <form onSubmit={handleSubmit} className="bg-card rounded-2xl p-6 md:p-10 shadow-md border border-border space-y-5">
              <div>
                <label className="block text-sm font-medium text-foreground mb-1">Full Name <span className="text-destructive">*</span></label>
                <input type="text" name="fullName" value={form.fullName} onChange={handleChange} required maxLength={100} placeholder="Your full name" className="w-full px-4 py-3 rounded-lg border border-border bg-background text-foreground placeholder:text-muted-foreground focus:outline-none focus:ring-2 focus:ring-primary/50 transition-colors" />
              </div>
              <div>
                <label className="block text-sm font-medium text-foreground mb-1">Phone Number <span className="text-destructive">*</span></label>
                <input type="tel" name="phone" value={form.phone} onChange={handleChange} required maxLength={15} placeholder="+91 XXXXXXXXXX" className="w-full px-4 py-3 rounded-lg border border-border bg-background text-foreground placeholder:text-muted-foreground focus:outline-none focus:ring-2 focus:ring-primary/50 transition-colors" />
              </div>
              <div>
                <label className="block text-sm font-medium text-foreground mb-1">Email (Optional)</label>
                <input type="email" name="email" value={form.email} onChange={handleChange} maxLength={255} placeholder="your@email.com" className="w-full px-4 py-3 rounded-lg border border-border bg-background text-foreground placeholder:text-muted-foreground focus:outline-none focus:ring-2 focus:ring-primary/50 transition-colors" />
              </div>
              <div className="grid sm:grid-cols-2 gap-5">
                <div>
                  <label className="block text-sm font-medium text-foreground mb-1">College / University <span className="text-destructive">*</span></label>
                  <input type="text" name="college" value={form.college} onChange={handleChange} required maxLength={150} placeholder="e.g. Quantum University" className="w-full px-4 py-3 rounded-lg border border-border bg-background text-foreground placeholder:text-muted-foreground focus:outline-none focus:ring-2 focus:ring-primary/50 transition-colors" />
                </div>
                <div>
                  <label className="block text-sm font-medium text-foreground mb-1">Year of Study</label>
                  <select name="year" value={form.year} onChange={handleChange} className="w-full px-4 py-3 rounded-lg border border-border bg-background text-foreground focus:outline-none focus:ring-2 focus:ring-primary/50 transition-colors">
                    <option value="">Select Year</option>
                    <option value="1st Year">1st Year</option>
                    <option value="2nd Year">2nd Year</option>
                    <option value="3rd Year">3rd Year</option>
                    <option value="4th Year">4th Year</option>
                    <option value="5th Year">5th Year</option>
                  </select>
                </div>
              </div>
              <div className="grid sm:grid-cols-2 gap-5">
                <div>
                  <label className="block text-sm font-medium text-foreground mb-1">Vehicle Type</label>
                  <select name="vehicleType" value={form.vehicleType} onChange={handleChange} className="w-full px-4 py-3 rounded-lg border border-border bg-background text-foreground focus:outline-none focus:ring-2 focus:ring-primary/50 transition-colors">
                    <option value="">Select Vehicle</option>
                    <option value="Bicycle">Bicycle</option>
                    <option value="Scooty/Bike">Scooty / Bike</option>
                    <option value="On Foot">On Foot</option>
                    <option value="Other">Other</option>
                  </select>
                </div>
                <div>
                  <label className="block text-sm font-medium text-foreground mb-1">City</label>
                  <input type="text" name="city" value={form.city} onChange={handleChange} maxLength={100} placeholder="e.g. Roorkee" className="w-full px-4 py-3 rounded-lg border border-border bg-background text-foreground placeholder:text-muted-foreground focus:outline-none focus:ring-2 focus:ring-primary/50 transition-colors" />
                </div>
              </div>
              <div>
                <label className="block text-sm font-medium text-foreground mb-1">Why do you want to join? (Optional)</label>
                <textarea name="message" value={form.message} onChange={handleChange} rows={3} maxLength={500} placeholder="Tell us about yourself..." className="w-full px-4 py-3 rounded-lg border border-border bg-background text-foreground placeholder:text-muted-foreground focus:outline-none focus:ring-2 focus:ring-primary/50 transition-colors resize-none" />
              </div>

              <button type="submit" disabled={submitting} className="w-full flex items-center justify-center gap-2 px-8 py-4 bg-primary text-primary-foreground rounded-full font-semibold text-lg hover:bg-accent transition-colors shadow-lg disabled:opacity-50">
                <Send className="h-5 w-5" />
                {submitting ? "Submitting..." : "Submit Application via WhatsApp"}
              </button>

              <p className="text-xs text-muted-foreground text-center">
                By submitting, your details will be saved and sent to our WhatsApp for review. Status: <span className="text-primary font-semibold">Pending</span>
              </p>
            </form>
          </motion.div>
          )}
        </div>
      </section>

      <Footer />
    </div>
  );
};

export default Partner;
