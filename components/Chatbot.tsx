"use client";

import React, { useState, useRef, useEffect } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { MessageSquare, X, Send, Bot, User } from "lucide-react";
import GlassCard from "./GlassCard";
import { PERSONAL_INFO, PROJECTS, SKILLS, EXPERIENCES } from "../data/portfolioData";
import { cn } from "../lib/utils";

interface Message {
  sender: "ai" | "user";
  text: string;
}

export default function Chatbot() {
  const [isOpen, setIsOpen] = useState(false);
  const [messages, setMessages] = useState<Message[]>([
    {
      sender: "ai",
      text: "Hello! I'm Jatin's AI Assistant. Ask me anything about his skills, projects, experience, or resume details!",
    },
  ]);
  const [input, setInput] = useState("");
  const [isTyping, setIsTyping] = useState(false);
  
  const chatEndRef = useRef<HTMLDivElement>(null);

  const suggestions = [
    "What projects did he build?",
    "What are his core skills?",
    "Tell me about his internships.",
    "How can I contact him?",
  ];

  useEffect(() => {
    // Scroll to the latest message
    chatEndRef.current?.scrollIntoView({ behavior: "smooth" });
  }, [messages, isTyping]);

  const getAIResponse = (query: string): string => {
    const q = query.toLowerCase();

    if (q.includes("project") || q.includes("work") || q.includes("build")) {
      const projList = PROJECTS.map(p => p.title).join(", ");
      return `Jatin has built several systems and web applications. Featured projects include: ${projList}. The systems engineering projects (like his Custom Compiler) are built in C++, while SaaS dashboards are developed using React & Next.js. You can check the case studies in the Projects section!`;
    }

    if (q.includes("skill") || q.includes("language") || q.includes("code") || q.includes("stack") || q.includes("techno")) {
      const languages = SKILLS.filter(s => s.category === "Programming").map(s => s.name).join(", ");
      const frontend = SKILLS.filter(s => s.category === "Frontend").map(s => s.name).join(", ");
      const backend = SKILLS.filter(s => s.category === "Backend").map(s => s.name).join(", ");
      return `Jatin's technical skill categories are:\n\n• Languages: ${languages}\n• Frontend: ${frontend}\n• Backend/APIs: ${backend}\n• Databases: MySQL, MongoDB\n\nHe has intermediate experience with systems programming in C++ and Java SE development.`;
    }

    if (q.includes("experience") || q.includes("job") || q.includes("intern") || q.includes("employ")) {
      const expDetails = EXPERIENCES.map(e => `${e.role} at ${e.company} (${e.period})`).join("\n• ");
      return `Here is a summary of Jatin's professional experiences:\n\n• ${expDetails}\n\nHe has specialized in optimizing Java backend components, setting up Testcontainers infrastructure, and deploying custom full-stack solutions.`;
    }

    if (q.includes("resume") || q.includes("cv") || q.includes("pdf") || q.includes("download")) {
      return "Jatin's resume is available in the Resume section. You can preview it on the webpage or download the official PDF copy. Additionally, it has a high-contrast ATS-Friendly mode optimized for resume parsers.";
    }

    if (q.includes("contact") || q.includes("email") || q.includes("phone") || q.includes("hire") || q.includes("social") || q.includes("linkedin")) {
      return `You can get in touch with Jatin through:\n\n• Email: ${PERSONAL_INFO.email}\n• Phone: ${PERSONAL_INFO.phone}\n• LinkedIn: linkedin.com/in/jatin-dev\n• GitHub: github.com/jatin-dev\n\nAlternatively, you can submit the contact form in the Contact section!`;
    }

    if (q.includes("hello") || q.includes("hi") || q.includes("hey") || q.includes("greetings")) {
      return "Hello! How can I help you evaluate Jatin for your development roles? Feel free to ask about his technical stack, systems programming expertise, or portfolio projects.";
    }

    return "I am Jatin's custom AI assistant. I can tell you about his projects (e.g. C++ Compiler), skills, education, experience, or contact information. Feel free to use one of the suggestion chips below!";
  };

  const handleSendMessage = (text: string) => {
    if (!text.trim()) return;

    // Append user message
    setMessages((prev) => [...prev, { sender: "user", text }]);
    setInput("");
    setIsTyping(true);

    // Simulate AI thinking delay
    setTimeout(() => {
      setIsTyping(false);
      const response = getAIResponse(text);
      setMessages((prev) => [...prev, { sender: "ai", text: response }]);
    }, 1000);
  };

  return (
    <>
      {/* Floating Toggle Icon */}
      <div className="fixed bottom-6 right-6 z-40 select-none print:hidden">
        <button
          onClick={() => setIsOpen(!isOpen)}
          className="group w-12 h-12 sm:w-14 sm:h-14 rounded-full bg-electric-blue text-white flex items-center justify-center shadow-lg shadow-electric-blue/30 hover:scale-105 active:scale-95 transition-all duration-300 cursor-pointer"
          aria-label="Ask AI Assistant"
        >
          {isOpen ? <X size={20} /> : <MessageSquare size={20} className="group-hover:rotate-6 transition-transform" />}
        </button>
      </div>

      {/* Slide-out Drawer Panel */}
      <AnimatePresence>
        {isOpen && (
          <div className="fixed inset-0 sm:inset-auto sm:bottom-24 sm:right-6 w-full sm:w-[380px] h-full sm:h-[500px] z-40 p-4 sm:p-0 flex flex-col justify-end pointer-events-none print:hidden">
            <motion.div
              initial={{ opacity: 0, y: 30, scale: 0.95 }}
              animate={{ opacity: 1, y: 0, scale: 1 }}
              exit={{ opacity: 0, y: 30, scale: 0.95 }}
              transition={{ type: "spring", stiffness: 220, damping: 20 }}
              className="w-full h-[85vh] sm:h-full flex flex-col rounded-2xl border border-border/50 bg-background/95 backdrop-blur-lg shadow-2xl overflow-hidden pointer-events-auto"
            >
              
              {/* Header */}
              <div className="p-4 bg-secondary/20 border-b border-border/40 flex items-center justify-between">
                <div className="flex items-center space-x-2.5">
                  <div className="w-8 h-8 rounded-full bg-electric-blue/10 border border-electric-blue/20 flex items-center justify-center text-electric-blue">
                    <Bot size={16} />
                  </div>
                  <div>
                    <h4 className="text-xs font-bold">Jatin&apos;s AI Assistant</h4>
                    <span className="text-[9px] text-green-500 font-bold tracking-wider uppercase flex items-center gap-1">
                      <span className="w-1.5 h-1.5 bg-green-500 rounded-full animate-pulse" />
                      Online
                    </span>
                  </div>
                </div>
                
                <button
                  onClick={() => setIsOpen(false)}
                  className="p-1 rounded-md hover:bg-secondary/40 text-muted-foreground hover:text-foreground cursor-pointer"
                >
                  <X size={16} />
                </button>
              </div>

              {/* Message scroll container */}
              <div className="flex-grow p-4 overflow-y-auto space-y-4 text-xs scrollbar-thin scrollbar-thumb-border/40 scrollbar-track-transparent">
                {messages.map((msg, index) => (
                  <div
                    key={index}
                    className={cn(
                      "flex gap-2.5 max-w-[85%]",
                      msg.sender === "user" ? "ml-auto flex-row-reverse" : ""
                    )}
                  >
                    {/* Avatar representation */}
                    <div
                      className={cn(
                        "w-6 h-6 rounded-full flex items-center justify-center border text-[10px] select-none font-bold shrink-0",
                        msg.sender === "user"
                          ? "bg-secondary text-foreground border-border/40"
                          : "bg-electric-blue/10 text-electric-blue border-electric-blue/20"
                      )}
                    >
                      {msg.sender === "user" ? <User size={12} /> : <Bot size={12} />}
                    </div>

                    {/* Chat Bubble card */}
                    <div
                      className={cn(
                        "p-3 rounded-2xl leading-relaxed whitespace-pre-line border",
                        msg.sender === "user"
                          ? "bg-foreground text-background border-foreground rounded-tr-none"
                          : "bg-secondary/20 border-border/40 rounded-tl-none text-foreground/90"
                      )}
                    >
                      {msg.text}
                    </div>
                  </div>
                ))}

                {/* Simulated AI typing thinking indicator */}
                {isTyping && (
                  <div className="flex gap-2.5 max-w-[80%]">
                    <div className="w-6 h-6 rounded-full bg-electric-blue/10 border border-electric-blue/20 flex items-center justify-center text-electric-blue shrink-0">
                      <Bot size={12} />
                    </div>
                    <div className="p-3 bg-secondary/20 border border-border/40 rounded-2xl rounded-tl-none flex items-center gap-1.5 select-none text-muted-foreground/60 font-semibold uppercase text-[10px]">
                      <span className="w-1.5 h-1.5 bg-muted-foreground/50 rounded-full animate-bounce" style={{ animationDelay: "0ms" }} />
                      <span className="w-1.5 h-1.5 bg-muted-foreground/50 rounded-full animate-bounce" style={{ animationDelay: "150ms" }} />
                      <span className="w-1.5 h-1.5 bg-muted-foreground/50 rounded-full animate-bounce" style={{ animationDelay: "300ms" }} />
                    </div>
                  </div>
                )}
                
                <div ref={chatEndRef} />
              </div>

              {/* Pre-defined suggestion chips */}
              <div className="p-3 bg-secondary/5 border-t border-border/30 flex flex-wrap gap-1.5 select-none">
                {suggestions.map((sug) => (
                  <button
                    key={sug}
                    onClick={() => handleSendMessage(sug)}
                    className="px-2.5 py-1.5 rounded-lg border border-border/50 bg-secondary/25 hover:bg-secondary/50 text-[10px] font-bold text-muted-foreground hover:text-foreground cursor-pointer transition-colors"
                  >
                    {sug}
                  </button>
                ))}
              </div>

              {/* Footer text field form */}
              <form
                onSubmit={(e) => {
                  e.preventDefault();
                  handleSendMessage(input);
                }}
                className="p-3 border-t border-border/40 flex items-center gap-2"
              >
                <input
                  type="text"
                  placeholder="Ask a question..."
                  value={input}
                  onChange={(e) => setInput(e.target.value)}
                  className="flex-grow px-3 py-2 text-xs rounded-xl bg-secondary/25 border border-border/40 focus:border-electric-blue focus:outline-none transition-colors placeholder:text-muted-foreground/50 text-foreground"
                />
                <button
                  type="submit"
                  disabled={!input.trim()}
                  className="p-2 rounded-xl bg-electric-blue disabled:opacity-40 text-white hover:bg-electric-blue/90 active:scale-95 transition-all cursor-pointer"
                  aria-label="Send query"
                >
                  <Send size={14} />
                </button>
              </form>

            </motion.div>
          </div>
        )}
      </AnimatePresence>
    </>
  );
}
