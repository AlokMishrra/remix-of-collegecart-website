import Navbar from "@/components/Navbar";
import HeroSection from "@/components/HeroSection";
import HowItWorks from "@/components/HowItWorks";
import CollegesSection from "@/components/CollegesSection";
import WhyChoose from "@/components/WhyChoose";
import DownloadCTA from "@/components/DownloadCTA";
import Footer from "@/components/Footer";

const Index = () => {
  return (
    <div className="min-h-screen bg-background font-body">
      <Navbar />
      <HeroSection />
      <HowItWorks />
      <CollegesSection />
      <WhyChoose />
      <DownloadCTA />
      <Footer />
    </div>
  );
};

export default Index;
