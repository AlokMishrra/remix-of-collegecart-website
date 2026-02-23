import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import { motion } from "framer-motion";

const ExchangeReturns = () => {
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
            Exchange & Returns <span className="text-primary">Policy</span>
          </motion.h1>
          <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
            Your satisfaction matters to us. Here's how our exchange and return policy works.
          </p>
        </div>
      </section>

      <section className="py-16 md:py-20">
        <div className="container mx-auto px-4 max-w-3xl">
          <div className="bg-card rounded-2xl p-6 md:p-10 shadow-sm border border-border space-y-8 text-foreground">
            <div>
              <h2 className="text-xl font-heading font-bold mb-3">1. Eligibility for Returns</h2>
              <p className="text-muted-foreground leading-relaxed">
                Items can be returned within <strong className="text-foreground">24 hours</strong> of delivery if they are damaged, defective, or incorrect. Perishable items like food and snacks are non-returnable unless delivered in a damaged or spoiled condition.
              </p>
            </div>
            <div>
              <h2 className="text-xl font-heading font-bold mb-3">2. Exchange Policy</h2>
              <p className="text-muted-foreground leading-relaxed">
                We offer exchanges for incorrect or defective products. To request an exchange, contact us within <strong className="text-foreground">24 hours</strong> of delivery with your order details and a photo of the item. We will arrange a replacement as soon as possible.
              </p>
            </div>
            <div>
              <h2 className="text-xl font-heading font-bold mb-3">3. How to Request a Return or Exchange</h2>
              <ul className="list-disc list-inside text-muted-foreground space-y-2">
                <li>Contact us at <a href="mailto:contact@collegecarts.in" className="text-primary font-medium hover:underline">contact@collegecarts.in</a></li>
                <li>Or call us at <a href="tel:+91724831650" className="text-primary font-medium hover:underline">+91 724831650</a></li>
                <li>Provide your order ID, item details, and reason for return/exchange</li>
                <li>Attach a photo if the item is damaged or defective</li>
              </ul>
            </div>
            <div>
              <h2 className="text-xl font-heading font-bold mb-3">4. Refund Process</h2>
              <p className="text-muted-foreground leading-relaxed">
                Approved refunds will be processed within <strong className="text-foreground">3-5 business days</strong> via the original payment method. Cash-on-delivery refunds will be credited as CollegeCart wallet balance.
              </p>
            </div>
            <div>
              <h2 className="text-xl font-heading font-bold mb-3">5. Non-Returnable Items</h2>
              <ul className="list-disc list-inside text-muted-foreground space-y-2">
                <li>Opened or consumed food items</li>
                <li>Personal hygiene products</li>
                <li>Items marked as non-returnable at the time of purchase</li>
              </ul>
            </div>
            <div className="pt-4 border-t border-border">
              <p className="text-sm text-muted-foreground">
                For any queries, reach out to <a href="mailto:contact@collegecarts.in" className="text-primary hover:underline">contact@collegecarts.in</a> or call <a href="tel:+91724831650" className="text-primary hover:underline">+91 724831650</a>.
              </p>
            </div>
          </div>
        </div>
      </section>

      <Footer />
    </div>
  );
};

export default ExchangeReturns;
