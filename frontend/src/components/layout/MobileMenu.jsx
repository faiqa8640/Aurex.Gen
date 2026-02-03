import { Link, useLocation } from "react-router-dom";
import { X, ChevronRight } from "lucide-react";
import { Button } from "@/components/ui/button";
import { cn } from "@/lib/utils";

const MobileMenu = ({ isOpen, onClose }) => {
  const location = useLocation();

  const navLinks = [
    { name: "Home", path: "/" },
    { name: "Shop", path: "/shop" },
    { name: "Pendants", path: "/category/pendant" },
    { name: "Bracelets", path: "/category/bracelet" },
    { name: "Rings", path: "/category/ring" },
    { name: "Earrings", path: "/category/earring" },
    { name: "Anklets", path: "/category/anklet" },
    { name: "About", path: "/about" },
    { name: "Contact", path: "/contact" },
  ];

  const isActive = (path) => location.pathname === path;

  return (
    <>
      <div
        className={cn(
          "fixed inset-0 bg-foreground/50 z-50 transition-opacity duration-300 lg:hidden",
          isOpen ? "opacity-100" : "opacity-0 pointer-events-none"
        )}
        onClick={onClose}
      />

      <div
        className={cn(
          "fixed top-0 right-0 h-full w-80 max-w-[85vw] bg-card z-50 transform transition-transform duration-300 ease-out lg:hidden",
          isOpen ? "translate-x-0" : "translate-x-full"
        )}
      >
        <div className="flex flex-col h-full">
          <div className="flex items-center justify-between p-6 border-b border-border">
            <div className="flex items-center gap-2">
              <img src="/logo.png" alt="Logo" className="w-8 h-8 object-contain" />
              <div>
                <h2 className="font-display text-lg font-semibold leading-none">Aurex.gen</h2>
                <p className="text-[10px] text-muted-foreground uppercase tracking-wider">Fine Jewelry</p>
              </div>
            </div>
            <Button variant="ghost" size="icon" onClick={onClose}>
              <X className="h-5 w-5" />
            </Button>
          </div>

          <nav className="flex-1 overflow-y-auto py-6">
            {navLinks.map((link, index) => (
              <Link
                key={link.path}
                to={link.path}
                onClick={onClose}
                className={cn(
                  "flex items-center justify-between px-6 py-4 transition-colors duration-200",
                  isActive(link.path)
                    ? "bg-muted text-foreground"
                    : "text-muted-foreground hover:bg-muted/50 hover:text-foreground"
                )}
              >
                <span className="text-sm font-medium uppercase tracking-wide">
                  {link.name}
                </span>
                <ChevronRight className="h-4 w-4" />
              </Link>
            ))}
          </nav>

          <div className="p-6 border-t border-border space-y-3">
            <Link to="/login" onClick={onClose}>
              <Button variant="outline" className="w-full">Sign In</Button>
            </Link>
            <Link to="/signup" onClick={onClose}>
              <Button className="w-full">Create Account</Button>
            </Link>
          </div>
        </div>
      </div>
    </>
  );
};

export default MobileMenu;