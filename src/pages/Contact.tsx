import { useState, useRef } from "react";
import { motion } from "framer-motion";
import { Mail, Phone, MapPin, Send, MessageSquare, Loader2 } from "lucide-react";
import emailjs from "@emailjs/browser";
import Layout from "@/components/Layout";
import SEOHead from "@/components/SEOHead";
import { useToast } from "@/hooks/use-toast";

// 🔑 Apni EmailJS keys yahan lagao
const EMAILJS_SERVICE_ID = "service_ltdctc4";   // e.g. "service_abc123"
const EMAILJS_TEMPLATE_ID = "template_zki0sm5";  // e.g. "template_xyz456"
const EMAILJS_PUBLIC_KEY = "WqcZGJoXS7w53d00T";   // e.g. "aBcDeFgHiJkLmNoP"

const Contact = () => {
  const { toast } = useToast();
  const formRef = useRef<HTMLFormElement>(null);
  const [loading, setLoading] = useState(false);
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    phone: "",
    company: "",
    service: "",
    message: "",
  });

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!formRef.current) return;

    setLoading(true);

    try {
      await emailjs.sendForm(
        EMAILJS_SERVICE_ID,
        EMAILJS_TEMPLATE_ID,
        formRef.current,
        EMAILJS_PUBLIC_KEY
      );

      toast({
        title: "✅ Message Sent!",
        description: "We'll get back to you within 24 hours.",
      });

      // Form reset
      setFormData({
        name: "",
        email: "",
        phone: "",
        company: "",
        service: "",
        message: "",
      });

    } catch (error) {
      console.error("EmailJS Error:", error);
      toast({
        title: "❌ Failed to Send",
        description: "Something went wrong. Please try again or WhatsApp us.",
        variant: "destructive",
      });
    } finally {
      setLoading(false);
    }
  };

  const handleChange = (
    e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>
  ) => {
    setFormData((prev) => ({ ...prev, [e.target.name]: e.target.value }));
  };

  return (
    <Layout>
      <SEOHead
        title="Contact Us - Get a Free Quote"
        description="Contact Ilmorix for a free consultation. Get expert web development, digital marketing, and branding services in Karachi, Pakistan. Call +92 324 1287469."
      />

      {/* Hero */}
      <section className="bg-gradient-navy section-padding">
        <div className="container-wide">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            className="max-w-3xl"
          >
            <span className="inline-block px-4 py-1.5 rounded-full text-xs font-semibold tracking-wider uppercase mb-6 bg-gold/20 text-gold border border-gold/30">
              Contact Us
            </span>
            <h1 className="font-display text-4xl md:text-5xl lg:text-6xl font-bold text-primary-foreground leading-tight mb-6">
              Let's Start Your{" "}
              <span className="text-gradient-gold">Digital Journey</span>
            </h1>
            <p className="text-lg text-primary-foreground/70 leading-relaxed">
              Ready to transform your digital presence? Get in touch for a free
              consultation and quote.
            </p>
          </motion.div>
        </div>
      </section>

      {/* Main */}
      <section className="section-padding bg-background">
        <div className="container-wide">
          <div className="grid lg:grid-cols-[1fr,1.2fr] gap-12">

            {/* ── Contact Info ── */}
            <div>
              <h2 className="font-display text-2xl font-bold text-foreground mb-6">
                Get in Touch
              </h2>
              <div className="space-y-6 mb-10">
                <a href="mailto:info@ilmorix.com" className="flex items-start gap-4 group">
                  <div className="w-12 h-12 rounded-xl bg-royal/10 flex items-center justify-center flex-shrink-0">
                    <Mail className="w-5 h-5 text-royal" />
                  </div>
                  <div>
                    <div className="text-sm font-semibold text-foreground">Email</div>
                    <div className="text-sm text-muted-foreground group-hover:text-royal transition-colors">
                      info@ilmorix.com
                    </div>
                  </div>
                </a>

                <a href="tel:+923241287469" className="flex items-start gap-4 group">
                  <div className="w-12 h-12 rounded-xl bg-royal/10 flex items-center justify-center flex-shrink-0">
                    <Phone className="w-5 h-5 text-royal" />
                  </div>
                  <div>
                    <div className="text-sm font-semibold text-foreground">Phone</div>
                    <div className="text-sm text-muted-foreground group-hover:text-royal transition-colors">
                      +92 324 1287469
                    </div>
                  </div>
                </a>

                <a
                  href="https://wa.me/923241287469"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex items-start gap-4 group"
                >
                  <div className="w-12 h-12 rounded-xl bg-royal/10 flex items-center justify-center flex-shrink-0">
                    <MessageSquare className="w-5 h-5 text-royal" />
                  </div>
                  <div>
                    <div className="text-sm font-semibold text-foreground">WhatsApp</div>
                    <div className="text-sm text-muted-foreground group-hover:text-royal transition-colors">
                      +92 324 1287469
                    </div>
                  </div>
                </a>

                <div className="flex items-start gap-4">
                  <div className="w-12 h-12 rounded-xl bg-royal/10 flex items-center justify-center flex-shrink-0">
                    <MapPin className="w-5 h-5 text-royal" />
                  </div>
                  <div>
                    <div className="text-sm font-semibold text-foreground">Office</div>
                    <div className="text-sm text-muted-foreground">
                      Plot A 83 Ground Floor, Block 18 Gulberg Town, Karachi, Pakistan
                    </div>
                  </div>
                </div>
              </div>

              {/* Map */}
              <div className="rounded-2xl overflow-hidden border border-border h-64">
                <iframe
                  src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3617.6686633739796!2d67.06870901803815!3d24.943354997600064!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x3eb33f58bedb9f4f%3A0x29197c70daec709b!2silmorix!5e0!3m2!1sen!2s!4v1771869787449!5m2!1sen!2s"
                  width="100%"
                  height="100%"
                  style={{ border: 0 }}
                  allowFullScreen
                  loading="lazy"
                  referrerPolicy="no-referrer-when-downgrade"
                  title="Ilmorix Pakistan Office Location"
                />
              </div>
            </div>

            {/* ── Form ── */}
            <motion.div
              initial={{ opacity: 0, x: 30 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ delay: 0.2 }}
            >
              <form
                ref={formRef}
                onSubmit={handleSubmit}
                className="p-8 md:p-10 rounded-2xl bg-card border border-border shadow-soft"
              >
                <h3 className="font-display text-xl font-bold text-foreground mb-6">
                  Request a Free Quote
                </h3>

                <div className="grid sm:grid-cols-2 gap-4 mb-4">
                  <div>
                    <label className="block text-sm font-medium text-foreground mb-1.5">
                      Full Name *
                    </label>
                    <input
                      type="text"
                      name="name"
                      value={formData.name}
                      onChange={handleChange}
                      required
                      className="w-full px-4 py-3 rounded-lg border border-border bg-background text-sm text-foreground focus:outline-none focus:ring-2 focus:ring-royal/50 focus:border-royal transition-all"
                      placeholder="Your full name"
                    />
                  </div>
                  <div>
                    <label className="block text-sm font-medium text-foreground mb-1.5">
                      Email *
                    </label>
                    <input
                      type="email"
                      name="email"
                      value={formData.email}
                      onChange={handleChange}
                      required
                      className="w-full px-4 py-3 rounded-lg border border-border bg-background text-sm text-foreground focus:outline-none focus:ring-2 focus:ring-royal/50 focus:border-royal transition-all"
                      placeholder="your@email.com"
                    />
                  </div>
                </div>

                <div className="grid sm:grid-cols-2 gap-4 mb-4">
                  <div>
                    <label className="block text-sm font-medium text-foreground mb-1.5">
                      Phone
                    </label>
                    <input
                      type="tel"
                      name="phone"
                      value={formData.phone}
                      onChange={handleChange}
                      className="w-full px-4 py-3 rounded-lg border border-border bg-background text-sm text-foreground focus:outline-none focus:ring-2 focus:ring-royal/50 focus:border-royal transition-all"
                      placeholder="+92 XX XXX XXXX"
                    />
                  </div>
                  <div>
                    <label className="block text-sm font-medium text-foreground mb-1.5">
                      Company
                    </label>
                    <input
                      type="text"
                      name="company"
                      value={formData.company}
                      onChange={handleChange}
                      className="w-full px-4 py-3 rounded-lg border border-border bg-background text-sm text-foreground focus:outline-none focus:ring-2 focus:ring-royal/50 focus:border-royal transition-all"
                      placeholder="Your company name"
                    />
                  </div>
                </div>

                <div className="mb-4">
                  <label className="block text-sm font-medium text-foreground mb-1.5">
                    Service Needed
                  </label>
                  <select
                    name="service"
                    value={formData.service}
                    onChange={handleChange}
                    className="w-full px-4 py-3 rounded-lg border border-border bg-background text-sm text-foreground focus:outline-none focus:ring-2 focus:ring-royal/50 focus:border-royal transition-all"
                  >
                    <option value="">Select a service</option>
                    <option value="web">Web Development</option>
                    <option value="app">App Development</option>
                    <option value="seo">SEO Services</option>
                    <option value="ppc">Google Ads (PPC)</option>
                    <option value="social">Social Media Marketing</option>
                    <option value="design">UI/UX Design</option>
                    <option value="branding">Brand Identity</option>
                    <option value="other">Other</option>
                  </select>
                </div>

                <div className="mb-6">
                  <label className="block text-sm font-medium text-foreground mb-1.5">
                    Message *
                  </label>
                  <textarea
                    name="message"
                    value={formData.message}
                    onChange={handleChange}
                    required
                    rows={5}
                    className="w-full px-4 py-3 rounded-lg border border-border bg-background text-sm text-foreground focus:outline-none focus:ring-2 focus:ring-royal/50 focus:border-royal transition-all resize-none"
                    placeholder="Tell us about your project..."
                  />
                </div>

                <button
                  type="submit"
                  disabled={loading}
                  className="w-full flex items-center justify-center gap-2 px-8 py-4 rounded-lg bg-gradient-royal text-primary-foreground font-semibold hover:opacity-90 transition-opacity shadow-gold disabled:opacity-60 disabled:cursor-not-allowed"
                >
                  {loading ? (
                    <>
                      <Loader2 className="w-4 h-4 animate-spin" />
                      Sending...
                    </>
                  ) : (
                    <>
                      Send Message <Send className="w-4 h-4" />
                    </>
                  )}
                </button>
              </form>
            </motion.div>
          </div>
        </div>
      </section>
    </Layout>
  );
};

export default Contact;