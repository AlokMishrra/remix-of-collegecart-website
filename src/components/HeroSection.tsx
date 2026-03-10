import { Download, Heart } from "lucide-react";
import { motion } from "framer-motion";
import heroImage from "@/assets/hero-delivery.png";

const HeroSection = () => {
  return (
    <section className="relative overflow-hidden" style={{ background: "var(--hero-gradient)" }}>
      <div className="container mx-auto px-4 py-16 md:py-20">
        <div className="grid md:grid-cols-2 gap-8 items-center">
          <motion.div
            className="space-y-6"
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
          >
            <h1 className="text-4xl md:text-5xl lg:text-6xl font-heading font-bold text-foreground leading-tight">
              <span className="sr-only">CollegeCart - College Cart - College Carts - CollegeCarts</span>
              Simplifying Hostel Life,{" "}
              <span className="text-primary">Delivering Everything You Need</span>
            </h1>
            <p className="text-base md:text-lg text-muted-foreground max-w-lg leading-relaxed">
              <strong className="text-foreground">CollegeCart</strong> (College Cart, College Carts, CollegeCarts) is your hostel-based instant delivery app for <strong className="text-foreground">students</strong>. Delivering everything from snacks, groceries to everyday essentials right to your hostel room at <strong className="text-foreground">Quantum University, Roorkee</strong>, fast and reliable.
            </p>
            <div className="flex flex-wrap gap-4">
              <a href="https://collegecart.base44.app/" target="_blank" rel="noopener noreferrer" className="inline-flex items-center gap-2 px-6 py-3 bg-primary text-primary-foreground rounded-full font-semibold text-sm hover:bg-accent transition-colors shadow-lg">
                <Download className="h-4 w-4" />
                Order Now
              </a>
              <a href="/partner" className="inline-flex items-center gap-2 px-6 py-3 border-2 border-foreground text-foreground rounded-full font-semibold text-sm hover:bg-foreground hover:text-background transition-colors">
                <Heart className="h-4 w-4" />
                Become a Partner
              </a>
            </div>
            <div className="flex items-center gap-4 text-sm text-muted-foreground pt-2">
              <span className="font-medium">💵 Cash</span>
              <span className="font-medium">🔒 Razorpay</span>
              <span className="font-medium">📱 PhonePe</span>
            </div>
          </motion.div>
          <motion.div
            className="flex justify-center md:justify-end"
            initial={{ x: -100, opacity: 0 }}
            animate={{ x: 0, opacity: 1 }}
            transition={{ duration: 1.2, ease: "easeOut" }}
          >
            <motion.img
              src={heroImage}
              alt="CollegeCart delivery - Food and grocery delivery to hostel rooms at Quantum University Roorkee"
              className="w-full max-w-md lg:max-w-lg object-contain"
              animate={{ x: [0, 10, 0, -10, 0] }}
              transition={{ duration: 3, repeat: Infinity, ease: "easeInOut" }}
            />
          </motion.div>
        </div>
      </div>
    </section>
  );
};

export default HeroSection;
