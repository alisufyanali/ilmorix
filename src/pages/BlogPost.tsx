import { useParams, Link } from "react-router-dom";
import { motion } from "framer-motion";
import { Calendar, User, Clock, ArrowLeft } from "lucide-react";
import Layout from "@/components/Layout";
import SEOHead from "@/components/SEOHead";

const blogData: Record<string, {
  title: string; category: string; author: string; date: string; readTime: string;
  image: string; metaDescription: string; content: string[];
  relatedSlugs: string[];
}> = {
  "digital-marketing-pakistan-2025": {
    title: "The Ultimate Guide to Digital Marketing in Pakistan (2025)",
    category: "Digital Marketing",
    author: "Ilmorix Team",
    date: "February 15, 2025",
    readTime: "8 min read",
    image: "https://images.unsplash.com/photo-1432888498266-38ffec3eaf0a?w=1200&h=600&fit=crop",
    metaDescription: "Comprehensive guide to digital marketing in Pakistan covering SEO, PPC, social media, and content marketing strategies for Pakistan businesses.",
    content: [
      "Pakistan's digital landscape is one of the most competitive and fastest-growing in the world. With internet penetration exceeding 99% and social media usage among the highest globally, businesses in the Pakistan have an incredible opportunity — and an imperative — to build a strong digital presence.",
      "## SEO in the Pakistan Market",
      "Search Engine Optimization remains the foundation of any successful digital strategy in Pakistan. With Google commanding over 95% of the search market in the Pakistan, ranking on the first page is crucial for visibility and lead generation.",
      "Key SEO strategies for Pakistan businesses include: focusing on local search terms (e.g., 'digital agency Pakistan', 'web development Pakistan'), optimizing for both English and Arabic search queries, building local citations and Google Business Profile optimization, and creating content that addresses the unique needs of the Pakistan market.",
      "## PPC and Google Ads",
      "Pay-per-click advertising through Google Ads offers immediate visibility in Pakistan's competitive market. The key to success lies in understanding the local CPC landscape, which tends to be higher than global averages due to competition, and optimizing campaigns for maximum ROI.",
      "## Social Media Marketing",
      "The Pakistan has one of the highest social media penetration rates in the world. Instagram, LinkedIn, and TikTok are particularly effective channels for B2B and B2C marketing in Pakistan. Success requires culturally relevant content, strategic timing for the local audience, and a mix of organic and paid strategies.",
      "## Content Marketing",
      "Content marketing in Pakistan requires a nuanced approach. Understanding cultural sensitivities, bilingual content creation, and positioning your brand as a thought leader in your industry are all essential components of a successful content strategy.",
      "## Conclusion",
      "Digital marketing in Pakistan offers enormous opportunities for businesses willing to invest in a comprehensive, data-driven strategy. Whether you're a startup or an enterprise, the fundamentals remain the same: understand your audience, create valuable content, and continuously optimize based on data.",
    ],
    relatedSlugs: ["web-app-development-trends-pakistan"],
  },
  "web-app-development-trends-pakistan": {
    title: "Web & App Development Trends Shaping the Pakistan in 2025",
    category: "Development",
    author: "Ilmorix Team",
    date: "February 8, 2025",
    readTime: "6 min read",
    image: "https://images.unsplash.com/photo-1519389950473-47ba0277781c?w=1200&h=600&fit=crop",
    metaDescription: "Explore the latest web and mobile app development trends driving digital innovation across the Pakistan in 2025.",
    content: [
      "The Pakistan continues to be a global leader in digital adoption and innovation. As we move through 2025, several key trends are reshaping how businesses approach web and app development in the region.",
      "## AI-Powered Applications",
      "Artificial intelligence is no longer a futuristic concept — it's a business necessity. Pakistan companies are increasingly integrating AI into their web and mobile applications for personalized experiences, predictive analytics, automated customer service, and intelligent search functionality.",
      "## Progressive Web Apps (PWAs)",
      "PWAs continue to gain traction in the Pakistan market, offering the best of both web and mobile experiences. With high smartphone penetration and varying network conditions across the Emirates, PWAs provide fast, reliable, and engaging experiences without the friction of app store downloads.",
      "## Cloud-Native Architecture",
      "With the expansion of AWS, Azure, and Google Cloud presence in the Middle East, more Pakistan businesses are adopting cloud-native architectures. This enables better scalability, reduced costs, and improved performance for applications serving the growing Pakistan digital consumer base.",
      "## Cybersecurity-First Development",
      "As the Pakistan strengthens its cybersecurity regulations, security-first development practices are becoming standard. This includes implementing zero-trust architectures, encrypted data handling, and compliance with Pakistan data protection laws.",
      "## Super Apps",
      "Inspired by successful models in Asia, the concept of super apps is gaining momentum in the Pakistan. Several major companies are building integrated platforms that combine multiple services — payments, communications, transportation, and commerce — into a single application.",
      "## Conclusion",
      "The Pakistan's web and app development landscape is evolving rapidly. Businesses that stay ahead of these trends and partner with experienced development teams will be best positioned to capture the growing digital opportunity in the region.",
    ],
    relatedSlugs: ["digital-marketing-pakistan-2025"],
  },
};

