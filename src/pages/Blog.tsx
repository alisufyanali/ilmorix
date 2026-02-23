import { Link } from "react-router-dom";
import { motion } from "framer-motion";
import { Calendar, User, ArrowRight, Clock } from "lucide-react";
import Layout from "@/components/Layout";
import SEOHead from "@/components/SEOHead";

const posts = [
  {
    slug: "digital-marketing-dubai-2025",
    title: "The Ultimate Guide to Digital Marketing in Dubai (2025)",
    excerpt: "Discover the most effective digital marketing strategies for businesses in Dubai and the UAE. From SEO and PPC to social media, learn what works in this unique market.",
    category: "Digital Marketing",
    author: "NexusDigital Team",
    date: "February 15, 2025",
    readTime: "8 min read",
    image: "https://images.unsplash.com/photo-1432888498266-38ffec3eaf0a?w=600&h=400&fit=crop",
  },
  {
    slug: "web-app-development-trends-uae",
    title: "Web & App Development Trends Shaping the UAE in 2025",
    excerpt: "Explore the latest web and mobile app development trends driving innovation across the UAE. AI integration, progressive web apps, and more.",
    category: "Development",
    author: "NexusDigital Team",
    date: "February 8, 2025",
    readTime: "6 min read",
    image: "https://images.unsplash.com/photo-1519389950473-47ba0277781c?w=600&h=400&fit=crop",
  },
];

const fadeUp = {
  hidden: { opacity: 0, y: 30 },
  show: { opacity: 1, y: 0, transition: { duration: 0.5 } },
};

const Blog = () => {
  return (
    <Layout>
      <SEOHead
        title="Blog - Digital Insights"
        description="Stay ahead with NexusDigital's expert insights on digital marketing, web development, and technology trends in Dubai and the UAE."
      />

      <section className="bg-gradient-navy section-padding">
        <div className="container-wide">
          <motion.div initial={{ opacity: 0, y: 30 }} animate={{ opacity: 1, y: 0 }} className="max-w-3xl">
            <span className="inline-block px-4 py-1.5 rounded-full text-xs font-semibold tracking-wider uppercase mb-6 bg-gold/20 text-gold border border-gold/30">
              Blog
            </span>
            <h1 className="font-display text-4xl md:text-5xl lg:text-6xl font-bold text-primary-foreground leading-tight mb-6">
              Digital <span className="text-gradient-gold">Insights</span> & Trends
            </h1>
            <p className="text-lg text-primary-foreground/70 leading-relaxed">
              Expert perspectives on digital marketing, technology, and business growth in the UAE.
            </p>
          </motion.div>
        </div>
      </section>

      <section className="section-padding bg-background">
        <div className="container-wide">
          <div className="grid md:grid-cols-2 gap-8">
            {posts.map((post) => (
              <motion.div key={post.slug} variants={fadeUp} initial="hidden" whileInView="show" viewport={{ once: true }}>
                <Link to={`/blog/${post.slug}`} className="group block rounded-2xl overflow-hidden bg-card border border-border hover:shadow-medium transition-all">
                  <div className="aspect-[3/2] overflow-hidden">
                    <img src={post.image} alt={post.title} className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500" loading="lazy" />
                  </div>
                  <div className="p-6 md:p-8">
                    <span className="text-xs font-semibold text-royal uppercase tracking-wider">{post.category}</span>
                    <h2 className="font-display text-xl font-bold mt-2 mb-3 text-foreground group-hover:text-royal transition-colors">{post.title}</h2>
                    <p className="text-sm text-muted-foreground mb-4 leading-relaxed">{post.excerpt}</p>
                    <div className="flex items-center gap-4 text-xs text-muted-foreground">
                      <span className="flex items-center gap-1"><User className="w-3.5 h-3.5" /> {post.author}</span>
                      <span className="flex items-center gap-1"><Calendar className="w-3.5 h-3.5" /> {post.date}</span>
                      <span className="flex items-center gap-1"><Clock className="w-3.5 h-3.5" /> {post.readTime}</span>
                    </div>
                  </div>
                </Link>
              </motion.div>
            ))}
          </div>
        </div>
      </section>
    </Layout>
  );
};

export default Blog;
