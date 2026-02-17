import { Zap, Home, Tag, ShieldCheck } from "lucide-react";
import phoneMockup from "@/assets/phone-mockup.png";

const features = [
  {
    icon: Zap,
    title: "Instant Deliveries",
    desc: "Snacks, groceries, and daily essentials delivered in 10-20 minutes.",
  },
  {
    icon: Home,
    title: "Saved Hostels & Room",
    desc: "Your hostel is auto-saved: Just enter your room number for quick ordering.",
  },
  {
    icon: Tag,
    title: "Student Friendly Prices",
    desc: "Low prices, exclusive student offers & heavy discounts.",
  },
  {
    icon: ShieldCheck,
    title: "Secure Payments",
    desc: "Pay safely through Razorpay, PhonePe, or cash on delivery option.",
  },
];

const WhyChoose = () => {
  return (
    <section className="py-16 md:py-20" style={{ background: "var(--section-gradient)" }}>
      <div className="container mx-auto px-4">
        <div className="grid md:grid-cols-2 gap-12 items-center">
          <div>
            <h2 className="text-3xl md:text-4xl font-heading font-bold text-foreground mb-8">
              Why Choose CollegeCart?
            </h2>
            <div className="grid sm:grid-cols-2 gap-6">
              {features.map((f) => (
                <div key={f.title} className="flex gap-4">
                  <div className="w-12 h-12 rounded-xl bg-secondary flex items-center justify-center flex-shrink-0">
                    <f.icon className="h-6 w-6 text-primary" />
                  </div>
                  <div>
                    <h3 className="font-body font-semibold text-foreground mb-1">{f.title}</h3>
                    <p className="text-sm text-muted-foreground leading-relaxed">{f.desc}</p>
                  </div>
                </div>
              ))}
            </div>
          </div>
          <div className="flex justify-center">
            <img src={phoneMockup} alt="CollegeCart App" className="w-64 md:w-72 lg:w-80 object-contain drop-shadow-2xl" />
          </div>
        </div>
      </div>
    </section>
  );
};

export default WhyChoose;
