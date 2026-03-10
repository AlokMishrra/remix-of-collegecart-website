import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import SEO from "@/components/SEO";

const Terms = () => {
  return (
    <>
      <SEO 
        title="Terms of Service - CollegeCart | College Carts Terms & Conditions"
        description="Read CollegeCart's terms of service and conditions for using our food and grocery delivery platform. Understand your rights and responsibilities."
        keywords="collegecart terms, college carts terms of service, terms and conditions, user agreement"
        canonical="https://collegecarts.in/terms"
      />
      <div className="min-h-screen bg-background">
        <Navbar />
        <div className="container mx-auto px-4 py-16">
          <h1 className="text-4xl font-bold mb-8">Terms of Service</h1>
          <div className="prose max-w-none">
            <p className="text-sm text-gray-600 mb-8">Last Updated: March 10, 2026</p>
            
            <h2 className="text-2xl font-semibold mt-8 mb-4">1. Acceptance of Terms</h2>
            <p className="mb-4">
              By accessing and using CollegeCart (College Carts, CollegeCarts) services, you accept and agree to be bound 
              by these Terms of Service. If you do not agree to these terms, please do not use our services.
            </p>

            <h2 className="text-2xl font-semibold mt-8 mb-4">2. Service Description</h2>
            <p className="mb-4">
              CollegeCart provides online food, grocery, and essentials delivery services to college students, 
              primarily serving hostel rooms at Quantum University and expanding to other colleges.
            </p>

            <h2 className="text-2xl font-semibold mt-8 mb-4">3. User Responsibilities</h2>
            <p className="mb-4">As a user, you agree to:</p>
            <ul className="list-disc pl-6 mb-4">
              <li>Provide accurate delivery information</li>
              <li>Be available to receive orders at the specified location</li>
              <li>Pay for orders in a timely manner</li>
              <li>Not misuse the platform or engage in fraudulent activities</li>
              <li>Comply with college/hostel rules regarding deliveries</li>
            </ul>

            <h2 className="text-2xl font-semibold mt-8 mb-4">4. Orders and Payments</h2>
            <p className="mb-4">
              All orders are subject to acceptance and availability. Prices are subject to change without notice. 
              Payment must be completed before order processing. We accept various payment methods including 
              credit/debit cards, UPI, and digital wallets.
            </p>

            <h2 className="text-2xl font-semibold mt-8 mb-4">5. Delivery</h2>
            <p className="mb-4">
              We strive to deliver orders within the estimated time frame. However, delivery times may vary due to 
              factors beyond our control. We are not liable for delays caused by weather, traffic, or other unforeseen circumstances.
            </p>

            <h2 className="text-2xl font-semibold mt-8 mb-4">6. Cancellations and Refunds</h2>
            <p className="mb-4">
              Orders can be cancelled within a specified time frame. Refunds will be processed according to our refund policy. 
              Please refer to our Exchange & Returns page for detailed information.
            </p>

            <h2 className="text-2xl font-semibold mt-8 mb-4">7. Limitation of Liability</h2>
            <p className="mb-4">
              CollegeCart is not liable for any indirect, incidental, or consequential damages arising from the use of our services. 
              Our liability is limited to the amount paid for the specific order in question.
            </p>

            <h2 className="text-2xl font-semibold mt-8 mb-4">8. Changes to Terms</h2>
            <p className="mb-4">
              We reserve the right to modify these terms at any time. Continued use of our services after changes 
              constitutes acceptance of the modified terms.
            </p>

            <h2 className="text-2xl font-semibold mt-8 mb-4">9. Contact Information</h2>
            <p className="mb-4">
              For questions about these Terms of Service, contact us at:
              <br />Email: legal@collegecarts.in
            </p>
          </div>
        </div>
        <Footer />
      </div>
    </>
  );
};

export default Terms;
