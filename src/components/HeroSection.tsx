import { Download, Heart } from "lucide-react";
import heroImage from "@/assets/hero-delivery.png";

const HeroSection = () => {
  return (
    <section className="relative overflow-hidden" style={{ background: "var(--hero-gradient)" }}>
      <div className="container mx-auto px-4 py-16 md:py-20">
        <div className="grid md:grid-cols-2 gap-8 items-center">
          <div className="space-y-6 animate-fade-in-up">
            <h1 className="text-4xl md:text-5xl lg:text-6xl font-heading font-bold text-foreground leading-tight">
              Simplifying Hostel Life,{" "}
              <span className="text-primary">Delivering Everything You Need</span>
            </h1>
            <p className="text-base md:text-lg text-muted-foreground max-w-lg leading-relaxed">
              CollegeCart is your hostel-based instant delivery app for <strong className="text-foreground">students</strong>. Delivering everything from snacks, groceries to everyday essentials right to your hostel room, fast.
            </p>
            <div className="flex flex-wrap gap-4">
              <a href="#" className="inline-flex items-center gap-2 px-6 py-3 bg-primary text-primary-foreground rounded-full font-semibold text-sm hover:bg-accent transition-colors shadow-lg">
                <Download className="h-4 w-4" />
                Install App
              </a>
              <a href="#" className="inline-flex items-center gap-2 px-6 py-3 border-2 border-foreground text-foreground rounded-full font-semibold text-sm hover:bg-foreground hover:text-background transition-colors">
                <Heart className="h-4 w-4" />
                Become a Partner
              </a>
            </div>
            <div className="flex items-center gap-4 text-sm text-muted-foreground pt-2">
              <span className="font-medium">💵 Cash</span>
              <span className="font-medium">🔒 Razorpay</span>
              <span className="font-medium">📱 PhonePe</span>
            </div>
          </div>
          <div className="flex justify-center md:justify-end">
            <img src={heroImage} alt="Delivery partner on scooter" className="w-full max-w-md lg:max-w-lg object-contain" />
          </div>
        </div>
      </div>
    </section>
  );
};

export default HeroSection;
