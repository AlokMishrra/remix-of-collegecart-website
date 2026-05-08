import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import SEO from "@/components/SEO";
import { Target, Users, Zap, Heart, TrendingUp, Shield } from "lucide-react";

const About = () => {
  return (
    <>
      <SEO 
        title="About CollegeCart - College Delivery Service | Food & Grocery Delivery"
        description="Learn about CollegeCart - your trusted college delivery partner. We deliver food, groceries, and essentials to hostel rooms at Quantum University and colleges across India."
        keywords="about collegecart, college carts, collegecarts, college delivery service, hostel delivery, quantum university"
        canonical="https://collegecarts.in/about"
      />
      <div className="min-h-screen bg-background">
        <Navbar />
        
        {/* Hero Section */}
        <div className="bg-gradient-to-br from-primary/10 via-background to-background py-20">
          <div className="container mx-auto px-4">
            <div className="max-w-3xl mx-auto text-center">
              <h1 className="text-4xl md:text-5xl font-bold mb-6">About CollegeCart</h1>
              <p className="text-lg md:text-xl text-muted-foreground leading-relaxed">
                Your trusted delivery partner, making student life easier one delivery at a time.
              </p>
            </div>
          </div>
        </div>

        {/* Story Section */}
        <div className="container mx-auto px-4 py-16">
          <div className="max-w-4xl mx-auto">
            <div className="bg-card border border-border rounded-2xl p-8 md:p-12 shadow-lg mb-16">
              <h2 className="text-3xl font-bold mb-6">Our Story</h2>
              <div className="space-y-4 text-lg text-muted-foreground">
                <p>
                  CollegeCart is your hostel-based instant delivery app for students. We understand the challenges 
                  students face when it comes to getting food, groceries, and essentials delivered to their hostel rooms.
                </p>
                <p>
                  Founded with a mission to make student life easier, CollegeCart provides fast, reliable, and 
                  affordable delivery services directly to your hostel room at Quantum University, Roorkee, 
                  and we're expanding to colleges across India.
                </p>
                <p>
                  We believe that students should focus on their studies and personal growth, not worry about 
                  running errands. That's why we bring everything they need right to their doorstep.
                </p>
              </div>
            </div>

            {/* Mission & Vision */}
            <div className="grid md:grid-cols-2 gap-8 mb-16">
              <div className="bg-card border border-border rounded-xl p-8 hover:shadow-lg transition-shadow">
                <div className="bg-primary/10 w-12 h-12 rounded-lg flex items-center justify-center mb-4">
                  <Target className="h-6 w-6 text-primary" />
                </div>
                <h3 className="text-2xl font-bold mb-4">Our Mission</h3>
                <p className="text-muted-foreground">
                  To revolutionize the way college students access food and essentials by providing instant 
                  delivery services that save time and enhance the student experience.
                </p>
              </div>

              <div className="bg-card border border-border rounded-xl p-8 hover:shadow-lg transition-shadow">
                <div className="bg-primary/10 w-12 h-12 rounded-lg flex items-center justify-center mb-4">
                  <TrendingUp className="h-6 w-6 text-primary" />
                </div>
                <h3 className="text-2xl font-bold mb-4">Our Vision</h3>
                <p className="text-muted-foreground">
                  To become the most trusted and preferred delivery platform for students across India, 
                  making hostel life convenient and hassle-free.
                </p>
              </div>
            </div>

            {/* Why Choose Us */}
            <div className="mb-16">
              <h2 className="text-3xl font-bold mb-8 text-center">Why Choose CollegeCart?</h2>
              <div className="grid md:grid-cols-3 gap-6">
                <div className="bg-card border border-border rounded-xl p-6 text-center hover:shadow-lg transition-shadow">
                  <div className="bg-primary/10 w-16 h-16 rounded-full flex items-center justify-center mx-auto mb-4">
                    <Zap className="h-8 w-8 text-primary" />
                  </div>
                  <h3 className="font-semibold text-lg mb-2">Lightning Fast</h3>
                  <p className="text-muted-foreground">Quick delivery to your hostel room in minutes</p>
                </div>

                <div className="bg-card border border-border rounded-xl p-6 text-center hover:shadow-lg transition-shadow">
                  <div className="bg-primary/10 w-16 h-16 rounded-full flex items-center justify-center mx-auto mb-4">
                    <Shield className="h-8 w-8 text-primary" />
                  </div>
                  <h3 className="font-semibold text-lg mb-2">Reliable Service</h3>
                  <p className="text-muted-foreground">Trustworthy and consistent delivery every time</p>
                </div>

                <div className="bg-card border border-border rounded-xl p-6 text-center hover:shadow-lg transition-shadow">
                  <div className="bg-primary/10 w-16 h-16 rounded-full flex items-center justify-center mx-auto mb-4">
                    <Heart className="h-8 w-8 text-primary" />
                  </div>
                  <h3 className="font-semibold text-lg mb-2">Student-Friendly</h3>
                  <p className="text-muted-foreground">Affordable prices designed for student budgets</p>
                </div>

                <div className="bg-card border border-border rounded-xl p-6 text-center hover:shadow-lg transition-shadow">
                  <div className="bg-primary/10 w-16 h-16 rounded-full flex items-center justify-center mx-auto mb-4">
                    <Users className="h-8 w-8 text-primary" />
                  </div>
                  <h3 className="font-semibold text-lg mb-2">Wide Selection</h3>
                  <p className="text-muted-foreground">Extensive range of food, snacks, and groceries</p>
                </div>

                <div className="bg-card border border-border rounded-xl p-6 text-center hover:shadow-lg transition-shadow">
                  <div className="bg-primary/10 w-16 h-16 rounded-full flex items-center justify-center mx-auto mb-4">
                    <Zap className="h-8 w-8 text-primary" />
                  </div>
                  <h3 className="font-semibold text-lg mb-2">Easy to Use</h3>
                  <p className="text-muted-foreground">Simple and intuitive ordering process</p>
                </div>

                <div className="bg-card border border-border rounded-xl p-6 text-center hover:shadow-lg transition-shadow">
                  <div className="bg-primary/10 w-16 h-16 rounded-full flex items-center justify-center mx-auto mb-4">
                    <Shield className="h-8 w-8 text-primary" />
                  </div>
                  <h3 className="font-semibold text-lg mb-2">24/7 Support</h3>
                  <p className="text-muted-foreground">Always here to help with any questions</p>
                </div>
              </div>
            </div>

            {/* CTA Section */}
            <div className="bg-gradient-to-r from-primary to-accent rounded-2xl p-8 md:p-12 text-center text-primary-foreground">
              <h2 className="text-3xl font-bold mb-4">Ready to Experience the Convenience?</h2>
              <p className="text-lg mb-6 opacity-90">
                Join thousands of students who trust CollegeCart for their daily needs.
              </p>
              <a 
                href="https://shop.collegecarts.in/" 
                target="_blank" 
                rel="noopener noreferrer"
                className="inline-block bg-background text-foreground px-8 py-3 rounded-full font-semibold hover:bg-background/90 transition-colors shadow-lg"
              >
                Order Now
              </a>
            </div>
          </div>
        </div>

        <Footer />
      </div>
    </>
  );
};

export default About;
