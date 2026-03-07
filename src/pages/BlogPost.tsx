import { useEffect, useState } from "react";
import { useParams, Link } from "react-router-dom";
import { motion } from "framer-motion";
import { ArrowLeft, Clock, Calendar } from "lucide-react";
import ReactMarkdown from "react-markdown";
import { supabase } from "@/integrations/supabase/client";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";

interface Post {
  title: string;
  content: string;
  category: string;
  author: string;
  read_time: string;
  created_at: string;
}

const BlogPost = () => {
  const { slug } = useParams();
  const [post, setPost] = useState<Post | null>(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchPost = async () => {
      if (!slug) return;
      const { data } = await supabase
        .from("blog_posts")
        .select("title, content, category, author, read_time, created_at")
        .eq("slug", slug)
        .eq("published", true)
        .single();

      setPost(data);
      setLoading(false);
    };
    fetchPost();
  }, [slug]);

  if (loading) {
    return (
      <div className="min-h-screen">
        <Navbar />
        <div className="pt-36 pb-20 flex justify-center">
          <div className="animate-pulse space-y-4 max-w-2xl w-full px-6">
            <div className="h-8 bg-muted rounded w-3/4" />
            <div className="h-4 bg-muted rounded w-1/2" />
            <div className="h-64 bg-muted rounded" />
          </div>
        </div>
        <Footer />
      </div>
    );
  }

  if (!post) {
    return (
      <div className="min-h-screen">
        <Navbar />
        <div className="pt-36 pb-20 text-center">
          <h1 className="font-display text-2xl font-bold text-foreground mb-4">Article Not Found</h1>
          <Link to="/insights" className="text-ice text-sm hover:underline flex items-center gap-1 justify-center">
            <ArrowLeft size={14} /> Back to Insights
          </Link>
        </div>
        <Footer />
      </div>
    );
  }

  return (
    <div className="min-h-screen">
      <Navbar />

      <section className="bg-hero pt-36 pb-16">
        <div className="container">
          <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} className="max-w-2xl mx-auto">
            <Link to="/insights" className="text-ice text-sm hover:underline flex items-center gap-1 mb-6">
              <ArrowLeft size={14} /> Back to Insights
            </Link>
            <span className="text-ice text-[10px] font-semibold uppercase tracking-widest">{post.category}</span>
            <h1 className="font-display text-3xl sm:text-4xl font-bold text-primary-foreground mt-2 mb-4 leading-tight">
              {post.title}
            </h1>
            <div className="flex items-center gap-4 text-primary-foreground/30 text-xs">
              <span>{post.author}</span>
              <span className="flex items-center gap-1"><Calendar size={11} /> {new Date(post.created_at).toLocaleDateString("en-US", { month: "short", day: "numeric", year: "numeric" })}</span>
              <span className="flex items-center gap-1"><Clock size={11} /> {post.read_time}</span>
            </div>
          </motion.div>
        </div>
      </section>

      <section className="py-16 bg-background">
        <div className="container">
          <div className="max-w-2xl mx-auto prose prose-sm text-foreground prose-headings:font-display prose-headings:text-foreground prose-p:text-muted-foreground prose-p:font-light prose-li:text-muted-foreground prose-li:font-light prose-strong:text-foreground prose-a:text-ice">
            <ReactMarkdown>{post.content}</ReactMarkdown>
          </div>
        </div>
      </section>

      <section className="py-16 bg-hero">
        <div className="container text-center">
          <h2 className="font-display text-2xl font-bold text-primary-foreground mb-4">Get Personalized Insights</h2>
          <Link to="/diagnostic" className="group inline-flex items-center gap-2 bg-gradient-accent text-accent-foreground px-8 py-3 rounded-md font-semibold text-sm hover:shadow-accent transition-all">
            Try Free AI Diagnostic <ArrowLeft size={15} className="rotate-180 group-hover:translate-x-1 transition-transform" />
          </Link>
        </div>
      </section>

      <Footer />
    </div>
  );
};

export default BlogPost;
