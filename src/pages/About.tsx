import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import SEO from "@/components/SEO";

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
        <div className="container mx-auto px-4 py-16">
          <h1 className="text-4xl font-bold mb-8">About CollegeCart</h1>
          <div className="prose max-w-none">
            <p className="text-lg mb-4">
              CollegeCart (also known as College Carts or CollegeCarts) is your trusted delivery partner for college students. 
              We understand the challenges students face when it comes to getting food, groceries, and essentials delivered to their hostel rooms.
            </p>
            <p className="text-lg mb-4">
              Founded with a mission to make student life easier, CollegeCart provides fast, reliable, and affordable delivery services 
              directly to your hostel room at Quantum University, Roorkee, and expanding to colleges across India.
            </p>
            <h2 className="text-2xl font-semibold mt-8 mb-4">Our Mission</h2>
            <p className="text-lg mb-4">
              To revolutionize the way college students access food and essentials by providing instant delivery services 
              that save time and enhance the student experience.
            </p>
            <h2 className="text-2xl font-semibold mt-8 mb-4">Why Choose CollegeCart?</h2>
            <ul className="list-disc pl-6 text-lg">
              <li>Fast delivery to your hostel room</li>
              <li>Wide range of food, snacks, and groceries</li>
              <li>Affordable prices for students</li>
              <li>Reliable and trustworthy service</li>
              <li>Easy-to-use mobile app</li>
            </ul>
          </div>
        </div>
        <Footer />
      </div>
    </>
  );
};

export default About;
