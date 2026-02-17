import { Search, CreditCard, Truck, MapPin } from "lucide-react";

const steps = [
  {
    num: 1,
    icon: Search,
    title: "Browse & Order",
    desc: "Explore our app, select your hostel, and add your favorite products to the cart.",
  },
  {
    num: 2,
    icon: CreditCard,
    title: "Pay & Confirm",
    desc: "Choose cash on delivery or pay online. Confirm your order in seconds.",
  },
  {
    num: 3,
    icon: Truck,
    title: "Fast Delivery",
    desc: "A delivery partner brings your order in 10-20 mins, right to your hostel room.",
  },
  {
    num: 0,
    icon: MapPin,
    title: "Live Soon at These Colleges",
    desc: "We are growing rapidly and will be launching soon at these prestigious colleges.",
  },
];

const HowItWorks = () => {
  return (
    <section className="py-16 md:py-20" style={{ background: "var(--section-gradient)" }}>
      <div className="container mx-auto px-4">
        <h2 className="text-3xl md:text-4xl font-heading font-bold text-center text-foreground mb-4">
          How CollegeCart Works?
        </h2>
        <p className="text-center text-muted-foreground mb-12 max-w-xl mx-auto">
          We are growing rapidly and will be launching soon at these prestigious colleges.
        </p>

        <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-8">
          {steps.map((step) => (
            <div key={step.title} className="bg-card rounded-xl p-6 text-center shadow-sm border border-border hover:shadow-md transition-shadow">
              <div className="w-14 h-14 mx-auto mb-4 rounded-full bg-secondary flex items-center justify-center">
                <step.icon className="h-7 w-7 text-primary" />
              </div>
              <div className="flex items-center justify-center gap-2 mb-2">
                <span className="inline-flex items-center justify-center w-7 h-7 rounded-full bg-primary text-primary-foreground text-sm font-bold">
                  {step.num}
                </span>
                <h3 className="font-body font-semibold text-foreground">{step.title}</h3>
              </div>
              <p className="text-sm text-muted-foreground leading-relaxed">{step.desc}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default HowItWorks;
