import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import SEO from "@/components/SEO";

const Privacy = () => {
  return (
    <>
      <SEO 
        title="Privacy Policy - CollegeCart | College Carts Data Protection"
        description="Read CollegeCart's privacy policy to understand how we collect, use, and protect your personal information. Your privacy is our priority."
        keywords="collegecart privacy policy, college carts privacy, data protection, user privacy"
        canonical="https://collegecarts.in/privacy"
      />
      <div className="min-h-screen bg-background">
        <Navbar />
        <div className="container mx-auto px-4 py-16">
          <h1 className="text-4xl font-bold mb-8">Privacy Policy</h1>
          <div className="prose max-w-none">
            <p className="text-sm text-gray-600 mb-8">Last Updated: March 10, 2026</p>
            
            <h2 className="text-2xl font-semibold mt-8 mb-4">1. Information We Collect</h2>
            <p className="mb-4">
              CollegeCart (College Carts, CollegeCarts) collects information to provide better services to our users. 
              We collect the following types of information:
            </p>
            <ul className="list-disc pl-6 mb-4">
              <li>Personal information (name, email, phone number)</li>
              <li>Delivery address and location data</li>
              <li>Order history and preferences</li>
              <li>Payment information (processed securely)</li>
            </ul>

            <h2 className="text-2xl font-semibold mt-8 mb-4">2. How We Use Your Information</h2>
            <p className="mb-4">We use the collected information to:</p>
            <ul className="list-disc pl-6 mb-4">
              <li>Process and deliver your orders</li>
              <li>Improve our services and user experience</li>
              <li>Send order updates and notifications</li>
              <li>Provide customer support</li>
              <li>Prevent fraud and ensure security</li>
            </ul>

            <h2 className="text-2xl font-semibold mt-8 mb-4">3. Data Security</h2>
            <p className="mb-4">
              We implement industry-standard security measures to protect your personal information. 
              Your payment information is encrypted and processed through secure payment gateways.
            </p>

            <h2 className="text-2xl font-semibold mt-8 mb-4">4. Information Sharing</h2>
            <p className="mb-4">
              We do not sell your personal information. We may share information with:
            </p>
            <ul className="list-disc pl-6 mb-4">
              <li>Delivery partners to fulfill orders</li>
              <li>Payment processors for transaction processing</li>
              <li>Service providers who assist our operations</li>
            </ul>

            <h2 className="text-2xl font-semibold mt-8 mb-4">5. Your Rights</h2>
            <p className="mb-4">You have the right to:</p>
            <ul className="list-disc pl-6 mb-4">
              <li>Access your personal information</li>
              <li>Request correction of inaccurate data</li>
              <li>Request deletion of your account</li>
              <li>Opt-out of marketing communications</li>
            </ul>

            <h2 className="text-2xl font-semibold mt-8 mb-4">6. Contact Us</h2>
            <p className="mb-4">
              If you have questions about this Privacy Policy, please contact us at:
              <br />Email: privacy@collegecarts.in
            </p>
          </div>
        </div>
        <Footer />
      </div>
    </>
  );
};

export default Privacy;
