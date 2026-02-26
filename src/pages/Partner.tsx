import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import { Truck, DollarSign, Clock, Users, ArrowRight } from "lucide-react";
import { motion } from "framer-motion";
import { Link } from "react-router-dom";

const benefits = [
  { icon: DollarSign, title: "Earn on Your Schedule", desc: "Flexible hours — deliver when it suits you and earn competitive pay." },
  { icon: Truck, title: "Easy Deliveries", desc: "Short hostel-to-hostel deliveries within the campus. No long routes." },
  { icon: Clock, title: "Quick Onboarding", desc: "Sign up, get verified, and start delivering within 24 hours." },
  { icon: Users, title: "Join the Community", desc: "Be part of a growing network of student delivery partners." },
];

const Partner = () => {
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
          <p className="text-lg text-muted-foreground max-w-2xl mx-auto mb-8">
            Join our delivery fleet and earn money while helping fellow students get what they need, delivered fast.
          </p>
          <Link
            to="/partner/auth"
            className="inline-flex items-center gap-2 px-8 py-4 bg-primary text-primary-foreground rounded-full font-semibold text-lg hover:bg-accent transition-colors shadow-lg"
          >
            Apply Now <ArrowRight className="h-5 w-5" />
          </Link>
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

      {/* How it works */}
      <section className="py-16 md:py-20 bg-secondary/30">
        <div className="container mx-auto px-4 text-center">
          <h2 className="text-3xl md:text-4xl font-heading font-bold text-foreground mb-12">
            How It Works
          </h2>
          <div className="grid sm:grid-cols-3 gap-8 max-w-3xl mx-auto">
            {[
              { step: "1", title: "Create Account & Fill Details", desc: "Sign up and provide your basic information." },
              { step: "2", title: "Submit KYC Documents", desc: "Upload your Aadhaar & PAN for verification." },
              { step: "3", title: "Get Approved & Start Earning", desc: "Our team reviews in 24-48 hours. Once approved, start delivering!" },
            ].map((s, i) => (
              <motion.div key={s.step} initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ delay: i * 0.15 }}>
                <div className="w-12 h-12 mx-auto mb-4 rounded-full bg-primary text-primary-foreground flex items-center justify-center text-xl font-bold">{s.step}</div>
                <h3 className="font-semibold text-foreground mb-2">{s.title}</h3>
                <p className="text-sm text-muted-foreground">{s.desc}</p>
              </motion.div>
            ))}
          </div>
          <Link
            to="/partner/auth"
            className="inline-flex items-center gap-2 mt-10 px-8 py-4 bg-primary text-primary-foreground rounded-full font-semibold text-lg hover:bg-accent transition-colors shadow-lg"
          >
            Start Your Application <ArrowRight className="h-5 w-5" />
          </Link>
        </div>
      </section>

      <Footer />
    </div>
  );
};

export default Partner;
