"use client";

import { useEffect, useState } from "react";
import { useParams, useRouter } from "next/navigation";
import Link from "next/link";
import { ArrowLeft, Calendar, Clock, Share2, Link2, CheckCircle } from "lucide-react";
import { Twitter, Linkedin } from "../../../components/Icons";
import Navbar from "../../../sections/Navbar";
import Footer from "../../../sections/Footer";
import GlassCard from "../../../components/GlassCard";
import CustomCursor from "../../../components/CustomCursor";
import { BLOG_POSTS, BlogPost } from "../../../data/portfolioData";

export default function BlogDetailPage() {
  const params = useParams();
  const router = useRouter();
  const [post, setPost] = useState<BlogPost | null>(null);
  const [scrollProgress, setScrollProgress] = useState(0);
  const [copied, setCopied] = useState(false);

  useEffect(() => {
    const slug = params.slug as string;
    
    // Find in static posts
    let found = BLOG_POSTS.find((b) => b.slug === slug);

    // Check localStorage custom drafts
    if (!found && typeof window !== "undefined") {
      const local = localStorage.getItem("portfolio_custom_blogs");
      if (local) {
        try {
          const parsed = JSON.parse(local);
          found = parsed.find((b: any) => b.slug === slug);
        } catch (e) {
          console.error(e);
        }
      }
    }

    if (found) {
      setPost(found);
      
      // Increment blog clicks metric in localStorage
      const clicks = localStorage.getItem("portfolio_blog_clicks") || "110";
      localStorage.setItem("portfolio_blog_clicks", String(parseInt(clicks) + 1));
    } else {
      router.push("/blog");
    }
  }, [params.slug, router]);

  useEffect(() => {
    // Scroll progress bar calculations
    const handleScroll = () => {
      const totalHeight = document.documentElement.scrollHeight - window.innerHeight;
      if (totalHeight > 0) {
        const progress = (window.scrollY / totalHeight) * 100;
        setScrollProgress(progress);
      }
    };

    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  const handleCopyLink = () => {
    if (typeof window !== "undefined") {
      navigator.clipboard.writeText(window.location.href);
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    }
  };

  if (!post) {
    return (
      <div className="min-h-screen w-full flex items-center justify-center bg-background">
        <div className="w-10 h-10 rounded-full border-4 border-t-electric-blue border-r-transparent border-b-transparent border-l-transparent animate-spin" />
      </div>
    );
  }

  // Preprocess body content for syntax highlighted blocks or headings
  const renderContent = (content: string) => {
    const lines = content.split("\n");
    let inCodeBlock = false;
    let codeContent: string[] = [];

    return lines.map((line, idx) => {
      // Toggle Code fences
      if (line.trim().startsWith("```")) {
        if (inCodeBlock) {
          inCodeBlock = false;
          const code = codeContent.join("\n");
          codeContent = [];
          return (
            <div key={idx} className="my-5 rounded-xl border border-border bg-slate-950 p-5 font-mono text-xs overflow-x-auto text-slate-300 select-text leading-relaxed">
              <pre><code>{code}</code></pre>
            </div>
          );
        } else {
          inCodeBlock = true;
          return null;
        }
      }

      if (inCodeBlock) {
        codeContent.push(line);
        return null;
      }

      // Headers H3
      if (line.trim().startsWith("###")) {
        return (
          <h3 key={idx} className="text-lg md:text-xl font-bold mt-8 mb-3 text-foreground tracking-tight">
            {line.replace("###", "").trim()}
          </h3>
        );
      }

      // Headers H4
      if (line.trim().startsWith("####")) {
        return (
          <h4 key={idx} className="text-base font-bold mt-6 mb-2 text-foreground">
            {line.replace("####", "").trim()}
          </h4>
        );
      }

      // Standard paragraphs
      if (line.trim()) {
        return (
          <p key={idx} className="text-sm sm:text-base text-muted-foreground/90 leading-relaxed mb-4">
            {line}
          </p>
        );
      }

      return <div key={idx} className="h-2" />;
    });
  };

  return (
    <>
      <CustomCursor />
      <Navbar />

      {/* Sticky top progress bar */}
      <div
        className="fixed top-0 left-0 w-full h-[3.5px] bg-gradient-to-r from-electric-blue via-purple-glow to-cyan-glow z-50 origin-left"
        style={{ transform: `scaleX(${scrollProgress / 100})` }}
      />

      <main className="min-h-screen w-full pt-28 pb-16 relative">
        <div className="aurora-bg top-[15%] left-[-10%] w-[45%] h-[45%] bg-electric-blue/5 rounded-full" />

        <div className="max-w-3xl mx-auto px-6 md:px-8 relative z-10">
          
          {/* Back link */}
          <Link
            href="/blog"
            className="inline-flex items-center gap-1 text-xs font-bold text-muted-foreground hover:text-foreground mb-8 transition-colors select-none"
          >
            <ArrowLeft size={14} />
            <span>Return to Journal</span>
          </Link>

          {/* Header Info */}
          <article className="space-y-6">
            <div className="space-y-4">
              {/* Category & Read time metadata */}
              <div className="flex items-center justify-between text-[11px] font-bold text-muted-foreground uppercase tracking-widest border-b border-border/40 pb-4">
                <span className="text-electric-blue">{post.category}</span>
                <span className="flex items-center gap-1">
                  <Clock size={12} />
                  {post.readTime}
                </span>
              </div>

              {/* Title */}
              <h1 className="text-3xl sm:text-4xl md:text-5xl font-extrabold tracking-tight leading-tight">
                {post.title}
              </h1>

              {/* Date */}
              <p className="text-xs sm:text-sm text-muted-foreground font-medium flex items-center gap-1.5 pt-1 select-none">
                <Calendar size={13} />
                <span>Published on {post.date}</span>
              </p>
            </div>

            {/* Main content body */}
            <div className="py-8 border-y border-border/30 mt-6">
              {renderContent(post.content)}
            </div>

            {/* Footer controls: Share section */}
            <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-5 pt-8 select-none">
              <div className="flex items-center gap-2">
                <Share2 size={14} className="text-muted-foreground" />
                <span className="text-xs font-bold text-muted-foreground uppercase">Share this article</span>
              </div>

              <div className="flex items-center gap-3">
                <a
                  href={`https://twitter.com/intent/tweet?text=${encodeURIComponent(post.title)}`}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="p-2.5 rounded-xl border border-border/50 bg-secondary/15 hover:bg-secondary/40 text-foreground/80 hover:text-foreground transition-colors cursor-pointer"
                  aria-label="Twitter share"
                >
                  <Twitter size={15} />
                </a>

                <a
                  href={`https://www.linkedin.com/shareArticle?mini=true&title=${encodeURIComponent(post.title)}`}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="p-2.5 rounded-xl border border-border/50 bg-secondary/15 hover:bg-secondary/40 text-foreground/80 hover:text-foreground transition-colors cursor-pointer"
                  aria-label="LinkedIn share"
                >
                  <Linkedin size={15} />
                </a>

                <button
                  onClick={handleCopyLink}
                  className="p-2.5 rounded-xl border border-border/50 bg-secondary/15 hover:bg-secondary/40 text-foreground/80 hover:text-foreground transition-colors flex items-center gap-1.5 text-xs font-bold cursor-pointer"
                  aria-label="Copy post link"
                >
                  {copied ? (
                    <>
                      <CheckCircle size={14} className="text-green-500" />
                      <span className="text-green-500">Copied!</span>
                    </>
                  ) : (
                    <>
                      <Link2 size={14} />
                      <span>Copy link</span>
                    </>
                  )}
                </button>
              </div>
            </div>

          </article>

        </div>
      </main>

      <Footer />
    </>
  );
}
