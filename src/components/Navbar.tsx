import { Menu, X } from "lucide-react";
import { useState } from "react";
import { Link } from "react-router-dom";
import logo from "@/assets/logo.png";

const Navbar = () => {
  const [menuOpen, setMenuOpen] = useState(false);

  return (
    <nav className="sticky top-0 z-50 bg-background/95 backdrop-blur-sm border-b border-border">
      <div className="container mx-auto px-4 py-3 flex items-center justify-between">
        <Link to="/" className="flex items-center gap-2">
          <img alt="CollegeCart" className="h-10 object-contain" src="/lovable-uploads/ba24234f-16b6-4d13-b623-b6c9e45d4a1e.png" />
        </Link>

        {/* Desktop nav */}
        <div className="hidden md:flex items-center gap-6">
          <Link to="/about" className="text-sm font-medium text-foreground hover:text-primary transition-colors">About</Link>
          <Link to="/services" className="text-sm font-medium text-foreground hover:text-primary transition-colors">Services</Link>
          <Link to="/contact" className="text-sm font-medium text-foreground hover:text-primary transition-colors">Contact</Link>
          <a href="https://collegecart.base44.app/" target="_blank" rel="noopener noreferrer" className="text-sm font-medium text-foreground hover:text-primary transition-colors">Order Now</a>
          <Link to="/partner" className="px-5 py-2 bg-primary text-primary-foreground rounded-lg text-sm font-semibold hover:bg-accent transition-colors">
            Partner With Us
          </Link>
        </div>

        {/* Mobile toggle */}
        <button onClick={() => setMenuOpen(!menuOpen)} className="md:hidden text-foreground">
          {menuOpen ? <X className="h-6 w-6" /> : <Menu className="h-6 w-6" />}
        </button>
      </div>

      {menuOpen &&
      <div className="md:hidden border-t border-border bg-background px-4 py-4 flex flex-col gap-3">
          <Link to="/about" className="text-sm font-medium text-foreground" onClick={() => setMenuOpen(false)}>About</Link>
          <Link to="/services" className="text-sm font-medium text-foreground" onClick={() => setMenuOpen(false)}>Services</Link>
          <Link to="/contact" className="text-sm font-medium text-foreground" onClick={() => setMenuOpen(false)}>Contact</Link>
          <a href="https://collegecart.base44.app/" target="_blank" rel="noopener noreferrer" className="text-sm font-medium text-foreground">Order Now</a>
          <Link to="/partner" className="px-5 py-2 bg-primary text-primary-foreground rounded-lg text-sm font-semibold text-center" onClick={() => setMenuOpen(false)}>
            Partner With Us
          </Link>
        </div>
      }
    </nav>);

};

export default Navbar;