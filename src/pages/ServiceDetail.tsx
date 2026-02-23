import { useParams, Link } from "react-router-dom";
import { motion } from "framer-motion";
import { ArrowRight, CheckCircle, ChevronRight } from "lucide-react";
import Layout from "@/components/Layout";
import SEOHead from "@/components/SEOHead";
import SectionHeading from "@/components/SectionHeading";

interface ServiceDetail {
  title: string;
  headline: string;
  description: string;
  metaDescription: string;
  benefits: string[];
  process: { step: string; description: string }[];
  whyUs: string[];
  subServices: string[];
}

const serviceData: Record<string, ServiceDetail> = {
  "web-app-development": {
    title: "Web & App Development",
    headline: "Enterprise-Grade Web & App Development in Pakistan",
    description: "We build high-performance websites, web applications, and mobile apps that drive business growth. From corporate websites to complex enterprise platforms, our development team delivers scalable, secure, and future-proof digital solutions.",
    metaDescription: "Professional web development, mobile app development, and custom software solutions in Pakistan. Enterprise-grade quality for Pakistan businesses.",
    benefits: [
      "Custom-built solutions tailored to your business needs",
      "Scalable architecture for future growth",
      "Mobile-first responsive design",
      "Enterprise-grade security and performance",
      "Ongoing support and maintenance",
      "SEO-optimized from the ground up",
    ],
    process: [
      { step: "Discovery & Strategy", description: "Deep-dive into your business goals, target audience, and technical requirements." },
      { step: "UI/UX Design", description: "Create intuitive, conversion-optimized interfaces that delight users." },
      { step: "Development", description: "Build with modern tech stacks, clean code, and best practices." },
      { step: "Testing & QA", description: "Rigorous testing across devices, browsers, and performance benchmarks." },
      { step: "Launch & Support", description: "Seamless deployment with ongoing monitoring and optimization." },
    ],
    whyUs: [
      "5+ years of development expertise",
      "Full-stack team of senior engineers",
      "Agile methodology for faster delivery",
      "100% custom code — no templates",
      "Post-launch support included",
    ],
    subServices: ["Corporate Website Development", "CMS Development (WordPress, Headless)", "Web Application Development", "Mobile App Development (iOS & Android)", "Custom Software Development", "E-Commerce Development"],
  },
  "digital-marketing": {
    title: "Digital Marketing",
    headline: "Results-Driven Digital Marketing in Pakistan",
    description: "Dominate the Pakistan digital landscape with our comprehensive marketing services. From SEO and PPC to social media marketing, we deliver data-driven strategies that generate qualified leads and maximize ROI.",
    metaDescription: "Expert SEO, PPC, and social media marketing services in Pakistan. Data-driven digital marketing strategies for Pakistan businesses.",
    benefits: [
      "Higher Google rankings for Pakistan-specific keywords",
      "Increased qualified lead generation",
      "Measurable ROI on every campaign",
      "Local market expertise and insights",
      "Transparent reporting and analytics",
      "Multi-channel integrated strategies",
    ],
    process: [
      { step: "Audit & Analysis", description: "Comprehensive audit of your current digital presence and competitor landscape." },
      { step: "Strategy Development", description: "Custom strategy aligned with your business goals and target market." },
      { step: "Implementation", description: "Execute campaigns across SEO, PPC, social, and content channels." },
      { step: "Monitoring & Optimization", description: "Continuous monitoring with data-driven optimizations." },
      { step: "Reporting & Scaling", description: "Transparent reporting with actionable insights for scaling success." },
    ],
    whyUs: [
      "Deep understanding of Pakistan market dynamics",
      "Google Partner certified team",
      "Proven track record with 100+ campaigns",
      "Full transparency — no hidden costs",
      "Dedicated account manager",
    ],
    subServices: ["SEO Services (Pakistan-focused)", "Local SEO Pakistan", "Technical SEO", "E-commerce SEO", "Google Ads (PPC)", "Social Media Marketing", "Conversion Rate Optimization (CRO)"],
  },
  "creative-branding": {
    title: "Creative & Branding",
    headline: "Premium Creative & Branding Solutions in Pakistan",
    description: "Elevate your brand with world-class design and branding services. We create visual identities and digital experiences that communicate trust, innovation, and excellence — the hallmarks of successful Pakistan businesses.",
    metaDescription: "Professional graphic design, UI/UX design, and brand identity services in Pakistan. Premium creative solutions for Pakistan enterprises.",
    benefits: [
      "Distinctive brand identity that stands out",
      "Consistent visual language across all touchpoints",
      "User-centered UI/UX that drives conversions",
      "Premium design quality that builds trust",
      "Scalable design systems for future growth",
      "Brand guidelines for long-term consistency",
    ],
    process: [
      { step: "Brand Discovery", description: "Understand your brand values, audience, and competitive landscape." },
      { step: "Concept Development", description: "Create multiple design concepts and visual directions." },
      { step: "Design Refinement", description: "Iterate and refine based on feedback until perfection." },
      { step: "Asset Production", description: "Produce all deliverables across digital and print formats." },
      { step: "Brand Guidelines", description: "Deliver comprehensive brand guidelines for consistent application." },
    ],
    whyUs: [
      "Award-winning creative team",
      "Understanding of Middle Eastern aesthetics",
      "Premium quality, no shortcuts",
      "Collaborative process with your team",
      "Versatile across digital and print",
    ],
    subServices: ["Graphic Design", "UI/UX Design", "Brand Identity Design", "Logo Design", "Marketing Collateral", "Presentation Design"],
  },
};

