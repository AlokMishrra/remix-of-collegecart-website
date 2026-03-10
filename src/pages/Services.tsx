import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import SEO from "@/components/SEO";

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
        <div className="container mx-auto px-4 py-16">
          <h1 className="text-4xl font-bold mb-8">Our Services</h1>
          <div className="grid md:grid-cols-2 gap-8">
            <div className="bg-white p-6 rounded-lg shadow-md">
              <h2 className="text-2xl font-semibold mb-4">🍕 Food Delivery</h2>
              <p className="text-lg">
                Order from your favorite restaurants and get hot, fresh food delivered directly to your hostel room. 
                Pizza, burgers, biryani, and more - all at your fingertips.
              </p>
            </div>
            <div className="bg-white p-6 rounded-lg shadow-md">
              <h2 className="text-2xl font-semibold mb-4">🛒 Grocery Delivery</h2>
              <p className="text-lg">
                Stock up on essentials without leaving your room. From fruits and vegetables to daily necessities, 
                we deliver everything you need.
              </p>
            </div>
            <div className="bg-white p-6 rounded-lg shadow-md">
              <h2 className="text-2xl font-semibold mb-4">🍿 Snacks & Beverages</h2>
              <p className="text-lg">
                Late-night study sessions? We've got you covered with chips, chocolates, energy drinks, 
                and all your favorite snacks delivered in minutes.
              </p>
            </div>
            <div className="bg-white p-6 rounded-lg shadow-md">
              <h2 className="text-2xl font-semibold mb-4">📦 Essential Items</h2>
              <p className="text-lg">
                Need stationery, toiletries, or other essentials? CollegeCart delivers all your daily needs 
                right to your doorstep.
              </p>
            </div>
          </div>
          <div className="mt-12 bg-primary/10 p-8 rounded-lg">
            <h2 className="text-3xl font-bold mb-4">How It Works</h2>
            <ol className="list-decimal pl-6 text-lg space-y-3">
              <li>Download the CollegeCart app or visit our website</li>
              <li>Browse through our wide selection of products</li>
              <li>Add items to your cart and place your order</li>
              <li>Track your delivery in real-time</li>
              <li>Receive your order at your hostel room</li>
            </ol>
          </div>
        </div>
        <Footer />
      </div>
    </>
  );
};

export default Services;
