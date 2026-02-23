import { useParams, Link } from "react-router-dom";
import { motion } from "framer-motion";
import { ArrowRight, CheckCircle } from "lucide-react";
import Layout from "@/components/Layout";
import SEOHead from "@/components/SEOHead";

const projectsData: Record<string, {
  title: string; category: string; image: string;
  overview: string; challenges: string[]; solution: string; results: string[];
}> = {
  "al-maskan": {
    title: "Al Maskan Real Estate Platform",
    category: "Web Development",
    image: "https://images.unsplash.com/photo-1486406146926-c627a92ad1ab?w=1200&h=600&fit=crop",
    overview: "Al Maskan needed a modern real estate platform to showcase their premium property portfolio in Pakistan. The platform required advanced search, virtual tours, and seamless CRM integration.",
    challenges: ["Legacy system with poor performance", "Complex property data management", "Need for virtual tour integration", "Mobile-first requirement for on-the-go agents"],
    solution: "We built a custom web platform using React and Node.js with a headless CMS for easy property management. The platform features advanced search with map integration, 360° virtual tours, and real-time CRM sync.",
    results: ["300% increase in online inquiries", "50% faster page load times", "85% mobile traffic engagement", "Integrated with 3 external CRM systems"],
  },
  "pakistanfresh": {
    title: "PakistanFresh E-Commerce App",
    category: "App Development",
    image: "https://images.unsplash.com/photo-1460925895917-afdab827c52f?w=1200&h=600&fit=crop",
    overview: "PakistanFresh required a full-featured grocery delivery app to compete in Pakistan's growing online grocery market.",
    challenges: ["Real-time inventory management", "Complex delivery logistics", "Multiple payment gateways", "Scalability for rapid growth"],
    solution: "We developed native iOS and Android apps with a shared backend, featuring real-time inventory tracking, route-optimized delivery, and multiple payment options including Apple Pay and local methods.",
    results: ["50,000+ downloads in 3 months", "4.8 star App Store rating", "95% order accuracy rate", "30-minute average delivery time"],
  },
  "gulf-finance-seo": {
    title: "Gulf Finance SEO Campaign",
    category: "Digital Marketing",
    image: "https://images.unsplash.com/photo-1551288049-bebda4e38f71?w=1200&h=600&fit=crop",
    overview: "Gulf Finance needed to establish dominance in highly competitive financial keywords in the UAE market.",
    challenges: ["Extremely competitive financial keywords", "Limited existing domain authority", "Strict regulatory content requirements", "Need for Arabic and English optimization"],
    solution: "We implemented a comprehensive SEO strategy including technical optimization, content marketing, local SEO, and authority-building through strategic partnerships and PR.",
    results: ["450% organic traffic growth in 12 months", "Top 3 rankings for 25+ target keywords", "200% increase in qualified leads", "Domain authority improved from 15 to 45"],
  },
  "emirates-rebrand": {
    title: "Emirates Tech Rebrand",
    category: "Design",
    image: "https://images.unsplash.com/photo-1561070791-2526d30994b5?w=1200&h=600&fit=crop",
    overview: "Emirates Tech Solutions required a complete brand overhaul to reflect their evolution from a startup to an enterprise technology leader.",
    challenges: ["Outdated brand not reflecting company growth", "Inconsistent visual identity across touchpoints", "Need for both Arabic and English brand assets", "Multiple sub-brands to unify"],
    solution: "We created a comprehensive brand identity system including logo redesign, color palette, typography, iconography, and detailed brand guidelines for consistent application across all channels.",
    results: ["Brand recognition increased 200%", "Consistent application across 50+ touchpoints", "Employee brand satisfaction up 85%", "3 industry design awards won"],
  },
  "healthcare-portal": {
    title: "MedCare Patient Portal",
    category: "Web Development",
    image: "https://images.unsplash.com/photo-1576091160399-112ba8d25d1d?w=1200&h=600&fit=crop",
    overview: "MedCare needed a secure patient portal for appointment booking, telemedicine, and medical records management.",
    challenges: ["Strict healthcare data compliance (HIPAA)", "Integration with existing hospital systems", "Telemedicine video conferencing", "Multi-language support"],
    solution: "We built a HIPAA-compliant portal with end-to-end encryption, seamless EHR integration, built-in video consultations, and support for Arabic and English interfaces.",
    results: ["85% patient adoption rate", "60% reduction in no-show appointments", "Telemedicine visits grew 400%", "Patient satisfaction score of 4.9/5"],
  },
  "hospitality-app": {
    title: "LuxStay Hospitality App",
    category: "App Development",
    image: "https://images.unsplash.com/photo-1566073771259-6a8506099945?w=1200&h=600&fit=crop",
    overview: "LuxStay required a premium mobile app to streamline bookings and enhance the guest experience at their luxury hotel chain.",
    challenges: ["Premium user experience expectations", "Complex booking and availability system", "Loyalty program integration", "Multi-property management"],
    solution: "We designed and developed a luxury mobile app with seamless booking, digital concierge, room service ordering, loyalty rewards, and personalized recommendations.",
    results: ["40% increase in direct bookings", "60% of guests use the app during stay", "Loyalty program membership up 150%", "4.9 star rating on both app stores"],
  },
};

