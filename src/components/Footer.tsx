import { Facebook, Instagram, Twitter } from "lucide-react";
import { Link } from "react-router-dom";
import logo from "@/assets/logo.png";

const Footer = () => {
  return (
    <footer className="bg-foreground text-primary-foreground py-12">
      <div className="container mx-auto px-4">
        <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-8 mb-8">
          <div>
            <h4 className="font-heading font-bold text-lg mb-4">Quick Links</h4>
            <ul className="space-y-2 text-sm opacity-80">
              <li><Link to="/" className="hover:opacity-100 transition-opacity">Home</Link></li>
              <li><Link to="/about" className="hover:opacity-100 transition-opacity">About Us</Link></li>
              <li><Link to="/services" className="hover:opacity-100 transition-opacity">Services</Link></li>
              <li><Link to="/contact" className="hover:opacity-100 transition-opacity">Contact</Link></li>
              <li><Link to="/partner" className="hover:opacity-100 transition-opacity">Partner With Us</Link></li>
              <li><a href="https://collegecart.base44.app/" target="_blank" rel="noopener noreferrer" className="hover:opacity-100 transition-opacity">Order Now</a></li>
            </ul>
          </div>
          <div>
            <h4 className="font-heading font-bold text-lg mb-4">Information</h4>
            <ul className="space-y-2 text-sm opacity-80">
              <li><Link to="/support" className="hover:opacity-100 transition-opacity">Support / Help</Link></li>
              <li><Link to="/exchange-returns" className="hover:opacity-100 transition-opacity">Exchange & Returns</Link></li>
              <li><Link to="/terms" className="hover:opacity-100 transition-opacity">Terms of Service</Link></li>
              <li><Link to="/privacy" className="hover:opacity-100 transition-opacity">Privacy Policy</Link></li>
              <li><Link to="/terms-conditions" className="hover:opacity-100 transition-opacity">Terms & Conditions</Link></li>
            </ul>
          </div>
          <div>
            <h4 className="font-heading font-bold text-lg mb-4">Social Media</h4>
            <div className="flex gap-3">
              <a href="https://facebook.com/collegecart" target="_blank" rel="noopener noreferrer" className="w-10 h-10 rounded-full border border-primary-foreground/30 flex items-center justify-center hover:bg-primary-foreground/10 transition-colors">
                <Facebook className="h-5 w-5" />
              </a>
              <a href="https://instagram.com/collegecart" target="_blank" rel="noopener noreferrer" className="w-10 h-10 rounded-full border border-primary-foreground/30 flex items-center justify-center hover:bg-primary-foreground/10 transition-colors">
                <Instagram className="h-5 w-5" />
              </a>
              <a href="https://twitter.com/collegecart" target="_blank" rel="noopener noreferrer" className="w-10 h-10 rounded-full border border-primary-foreground/30 flex items-center justify-center hover:bg-primary-foreground/10 transition-colors">
                <Twitter className="h-5 w-5" />
              </a>
            </div>
          </div>
          <div>
            <h4 className="font-heading font-bold text-lg mb-4">Contact Us</h4>
            <ul className="space-y-2 text-sm opacity-80">
              <li><a href="mailto:contact@collegecarts.in" className="hover:opacity-100">contact@collegecarts.in</a></li>
              <li><a href="tel:+917248316506" className="hover:opacity-100">📞 +91 7248316506</a></li>
            </ul>
          </div>
        </div>

        <div className="border-t border-primary-foreground/20 pt-6 flex flex-col sm:flex-row items-center justify-between gap-4">
          <Link to="/" className="flex items-center gap-2">
            <img src="/lovable-uploads/ba24234f-16b6-4d13-b623-b6c9e45d4a1e.png" alt="CollegeCart" className="h-8 object-contain" />
          </Link>
          <p className="text-sm opacity-60">© 2025 CollegeCart. All rights reserved.</p>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