const fadeUp = {
  hidden: { opacity: 0, y: 30 },
  show: { opacity: 1, y: 0, transition: { duration: 0.5 } },
};

const ServiceDetail = () => {
  const { slug } = useParams<{ slug: string }>();
  const service = slug ? serviceData[slug] : null;

  if (!service) {
    return (
      <Layout>
        <div className="section-padding text-center container-wide">
          <h1 className="font-display text-3xl font-bold text-foreground">Service not found</h1>
          <Link to="/services" className="text-royal mt-4 inline-block">Back to Services</Link>
        </div>
      </Layout>
    );
  }

  return (
    <Layout>
      <SEOHead title={service.title} description={service.metaDescription} />

      {/* Hero */}
      <section className="bg-gradient-navy section-padding">
        <div className="container-wide">
          <motion.div initial={{ opacity: 0, y: 30 }} animate={{ opacity: 1, y: 0 }} className="max-w-3xl">
            <Link to="/services" className="inline-flex items-center gap-1 text-sm text-primary-foreground/60 hover:text-gold mb-6 transition-colors">
              ← Back to Services
            </Link>
            <h1 className="font-display text-4xl md:text-5xl font-bold text-primary-foreground leading-tight mb-6">
              {service.headline}
            </h1>
            <p className="text-lg text-primary-foreground/70 leading-relaxed">{service.description}</p>
          </motion.div>
        </div>
      </section>

      {/* Sub-services */}
      <section className="section-padding bg-background">
        <div className="container-wide">
          <SectionHeading label="Services" title={`Our ${service.title} Services`} />
          <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-4">
            {service.subServices.map((s) => (
              <motion.div key={s} variants={fadeUp} initial="hidden" whileInView="show" viewport={{ once: true }}
                className="flex items-center gap-3 p-4 rounded-xl bg-card border border-border text-sm font-medium text-foreground">
                <ChevronRight className="w-4 h-4 text-gold flex-shrink-0" /> {s}
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Benefits */}
      <section className="section-padding bg-secondary">
        <div className="container-wide">
          <SectionHeading label="Benefits" title="Key Benefits" />
          <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6">
            {service.benefits.map((b) => (
              <motion.div key={b} variants={fadeUp} initial="hidden" whileInView="show" viewport={{ once: true }}
                className="flex items-start gap-3 p-4 rounded-xl bg-card border border-border">
                <CheckCircle className="w-5 h-5 text-gold flex-shrink-0 mt-0.5" />
                <span className="text-sm text-foreground">{b}</span>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Process */}
      <section className="section-padding bg-background">
        <div className="container-wide">
          <SectionHeading label="Process" title="Our Proven Process" />
          <div className="space-y-6 max-w-3xl mx-auto">
            {service.process.map((p, i) => (
              <motion.div key={p.step} variants={fadeUp} initial="hidden" whileInView="show" viewport={{ once: true }}
                className="flex gap-6 items-start">
                <div className="w-10 h-10 rounded-full bg-gradient-royal flex items-center justify-center flex-shrink-0">
                  <span className="font-display font-bold text-primary-foreground text-sm">{i + 1}</span>
                </div>
                <div>
                  <h3 className="font-display font-semibold text-foreground mb-1">{p.step}</h3>
                  <p className="text-sm text-muted-foreground">{p.description}</p>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Why Us */}
      <section className="section-padding bg-gradient-navy">
        <div className="container-wide">
          <SectionHeading label="Why Us" title={`Why Choose Ilmorix for ${service.title}`} light />
          <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-4 max-w-4xl mx-auto">
            {service.whyUs.map((w) => (
              <div key={w} className="flex items-center gap-3 p-4 rounded-xl border border-primary-foreground/10 bg-primary-foreground/5">
                <CheckCircle className="w-4 h-4 text-gold flex-shrink-0" />
                <span className="text-sm text-primary-foreground">{w}</span>
              </div>
            ))}
          </div>
          <div className="text-center mt-12">
            <Link to="/contact" className="inline-flex items-center gap-2 px-8 py-4 rounded-lg bg-gradient-royal text-primary-foreground font-semibold hover:opacity-90 transition-opacity shadow-gold">
              Get a Free Quote <ArrowRight className="w-4 h-4" />
            </Link>
          </div>
        </div>
      </section>
    </Layout>
  );
};

export default ServiceDetail;
