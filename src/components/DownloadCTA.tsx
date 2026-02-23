import { Download, Star } from "lucide-react";

const DownloadCTA = () => {
  return (
    <section className="py-16 md:py-20 bg-background">
      <div className="container mx-auto px-4 text-center">
        <h2 className="text-3xl md:text-4xl font-heading font-bold text-foreground mb-3">
          Download CollegeCart Now!
        </h2>
        <p className="text-lg text-muted-foreground mb-8">
          Instant deliveries at your hostel doorstep.
        </p>

        <div className="flex items-center justify-center gap-1 mb-8">
          {[...Array(5)].map((_, i) => (
            <Star key={i} className="h-5 w-5" style={{ fill: "hsl(45, 93%, 47%)", color: "hsl(45, 93%, 47%)" }} />
          ))}
          <span className="ml-2 font-semibold text-foreground">4.9</span>
          <span className="text-sm text-muted-foreground ml-1">• 10,000+ Downloads</span>
        </div>

        <div className="flex flex-col sm:flex-row items-center justify-center gap-4">
          <a href="https://collegecart.base44.app/" target="_blank" rel="noopener noreferrer" className="inline-flex items-center gap-2 px-8 py-4 bg-primary text-primary-foreground rounded-full font-semibold hover:bg-accent transition-colors shadow-lg text-lg">
            <Download className="h-5 w-5" />
            Download Now
          </a>
          <a href="/partner" className="inline-flex items-center gap-2 px-8 py-4 border-2 border-primary text-primary rounded-full font-semibold hover:bg-primary hover:text-primary-foreground transition-colors text-lg">
            Become a Delivery Partner
          </a>
        </div>
      </div>
    </section>
  );
};

export default DownloadCTA;
