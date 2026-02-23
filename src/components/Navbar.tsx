import { useState } from "react";
import { Link, useLocation } from "react-router-dom";
import { Menu, X, ChevronDown } from "lucide-react";
import { motion, AnimatePresence } from "framer-motion";

const services = [
  { name: "Web & App Development", href: "/services/web-app-development" },
  { name: "Digital Marketing", href: "/services/digital-marketing" },
  { name: "Creative & Branding", href: "/services/creative-branding" },
];

const navLinks = [
  { name: "Home", href: "/" },
  { name: "About", href: "/about" },
  { name: "Services", href: "/services", children: services },
  { name: "Portfolio", href: "/portfolio" },
  { name: "Blog", href: "/blog" },
  { name: "Contact", href: "/contact" },
];

const Navbar = () => {
  const [mobileOpen, setMobileOpen] = useState(false);
  const [servicesOpen, setServicesOpen] = useState(false);
  const location = useLocation();

  return (
    <header className="fixed top-0 left-0 right-0 z-50 bg-navy/95 backdrop-blur-md border-b border-primary-foreground/10">
      <nav className="container-wide flex items-center justify-between h-20 px-4 sm:px-6 lg:px-8">

        {/* ── LOGO ── */}
        <Link to="/" className="flex items-center">
          <img
            src="/logo.png"
            alt="Ilmorix — Knowledge Sparks Innovation"
            className="
              h-10          /* mobile: 40px tall */
              sm:h-12       /* tablet: 48px tall */
              lg:h-20        /* desktop: 80px tall */
              w-auto        /* maintain aspect ratio */
              object-contain
              select-none
            "
            draggable={false}
          />
        </Link>

        {/* ── Desktop Nav ── */}
        <div className="hidden lg:flex items-center gap-8">
          {navLinks.map((link) => (
            <div key={link.name} className="relative group">
              {link.children ? (
                <button
                  className="flex items-center gap-1 text-sm font-medium transition-colors text-primary-foreground/80 hover:text-gold"
                >
                  {link.name}
                  <ChevronDown className="w-3.5 h-3.5" />
                </button>
              ) : (
                <Link
                  to={link.href}
                  className={`text-sm font-medium transition-colors ${location.pathname === link.href
                      ? "text-gold"
                      : "text-primary-foreground/80 hover:text-gold"
                    }`}
                >
                  {link.name}
                </Link>
              )}

              {link.children && (
                <div className="absolute top-full left-0 pt-2 opacity-0 invisible group-hover:opacity-100 group-hover:visible transition-all duration-200">
                  <div className="bg-card rounded-lg shadow-strong border border-border p-2 min-w-[220px]">
                    {link.children.map((child) => (
                      <Link
                        key={child.name}
                        to={child.href}
                        className="block px-4 py-2.5 text-sm rounded-md hover:bg-secondary transition-colors text-foreground"
                      >
                        {child.name}
                      </Link>
                    ))}
                  </div>
                </div>
              )}
            </div>
          ))}
        </div>

        {/* ── CTA Button ── */}
        <div className="hidden lg:flex items-center gap-4">
          <Link
            to="/contact"
            className="px-6 py-2.5 text-sm font-semibold rounded-lg bg-gradient-royal text-primary-foreground hover:opacity-90 transition-opacity shadow-gold"
          >
            Get a Quote
          </Link>
        </div>

        {/* ── Mobile Toggle ── */}
        <button
          onClick={() => setMobileOpen(!mobileOpen)}
          className="lg:hidden text-primary-foreground p-1"
          aria-label={mobileOpen ? "Close menu" : "Open menu"}
        >
          {mobileOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
        </button>
      </nav>

      {/* ── Mobile Menu ── */}
      <AnimatePresence>
        {mobileOpen && (
          <motion.div
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: "auto" }}
            exit={{ opacity: 0, height: 0 }}
            className="lg:hidden bg-navy border-t border-primary-foreground/10 overflow-hidden"
          >
            <div className="px-4 py-6 space-y-2">
              {navLinks.map((link) => (
                <div key={link.name}>
                  {link.children ? (
                    <>
                      <button
                        onClick={() => setServicesOpen(!servicesOpen)}
                        className="flex items-center justify-between w-full py-3 text-primary-foreground/80 text-sm font-medium"
                      >
                        {link.name}
                        <ChevronDown
                          className={`w-4 h-4 transition-transform duration-200 ${servicesOpen ? "rotate-180" : ""
                            }`}
                        />
                      </button>
                      <AnimatePresence>
                        {servicesOpen && (
                          <motion.div
                            initial={{ opacity: 0, height: 0 }}
                            animate={{ opacity: 1, height: "auto" }}
                            exit={{ opacity: 0, height: 0 }}
                            className="pl-4 space-y-1 overflow-hidden"
                          >
                            {link.children.map((child) => (
                              <Link
                                key={child.name}
                                to={child.href}
                                onClick={() => setMobileOpen(false)}
                                className="block py-2 text-sm text-primary-foreground/60 hover:text-gold transition-colors"
                              >
                                {child.name}
                              </Link>
                            ))}
                          </motion.div>
                        )}
                      </AnimatePresence>
                    </>
                  ) : (
                    <Link
                      to={link.href}
                      onClick={() => setMobileOpen(false)}
                      className={`block py-3 text-sm font-medium transition-colors ${location.pathname === link.href
                          ? "text-gold"
                          : "text-primary-foreground/80 hover:text-gold"
                        }`}
                    >
                      {link.name}
                    </Link>
                  )}
                </div>
              ))}

              <Link
                to="/contact"
                onClick={() => setMobileOpen(false)}
                className="block mt-4 px-6 py-3 text-center text-sm font-semibold rounded-lg bg-gradient-royal text-primary-foreground"
              >
                Get a Quote
              </Link>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </header>
  );
};

export default Navbar;