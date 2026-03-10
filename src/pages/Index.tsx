import Navbar from "@/components/Navbar";
import HeroSection from "@/components/HeroSection";
import HowItWorks from "@/components/HowItWorks";
import CollegesSection from "@/components/CollegesSection";
import WhyChoose from "@/components/WhyChoose";
import FAQ from "@/components/FAQ";
import DownloadCTA from "@/components/DownloadCTA";
import Footer from "@/components/Footer";
import SEO from "@/components/SEO";

const Index = () => {
  return (
    <>
      <SEO />
      <div className="min-h-screen bg-background font-body">
        <Navbar />
        <HeroSection />
        <HowItWorks />
        <CollegesSection />
        <WhyChoose />
        <FAQ />
        <DownloadCTA />
        <Footer />
      </div>
    </>
  );
};

export default Index;
