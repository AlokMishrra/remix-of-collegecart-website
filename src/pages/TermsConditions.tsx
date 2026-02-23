import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import { motion } from "framer-motion";

const TermsConditions = () => {
  return (
    <div className="min-h-screen bg-background font-body">
      <Navbar />

      <section className="py-16 md:py-24" style={{ background: "var(--hero-gradient)" }}>
        <div className="container mx-auto px-4 text-center">
          <motion.h1
            className="text-4xl md:text-5xl font-heading font-bold text-foreground mb-4"
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
          >
            Terms & <span className="text-primary">Conditions</span>
          </motion.h1>
          <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
            Please read these terms carefully before using CollegeCart services.
          </p>
        </div>
      </section>

      <section className="py-16 md:py-20">
        <div className="container mx-auto px-4 max-w-3xl">
          <div className="bg-card rounded-2xl p-6 md:p-10 shadow-sm border border-border space-y-8 text-foreground">
            <div>
              <h2 className="text-xl font-heading font-bold mb-3">1. Acceptance of Terms</h2>
              <p className="text-muted-foreground leading-relaxed">
                By accessing and using CollegeCart, you agree to be bound by these Terms & Conditions. If you do not agree with any part, please do not use our services.
              </p>
            </div>
            <div>
              <h2 className="text-xl font-heading font-bold mb-3">2. Services</h2>
              <p className="text-muted-foreground leading-relaxed">
                CollegeCart provides hostel-based instant delivery services for students, including snacks, groceries, and everyday essentials. Delivery is currently available at select colleges and is expanding rapidly.
              </p>
            </div>
            <div>
              <h2 className="text-xl font-heading font-bold mb-3">3. User Accounts</h2>
              <p className="text-muted-foreground leading-relaxed">
                You are responsible for maintaining the confidentiality of your account information. You must provide accurate and complete information during registration. CollegeCart reserves the right to suspend or terminate accounts that violate these terms.
              </p>
            </div>
            <div>
              <h2 className="text-xl font-heading font-bold mb-3">4. Orders & Payments</h2>
              <ul className="list-disc list-inside text-muted-foreground space-y-2">
                <li>All orders are subject to availability</li>
                <li>Prices may vary and are subject to change without notice</li>
                <li>We accept Cash, Razorpay, and PhonePe payments</li>
                <li>Orders once placed cannot be cancelled after the delivery partner has picked them up</li>
              </ul>
            </div>
            <div>
              <h2 className="text-xl font-heading font-bold mb-3">5. Delivery</h2>
              <p className="text-muted-foreground leading-relaxed">
                Delivery times are estimated and may vary based on demand, weather, and other factors. CollegeCart is not liable for delays beyond our reasonable control.
              </p>
            </div>
            <div>
              <h2 className="text-xl font-heading font-bold mb-3">6. Partner Responsibilities</h2>
              <p className="text-muted-foreground leading-relaxed">
                Delivery partners must follow all campus rules, deliver orders promptly, and maintain professional conduct. Violation of these standards may result in removal from the platform.
              </p>
            </div>
            <div>
              <h2 className="text-xl font-heading font-bold mb-3">7. Limitation of Liability</h2>
              <p className="text-muted-foreground leading-relaxed">
                CollegeCart shall not be liable for any indirect, incidental, or consequential damages arising from the use of our services. Our total liability is limited to the value of the order in question.
              </p>
            </div>
            <div>
              <h2 className="text-xl font-heading font-bold mb-3">8. Contact</h2>
              <p className="text-muted-foreground leading-relaxed">
                For questions about these terms, contact us at{" "}
                <a href="mailto:contact@collegecarts.in" className="text-primary hover:underline">contact@collegecarts.in</a> or call{" "}
                <a href="tel:+91724831650" className="text-primary hover:underline">+91 724831650</a>.
              </p>
            </div>
            <div className="pt-4 border-t border-border">
              <p className="text-sm text-muted-foreground">Last updated: February 2026</p>
            </div>
          </div>
        </div>
      </section>

      <Footer />
    </div>
  );
};

export default TermsConditions;
