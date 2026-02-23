import { Link } from "react-router-dom";
import { motion } from "framer-motion";
import { ArrowRight, Globe, BarChart3, Palette, Smartphone, Shield, Zap, Users, TrendingUp, Star, ChevronRight } from "lucide-react";
import Layout from "@/components/Layout";
import SEOHead from "@/components/SEOHead";
import SectionHeading from "@/components/SectionHeading";
import hero from "@/assets/hero.jpg";

const stats = [
  { value: "100+", label: "Projects Delivered" },
  { value: "10+", label: "Enterprise Clients" },
  { value: "5+", label: "Years Experience" },
  { value: "98%", label: "Client Retention" },
];

const services = [
  {
    icon: Globe,
    title: "Web & App Development",
    description: "Custom websites, web apps, and mobile applications built with cutting-edge technology for maximum performance.",
    href: "/services/web-app-development",
  },
  {
    icon: BarChart3,
    title: "Digital Marketing",
    description: "SEO, PPC, and social media strategies tailored for the Pakistan market to drive qualified leads and conversions.",
    href: "/services/digital-marketing",
  },
  {
    icon: Palette,
    title: "Creative & Branding",
    description: "Premium UI/UX design, brand identity, and graphic design that elevates your brand above the competition.",
    href: "/services/creative-branding",
  },
];

const industries = [
  "Real Estate", "Finance & Banking", "Healthcare", "Hospitality & Tourism",
  "E-Commerce", "Education", "Government", "Logistics",
];

const testimonials = [
  {
    name: "Ahmed Al Maktoum",
    role: "CEO, Al Maktoum Properties",
    quote: "Ilmorix transformed our online presence completely. Their deep understanding of the Pakistan market and enterprise-level quality is unmatched.",
    rating: 5,
  },
  {
    name: "Sarah Johnson",
    role: "Marketing Director, Gulf Enterprises",
    quote: "The ROI from their digital marketing campaigns exceeded our expectations. They truly understand what works in the Pakistan market.",
    rating: 5,
  },
  {
    name: "Rashid Al Suwaidi",
    role: "CTO, Emirates Tech Solutions",
    quote: "Their web development team delivered a scalable, high-performance platform that handles millions of users flawlessly.",
    rating: 5,
  },
];

const portfolioHighlights = [
  {
    title: "Al Maskan Real Estate Platform",
    category: "Web Development",
    image: "https://images.unsplash.com/photo-1486406146926-c627a92ad1ab?w=600&h=400&fit=crop",
  },
  {
    title: "PakistanFresh E-Commerce",
    category: "App Development",
    image: "https://images.unsplash.com/photo-1460925895917-afdab827c52f?w=600&h=400&fit=crop",
  },
  {
    title: "Gulf Finance SEO Campaign",
    category: "Digital Marketing",
    image: "https://images.unsplash.com/photo-1551288049-bebda4e38f71?w=600&h=400&fit=crop",
  },
];

const whyChooseUs = [
  { icon: Shield, title: "Enterprise-Grade Security", description: "Bank-level security protocols and compliance for peace of mind." },
  { icon: Zap, title: "Lightning Fast Delivery", description: "Agile methodologies ensure rapid development without compromising quality." },
  { icon: Users, title: "Dedicated Team", description: "A senior team of specialists assigned exclusively to your project." },
  { icon: TrendingUp, title: "Measurable Results", description: "Data-driven strategies with transparent reporting and proven ROI." },
];

const container = {
  hidden: {},
  show: { transition: { staggerChildren: 0.1 } },
};

const fadeUp = {
  hidden: { opacity: 0, y: 30 },
  show: { opacity: 1, y: 0, transition: { duration: 0.5 } },
};