const ProjectDetail = () => {
  const { id } = useParams<{ id: string }>();
  const project = id ? projectsData[id] : null;

  if (!project) {
    return (
      <Layout>
        <div className="section-padding text-center container-wide">
          <h1 className="font-display text-3xl font-bold text-foreground">Project not found</h1>
          <Link to="/portfolio" className="text-royal mt-4 inline-block">Back to Portfolio</Link>
        </div>
      </Layout>
    );
  }

  return (
    <Layout>
      <SEOHead title={project.title} description={project.overview} />

      <section className="bg-gradient-navy section-padding">
        <div className="container-wide">
          <motion.div initial={{ opacity: 0, y: 30 }} animate={{ opacity: 1, y: 0 }}>
            <Link to="/portfolio" className="inline-flex items-center gap-1 text-sm text-primary-foreground/60 hover:text-gold mb-6 transition-colors">
              ← Back to Portfolio
            </Link>
            <span className="block text-xs font-semibold text-gold uppercase tracking-wider mb-3">{project.category}</span>
            <h1 className="font-display text-4xl md:text-5xl font-bold text-primary-foreground leading-tight mb-6">{project.title}</h1>
          </motion.div>
        </div>
      </section>

      <section className="bg-background">
        <div className="container-wide px-4 sm:px-6 lg:px-8">
          <img src={project.image} alt={project.title} className="w-full rounded-2xl -mt-8 shadow-strong" loading="lazy" />
        </div>
      </section>

      <section className="section-padding bg-background">
        <div className="container-wide max-w-4xl">
          <div className="space-y-12">
            <div>
              <h2 className="font-display text-2xl font-bold text-foreground mb-4">Overview</h2>
              <p className="text-muted-foreground leading-relaxed">{project.overview}</p>
            </div>
            <div>
              <h2 className="font-display text-2xl font-bold text-foreground mb-4">Challenges</h2>
              <div className="space-y-3">
                {project.challenges.map((c) => (
                  <div key={c} className="flex items-start gap-3">
                    <div className="w-2 h-2 rounded-full bg-royal mt-2 flex-shrink-0" />
                    <span className="text-muted-foreground">{c}</span>
                  </div>
                ))}
              </div>
            </div>
            <div>
              <h2 className="font-display text-2xl font-bold text-foreground mb-4">Solution</h2>
              <p className="text-muted-foreground leading-relaxed">{project.solution}</p>
            </div>
            <div>
              <h2 className="font-display text-2xl font-bold text-foreground mb-4">Results</h2>
              <div className="grid sm:grid-cols-2 gap-4">
                {project.results.map((r) => (
                  <div key={r} className="flex items-center gap-3 p-4 rounded-xl bg-secondary">
                    <CheckCircle className="w-5 h-5 text-gold flex-shrink-0" />
                    <span className="text-sm font-medium text-foreground">{r}</span>
                  </div>
                ))}
              </div>
            </div>
          </div>

          <div className="mt-16 text-center">
            <Link to="/contact" className="inline-flex items-center gap-2 px-8 py-4 rounded-lg bg-gradient-royal text-primary-foreground font-semibold hover:opacity-90 transition-opacity shadow-gold">
              Start a Similar Project <ArrowRight className="w-4 h-4" />
            </Link>
          </div>
        </div>
      </section>
    </Layout>
  );
};

export default ProjectDetail;