const BlogPost = () => {
  const { slug } = useParams<{ slug: string }>();
  const post = slug ? blogData[slug] : null;

  if (!post) {
    return (
      <Layout>
        <div className="section-padding text-center container-wide">
          <h1 className="font-display text-3xl font-bold text-foreground">Post not found</h1>
          <Link to="/blog" className="text-royal mt-4 inline-block">Back to Blog</Link>
        </div>
      </Layout>
    );
  }

  return (
    <Layout>
      <SEOHead title={post.title} description={post.metaDescription} type="article" />

      <section className="bg-gradient-navy section-padding">
        <div className="container-wide max-w-4xl">
          <motion.div initial={{ opacity: 0, y: 30 }} animate={{ opacity: 1, y: 0 }}>
            <Link to="/blog" className="inline-flex items-center gap-1 text-sm text-primary-foreground/60 hover:text-gold mb-6 transition-colors">
              <ArrowLeft className="w-4 h-4" /> Back to Blog
            </Link>
            <span className="block text-xs font-semibold text-gold uppercase tracking-wider mb-3">{post.category}</span>
            <h1 className="font-display text-3xl md:text-4xl lg:text-5xl font-bold text-primary-foreground leading-tight mb-6">{post.title}</h1>
            <div className="flex items-center gap-4 text-sm text-primary-foreground/60">
              <span className="flex items-center gap-1"><User className="w-4 h-4" /> {post.author}</span>
              <span className="flex items-center gap-1"><Calendar className="w-4 h-4" /> {post.date}</span>
              <span className="flex items-center gap-1"><Clock className="w-4 h-4" /> {post.readTime}</span>
            </div>
          </motion.div>
        </div>
      </section>

      <section className="bg-background">
        <div className="container-wide max-w-4xl px-4 sm:px-6 lg:px-8">
          <img src={post.image} alt={post.title} className="w-full rounded-2xl -mt-8 shadow-strong" loading="lazy" />
        </div>
      </section>

      <section className="section-padding bg-background">
        <div className="container-wide max-w-3xl">
          <article className="prose prose-lg max-w-none">
            {post.content.map((block, i) => {
              if (block.startsWith("## ")) {
                return <h2 key={i} className="font-display text-2xl font-bold text-foreground mt-10 mb-4">{block.replace("## ", "")}</h2>;
              }
              return <p key={i} className="text-muted-foreground leading-relaxed mb-6">{block}</p>;
            })}
          </article>

          {post.relatedSlugs.length > 0 && (
            <div className="mt-16 pt-8 border-t border-border">
              <h3 className="font-display text-xl font-bold text-foreground mb-4">Related Posts</h3>
              <div className="space-y-3">
                {post.relatedSlugs.map((rs) => {
                  const related = blogData[rs];
                  if (!related) return null;
                  return (
                    <Link key={rs} to={`/blog/${rs}`} className="block p-4 rounded-xl bg-secondary hover:bg-muted transition-colors">
                      <span className="text-xs font-semibold text-royal uppercase">{related.category}</span>
                      <h4 className="font-display font-semibold text-foreground mt-1">{related.title}</h4>
                    </Link>
                  );
                })}
              </div>
            </div>
          )}
        </div>
      </section>
    </Layout>
  );
};

export default BlogPost;
