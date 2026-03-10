import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import SEO from "@/components/SEO";

const Contact = () => {
  return (
    <>
      <SEO 
        title="Contact CollegeCart - Get in Touch | College Carts Support"
        description="Contact CollegeCart for support, inquiries, or partnership opportunities. Reach out to us via email, phone, or visit our office at Quantum University, Roorkee."
        keywords="contact collegecart, college carts contact, collegecarts support, customer service, help"
        canonical="https://collegecarts.in/contact"
      />
      <div className="min-h-screen bg-background">
        <Navbar />
        <div className="container mx-auto px-4 py-16">
          <h1 className="text-4xl font-bold mb-8">Contact Us</h1>
          <div className="grid md:grid-cols-2 gap-12">
            <div>
              <h2 className="text-2xl font-semibold mb-6">Get in Touch</h2>
              <div className="space-y-6">
                <div>
                  <h3 className="font-semibold text-lg mb-2">📧 Email</h3>
                  <p className="text-lg">support@collegecarts.in</p>
                  <p className="text-lg">info@collegecarts.com</p>
                </div>
                <div>
                  <h3 className="font-semibold text-lg mb-2">📱 Phone</h3>
                  <p className="text-lg">+91-XXXXXXXXXX</p>
                </div>
                <div>
                  <h3 className="font-semibold text-lg mb-2">📍 Address</h3>
                  <p className="text-lg">
                    Quantum University<br />
                    Roorkee, Uttarakhand 247167<br />
                    India
                  </p>
                </div>
                <div>
                  <h3 className="font-semibold text-lg mb-2">🕐 Operating Hours</h3>
                  <p className="text-lg">Monday - Sunday: 8:00 AM - 11:00 PM</p>
                </div>
              </div>
            </div>
            <div>
              <h2 className="text-2xl font-semibold mb-6">Send us a Message</h2>
              <form className="space-y-4">
                <div>
                  <label className="block text-sm font-medium mb-2">Name</label>
                  <input type="text" className="w-full px-4 py-2 border rounded-lg" placeholder="Your name" />
                </div>
                <div>
                  <label className="block text-sm font-medium mb-2">Email</label>
                  <input type="email" className="w-full px-4 py-2 border rounded-lg" placeholder="your@email.com" />
                </div>
                <div>
                  <label className="block text-sm font-medium mb-2">Subject</label>
                  <input type="text" className="w-full px-4 py-2 border rounded-lg" placeholder="How can we help?" />
                </div>
                <div>
                  <label className="block text-sm font-medium mb-2">Message</label>
                  <textarea className="w-full px-4 py-2 border rounded-lg" rows={5} placeholder="Your message..."></textarea>
                </div>
                <button type="submit" className="bg-primary text-white px-6 py-3 rounded-lg hover:bg-primary/90">
                  Send Message
                </button>
              </form>
            </div>
          </div>
        </div>
        <Footer />
      </div>
    </>
  );
};

export default Contact;
