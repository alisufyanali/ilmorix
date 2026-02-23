import { Link } from "react-router-dom";
import { Mail, Phone, MapPin } from "lucide-react";

const Footer = () => {
  return (
    <footer className="bg-navy text-primary-foreground/80">
      <div className="container-wide section-padding">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-12">
          {/* Brand */}
          <div>
            <Link to="/" className="flex items-center gap-2 mb-6">
              <div className="w-10 h-10 rounded-lg bg-gradient-royal flex items-center justify-center">
                <span className="font-display font-bold text-lg text-primary-foreground">N</span>
              </div>
              <span className="font-display font-bold text-xl text-primary-foreground">
                Nexus<span className="text-gold">Digital</span>
              </span>
            </Link>
            <p className="text-sm leading-relaxed text-primary-foreground/60 mb-6">
              Pakistan's premier digital agency delivering innovative web, app, and marketing solutions for enterprises across the Pakistan and beyond.
            </p>
            <div className="space-y-3">
              <a href="mailto:info@ilmorix.com" className="flex items-center gap-2 text-sm hover:text-gold transition-colors">
                <Mail className="w-4 h-4 text-gold" /> info@ilmorix.com
              </a>
              <a href="tel:+923241287469" className="flex items-center gap-2 text-sm hover:text-gold transition-colors">
                <Phone className="w-4 h-4 text-gold" /> +92 324 1287469
              </a>
              <p className="flex items-center gap-2 text-sm">
                <MapPin className="w-4 h-4 text-gold" /> Karachi ,Pakistan
              </p>
            </div>
          </div>

          {/* Services */}
          <div>
            <h4 className="font-display font-semibold text-primary-foreground mb-6">Services</h4>
            <ul className="space-y-3 text-sm">
              {[
                { name: "Website Development", href: "/services/web-app-development" },
                { name: "Mobile App Development", href: "/services/web-app-development" },
                { name: "SEO Services", href: "/services/digital-marketing" },
                { name: "Google Ads (PPC)", href: "/services/digital-marketing" },
                { name: "Social Media Marketing", href: "/services/digital-marketing" },
                { name: "UI/UX Design", href: "/services/creative-branding" },
              ].map((item) => (
                <li key={item.name}>
                  <Link to={item.href} className="hover:text-gold transition-colors">{item.name}</Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Company */}
          <div>
            <h4 className="font-display font-semibold text-primary-foreground mb-6">Company</h4>
            <ul className="space-y-3 text-sm">
              {[
                { name: "About Us", href: "/about" },
                { name: "Portfolio", href: "/portfolio" },
                { name: "Blog", href: "/blog" },
                { name: "Contact Us", href: "/contact" },
              ].map((item) => (
                <li key={item.name}>
                  <Link to={item.href} className="hover:text-gold transition-colors">{item.name}</Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Newsletter */}
          <div>
            <h4 className="font-display font-semibold text-primary-foreground mb-6">Stay Updated</h4>
            <p className="text-sm text-primary-foreground/60 mb-4">
              Get the latest insights on digital marketing, web development, and technology trends in Pakistan.
            </p>
            <form className="flex gap-2" onSubmit={(e) => e.preventDefault()}>
              <input
                type="email"
                placeholder="Your email"
                className="flex-1 px-4 py-2.5 rounded-lg bg-navy-light border border-primary-foreground/10 text-sm text-primary-foreground placeholder:text-primary-foreground/40 focus:outline-none focus:border-gold"
              />
              <button
                type="submit"
                className="px-4 py-2.5 rounded-lg bg-gradient-royal text-primary-foreground text-sm font-semibold hover:opacity-90 transition-opacity"
              >
                Join
              </button>
            </form>
          </div>
        </div>

        <div className="mt-16 pt-8 border-t border-primary-foreground/10 flex flex-col md:flex-row justify-between items-center gap-4">
          <p className="text-sm text-primary-foreground/40">
            © {new Date().getFullYear()} NexusDigital. All rights reserved.
          </p>
          <div className="flex gap-6 text-sm text-primary-foreground/40">
            <a href="#" className="hover:text-gold transition-colors">Privacy Policy</a>
            <a href="#" className="hover:text-gold transition-colors">Terms of Service</a>
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
