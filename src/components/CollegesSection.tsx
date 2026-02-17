import { GraduationCap, MapPin, Truck } from "lucide-react";
import { motion } from "framer-motion";

const liveColleges = [
  { name: "Shivalik College", status: "live" },
  { name: "Quantum University", status: "live" },
];

const comingSoon = [
  "And many more colleges coming soon..."
];

const CollegesSection = () => {
  return (
    <section className="py-16 md:py-20 bg-background">
      <div className="container mx-auto px-4">
        <h2 className="text-3xl md:text-4xl font-heading font-bold text-center text-foreground mb-4">
          We Are Growing & Expanding Rapidly!
        </h2>
        <p className="text-center text-muted-foreground mb-12 max-w-xl mx-auto">
          Currently live at top colleges and expanding to many more soon. Our delivery partners are on the move!
        </p>

        {/* Delivery animation */}
        <div className="relative h-24 mb-12 overflow-hidden">
          <div className="absolute inset-x-0 top-1/2 border-t-2 border-dashed border-border -translate-y-1/2" />
          <motion.div
            className="absolute top-1/2 -translate-y-1/2 flex items-center gap-2"
            animate={{ x: ["0%", "90%", "0%"] }}
            transition={{ duration: 6, repeat: Infinity, ease: "easeInOut" }}
          >
            <div className="bg-primary text-primary-foreground rounded-full p-3 shadow-lg">
              <Truck className="h-6 w-6" />
            </div>
            <span className="text-xs font-semibold text-primary bg-secondary px-2 py-1 rounded-full whitespace-nowrap">
              On the way! 🛵
            </span>
          </motion.div>
          {/* College markers */}
          <div className="absolute left-[15%] top-1/2 -translate-y-1/2 flex flex-col items-center">
            <MapPin className="h-5 w-5 text-primary mb-1" />
            <span className="text-xs font-medium text-foreground">Shivalik</span>
          </div>
          <div className="absolute right-[15%] top-1/2 -translate-y-1/2 flex flex-col items-center">
            <MapPin className="h-5 w-5 text-primary mb-1" />
            <span className="text-xs font-medium text-foreground">Quantum</span>
          </div>
        </div>

        {/* Live colleges */}
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 max-w-2xl mx-auto mb-8">
          {liveColleges.map((college) => (
            <motion.div
              key={college.name}
              className="flex items-center gap-3 p-5 rounded-xl bg-secondary border-2 border-primary/30 justify-center"
              initial={{ scale: 0.9, opacity: 0 }}
              whileInView={{ scale: 1, opacity: 1 }}
              viewport={{ once: true }}
            >
              <GraduationCap className="h-6 w-6 text-primary flex-shrink-0" />
              <span className="font-semibold text-foreground">{college.name}</span>
              <span className="text-xs bg-primary text-primary-foreground px-2 py-0.5 rounded-full font-medium">LIVE</span>
            </motion.div>
          ))}
        </div>

        <p className="text-center text-muted-foreground font-medium">
          🚀 We are going live at other colleges soon — stay tuned!
        </p>
      </div>
    </section>
  );
};

export default CollegesSection;
