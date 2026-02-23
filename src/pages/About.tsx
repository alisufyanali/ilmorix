import { Link } from "react-router-dom";
import { motion } from "framer-motion";
import { Target, Eye, Award, Users, CheckCircle, ArrowRight } from "lucide-react";
import Layout from "@/components/Layout";
import SEOHead from "@/components/SEOHead";
import SectionHeading from "@/components/SectionHeading";

const values = [
  { icon: Target, title: "Innovation First", description: "We embrace cutting-edge technologies and methodologies to deliver solutions that set new industry standards." },
  { icon: Award, title: "Excellence Always", description: "Every line of code, every pixel, every strategy is crafted with meticulous attention to quality." },
  { icon: Users, title: "Client Partnership", description: "We don't just deliver projects — we build lasting partnerships that drive continuous growth." },
  { icon: CheckCircle, title: "Results Driven", description: "Our success is measured by your success. We focus on delivering tangible, measurable business outcomes." },
];

const expertise = [
  "Enterprise Web Applications",
  "Native & Cross-Platform Mobile Apps",
  "Search Engine Optimization (SEO)",
  "Pay-Per-Click Advertising (PPC)",
  "Social Media Strategy & Management",
  "Brand Identity & Visual Design",
  "UI/UX Design & Research",
  "Conversion Rate Optimization",
];

const fadeUp = {
  hidden: { opacity: 0, y: 30 },
  show: { opacity: 1, y: 0, transition: { duration: 0.5 } },
};

const container = {
  hidden: {},
  show: { transition: { staggerChildren: 0.1 } },
};

const About = () => {
  return (
    <Layout>
      <SEOHead
        title="About Us - Pakistan Digital Agency"
        description="Learn about Ilmorix, Pakistan's trusted digital agency with 5+ years of experience delivering enterprise-grade web, app, and marketing solutions across the Pakistan."
      />

      {/* Hero */}
      <section className="bg-gradient-navy section-padding">
        <div className="container-wide">
          <motion.div initial={{ opacity: 0, y: 30 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.6 }} className="max-w-3xl">
            <span className="inline-block px-4 py-1.5 rounded-full text-xs font-semibold tracking-wider uppercase mb-6 bg-gold/20 text-gold border border-gold/30">
              About Ilmorix
            </span>
            <h1 className="font-display text-4xl md:text-5xl lg:text-6xl font-bold text-primary-foreground leading-tight mb-6">
              Pakistan's Trusted <span className="text-gradient-gold">Digital Partner</span>
            </h1>
            <p className="text-lg text-primary-foreground/70 leading-relaxed">
              For over 15 years, we've been helping enterprises across the Pakistan transform their digital presence, drive growth, and build lasting competitive advantages.
            </p>
          </motion.div>
        </div>
      </section>

      {/* Mission & Vision */}
      <section className="section-padding bg-background">
        <div className="container-wide">
          <div className="grid md:grid-cols-2 gap-12">
            <motion.div initial={{ opacity: 0, x: -30 }} whileInView={{ opacity: 1, x: 0 }} viewport={{ once: true }} className="p-8 rounded-2xl bg-card border border-border">
              <div className="w-14 h-14 rounded-xl bg-royal/10 flex items-center justify-center mb-6">
                <Target className="w-6 h-6 text-royal" />
              </div>
              <h2 className="font-display text-2xl font-bold text-foreground mb-4">Our Mission</h2>
              <p className="text-muted-foreground leading-relaxed">
                To empower Pakistan businesses with world-class digital solutions that drive measurable growth, enhance brand authority, and create lasting competitive advantages in an increasingly digital marketplace.
              </p>
            </motion.div>
            <motion.div initial={{ opacity: 0, x: 30 }} whileInView={{ opacity: 1, x: 0 }} viewport={{ once: true }} className="p-8 rounded-2xl bg-card border border-border">
              <div className="w-14 h-14 rounded-xl bg-gold/10 flex items-center justify-center mb-6">
                <Eye className="w-6 h-6 text-gold" />
              </div>
              <h2 className="font-display text-2xl font-bold text-foreground mb-4">Our Vision</h2>
              <p className="text-muted-foreground leading-relaxed">
                To be the most trusted and innovative digital agency in the Middle East, setting the standard for excellence in web development, digital marketing, and creative solutions.
              </p>
            </motion.div>
          </div>
        </div>
      </section>

      {/* Why Trust Us */}
      <section className="section-padding bg-secondary">
        <div className="container-wide">
          <SectionHeading
            label="Our Values"
            title="Why Businesses Trust Ilmorix"
            description="We've built our reputation on four core pillars that guide every project and every client relationship."
          />
          <motion.div variants={container} initial="hidden" whileInView="show" viewport={{ once: true }} className="grid sm:grid-cols-2 lg:grid-cols-4 gap-8">
            {values.map((v) => (
              <motion.div key={v.title} variants={fadeUp} className="p-6 rounded-xl bg-card border border-border text-center">
                <v.icon className="w-10 h-10 text-royal mx-auto mb-4" />
                <h3 className="font-display text-lg font-semibold text-foreground mb-2">{v.title}</h3>
                <p className="text-sm text-muted-foreground leading-relaxed">{v.description}</p>
              </motion.div>
            ))}
          </motion.div>
        </div>
      </section>

      {/* Expertise */}
      <section className="section-padding bg-background">
        <div className="container-wide">
          <div className="grid md:grid-cols-2 gap-16 items-center">
            <div>
              <SectionHeading
                label="Expertise"
                title="A Senior Team of Digital Specialists"
                description="Our team brings deep expertise across every discipline needed to deliver comprehensive digital solutions."
                align="left"
              />
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                {expertise.map((item) => (
                  <div key={item} className="flex items-center gap-3 text-sm text-foreground">
                    <CheckCircle className="w-4 h-4 text-gold flex-shrink-0" />
                    {item}
                  </div>
                ))}
              </div>
            </div>
            <motion.div
              initial={{ opacity: 0, scale: 0.95 }}
              whileInView={{ opacity: 1, scale: 1 }}
              viewport={{ once: true }}
              className="grid grid-cols-2 gap-6"
            >
              {[
                { value: "100+", label: "Projects" },
                { value: "10+", label: "Clients" },
                { value: "5+", label: "Years" },
                { value: "10+", label: "Experts" },
              ].map((s) => (
                <div key={s.label} className="p-6 rounded-xl bg-gradient-navy text-center">
                  <div className="font-display text-3xl font-bold text-gold mb-1">{s.value}</div>
                  <div className="text-sm text-primary-foreground/60">{s.label}</div>
                </div>
              ))}
            </motion.div>
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="section-padding bg-gradient-navy">
        <div className="container-wide text-center">
          <motion.div initial={{ opacity: 0, y: 30 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }}>
            <h2 className="font-display text-3xl md:text-4xl font-bold text-primary-foreground mb-6">
              Let's Build Something <span className="text-gradient-gold">Extraordinary</span>
            </h2>
            <p className="text-lg text-primary-foreground/70 mb-8 max-w-2xl mx-auto">
              Ready to partner with Pakistan's most trusted digital agency? Let's discuss your next project.
            </p>
            <Link to="/contact" className="inline-flex items-center gap-2 px-8 py-4 rounded-lg bg-gradient-royal text-primary-foreground font-semibold hover:opacity-90 transition-opacity shadow-gold">
              Start a Conversation <ArrowRight className="w-4 h-4" />
            </Link>
          </motion.div>
        </div>
      </section>
    </Layout>
  );
};

export default About;
