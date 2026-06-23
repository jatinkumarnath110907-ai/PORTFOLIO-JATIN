"use client";

import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { PROJECTS, Project } from "../data/portfolioData";
import GlassCard from "../components/GlassCard";
import { Search, ExternalLink, ChevronLeft, ChevronRight, X } from "lucide-react";
import { Github } from "../components/Icons";
import { cn } from "../lib/utils";

import { useEffect } from "react";

export default function Projects() {
  const [searchQuery, setSearchQuery] = useState("");
  const [selectedCategory, setSelectedCategory] = useState<string>("All");
  const [selectedProject, setSelectedProject] = useState<Project | null>(null);
  const [carouselIndex, setCarouselIndex] = useState(0);
  const [allProjects, setAllProjects] = useState<Project[]>(PROJECTS);

  useEffect(() => {
    if (typeof window !== "undefined") {
      const local = localStorage.getItem("portfolio_custom_projects");
      if (local) {
        try {
          const parsed = JSON.parse(local);
          setAllProjects([...PROJECTS, ...parsed]);
        } catch (e) {
          console.error(e);
        }
      }
    }
  }, []);

  // Categories list
  const categories = ["All", "Web App", "Systems", "AI/ML", "Open Source"];

  // Filter projects by category and search term
  const filteredProjects = allProjects.filter((proj) => {
    const matchesCategory = selectedCategory === "All" || proj.category === selectedCategory;
    const matchesSearch =
      proj.title.toLowerCase().includes(searchQuery.toLowerCase()) ||
      proj.description.toLowerCase().includes(searchQuery.toLowerCase()) ||
      proj.techStack.some((t) => t.toLowerCase().includes(searchQuery.toLowerCase()));
    return matchesCategory && matchesSearch;
  });

  const handleOpenModal = (proj: Project) => {
    setSelectedProject(proj);
    setCarouselIndex(0);
  };

  const handleCloseModal = () => {
    setSelectedProject(null);
  };

  const handleNextSlide = (imagesLength: number) => {
    setCarouselIndex((prev) => (prev + 1) % imagesLength);
  };

  const handlePrevSlide = (imagesLength: number) => {
    setCarouselIndex((prev) => (prev - 1 + imagesLength) % imagesLength);
  };

  return (
    <section id="projects" className="py-24 relative w-full overflow-hidden border-t border-border/20">
      <div className="aurora-bg top-[30%] right-[-15%] w-[45%] h-[45%] bg-electric-blue/5 rounded-full" />
      <div className="aurora-bg bottom-[20%] left-[-15%] w-[45%] h-[45%] bg-purple-glow/5 rounded-full" />

      <div className="max-w-7xl mx-auto px-6 md:px-8 relative z-10">
        
        {/* Section Header */}
        <div className="flex flex-col items-center text-center mb-16 space-y-3">
          <h2 className="text-xs font-bold tracking-widest text-cyan-glow uppercase">
            Work Portfolio
          </h2>
          <h3 className="text-3xl sm:text-4xl font-extrabold tracking-tight">
            Featured Projects & Case Studies
          </h3>
          <div className="h-1 w-12 bg-gradient-to-r from-cyan-glow to-electric-blue rounded-full mt-2" />
        </div>

        {/* Search and Filter bar */}
        <div className="flex flex-col md:flex-row gap-5 items-center justify-between mb-12">
          {/* Category Tabs */}
          <div className="flex flex-wrap items-center justify-center gap-2 order-2 md:order-1">
            {categories.map((cat) => (
              <button
                key={cat}
                onClick={() => setSelectedCategory(cat)}
                className={cn(
                  "px-4.5 py-2 rounded-full text-xs font-bold border transition-all cursor-pointer",
                  selectedCategory === cat
                    ? "bg-foreground text-background border-foreground shadow-sm"
                    : "bg-secondary/20 hover:bg-secondary/40 border-border/50 text-muted-foreground hover:text-foreground"
                )}
              >
                {cat}
              </button>
            ))}
          </div>

          {/* Search box */}
          <div className="relative w-full md:max-w-sm order-1 md:order-2">
            <span className="absolute inset-y-0 left-0 pl-3.5 flex items-center pointer-events-none text-muted-foreground">
              <Search size={16} />
            </span>
            <input
              type="text"
              placeholder="Search technologies or keywords..."
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              className="w-full pl-10 pr-4 py-2 text-sm rounded-full bg-secondary/15 dark:bg-black/15 border border-border/50 focus:border-electric-blue focus:outline-none transition-colors placeholder:text-muted-foreground/60"
            />
          </div>
        </div>

        {/* Project Cards Grid */}
        <motion.div
          layout
          className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8"
        >
          <AnimatePresence mode="popLayout">
            {filteredProjects.map((project) => (
              <motion.div
                key={project.id}
                layout
                initial={{ opacity: 0, y: 30 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, scale: 0.95 }}
                transition={{ duration: 0.3 }}
                className="group"
              >
                <GlassCard className="h-full flex flex-col hover:border-electric-blue/30 dark:hover:border-electric-blue/20 transition-all duration-300">
                  
                  {/* Thumbnail / Mock representation */}
                  <div className="relative aspect-video w-full bg-secondary/30 overflow-hidden border-b border-border/40 select-none">
                    {/* Visual Mock representation of projects */}
                    <div className="absolute inset-0 bg-gradient-to-tr from-black/80 via-black/40 to-transparent z-10" />
                    
                    {/* Abstract CSS design representing screen since we mock images */}
                    <div className="absolute inset-0 flex items-center justify-center p-6 text-center text-white z-20">
                      <div className="space-y-1">
                        <span className="px-2 py-0.5 rounded bg-electric-blue/80 text-[10px] uppercase font-bold tracking-wider">
                          {project.category}
                        </span>
                        <h4 className="font-extrabold text-sm sm:text-base tracking-tight drop-shadow-md">
                          {project.title}
                        </h4>
                      </div>
                    </div>
                    {/* Dynamic accent background */}
                    <div className="absolute inset-0 bg-gradient-to-r from-electric-blue/30 via-purple-glow/20 to-cyan-glow/30 opacity-70 group-hover:scale-105 transition-transform duration-500" />
                  </div>

                  {/* Body Content */}
                  <div className="p-6 flex flex-col flex-grow justify-between space-y-5">
                    <div className="space-y-3">
                      <p className="text-xs sm:text-sm text-muted-foreground leading-relaxed">
                        {project.description}
                      </p>
                      
                      {/* Tech badges */}
                      <div className="flex flex-wrap gap-1.5 pt-1">
                        {project.techStack.map((tech) => (
                          <span
                            key={tech}
                            className="px-2.5 py-0.5 rounded text-[10px] font-mono font-bold bg-secondary/50 border border-border/30 text-foreground/80"
                          >
                            {tech}
                          </span>
                        ))}
                      </div>
                    </div>

                    {/* Bottom actions */}
                    <div className="flex items-center justify-between pt-2">
                      <button
                        onClick={() => handleOpenModal(project)}
                        className="text-xs font-bold text-electric-blue hover:text-electric-blue/80 transition-colors flex items-center gap-1 cursor-pointer"
                      >
                        Read Case Study
                      </button>

                      <div className="flex items-center space-x-3.5 text-muted-foreground">
                        <a
                          href={project.githubUrl}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="hover:text-foreground hover:scale-110 transition-all"
                          aria-label="GitHub Repository"
                        >
                          <Github size={17} />
                        </a>
                        {project.liveUrl && (
                          <a
                            href={project.liveUrl}
                            target="_blank"
                            rel="noopener noreferrer"
                            className="hover:text-foreground hover:scale-110 transition-all"
                            aria-label="Live Demo Link"
                          >
                            <ExternalLink size={17} />
                          </a>
                        )}
                      </div>
                    </div>

                  </div>
                </GlassCard>
              </motion.div>
            ))}
          </AnimatePresence>
        </motion.div>
      </div>

      {/* Case Study Details Modal */}
      <AnimatePresence>
        {selectedProject && (
          <div className="fixed inset-0 z-50 flex items-center justify-center p-4 md:p-6 bg-black/60 backdrop-blur-md">
            
            {/* Modal Container */}
            <motion.div
              initial={{ scale: 0.95, opacity: 0, y: 15 }}
              animate={{ scale: 1, opacity: 1, y: 0 }}
              exit={{ scale: 0.95, opacity: 0, y: 15 }}
              transition={{ duration: 0.25 }}
              className="relative w-full max-w-4xl max-h-[90vh] overflow-y-auto rounded-2xl bg-background border border-border/60 shadow-2xl p-6 md:p-8"
            >
              
              {/* Close Button */}
              <button
                onClick={handleCloseModal}
                className="absolute top-4 right-4 p-2 rounded-full hover:bg-secondary/40 border border-border/40 text-muted-foreground hover:text-foreground transition-all cursor-pointer z-20"
                aria-label="Close dialog"
              >
                <X size={18} />
              </button>

              {/* Title & Tag */}
              <div className="space-y-2.5 mb-6">
                <span className="px-3 py-1 rounded-full text-xs font-bold bg-electric-blue/10 border border-electric-blue/20 text-electric-blue uppercase tracking-wider">
                  {selectedProject.category}
                </span>
                <h3 className="text-2xl sm:text-3xl font-extrabold tracking-tight">
                  {selectedProject.title}
                </h3>
              </div>

              {/* Simulated Image Carousel / Abstract Canvas */}
              <div className="relative aspect-video w-full bg-secondary/30 rounded-xl overflow-hidden border border-border/40 mb-8 select-none">
                {/* Simulated screenshots */}
                <div className="absolute inset-0 bg-gradient-to-br from-black/20 to-black/60 z-10" />
                <div className="absolute inset-0 flex flex-col items-center justify-center p-8 text-center text-white z-10">
                  <div className="px-4 py-2.5 rounded-lg bg-black/50 border border-white/10 backdrop-blur-md max-w-md">
                    <p className="text-xs uppercase tracking-widest font-mono text-cyan-glow mb-1">
                      Visual Screen {carouselIndex + 1} of {selectedProject.images.length || 2}
                    </p>
                    <p className="text-xs text-slate-300">
                      {carouselIndex === 0
                        ? "Interactive Workspace Dashboard Preview"
                        : "Detailed System Diagnostics Panel"}
                    </p>
                  </div>
                </div>

                {/* Abstract graphic representation */}
                <div className="absolute inset-0 bg-gradient-to-r from-purple-glow/20 via-electric-blue/10 to-cyan-glow/20" />
                
                {/* Carousel Controls */}
                <button
                  onClick={() => handlePrevSlide(selectedProject.images.length || 2)}
                  className="absolute left-4 top-1/2 -translate-y-1/2 p-2 rounded-full bg-black/60 hover:bg-black/80 text-white border border-white/10 transition-colors z-20 cursor-pointer"
                  aria-label="Previous image"
                >
                  <ChevronLeft size={18} />
                </button>
                <button
                  onClick={() => handleNextSlide(selectedProject.images.length || 2)}
                  className="absolute right-4 top-1/2 -translate-y-1/2 p-2 rounded-full bg-black/60 hover:bg-black/80 text-white border border-white/10 transition-colors z-20 cursor-pointer"
                  aria-label="Next image"
                >
                  <ChevronRight size={18} />
                </button>
              </div>

              {/* Detail Metrics & Info */}
              <div className="grid grid-cols-1 md:grid-cols-12 gap-8">
                {/* Left column details */}
                <div className="md:col-span-8 space-y-6">
                  <div className="space-y-3">
                    <h4 className="text-lg font-bold">Project Details</h4>
                    <p className="text-sm sm:text-base text-muted-foreground leading-relaxed">
                      {selectedProject.detailedDescription}
                    </p>
                  </div>

                  {/* Tech stack items list */}
                  <div className="space-y-3">
                    <h4 className="text-sm font-bold uppercase tracking-wider text-muted-foreground">
                      Technologies Leveraged
                    </h4>
                    <div className="flex flex-wrap gap-2">
                      {selectedProject.techStack.map((tech) => (
                        <span
                          key={tech}
                          className="px-3.5 py-1.5 rounded-full text-xs font-mono font-bold bg-secondary/35 border border-border/50 text-foreground/80"
                        >
                          {tech}
                        </span>
                      ))}
                    </div>
                  </div>
                </div>

                {/* Right column sidebar metrics */}
                <div className="md:col-span-4 space-y-6">
                  {selectedProject.metrics && selectedProject.metrics.length > 0 && (
                    <div className="space-y-4">
                      <h4 className="text-base font-bold">Performance & Results</h4>
                      <div className="grid grid-cols-1 gap-3.5">
                        {selectedProject.metrics.map((met) => (
                          <div
                            key={met.label}
                            className="p-4 rounded-xl bg-secondary/20 border border-border/40 flex flex-col space-y-1.5"
                          >
                            <span className="text-xs font-bold text-muted-foreground uppercase tracking-wider">
                              {met.label}
                            </span>
                            <span className="text-xl font-mono font-extrabold text-electric-blue">
                              {met.value}
                            </span>
                          </div>
                        ))}
                      </div>
                    </div>
                  )}

                  {/* Actions buttons */}
                  <div className="flex flex-col gap-3 pt-3">
                    <a
                      href={selectedProject.githubUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="w-full py-3 rounded-xl bg-foreground text-background font-bold text-xs flex items-center justify-center gap-2 hover:bg-foreground/90 transition-all text-center"
                    >
                      <Github size={16} />
                      <span>View GitHub Repository</span>
                    </a>
                    {selectedProject.liveUrl && (
                      <a
                        href={selectedProject.liveUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="w-full py-3 rounded-xl bg-secondary/35 border border-border/50 text-foreground font-bold text-xs flex items-center justify-center gap-2 hover:bg-secondary/60 transition-all text-center"
                      >
                        <ExternalLink size={16} />
                        <span>Visit Live Deployment</span>
                      </a>
                    )}
                  </div>
                </div>
              </div>

            </motion.div>
          </div>
        )}
      </AnimatePresence>
    </section>
  );
}
