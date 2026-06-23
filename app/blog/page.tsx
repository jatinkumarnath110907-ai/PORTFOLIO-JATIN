"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { ArrowLeft, Search, Calendar, Clock, BookOpen, Share2 } from "lucide-react";
import Navbar from "../../sections/Navbar";
import Footer from "../../sections/Footer";
import GlassCard from "../../components/GlassCard";
import CustomCursor from "../../components/CustomCursor";
import { BLOG_POSTS, BlogPost } from "../../data/portfolioData";
import { cn } from "../../lib/utils";

export default function BlogIndexPage() {
  const [searchQuery, setSearchQuery] = useState("");
  const [selectedCategory, setSelectedCategory] = useState("All");
  const [allBlogs, setAllBlogs] = useState<BlogPost[]>(BLOG_POSTS);

  useEffect(() => {
    // Merge client-side draft blogs from localStorage
    if (typeof window !== "undefined") {
      const local = localStorage.getItem("portfolio_custom_blogs");
      if (local) {
        try {
          const parsed = JSON.parse(local);
          setAllBlogs([...BLOG_POSTS, ...parsed]);
        } catch (e) {
          console.error(e);
        }
      }
    }
  }, []);

  // Compute unique categories
  const categories = ["All", ...Array.from(new Set(allBlogs.map((b) => b.category.split(" / ")[0])))];

  // Filter blogs
  const filteredBlogs = allBlogs.filter((post) => {
    const matchesCategory = selectedCategory === "All" || post.category.includes(selectedCategory);
    const matchesSearch =
      post.title.toLowerCase().includes(searchQuery.toLowerCase()) ||
      post.excerpt.toLowerCase().includes(searchQuery.toLowerCase()) ||
      post.category.toLowerCase().includes(searchQuery.toLowerCase());
    return matchesCategory && matchesSearch;
  });

  return (
    <>
      <CustomCursor />
      <Navbar />

      <main className="min-h-screen w-full pt-28 pb-16 relative">
        <div className="aurora-bg top-[10%] right-[-10%] w-[50%] h-[50%] bg-purple-glow/5 rounded-full" />
        <div className="aurora-bg bottom-[10%] left-[-10%] w-[50%] h-[50%] bg-electric-blue/5 rounded-full" />

        <div className="max-w-5xl mx-auto px-6 md:px-8 relative z-10">
          
          {/* Back link */}
          <Link
            href="/"
            className="inline-flex items-center gap-1 text-xs font-bold text-muted-foreground hover:text-foreground mb-8 transition-colors select-none"
          >
            <ArrowLeft size={14} />
            <span>Return to Portfolio</span>
          </Link>

          {/* Page Header */}
          <div className="space-y-4 mb-12">
            <h1 className="text-4xl md:text-5xl font-extrabold tracking-tight">The Technical Journal</h1>
            <p className="text-base sm:text-lg text-muted-foreground max-w-xl">
              Thoughts on systems architecture, compiler engineering, and front-end craftsmanship.
            </p>
          </div>

          {/* Search and Filters */}
          <div className="flex flex-col md:flex-row gap-5 items-center justify-between border-b border-border/40 pb-6 mb-10 select-none">
            {/* Category selection */}
            <div className="flex flex-wrap gap-2 order-2 md:order-1">
              {categories.map((cat) => (
                <button
                  key={cat}
                  onClick={() => setSelectedCategory(cat)}
                  className={cn(
                    "px-4.5 py-1.5 rounded-full text-xs font-bold border transition-all cursor-pointer",
                    selectedCategory === cat
                      ? "bg-foreground text-background border-foreground shadow-sm"
                      : "bg-secondary/25 hover:bg-secondary/50 border-border/50 text-muted-foreground hover:text-foreground"
                  )}
                >
                  {cat}
                </button>
              ))}
            </div>

            {/* Search Input */}
            <div className="relative w-full md:max-w-xs order-1 md:order-2">
              <span className="absolute inset-y-0 left-0 pl-3.5 flex items-center pointer-events-none text-muted-foreground">
                <Search size={14} />
              </span>
              <input
                type="text"
                placeholder="Search articles..."
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                className="w-full pl-9 pr-4 py-1.5 text-xs rounded-full bg-secondary/15 dark:bg-black/15 border border-border/50 focus:border-electric-blue focus:outline-none transition-colors placeholder:text-muted-foreground/50 text-foreground"
              />
            </div>
          </div>

          {/* Blog Post Cards List */}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
            {filteredBlogs.map((post) => (
              <Link
                key={post.slug}
                href={`/blog/${post.slug}`}
                className="group flex flex-col h-full"
              >
                <GlassCard className="p-6 flex flex-col justify-between h-full hover:border-purple-glow/30 dark:hover:border-purple-glow/20 transition-all duration-300">
                  <div className="space-y-4">
                    {/* Category & Read time */}
                    <div className="flex items-center justify-between text-[10px] font-bold text-muted-foreground uppercase tracking-widest">
                      <span className="text-purple-glow">{post.category}</span>
                      <span className="flex items-center gap-1">
                        <Clock size={11} />
                        {post.readTime}
                      </span>
                    </div>

                    {/* Post Title */}
                    <h3 className="text-lg md:text-xl font-extrabold tracking-tight group-hover:text-electric-blue transition-colors">
                      {post.title}
                    </h3>

                    {/* Excerpt */}
                    <p className="text-xs sm:text-sm text-muted-foreground leading-relaxed">
                      {post.excerpt}
                    </p>
                  </div>

                  {/* Date footer */}
                  <div className="flex items-center justify-between pt-6 border-t border-border/30 mt-6 text-xs text-muted-foreground font-semibold">
                    <span className="flex items-center gap-1">
                      <Calendar size={12} />
                      {post.date}
                    </span>
                    <span className="text-electric-blue group-hover:translate-x-0.5 transition-transform flex items-center gap-0.5">
                      Read Article &rarr;
                    </span>
                  </div>

                </GlassCard>
              </Link>
            ))}
          </div>

        </div>
      </main>

      <Footer />
    </>
  );
}
