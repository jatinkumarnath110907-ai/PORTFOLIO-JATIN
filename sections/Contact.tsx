"use client";

import React, { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { PERSONAL_INFO } from "../data/portfolioData";
import GlassCard from "../components/GlassCard";
import { Mail, Phone, MapPin, Send, Check } from "lucide-react";
import { Github, Linkedin, Instagram, Twitter } from "../components/Icons";
import confetti from "canvas-confetti";
import { cn } from "../lib/utils";

export default function Contact() {
  const [formData, setFormData] = useState({ name: "", email: "", subject: "", message: "" });
  const [errors, setErrors] = useState({ name: "", email: "", message: "" });
  const [isSending, setIsSending] = useState(false);
  const [isSuccess, setIsSuccess] = useState(false);

  const validate = () => {
    const newErrors = { name: "", email: "", message: "" };
    let isValid = true;

    if (!formData.name.trim()) {
      newErrors.name = "Name is required";
      isValid = false;
    }
    if (!formData.email.trim()) {
      newErrors.email = "Email is required";
      isValid = false;
    } else if (!/\S+@\S+\.\S+/.test(formData.email)) {
      newErrors.email = "Please enter a valid email address";
      isValid = false;
    }
    if (!formData.message.trim()) {
      newErrors.message = "Message is required";
      isValid = false;
    }

    setErrors(newErrors);
    return isValid;
  };

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
    const { name, value } = e.target;
    setFormData((prev) => ({ ...prev, [name]: value }));
    if (errors[name as keyof typeof errors]) {
      setErrors((prev) => ({ ...prev, [name]: "" }));
    }
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!validate()) return;

    setIsSending(true);

    // Simulate network latency for EmailJS / Resend
    setTimeout(() => {
      setIsSending(false);
      setIsSuccess(true);
      
      // Trigger beautiful visual celebration confetti!
      confetti({
        particleCount: 100,
        spread: 70,
        origin: { y: 0.6 },
        colors: ["#0066ff", "#9b51e0", "#56ccf2"],
      });

      // Clear fields after success
      setFormData({ name: "", email: "", subject: "", message: "" });
      
      // Reset success banner after 5 seconds
      setTimeout(() => setIsSuccess(false), 5000);
    }, 1800);
  };

  return (
    <section id="contact" className="py-24 relative w-full overflow-hidden border-t border-border/20">
      <div className="aurora-bg top-[10%] left-[-15%] w-[45%] h-[45%] bg-electric-blue/5 rounded-full" />
      <div className="aurora-bg bottom-[10%] right-[-15%] w-[45%] h-[45%] bg-cyan-glow/5 rounded-full" />

      <div className="max-w-7xl mx-auto px-6 md:px-8 relative z-10">
        
        {/* Section Header */}
        <div className="flex flex-col items-center text-center mb-16 space-y-3">
          <h2 className="text-xs font-bold tracking-widest text-cyan-glow uppercase">
            Let&apos;s Connect
          </h2>
          <h3 className="text-3xl sm:text-4xl font-extrabold tracking-tight">
            Get in Touch
          </h3>
          <div className="h-1 w-12 bg-gradient-to-r from-cyan-glow to-electric-blue rounded-full mt-2" />
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-start">
          
          {/* Left Column: Contact details */}
          <div className="lg:col-span-5 space-y-8">
            <GlassCard className="p-8 space-y-8 hover:border-cyan-glow/20 transition-all duration-300">
              
              <div className="space-y-2">
                <h4 className="text-xl font-bold">Contact Information</h4>
                <p className="text-sm text-muted-foreground leading-relaxed">
                  Have an exciting project, freelance opportunity, or internship position? Feel free to reach out and drop a message.
                </p>
              </div>

              <div className="space-y-6.5 text-sm">
                <div className="flex items-start gap-4">
                  <div className="p-3.5 rounded-xl bg-cyan-glow/10 border border-cyan-glow/20 text-cyan-glow">
                    <Mail size={18} />
                  </div>
                  <div>
                    <h5 className="font-extrabold text-muted-foreground uppercase text-[10px] tracking-wider">Email Me</h5>
                    <a href={`mailto:${PERSONAL_INFO.email}`} className="text-foreground hover:text-cyan-glow transition-colors font-medium">
                      {PERSONAL_INFO.email}
                    </a>
                  </div>
                </div>

                <div className="flex items-start gap-4">
                  <div className="p-3.5 rounded-xl bg-purple-glow/10 border border-purple-glow/20 text-purple-glow">
                    <Phone size={18} />
                  </div>
                  <div>
                    <h5 className="font-extrabold text-muted-foreground uppercase text-[10px] tracking-wider">Call Me</h5>
                    <a href={`tel:${PERSONAL_INFO.phone}`} className="text-foreground hover:text-purple-glow transition-colors font-medium">
                      {PERSONAL_INFO.phone}
                    </a>
                  </div>
                </div>

                <div className="flex items-start gap-4">
                  <div className="p-3.5 rounded-xl bg-electric-blue/10 border border-electric-blue/20 text-electric-blue">
                    <MapPin size={18} />
                  </div>
                  <div>
                    <h5 className="font-extrabold text-muted-foreground uppercase text-[10px] tracking-wider">Location</h5>
                    <span className="text-foreground font-medium">
                      {PERSONAL_INFO.location}
                    </span>
                  </div>
                </div>
              </div>

              {/* Social Channels */}
              <div className="space-y-4 pt-4 border-t border-border/30">
                <h5 className="text-[10px] font-bold tracking-widest text-muted-foreground uppercase">Social Channels</h5>
                <div className="flex items-center gap-4">
                  {[
                    { url: PERSONAL_INFO.github, icon: Github, label: "GitHub" },
                    { url: PERSONAL_INFO.linkedin, icon: Linkedin, label: "LinkedIn" },
                    { url: PERSONAL_INFO.instagram, icon: Instagram, label: "Instagram" },
                    { url: PERSONAL_INFO.twitter, icon: Twitter, label: "Twitter" },
                  ].map((soc) => {
                    const Icon = soc.icon;
                    return (
                      <a
                        key={soc.label}
                        href={soc.url}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="p-3 rounded-xl bg-secondary/30 hover:bg-secondary/60 border border-border/50 text-foreground hover:text-electric-blue hover:scale-105 transition-all duration-300"
                        aria-label={soc.label}
                      >
                        <Icon size={16} />
                      </a>
                    );
                  })}
                </div>
              </div>

            </GlassCard>
          </div>

          {/* Right Column: Contact form */}
          <div className="lg:col-span-7">
            <GlassCard className="p-8 hover:border-electric-blue/20 transition-all duration-300">
              
              <form onSubmit={handleSubmit} className="space-y-5">
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
                  
                  {/* Name field */}
                  <div className="space-y-1.5">
                    <label htmlFor="name" className="text-xs font-bold text-muted-foreground uppercase">Your Name</label>
                    <input
                      type="text"
                      id="name"
                      name="name"
                      value={formData.name}
                      onChange={handleChange}
                      placeholder="e.g. John Doe"
                      className={cn(
                        "w-full px-4 py-2.5 rounded-xl bg-secondary/15 dark:bg-black/15 border text-sm focus:outline-none transition-all placeholder:text-muted-foreground/50",
                        errors.name ? "border-red-500/60 focus:border-red-500" : "border-border/50 focus:border-electric-blue"
                      )}
                    />
                    {errors.name && <p className="text-[10px] font-bold text-red-500">{errors.name}</p>}
                  </div>

                  {/* Email field */}
                  <div className="space-y-1.5">
                    <label htmlFor="email" className="text-xs font-bold text-muted-foreground uppercase">Email Address</label>
                    <input
                      type="email"
                      id="email"
                      name="email"
                      value={formData.email}
                      onChange={handleChange}
                      placeholder="e.g. john@example.com"
                      className={cn(
                        "w-full px-4 py-2.5 rounded-xl bg-secondary/15 dark:bg-black/15 border text-sm focus:outline-none transition-all placeholder:text-muted-foreground/50",
                        errors.email ? "border-red-500/60 focus:border-red-500" : "border-border/50 focus:border-electric-blue"
                      )}
                    />
                    {errors.email && <p className="text-[10px] font-bold text-red-500">{errors.email}</p>}
                  </div>
                </div>

                {/* Subject field */}
                <div className="space-y-1.5">
                  <label htmlFor="subject" className="text-xs font-bold text-muted-foreground uppercase">Subject</label>
                  <input
                    type="text"
                    id="subject"
                    name="subject"
                    value={formData.subject}
                    onChange={handleChange}
                    placeholder="e.g. Internship Inquiry"
                    className="w-full px-4 py-2.5 rounded-xl bg-secondary/15 dark:bg-black/15 border border-border/50 focus:border-electric-blue focus:outline-none text-sm transition-all placeholder:text-muted-foreground/50"
                  />
                </div>

                {/* Message field */}
                <div className="space-y-1.5">
                  <label htmlFor="message" className="text-xs font-bold text-muted-foreground uppercase">Message</label>
                  <textarea
                    id="message"
                    name="message"
                    rows={5}
                    value={formData.message}
                    onChange={handleChange}
                    placeholder="Describe your project, timeline, or query..."
                    className={cn(
                      "w-full px-4 py-2.5 rounded-xl bg-secondary/15 dark:bg-black/15 border text-sm focus:outline-none transition-all placeholder:text-muted-foreground/50 resize-none",
                      errors.message ? "border-red-500/60 focus:border-red-500" : "border-border/50 focus:border-electric-blue"
                    )}
                  />
                  {errors.message && <p className="text-[10px] font-bold text-red-500">{errors.message}</p>}
                </div>

                {/* Submit actions */}
                <div className="pt-2">
                  <button
                    type="submit"
                    disabled={isSending}
                    className="w-full py-3.5 rounded-xl bg-electric-blue hover:bg-electric-blue/95 active:scale-[0.98] disabled:opacity-50 text-white font-bold text-sm flex items-center justify-center gap-2 cursor-pointer transition-all shadow-md shadow-electric-blue/20"
                  >
                    {isSending ? (
                      <>
                        <div className="w-4 h-4 border-2 border-white/30 border-t-white rounded-full animate-spin" />
                        <span>Transmitting signal...</span>
                      </>
                    ) : (
                      <>
                        <Send size={15} />
                        <span>Send Message</span>
                      </>
                    )}
                  </button>
                </div>

                {/* Success alert message */}
                <AnimatePresence>
                  {isSuccess && (
                    <motion.div
                      initial={{ opacity: 0, y: 10 }}
                      animate={{ opacity: 1, y: 0 }}
                      exit={{ opacity: 0 }}
                      className="p-4 rounded-xl bg-green-500/10 border border-green-500/20 flex items-center gap-2.5 text-green-500 text-xs font-semibold"
                    >
                      <Check size={16} className="bg-green-500 text-white rounded-full p-0.5" />
                      <span>Transmission received! I will get back to you shortly.</span>
                    </motion.div>
                  )}
                </AnimatePresence>

              </form>
            </GlassCard>
          </div>

        </div>

      </div>
    </section>
  );
}
