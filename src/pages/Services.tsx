import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import SEO from "@/components/SEO";
import { Pizza, ShoppingCart, Coffee, Package, Clock, CheckCircle } from "lucide-react";

const Services = () => {
  return (
    <>
      <SEO 
        title="CollegeCart Services - Food, Grocery & Essentials Delivery | College Carts"
        description="CollegeCart offers food delivery, grocery delivery, snacks, beverages, and essential items delivery to hostel rooms. Fast and reliable college delivery service."
        keywords="collegecart services, college carts delivery, food delivery service, grocery delivery, hostel delivery, college delivery"
        canonical="https://collegecarts.in/services"
      />
      <div className="min-h-screen bg-background">
        <Navbar />
        
        {/* Hero Section */}
        <div className="bg-gradient-to-br from-primary/10 via-background to-background py-20">
          <div className="container mx-auto px-4">
            <div className="max-w-3xl mx-auto text-center">
              <h1 className="text-4xl md:text-5xl font-bold mb-6">Our Services</h1>
              <p className="text-lg md:text-xl text-muted-foreground leading-relaxed">
                Everything you need, delivered right to your hostel room. Fast, reliable, and convenient.
              </p>
            </div>
          </div>
        </div>

        {/* Services Grid */}
        <div className="container mx-auto px-4 py-16">
          <div className="grid md:grid-cols-2 lg:grid-cols-2 gap-8 mb-16">
            <div className="bg-card border border-border rounded-2xl p-8 hover:shadow-xl transition-all hover:-translate-y-1">
              <div className="bg-primary/10 w-16 h-16 rounded-full flex items-center justify-center mb-6">
                <Pizza className="h-8 w-8 text-primary" />
              </div>
              <h2 className="text-2xl font-bold mb-4">Food Delivery</h2>
              <p className="text-muted-foreground text-lg leading-relaxed">
                Order from your favorite restaurants and get hot, fresh food delivered directly to your hostel room. 
                Pizza, burgers, biryani, Chinese, South Indian, and more - all at your fingertips.
              </p>
              <ul className="mt-4 space-y-2">
                <li className="flex items-center gap-2 text-muted-foreground">
                  <CheckCircle className="h-5 w-5 text-primary" />
                  <span>Wide variety of cuisines</span>
                </li>
                <li className="flex items-center gap-2 text-muted-foreground">
                  <CheckCircle className="h-5 w-5 text-primary" />
                  <span>Hot and fresh delivery</span>
                </li>
                <li className="flex items-center gap-2 text-muted-foreground">
                  <CheckCircle className="h-5 w-5 text-primary" />
                  <span>Multiple restaurant options</span>
                </li>
              </ul>
            </div>

            <div className="bg-card border border-border rounded-2xl p-8 hover:shadow-xl transition-all hover:-translate-y-1">
              <div className="bg-primary/10 w-16 h-16 rounded-full flex items-center justify-center mb-6">
                <ShoppingCart className="h-8 w-8 text-primary" />
              </div>
              <h2 className="text-2xl font-bold mb-4">Grocery Delivery</h2>
              <p className="text-muted-foreground text-lg leading-relaxed">
                Stock up on essentials without leaving your room. From fresh fruits and vegetables to daily necessities, 
                personal care items, and household supplies - we deliver everything you need.
              </p>
              <ul className="mt-4 space-y-2">
                <li className="flex items-center gap-2 text-muted-foreground">
                  <CheckCircle className="h-5 w-5 text-primary" />
                  <span>Fresh fruits & vegetables</span>
                </li>
                <li className="flex items-center gap-2 text-muted-foreground">
                  <CheckCircle className="h-5 w-5 text-primary" />
                  <span>Daily essentials</span>
                </li>
                <li className="flex items-center gap-2 text-muted-foreground">
                  <CheckCircle className="h-5 w-5 text-primary" />
                  <span>Personal care products</span>
                </li>
              </ul>
            </div>

            <div className="bg-card border border-border rounded-2xl p-8 hover:shadow-xl transition-all hover:-translate-y-1">
              <div className="bg-primary/10 w-16 h-16 rounded-full flex items-center justify-center mb-6">
                <Coffee className="h-8 w-8 text-primary" />
              </div>
              <h2 className="text-2xl font-bold mb-4">Snacks & Beverages</h2>
              <p className="text-muted-foreground text-lg leading-relaxed">
                Late-night study sessions or movie marathons? We've got you covered with chips, chocolates, 
                cookies, energy drinks, soft drinks, and all your favorite snacks delivered in minutes.
              </p>
              <ul className="mt-4 space-y-2">
                <li className="flex items-center gap-2 text-muted-foreground">
                  <CheckCircle className="h-5 w-5 text-primary" />
                  <span>Wide snack selection</span>
                </li>
                <li className="flex items-center gap-2 text-muted-foreground">
                  <CheckCircle className="h-5 w-5 text-primary" />
                  <span>Energy drinks & beverages</span>
                </li>
                <li className="flex items-center gap-2 text-muted-foreground">
                  <CheckCircle className="h-5 w-5 text-primary" />
                  <span>Late-night delivery available</span>
                </li>
              </ul>
            </div>

            <div className="bg-card border border-border rounded-2xl p-8 hover:shadow-xl transition-all hover:-translate-y-1">
              <div className="bg-primary/10 w-16 h-16 rounded-full flex items-center justify-center mb-6">
                <Package className="h-8 w-8 text-primary" />
              </div>
              <h2 className="text-2xl font-bold mb-4">Essential Items</h2>
              <p className="text-muted-foreground text-lg leading-relaxed">
                Need stationery, toiletries, medicines, or other essentials? CollegeCart delivers all your 
                daily needs right to your doorstep. Focus on your studies while we handle the rest.
              </p>
              <ul className="mt-4 space-y-2">
                <li className="flex items-center gap-2 text-muted-foreground">
                  <CheckCircle className="h-5 w-5 text-primary" />
                  <span>Stationery & supplies</span>
                </li>
                <li className="flex items-center gap-2 text-muted-foreground">
                  <CheckCircle className="h-5 w-5 text-primary" />
                  <span>Toiletries & hygiene</span>
                </li>
                <li className="flex items-center gap-2 text-muted-foreground">
                  <CheckCircle className="h-5 w-5 text-primary" />
                  <span>Emergency essentials</span>
                </li>
              </ul>
            </div>
          </div>

          {/* How It Works Section */}
          <div className="bg-gradient-to-br from-primary/5 to-accent/5 rounded-3xl p-8 md:p-12 border border-border">
            <h2 className="text-3xl md:text-4xl font-bold mb-8 text-center">How It Works</h2>
            <div className="grid md:grid-cols-5 gap-6 max-w-5xl mx-auto">
              <div className="text-center">
                <div className="bg-primary text-primary-foreground w-12 h-12 rounded-full flex items-center justify-center text-xl font-bold mx-auto mb-4">
                  1
                </div>
                <h3 className="font-semibold mb-2">Browse</h3>
                <p className="text-sm text-muted-foreground">Explore our wide selection of products</p>
              </div>

              <div className="text-center">
                <div className="bg-primary text-primary-foreground w-12 h-12 rounded-full flex items-center justify-center text-xl font-bold mx-auto mb-4">
                  2
                </div>
                <h3 className="font-semibold mb-2">Select</h3>
                <p className="text-sm text-muted-foreground">Add items to your cart</p>
              </div>

              <div className="text-center">
                <div className="bg-primary text-primary-foreground w-12 h-12 rounded-full flex items-center justify-center text-xl font-bold mx-auto mb-4">
                  3
                </div>
                <h3 className="font-semibold mb-2">Order</h3>
                <p className="text-sm text-muted-foreground">Place your order securely</p>
              </div>

              <div className="text-center">
                <div className="bg-primary text-primary-foreground w-12 h-12 rounded-full flex items-center justify-center text-xl font-bold mx-auto mb-4">
                  4
                </div>
                <h3 className="font-semibold mb-2">Track</h3>
                <p className="text-sm text-muted-foreground">Monitor delivery in real-time</p>
              </div>

              <div className="text-center">
                <div className="bg-primary text-primary-foreground w-12 h-12 rounded-full flex items-center justify-center text-xl font-bold mx-auto mb-4">
                  5
                </div>
                <h3 className="font-semibold mb-2">Enjoy</h3>
                <p className="text-sm text-muted-foreground">Receive at your hostel room</p>
              </div>
            </div>
          </div>

          {/* Features Section */}
          <div className="mt-16 grid md:grid-cols-3 gap-6">
            <div className="text-center p-6">
              <div className="bg-primary/10 w-16 h-16 rounded-full flex items-center justify-center mx-auto mb-4">
                <Clock className="h-8 w-8 text-primary" />
              </div>
              <h3 className="font-bold text-xl mb-2">Fast Delivery</h3>
              <p className="text-muted-foreground">Get your orders delivered in minutes, not hours</p>
            </div>

            <div className="text-center p-6">
              <div className="bg-primary/10 w-16 h-16 rounded-full flex items-center justify-center mx-auto mb-4">
                <CheckCircle className="h-8 w-8 text-primary" />
              </div>
              <h3 className="font-bold text-xl mb-2">Quality Assured</h3>
              <p className="text-muted-foreground">Fresh products and reliable service guaranteed</p>
            </div>

            <div className="text-center p-6">
              <div className="bg-primary/10 w-16 h-16 rounded-full flex items-center justify-center mx-auto mb-4">
                <Package className="h-8 w-8 text-primary" />
              </div>
              <h3 className="font-bold text-xl mb-2">Safe Packaging</h3>
              <p className="text-muted-foreground">Secure and hygienic packaging for all orders</p>
            </div>
          </div>

          {/* CTA Section */}
          <div className="mt-16 bg-gradient-to-r from-primary to-accent rounded-2xl p-8 md:p-12 text-center text-primary-foreground">
            <h2 className="text-3xl font-bold mb-4">Ready to Order?</h2>
            <p className="text-lg mb-6 opacity-90">
              Experience the convenience of instant delivery to your hostel room.
            </p>
            <a 
              href="https://shop.collegecarts.in/" 
              target="_blank" 
              rel="noopener noreferrer"
              className="inline-block bg-background text-foreground px-8 py-3 rounded-full font-semibold hover:bg-background/90 transition-colors shadow-lg"
            >
              Start Ordering Now
            </a>
          </div>
        </div>

        <Footer />
      </div>
    </>
  );
};

export default Services;
