import React from "react";
import Navbar from "../sections/Navbar";
import Hero from "../sections/Hero";
import About from "../sections/About";
import Skills from "../sections/Skills";
import Projects from "../sections/Projects";
import Experience from "../sections/Experience";
import Certifications from "../sections/Certifications";
import Achievements from "../sections/Achievements";
import Resume from "../sections/Resume";
import Testimonials from "../sections/Testimonials";
import Contact from "../sections/Contact";
import Footer from "../sections/Footer";
import CustomCursor from "../components/CustomCursor";
import Chatbot from "../components/Chatbot"; // We'll implement this next!

export default function HomePage() {
  return (
    <>
      {/* Premium custom mouse cursor for desktops */}
      <CustomCursor />

      {/* Floating AI Chatbot Assistant */}
      <Chatbot />

      {/* Navigation header */}
      <Navbar />

      {/* Structured Sections */}
      <main className="w-full flex flex-col flex-grow">
        <Hero />
        <About />
        <Skills />
        <Projects />
        <Experience />
        <Certifications />
        <Achievements />
        <Resume />
        <Testimonials />
        <Contact />
      </main>

      {/* Footer credits and social blocks */}
      <Footer />
    </>
  );
}
