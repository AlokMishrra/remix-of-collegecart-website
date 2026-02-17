import { GraduationCap } from "lucide-react";

const colleges = [
  "IIT Delhi",
  "IIT Bombay", 
  "IIT Kanpur",
  "BITS Pilani",
  "NIT Trichy",
  "VIT Vellore",
  "SRM Chennai",
  "Manipal University",
];

const CollegesSection = () => {
  return (
    <section className="py-16 md:py-20 bg-background">
      <div className="container mx-auto px-4">
        <h2 className="text-3xl md:text-4xl font-heading font-bold text-center text-foreground mb-4">
          Live Soon at These Colleges
        </h2>
        <p className="text-center text-muted-foreground mb-12 max-w-xl mx-auto">
          We are growing rapidly and will be launching soon at these prestigious colleges.
        </p>

        <div className="grid grid-cols-2 sm:grid-cols-4 gap-4 max-w-3xl mx-auto">
          {colleges.map((college) => (
            <div key={college} className="flex items-center gap-2 p-4 rounded-lg bg-secondary border border-border text-center justify-center">
              <GraduationCap className="h-5 w-5 text-primary flex-shrink-0" />
              <span className="text-sm font-medium text-foreground">{college}</span>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default CollegesSection;
