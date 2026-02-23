import { Link } from "react-router-dom";
import { motion } from "framer-motion";
import { Globe, BarChart3, Palette, ArrowRight, ChevronRight } from "lucide-react";
import Layout from "@/components/Layout";
import SEOHead from "@/components/SEOHead";
import SectionHeading from "@/components/SectionHeading";

const serviceCategories = [
  {
    icon: Globe,
    title: "Web & App Development",
    href: "/services/web-app-development",
    description: "From corporate websites to complex web applications and mobile apps, we build scalable, high-performance digital products.",
    items: ["Website Development", "Web Application Development", "Mobile App Development (iOS & Android)", "Custom Software Development"],
  },
  {
    icon: BarChart3,
    title: "Digital Marketing",
    href: "/services/digital-marketing",
    description: "Data-driven marketing strategies designed to dominate the Pakistan and UAE digital landscape.",
    items: ["SEO Services (Pakistan-focused)", "Local SEO Pakistan", "Technical SEO", "E-commerce SEO", "Google Ads (PPC)", "Social Media Marketing", "Conversion Rate Optimization (CRO)"],
  },
  {
    icon: Palette,
    title: "Creative & Branding",
    href: "/services/creative-branding",
    description: "Premium design and branding solutions that communicate trust, quality, and innovation.",
    items: ["Graphic Design", "UI/UX Design", "Brand Identity Design"],
  },
];

const fadeUp = {
  hidden: { opacity: 0, y: 30 },
  show: { opacity: 1, y: 0, transition: { duration: 0.5 } },
};

const container = {
  hidden: {},
  show: { transition: { staggerChildren: 0.15 } },
};

const Services = () => {
  return (
    <Layout>
      <SEOHead
        title="Digital Services in Pakistan"
        description="Explore Ilmorix's comprehensive digital services including web development, app development, SEO, digital marketing, and branding solutions in Karachi , Pakistan."
      />

      <section className="bg-gradient-navy section-padding">
        <div className="container-wide">
          <motion.div initial={{ opacity: 0, y: 30 }} animate={{ opacity: 1, y: 0 }} className="max-w-3xl">
            <span className="inline-block px-4 py-1.5 rounded-full text-xs font-semibold tracking-wider uppercase mb-6 bg-gold/20 text-gold border border-gold/30">
              Our Services
            </span>
            <h1 className="font-display text-4xl md:text-5xl lg:text-6xl font-bold text-primary-foreground leading-tight mb-6">
              Comprehensive <span className="text-gradient-gold">Digital Solutions</span>
            </h1>
            <p className="text-lg text-primary-foreground/70 leading-relaxed">
              End-to-end digital services tailored for the UAE market — from development and marketing to design and branding.
            </p>
          </motion.div>
        </div>
      </section>

      <section className="section-padding bg-background">
        <div className="container-wide">
          <motion.div variants={container} initial="hidden" whileInView="show" viewport={{ once: true }} className="space-y-12">
            {serviceCategories.map((cat) => (
              <motion.div key={cat.title} variants={fadeUp} className="p-8 md:p-12 rounded-2xl bg-card border border-border hover:shadow-medium transition-all">
                <div className="grid md:grid-cols-[1fr,1.5fr] gap-8">
                  <div>
                    <div className="w-14 h-14 rounded-xl bg-royal/10 flex items-center justify-center mb-6">
                      <cat.icon className="w-6 h-6 text-royal" />
                    </div>
                    <h2 className="font-display text-2xl font-bold text-foreground mb-4">{cat.title}</h2>
                    <p className="text-muted-foreground leading-relaxed mb-6">{cat.description}</p>
                    <Link to={cat.href} className="inline-flex items-center gap-2 text-sm font-semibold text-royal hover:gap-3 transition-all">
                      Explore Services <ArrowRight className="w-4 h-4" />
                    </Link>
                  </div>
                  <div className="grid sm:grid-cols-2 gap-3">
                    {cat.items.map((item) => (
                      <div key={item} className="flex items-center gap-3 p-3 rounded-lg bg-secondary text-sm text-foreground">
                        <ChevronRight className="w-4 h-4 text-gold flex-shrink-0" />
                        {item}
                      </div>
                    ))}
                  </div>
                </div>
              </motion.div>
            ))}
          </motion.div>
        </div>
      </section>

      {/* CTA */}
      <section className="section-padding bg-gradient-navy">
        <div className="container-wide text-center">
          <motion.div initial={{ opacity: 0, y: 30 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }}>
            <h2 className="font-display text-3xl md:text-4xl font-bold text-primary-foreground mb-6">
              Need a Custom Solution?
            </h2>
            <p className="text-lg text-primary-foreground/70 mb-8 max-w-2xl mx-auto">
              Every business is unique. Let's discuss your specific requirements and build a tailored digital strategy.
            </p>
            <Link to="/contact" className="inline-flex items-center gap-2 px-8 py-4 rounded-lg bg-gradient-royal text-primary-foreground font-semibold hover:opacity-90 transition-opacity shadow-gold">
              Get a Free Consultation <ArrowRight className="w-4 h-4" />
            </Link>
          </motion.div>
        </div>
      </section>
    </Layout>
  );
};

export default Services;
