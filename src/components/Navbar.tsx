import { ShoppingCart, Menu, X } from "lucide-react";
import { useState } from "react";

const Navbar = () => {
  const [menuOpen, setMenuOpen] = useState(false);

  return (
    <nav className="sticky top-0 z-50 bg-background/95 backdrop-blur-sm border-b border-border">
      <div className="container mx-auto px-4 py-3 flex items-center justify-between">
        <div className="flex items-center gap-2">
          <ShoppingCart className="h-8 w-8 text-primary" />
          <span className="text-2xl font-heading font-bold text-primary">CollegeCart</span>
        </div>

        {/* Desktop nav */}
        <div className="hidden md:flex items-center gap-6">
          <a href="#" className="text-sm font-medium text-foreground hover:text-primary transition-colors">Sign In</a>
          <span className="text-border">|</span>
          <a href="#" className="text-sm font-medium text-foreground hover:text-primary transition-colors">Partner With Us</a>
          <a href="#" className="px-5 py-2 bg-primary text-primary-foreground rounded-lg text-sm font-semibold hover:bg-accent transition-colors">
            Partner With Us
          </a>
        </div>

        {/* Mobile toggle */}
        <button onClick={() => setMenuOpen(!menuOpen)} className="md:hidden text-foreground">
          {menuOpen ? <X className="h-6 w-6" /> : <Menu className="h-6 w-6" />}
        </button>
      </div>

      {menuOpen && (
        <div className="md:hidden border-t border-border bg-background px-4 py-4 flex flex-col gap-3">
          <a href="#" className="text-sm font-medium text-foreground">Sign In</a>
          <a href="#" className="text-sm font-medium text-foreground">Partner With Us</a>
          <a href="#" className="px-5 py-2 bg-primary text-primary-foreground rounded-lg text-sm font-semibold text-center">
            Partner With Us
          </a>
        </div>
      )}
    </nav>
  );
};

export default Navbar;