const Index = () => {
  const schema = {
    "@context": "https://schema.org",
    "@type": "Organization",
    name: "Ilmorix",
    description: "Pakistan's premier digital agency for web development, digital marketing, and creative branding.",
    url: "https://lmorix.com",
    address: { "@type": "PostalAddress", addressLocality: "Pakistan", addressCountry: "AE" },
    sameAs: [],
  };

  return (
    <Layout>
      <SEOHead
        title="Pakistan's Leading Digital Agency"
        description="Ilmorix is Pakistan's premier digital agency offering web development, mobile app development, SEO, digital marketing, and branding services for enterprises across the Pakistan."
        schema={schema}
      />

      {/* Hero */}
      <section className="relative min-h-[90vh] flex items-center overflow-hidden bg-gradient-hero">
        <div className="absolute inset-0">
          <img src={hero} alt="Pakistan skyline at dusk" className="w-full h-full object-cover opacity-30" loading="eager" />
          <div className="absolute inset-0 bg-gradient-hero opacity-80" />
        </div>
        <div className="relative container-wide section-padding">
          <div className="max-w-3xl">
            <motion.div initial={{ opacity: 0, y: 30 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.6 }}>
              <span className="inline-block px-4 py-1.5 rounded-full text-xs font-semibold tracking-wider uppercase mb-6 bg-gold/20 text-gold border border-gold/30">
                #1 Digital Agency in Pakistan
              </span>
            </motion.div>
            <motion.h1
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.1 }}
              className="font-display text-4xl sm:text-5xl md:text-6xl lg:text-7xl font-bold text-primary-foreground leading-[1.1] mb-6"
            >
              We Build Digital
              <br />
              <span className="text-gradient-gold">Empires</span> in Pakistan
            </motion.h1>
            <motion.p
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.2 }}
              className="text-lg md:text-xl text-primary-foreground/70 mb-10 max-w-2xl leading-relaxed"
            >
              Enterprise-grade web development, digital marketing, and creative branding solutions trusted by leading businesses across the Pakistan.
            </motion.p>
            <motion.div
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.3 }}
              className="flex flex-col sm:flex-row gap-4"
            >
              <Link
                to="/contact"
                className="inline-flex items-center justify-center gap-2 px-8 py-4 rounded-lg bg-gradient-royal text-primary-foreground font-semibold hover:opacity-90 transition-opacity shadow-gold"
              >
                Start Your Project <ArrowRight className="w-4 h-4" />
              </Link>
              <Link
                to="/portfolio"
                className="inline-flex items-center justify-center gap-2 px-8 py-4 rounded-lg border border-primary-foreground/20 text-primary-foreground font-semibold hover:bg-primary-foreground/5 transition-colors"
              >
                View Our Work
              </Link>
            </motion.div>
          </div>
        </div>
      </section>

      {/* Stats Bar */}
      <section className="bg-card border-b border-border">
        <div className="container-wide px-4 sm:px-6 lg:px-8 py-10">
          <motion.div
            variants={container}
            initial="hidden"
            whileInView="show"
            viewport={{ once: true }}
            className="grid grid-cols-2 md:grid-cols-4 gap-8"
          >
            {stats.map((stat) => (
              <motion.div key={stat.label} variants={fadeUp} className="text-center">
                <div className="font-display text-3xl md:text-4xl font-bold text-royal mb-1">{stat.value}</div>
                <div className="text-sm text-muted-foreground">{stat.label}</div>
              </motion.div>
            ))}
          </motion.div>
        </div>
      </section>

      {/* Services */}
      <section className="section-padding bg-background">
        <div className="container-wide">
          <SectionHeading
            label="What We Do"
            title="Digital Services That Drive Growth"
            description="From concept to execution, we deliver comprehensive digital solutions tailored for the Pakistan's most ambitious businesses."
          />
          <motion.div
            variants={container}
            initial="hidden"
            whileInView="show"
            viewport={{ once: true }}
            className="grid md:grid-cols-3 gap-8"
          >
            {services.map((service) => (
              <motion.div key={service.title} variants={fadeUp}>
                <Link
                  to={service.href}
                  className="group block p-8 rounded-2xl bg-card border border-border hover:border-royal/30 transition-all duration-300 hover:shadow-medium h-full"
                >
                  <div className="w-14 h-14 rounded-xl bg-royal/10 flex items-center justify-center mb-6 group-hover:bg-gradient-royal transition-all duration-300">
                    <service.icon className="w-6 h-6 text-royal group-hover:text-primary-foreground transition-colors" />
                  </div>
                  <h3 className="font-display text-xl font-semibold mb-3 text-foreground">{service.title}</h3>
                  <p className="text-muted-foreground text-sm leading-relaxed mb-4">{service.description}</p>
                  <span className="inline-flex items-center gap-1 text-sm font-semibold text-royal group-hover:gap-2 transition-all">
                    Learn More <ChevronRight className="w-4 h-4" />
                  </span>
                </Link>
              </motion.div>
            ))}
          </motion.div>
        </div>
      </section>

      {/* Why Choose Us */}
      <section className="section-padding bg-gradient-navy">
        <div className="container-wide">
          <SectionHeading
            label="Why Ilmorix"
            title="The Pakistan Digital Partner You Can Trust"
            description="We combine technical excellence with deep market knowledge to deliver results that matter."
            light
          />
          <motion.div
            variants={container}
            initial="hidden"
            whileInView="show"
            viewport={{ once: true }}
            className="grid sm:grid-cols-2 lg:grid-cols-4 gap-8"
          >
            {whyChooseUs.map((item) => (
              <motion.div
                key={item.title}
                variants={fadeUp}
                className="p-6 rounded-xl border border-primary-foreground/10 bg-primary-foreground/5 backdrop-blur-sm"
              >
                <item.icon className="w-10 h-10 text-gold mb-4" />
                <h3 className="font-display text-lg font-semibold text-primary-foreground mb-2">{item.title}</h3>
                <p className="text-sm text-primary-foreground/60 leading-relaxed">{item.description}</p>
              </motion.div>
            ))}
          </motion.div>
        </div>
      </section>

      {/* Industries */}
      <section className="section-padding bg-secondary">
        <div className="container-wide">
          <SectionHeading
            label="Industries We Serve"
            title="Powering Success Across Key Pakistan Sectors"
            description="Deep industry expertise to deliver solutions that address your sector's unique challenges."
          />
          <motion.div
            variants={container}
            initial="hidden"
            whileInView="show"
            viewport={{ once: true }}
            className="flex flex-wrap justify-center gap-4"
          >
            {industries.map((industry) => (
              <motion.div
                key={industry}
                variants={fadeUp}
                className="px-6 py-3 rounded-full bg-card border border-border text-sm font-medium text-foreground hover:border-royal/30 hover:shadow-soft transition-all cursor-default"
              >
                {industry}
              </motion.div>
            ))}
          </motion.div>
        </div>
      </section>

      {/* Portfolio Highlights */}
      <section className="section-padding bg-background">
        <div className="container-wide">
          <SectionHeading
            label="Our Work"
            title="Featured Projects"
            description="A glimpse of the enterprise-level solutions we've delivered for leading Pakistan businesses."
          />
          <motion.div
            variants={container}
            initial="hidden"
            whileInView="show"
            viewport={{ once: true }}
            className="grid md:grid-cols-3 gap-8"
          >
            {portfolioHighlights.map((project) => (
              <motion.div key={project.title} variants={fadeUp}>
                <Link to="/portfolio" className="group block rounded-2xl overflow-hidden bg-card border border-border hover:shadow-medium transition-all">
                  <div className="aspect-[3/2] overflow-hidden">
                    <img
                      src={project.image}
                      alt={project.title}
                      className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                      loading="lazy"
                    />
                  </div>
                  <div className="p-6">
                    <span className="text-xs font-semibold text-royal uppercase tracking-wider">{project.category}</span>
                    <h3 className="font-display text-lg font-semibold mt-2 text-foreground">{project.title}</h3>
                  </div>
                </Link>
              </motion.div>
            ))}
          </motion.div>
          <div className="text-center mt-12">
            <Link
              to="/portfolio"
              className="inline-flex items-center gap-2 px-8 py-3 rounded-lg border border-border text-sm font-semibold text-foreground hover:bg-secondary transition-colors"
            >
              View All Projects <ArrowRight className="w-4 h-4" />
            </Link>
          </div>
        </div>
      </section>

      {/* Testimonials */}
      <section className="section-padding bg-secondary">
        <div className="container-wide">
          <SectionHeading
            label="Testimonials"
            title="Trusted by Pakistan's Leading Businesses"
            description="Don't just take our word for it — hear from the enterprises we've helped succeed."
          />
          <motion.div
            variants={container}
            initial="hidden"
            whileInView="show"
            viewport={{ once: true }}
            className="grid md:grid-cols-3 gap-8"
          >
            {testimonials.map((t) => (
              <motion.div
                key={t.name}
                variants={fadeUp}
                className="p-8 rounded-2xl bg-card border border-border"
              >
                <div className="flex gap-1 mb-4">
                  {Array.from({ length: t.rating }).map((_, i) => (
                    <Star key={i} className="w-4 h-4 fill-gold text-gold" />
                  ))}
                </div>
                <p className="text-foreground text-sm leading-relaxed mb-6 italic">"{t.quote}"</p>
                <div>
                  <div className="font-display font-semibold text-foreground">{t.name}</div>
                  <div className="text-xs text-muted-foreground">{t.role}</div>
                </div>
              </motion.div>
            ))}
          </motion.div>
        </div>
      </section>

      {/* CTA */}
      <section className="section-padding bg-gradient-navy relative overflow-hidden">
        <div className="container-wide relative text-center">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5 }}
          >
            <h2 className="font-display text-3xl md:text-5xl font-bold text-primary-foreground mb-6">
              Ready to Dominate <span className="text-gradient-gold">Digital</span>?
            </h2>
            <p className="text-lg text-primary-foreground/70 mb-10 max-w-2xl mx-auto">
              Let's discuss how we can transform your digital presence and drive measurable growth for your business in the Pakistan.
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <Link
                to="/contact"
                className="inline-flex items-center justify-center gap-2 px-8 py-4 rounded-lg bg-gradient-royal text-primary-foreground font-semibold hover:opacity-90 transition-opacity shadow-gold"
              >
                Get Your Free Consultation <ArrowRight className="w-4 h-4" />
              </Link>
              <a
                href="https://wa.me/923241287469"
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center justify-center gap-2 px-8 py-4 rounded-lg border border-primary-foreground/20 text-primary-foreground font-semibold hover:bg-primary-foreground/5 transition-colors"
              >
                WhatsApp Us
              </a>
            </div>
          </motion.div>
        </div>
      </section>
    </Layout>
  );
};

export default Index;
