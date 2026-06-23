"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { ArrowLeft, Plus, Edit3, Trash2, LineChart, FileText, CheckCircle, Award, Database, Download } from "lucide-react";
import Navbar from "../../sections/Navbar";
import Footer from "../../sections/Footer";
import GlassCard from "../../components/GlassCard";
import CustomCursor from "../../components/CustomCursor";
import { PROJECTS, BLOG_POSTS } from "../../data/portfolioData";

interface DashboardStats {
  visitors: number;
  projectViews: number;
  blogViews: number;
  downloads: number;
}

export default function DashboardPage() {
  const [stats, setStats] = useState<DashboardStats>({ visitors: 142, projectViews: 320, blogViews: 110, downloads: 45 });
  const [activeTab, setActiveTab] = useState<"analytics" | "projects" | "blogs">("analytics");
  
  // Projects states
  const [customProjects, setCustomProjects] = useState<any[]>([]);
  const [newProject, setNewProject] = useState({
    title: "",
    description: "",
    category: "Web App",
    techStack: "",
    githubUrl: "https://github.com",
  });

  // Blogs states
  const [customBlogs, setCustomBlogs] = useState<any[]>([]);
  const [newBlog, setNewBlog] = useState({
    title: "",
    excerpt: "",
    category: "General",
    content: "",
  });

  const [notification, setNotification] = useState("");

  useEffect(() => {
    // Load tracking statistics from localStorage
    if (typeof window !== "undefined") {
      const savedVisitors = localStorage.getItem("portfolio_visitors");
      const savedDownloads = localStorage.getItem("portfolio_downloads") || "45";
      const savedProjClicks = localStorage.getItem("portfolio_proj_clicks") || "320";
      const savedBlogClicks = localStorage.getItem("portfolio_blog_clicks") || "110";

      const vCount = savedVisitors ? parseInt(savedVisitors) : 142;
      
      setStats({
        visitors: vCount,
        downloads: parseInt(savedDownloads),
        projectViews: parseInt(savedProjClicks),
        blogViews: parseInt(savedBlogClicks)
      });

      // Load custom projects/blogs
      const localProj = localStorage.getItem("portfolio_custom_projects");
      if (localProj) setCustomProjects(JSON.parse(localProj));

      const localBlogs = localStorage.getItem("portfolio_custom_blogs");
      if (localBlogs) setCustomBlogs(JSON.parse(localBlogs));
    }
  }, []);

  const handleAddProject = (e: React.FormEvent) => {
    e.preventDefault();
    if (!newProject.title || !newProject.description) return;

    const stackArr = newProject.techStack.split(",").map(t => t.trim()).filter(Boolean);
    const addedProj = {
      id: `custom-${Date.now()}`,
      title: newProject.title,
      description: newProject.description,
      detailedDescription: newProject.description,
      thumbnail: "/assets/projects/mock.jpg",
      images: ["/assets/projects/mock.jpg"],
      techStack: stackArr.length > 0 ? stackArr : ["React", "Tailwind"],
      githubUrl: newProject.githubUrl,
      category: newProject.category,
      featured: false,
    };

    const updated = [...customProjects, addedProj];
    setCustomProjects(updated);
    localStorage.setItem("portfolio_custom_projects", JSON.stringify(updated));

    setNewProject({ title: "", description: "", category: "Web App", techStack: "", githubUrl: "https://github.com" });
    showBanner("Project added successfully!");
  };

  const handleAddBlog = (e: React.FormEvent) => {
    e.preventDefault();
    if (!newBlog.title || !newBlog.content) return;

    const addedBlog = {
      slug: `custom-${Date.now()}`,
      title: newBlog.title,
      excerpt: newBlog.excerpt || newBlog.content.substring(0, 100) + "...",
      date: new Date().toLocaleDateString("en-US", { month: "long", day: "numeric", year: "numeric" }),
      readTime: `${Math.max(1, Math.ceil(newBlog.content.split(/\s+/).length / 200))} min read`,
      category: newBlog.category,
      content: newBlog.content,
    };

    const updated = [...customBlogs, addedBlog];
    setCustomBlogs(updated);
    localStorage.setItem("portfolio_custom_blogs", JSON.stringify(updated));

    setNewBlog({ title: "", excerpt: "", category: "General", content: "" });
    showBanner("Blog post published!");
  };

  const showBanner = (msg: string) => {
    setNotification(msg);
    setTimeout(() => setNotification(""), 3000);
  };

  const handleDeleteProject = (id: string) => {
    const updated = customProjects.filter(p => p.id !== id);
    setCustomProjects(updated);
    localStorage.setItem("portfolio_custom_projects", JSON.stringify(updated));
    showBanner("Project deleted.");
  };

  const handleDeleteBlog = (slug: string) => {
    const updated = customBlogs.filter(b => b.slug !== slug);
    setCustomBlogs(updated);
    localStorage.setItem("portfolio_custom_blogs", JSON.stringify(updated));
    showBanner("Blog deleted.");
  };

  return (
    <>
      <CustomCursor />
      <Navbar />

      <main className="min-h-screen w-full pt-28 pb-16 relative">
        <div className="aurora-bg top-[10%] left-[-10%] w-[50%] h-[50%] bg-electric-blue/5 rounded-full" />
        <div className="aurora-bg bottom-[10%] right-[-10%] w-[50%] h-[50%] bg-purple-glow/5 rounded-full" />

        <div className="max-w-6xl mx-auto px-6 md:px-8 relative z-10">
          
          {/* Header Link */}
          <Link
            href="/"
            className="inline-flex items-center gap-1 text-xs font-bold text-muted-foreground hover:text-foreground mb-6 transition-colors select-none"
          >
            <ArrowLeft size={14} />
            <span>Return to Portfolio</span>
          </Link>

          {/* Section titles */}
          <div className="flex flex-col md:flex-row md:items-center md:justify-between gap-4 mb-10">
            <div>
              <h1 className="text-3xl font-extrabold tracking-tight">Admin & Statistics</h1>
              <p className="text-sm text-muted-foreground">Monitor engagement and manage dynamically loaded data resources.</p>
            </div>

            {/* Notification alert banner */}
            {notification && (
              <div className="px-4 py-2 rounded-xl bg-green-500/10 border border-green-500/20 text-green-500 text-xs font-semibold flex items-center gap-2 shadow-sm">
                <CheckCircle size={14} />
                <span>{notification}</span>
              </div>
            )}
          </div>

          {/* Dashboard tabs selector */}
          <div className="flex gap-2.5 border-b border-border/40 pb-3.5 mb-8 select-none">
            {[
              { id: "analytics", label: "Analytics Stats", icon: LineChart },
              { id: "projects", label: "Add Projects", icon: Database },
              { id: "blogs", label: "Write Blogs", icon: FileText }
            ].map(tab => {
              const Icon = tab.icon;
              return (
                <button
                  key={tab.id}
                  onClick={() => setActiveTab(tab.id as any)}
                  className={`px-4.5 py-2 rounded-xl text-xs font-bold flex items-center gap-1.5 transition-all cursor-pointer ${
                    activeTab === tab.id
                      ? "bg-foreground text-background"
                      : "bg-secondary/20 hover:bg-secondary/40 text-muted-foreground hover:text-foreground border border-border/40"
                  }`}
                >
                  <Icon size={14} />
                  <span>{tab.label}</span>
                </button>
              );
            })}
          </div>

          {/* Tab contents */}
          <div>
            
            {/* Analytics Tab */}
            {activeTab === "analytics" && (
              <div className="space-y-8">
                {/* Statistics Cards Grid */}
                <div className="grid grid-cols-2 md:grid-cols-4 gap-6">
                  {[
                    { label: "Unique Visitors", value: stats.visitors, color: "text-electric-blue" },
                    { label: "Project Views", value: stats.projectViews, color: "text-cyan-glow" },
                    { label: "Blog Reads", value: stats.blogViews, color: "text-purple-glow" },
                    { label: "Resume Downloads", value: stats.downloads, color: "text-yellow-500" }
                  ].map((card) => (
                    <GlassCard key={card.label} className="p-6 flex flex-col space-y-2">
                      <span className="text-[10px] font-bold text-muted-foreground uppercase tracking-widest">{card.label}</span>
                      <span className={`text-3xl font-extrabold font-mono ${card.color}`}>
                        {card.value}
                      </span>
                    </GlassCard>
                  ))}
                </div>

                {/* Additional analytics details */}
                <GlassCard className="p-6 md:p-8 space-y-4">
                  <h3 className="text-base font-bold">Local Web Analytics Overview</h3>
                  <p className="text-xs text-muted-foreground leading-relaxed">
                    This analytics console maps relative user actions locally inside this client session. Clicks on navigation paths, resume downloads, chatbot queries, and detail panels increment browser statistics kept inside client storage. A mock backend captures database commits.
                  </p>
                </GlassCard>
              </div>
            )}

            {/* Manage Projects Tab */}
            {activeTab === "projects" && (
              <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
                
                {/* Form to add projects */}
                <div className="lg:col-span-7">
                  <GlassCard className="p-6 md:p-8">
                    <form onSubmit={handleAddProject} className="space-y-4">
                      <h3 className="text-base font-extrabold mb-2">Publish Project Record</h3>
                      
                      <div className="space-y-1">
                        <label className="text-xs font-bold text-muted-foreground uppercase">Project Name</label>
                        <input
                          type="text"
                          required
                          value={newProject.title}
                          onChange={e => setNewProject({...newProject, title: e.target.value})}
                          placeholder="e.g. Scalable Web Scraper"
                          className="w-full px-4 py-2 text-xs rounded-xl bg-secondary/20 border border-border/50 focus:outline-none focus:border-electric-blue text-foreground"
                        />
                      </div>

                      <div className="grid grid-cols-2 gap-4">
                        <div className="space-y-1">
                          <label className="text-xs font-bold text-muted-foreground uppercase">Category</label>
                          <select
                            value={newProject.category}
                            onChange={e => setNewProject({...newProject, category: e.target.value})}
                            className="w-full px-3 py-2 text-xs rounded-xl bg-secondary/20 border border-border/50 focus:outline-none focus:border-electric-blue text-foreground"
                          >
                            <option value="Web App">Web App</option>
                            <option value="Systems">Systems</option>
                            <option value="AI/ML">AI/ML</option>
                            <option value="Open Source">Open Source</option>
                          </select>
                        </div>

                        <div className="space-y-1">
                          <label className="text-xs font-bold text-muted-foreground uppercase">Tech Stack (comma separated)</label>
                          <input
                            type="text"
                            value={newProject.techStack}
                            onChange={e => setNewProject({...newProject, techStack: e.target.value})}
                            placeholder="e.g. Next.js, Node, Redis"
                            className="w-full px-4 py-2 text-xs rounded-xl bg-secondary/20 border border-border/50 focus:outline-none focus:border-electric-blue text-foreground"
                          />
                        </div>
                      </div>

                      <div className="space-y-1">
                        <label className="text-xs font-bold text-muted-foreground uppercase">GitHub Repository Link</label>
                        <input
                          type="url"
                          value={newProject.githubUrl}
                          onChange={e => setNewProject({...newProject, githubUrl: e.target.value})}
                          className="w-full px-4 py-2 text-xs rounded-xl bg-secondary/20 border border-border/50 focus:outline-none focus:border-electric-blue text-foreground"
                        />
                      </div>

                      <div className="space-y-1">
                        <label className="text-xs font-bold text-muted-foreground uppercase">Detailed Description</label>
                        <textarea
                          required
                          rows={4}
                          value={newProject.description}
                          onChange={e => setNewProject({...newProject, description: e.target.value})}
                          placeholder="Provide compiler stack details, operational parameters, or case study narrative..."
                          className="w-full px-4 py-2.5 text-xs rounded-xl bg-secondary/20 border border-border/50 focus:outline-none focus:border-electric-blue text-foreground resize-none"
                        />
                      </div>

                      <button
                        type="submit"
                        className="w-full py-2.5 rounded-xl bg-electric-blue text-white hover:bg-electric-blue/90 font-bold text-xs flex items-center justify-center gap-1 cursor-pointer transition-all"
                      >
                        <Plus size={14} />
                        <span>Publish Project</span>
                      </button>
                    </form>
                  </GlassCard>
                </div>

                {/* List of Custom Projects */}
                <div className="lg:col-span-5 space-y-4">
                  <h3 className="text-sm font-bold text-muted-foreground uppercase tracking-widest">Active Dynamic Listings ({customProjects.length})</h3>
                  {customProjects.length === 0 ? (
                    <div className="p-6 rounded-xl border border-border/40 bg-secondary/5 text-center text-xs text-muted-foreground">
                      No custom projects published yet. Add one in the form on the left!
                    </div>
                  ) : (
                    customProjects.map((p) => (
                      <div
                        key={p.id}
                        className="p-4 rounded-xl border border-border/50 bg-secondary/15 flex items-center justify-between gap-4"
                      >
                        <div>
                          <span className="text-[9px] font-bold text-electric-blue uppercase">{p.category}</span>
                          <h4 className="text-xs font-bold">{p.title}</h4>
                        </div>
                        <button
                          onClick={() => handleDeleteProject(p.id)}
                          className="p-1.5 rounded bg-red-500/10 hover:bg-red-500/20 text-red-500 hover:scale-105 transition-all cursor-pointer"
                        >
                          <Trash2 size={13} />
                        </button>
                      </div>
                    ))
                  )}
                </div>

              </div>
            )}

            {/* Manage Blogs Tab */}
            {activeTab === "blogs" && (
              <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
                
                {/* Form to compose blogs */}
                <div className="lg:col-span-7">
                  <GlassCard className="p-6 md:p-8">
                    <form onSubmit={handleAddBlog} className="space-y-4">
                      <h3 className="text-base font-extrabold mb-2">Compose MDX Article</h3>

                      <div className="space-y-1">
                        <label className="text-xs font-bold text-muted-foreground uppercase">Article Title</label>
                        <input
                          type="text"
                          required
                          value={newBlog.title}
                          onChange={e => setNewBlog({...newBlog, title: e.target.value})}
                          placeholder="e.g. Master React Server Actions"
                          className="w-full px-4 py-2 text-xs rounded-xl bg-secondary/20 border border-border/50 focus:outline-none focus:border-electric-blue text-foreground"
                        />
                      </div>

                      <div className="grid grid-cols-2 gap-4">
                        <div className="space-y-1">
                          <label className="text-xs font-bold text-muted-foreground uppercase">Category</label>
                          <input
                            type="text"
                            value={newBlog.category}
                            onChange={e => setNewBlog({...newBlog, category: e.target.value})}
                            placeholder="e.g. Systems / Javascript"
                            className="w-full px-4 py-2 text-xs rounded-xl bg-secondary/20 border border-border/50 focus:outline-none focus:border-electric-blue text-foreground"
                          />
                        </div>
                        
                        <div className="space-y-1">
                          <label className="text-xs font-bold text-muted-foreground uppercase">Excerpt / Summary</label>
                          <input
                            type="text"
                            value={newBlog.excerpt}
                            onChange={e => setNewBlog({...newBlog, excerpt: e.target.value})}
                            placeholder="Short lead description..."
                            className="w-full px-4 py-2 text-xs rounded-xl bg-secondary/20 border border-border/50 focus:outline-none focus:border-electric-blue text-foreground"
                          />
                        </div>
                      </div>

                      <div className="space-y-1">
                        <label className="text-xs font-bold text-muted-foreground uppercase">Markdown Content</label>
                        <textarea
                          required
                          rows={6}
                          value={newBlog.content}
                          onChange={e => setNewBlog({...newBlog, content: e.target.value})}
                          placeholder="Write markdown here..."
                          className="w-full px-4 py-2.5 text-xs rounded-xl bg-secondary/20 border border-border/50 focus:outline-none focus:border-electric-blue text-foreground resize-none font-mono"
                        />
                      </div>

                      <button
                        type="submit"
                        className="w-full py-2.5 rounded-xl bg-electric-blue text-white hover:bg-electric-blue/90 font-bold text-xs flex items-center justify-center gap-1 cursor-pointer transition-all"
                      >
                        <Plus size={14} />
                        <span>Publish Article</span>
                      </button>
                    </form>
                  </GlassCard>
                </div>

                {/* List of Custom Blogs */}
                <div className="lg:col-span-5 space-y-4">
                  <h3 className="text-sm font-bold text-muted-foreground uppercase tracking-widest">Active Dynamic Articles ({customBlogs.length})</h3>
                  {customBlogs.length === 0 ? (
                    <div className="p-6 rounded-xl border border-border/40 bg-secondary/5 text-center text-xs text-muted-foreground">
                      No custom blog articles published yet. Publish one on the left!
                    </div>
                  ) : (
                    customBlogs.map((b) => (
                      <div
                        key={b.slug}
                        className="p-4 rounded-xl border border-border/50 bg-secondary/15 flex items-center justify-between gap-4"
                      >
                        <div>
                          <span className="text-[9px] font-bold text-purple-glow uppercase">{b.category}</span>
                          <h4 className="text-xs font-bold">{b.title}</h4>
                        </div>
                        <button
                          onClick={() => handleDeleteBlog(b.slug)}
                          className="p-1.5 rounded bg-red-500/10 hover:bg-red-500/20 text-red-500 hover:scale-105 transition-all cursor-pointer"
                        >
                          <Trash2 size={13} />
                        </button>
                      </div>
                    ))
                  )}
                </div>

              </div>
            )}

          </div>

        </div>
      </main>

      <Footer />
    </>
  );
}
