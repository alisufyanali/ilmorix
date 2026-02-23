import { useState } from "react";
import { Link } from "react-router-dom";
import { motion } from "framer-motion";
import { ArrowRight, ExternalLink } from "lucide-react";
import Layout from "@/components/Layout";
import SEOHead from "@/components/SEOHead";
import SectionHeading from "@/components/SectionHeading";

const categories = ["All", "Web", "App", "Marketing", "Design"];

const projects = [
  {
    id: "al-maskan",
    title: "Al Maskan Real Estate Platform",
    category: "Web",
    image: "https://images.unsplash.com/photo-1486406146926-c627a92ad1ab?w=600&h=400&fit=crop",
    description: "Enterprise real estate platform with property listings, virtual tours, and CRM integration.",
    results: "300% increase in online inquiries",
  },
  {
    id: "pakistanfresh",
    title: "PakistanFresh E-Commerce App",
    category: "App",
    image: "https://images.unsplash.com/photo-1460925895917-afdab827c52f?w=600&h=400&fit=crop",
    description: "Full-featured grocery delivery app serving 50,000+ customers across Pakistan.",
    results: "50K+ downloads in 3 months",
  },
  {
    id: "gulf-finance-seo",
    title: "Gulf Finance SEO Campaign",
    category: "Marketing",
    image: "https://images.unsplash.com/photo-1551288049-bebda4e38f71?w=600&h=400&fit=crop",
    description: "Comprehensive SEO strategy targeting high-value financial keywords in the Pakistan market.",
    results: "450% organic traffic growth",
  },
  {
    id: "emirates-rebrand",
    title: "Emirates Tech Rebrand",
    category: "Design",
    image: "https://images.unsplash.com/photo-1561070791-2526d30994b5?w=600&h=400&fit=crop",
    description: "Complete brand identity redesign for a leading Pakistan technology company.",
    results: "Brand recognition up 200%",
  },
  {
    id: "healthcare-portal",
    title: "MedCare Patient Portal",
    category: "Web",
    image: "https://images.unsplash.com/photo-1576091160399-112ba8d25d1d?w=600&h=400&fit=crop",
    description: "Secure healthcare portal with appointment booking, telemedicine, and medical records.",
    results: "85% patient adoption rate",
  },
  {
    id: "hospitality-app",
    title: "LuxStay Hospitality App",
    category: "App",
    image: "https://images.unsplash.com/photo-1566073771259-6a8506099945?w=600&h=400&fit=crop",
    description: "Luxury hotel booking app with concierge services and loyalty program.",
    results: "40% increase in direct bookings",
  },
];

const fadeUp = {
  hidden: { opacity: 0, y: 30 },
  show: { opacity: 1, y: 0, transition: { duration: 0.5 } },
};

const Portfolio = () => {
  const [activeCategory, setActiveCategory] = useState("All");
  const filtered = activeCategory === "All" ? projects : projects.filter((p) => p.category === activeCategory);

  return (
    <Layout>
      <SEOHead
        title="Portfolio - Our Work"
        description="Explore Ilmorix's portfolio of web development, app development, digital marketing, and design projects delivered for leading Pakistan businesses."
      />

      <section className="bg-gradient-navy section-padding">
        <div className="container-wide">
          <motion.div initial={{ opacity: 0, y: 30 }} animate={{ opacity: 1, y: 0 }} className="max-w-3xl">
            <span className="inline-block px-4 py-1.5 rounded-full text-xs font-semibold tracking-wider uppercase mb-6 bg-gold/20 text-gold border border-gold/30">
              Our Portfolio
            </span>
            <h1 className="font-display text-4xl md:text-5xl lg:text-6xl font-bold text-primary-foreground leading-tight mb-6">
              Projects That <span className="text-gradient-gold">Deliver Results</span>
            </h1>
            <p className="text-lg text-primary-foreground/70 leading-relaxed">
              Discover how we've helped Pakistan enterprises achieve digital excellence.
            </p>
          </motion.div>
        </div>
      </section>

      <section className="section-padding bg-background">
        <div className="container-wide">
          {/* Filters */}
          <div className="flex flex-wrap gap-3 mb-12 justify-center">
            {categories.map((cat) => (
              <button
                key={cat}
                onClick={() => setActiveCategory(cat)}
                className={`px-6 py-2.5 rounded-full text-sm font-medium transition-all ${
                  activeCategory === cat
                    ? "bg-gradient-royal text-primary-foreground shadow-gold"
                    : "bg-card border border-border text-foreground hover:border-royal/30"
                }`}
              >
                {cat}
              </button>
            ))}
          </div>

          {/* Grid */}
          <motion.div layout className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
            {filtered.map((project) => (
              <motion.div key={project.id} layout variants={fadeUp} initial="hidden" animate="show">
                <Link to={`/portfolio/${project.id}`} className="group block rounded-2xl overflow-hidden bg-card border border-border hover:shadow-medium transition-all">
                  <div className="aspect-[3/2] overflow-hidden">
                    <img src={project.image} alt={project.title} className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500" loading="lazy" />
                  </div>
                  <div className="p-6">
                    <span className="text-xs font-semibold text-royal uppercase tracking-wider">{project.category}</span>
                    <h3 className="font-display text-lg font-semibold mt-2 text-foreground mb-2">{project.title}</h3>
                    <p className="text-sm text-muted-foreground mb-3">{project.description}</p>
                    <div className="flex items-center justify-between">
                      <span className="text-xs font-semibold text-gold">{project.results}</span>
                      <ExternalLink className="w-4 h-4 text-muted-foreground group-hover:text-royal transition-colors" />
                    </div>
                  </div>
                </Link>
              </motion.div>
            ))}
          </motion.div>
        </div>
      </section>

      <section className="section-padding bg-gradient-navy">
        <div className="container-wide text-center">
          <motion.div initial={{ opacity: 0, y: 30 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }}>
            <h2 className="font-display text-3xl md:text-4xl font-bold text-primary-foreground mb-6">
              Have a Project in Mind?
            </h2>
            <p className="text-lg text-primary-foreground/70 mb-8 max-w-2xl mx-auto">
              Let's discuss how we can bring your vision to life with our expertise.
            </p>
            <Link to="/contact" className="inline-flex items-center gap-2 px-8 py-4 rounded-lg bg-gradient-royal text-primary-foreground font-semibold hover:opacity-90 transition-opacity shadow-gold">
              Start Your Project <ArrowRight className="w-4 h-4" />
            </Link>
          </motion.div>
        </div>
      </section>
    </Layout>
  );
};

export default Portfolio;
