import { useState } from "react";
import { Link } from "react-router-dom";
import { Mail, Phone, MapPin, Loader2 } from "lucide-react";
import emailjs from "@emailjs/browser";
import { useToast } from "@/hooks/use-toast";
 
// 🔑 Apni EmailJS keys yahan lagao
const EMAILJS_SERVICE_ID = "service_ltdctc4";   // e.g. "service_abc123"
const EMAILJS_NEWSLETTER_TEMPLATE = "template_cr9ap9n";  // e.g. "template_xyz456"
const EMAILJS_PUBLIC_KEY = "WqcZGJoXS7w53d00T";   // e.g. "aBcDeFgHiJkLmNoP"


const Footer = () => {
  const { toast } = useToast();
  const [email, setEmail]     = useState("");
  const [loading, setLoading] = useState(false);

  const handleNewsletter = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!email) return;
    setLoading(true);

    try {
      await emailjs.send(
        EMAILJS_SERVICE_ID,
        EMAILJS_NEWSLETTER_TEMPLATE,
        { subscriber_email: email },
        EMAILJS_PUBLIC_KEY
      );
      toast({ title: " Subscribed!", description: "You'll receive our latest updates soon." });
      setEmail("");
    } catch (error) {
      console.error("Newsletter error:", error);
      toast({ title: " Failed", description: "Please try again.", variant: "destructive" });
    } finally {
      setLoading(false);
    }
  };

  return (
    <footer className="bg-navy text-primary-foreground/80">
      <div className="container-wide section-padding">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-12">

          {/* ── Brand / Logo ── */}
          <div>
            <Link to="/" className="flex items-center mb-6">
              <img
                src="/logo.png"
                alt="Ilmorix — Knowledge Sparks Innovation"
                className="h-16 w-auto object-contain select-none"
                draggable={false}
              />
            </Link>
            <p className="text-sm leading-relaxed text-primary-foreground/60 mb-6">
              Pakistan's premier digital agency delivering innovative web, app, and marketing solutions for enterprises across Pakistan and beyond.
            </p>
            <div className="space-y-3">
              <a href="mailto:info@ilmorix.com" className="flex items-center gap-2 text-sm hover:text-gold transition-colors">
                <Mail className="w-4 h-4 text-gold" /> info@ilmorix.com
              </a>
              <a href="tel:+923241287469" className="flex items-center gap-2 text-sm hover:text-gold transition-colors">
                <Phone className="w-4 h-4 text-gold" /> +92 324 1287469
              </a>
              <p className="flex items-center gap-2 text-sm">
                <MapPin className="w-4 h-4 text-gold" /> Karachi, Pakistan
              </p>
            </div>
          </div>

          {/* ── Services ── */}
          <div>
            <h4 className="font-display font-semibold text-primary-foreground mb-6">Services</h4>
            <ul className="space-y-3 text-sm">
              {[
                { name: "Website Development",    href: "/services/web-app-development" },
                { name: "Mobile App Development", href: "/services/web-app-development" },
                { name: "SEO Services",           href: "/services/digital-marketing" },
                { name: "Google Ads (PPC)",       href: "/services/digital-marketing" },
                { name: "Social Media Marketing", href: "/services/digital-marketing" },
                { name: "UI/UX Design",           href: "/services/creative-branding" },
              ].map((item) => (
                <li key={item.name}>
                  <Link to={item.href} className="hover:text-gold transition-colors">{item.name}</Link>
                </li>
              ))}
            </ul>
          </div>

          {/* ── Company ── */}
          <div>
            <h4 className="font-display font-semibold text-primary-foreground mb-6">Company</h4>
            <ul className="space-y-3 text-sm">
              {[
                { name: "About Us",   href: "/about" },
                { name: "Portfolio",  href: "/portfolio" },
                { name: "Blog",       href: "/blog" },
                { name: "Contact Us", href: "/contact" },
              ].map((item) => (
                <li key={item.name}>
                  <Link to={item.href} className="hover:text-gold transition-colors">{item.name}</Link>
                </li>
              ))}
            </ul>
          </div>

          {/* ── Newsletter ── */}
          <div>
            <h4 className="font-display font-semibold text-primary-foreground mb-6">Stay Updated</h4>
            <p className="text-sm text-primary-foreground/60 mb-4">
              Get the latest insights on digital marketing, web development, and technology trends in Pakistan.
            </p>
            <form className="flex gap-2" onSubmit={handleNewsletter}>
              <input
                type="email"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                placeholder="Your email"
                required
                className="flex-1 px-4 py-2.5 rounded-lg bg-navy-light border border-primary-foreground/10 text-sm text-primary-foreground placeholder:text-primary-foreground/40 focus:outline-none focus:border-gold transition-colors"
              />
              <button
                type="submit"
                disabled={loading}
                className="px-4 py-2.5 rounded-lg bg-gradient-royal text-primary-foreground text-sm font-semibold hover:opacity-90 transition-opacity disabled:opacity-60 disabled:cursor-not-allowed flex items-center gap-1.5"
              >
                {loading ? <Loader2 className="w-4 h-4 animate-spin" /> : "Join"}
              </button>
            </form>
          </div>
        </div>

        {/* ── Bottom Bar ── */}
        <div className="mt-16 pt-8 border-t border-primary-foreground/10 flex flex-col md:flex-row justify-between items-center gap-4">
          <p className="text-sm text-primary-foreground/40">
            © 2025 Ilmorix. All rights reserved.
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