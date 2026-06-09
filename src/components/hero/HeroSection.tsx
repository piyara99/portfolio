"use client";

import { motion } from "framer-motion";
import type { Variants } from "framer-motion";
import dynamic from "next/dynamic";

const ParticleBackground = dynamic(() => import("./ParticleBackground"), {
  ssr: false,
});

const roles = ["Software Engineer", "AI Researcher", "Healthcare AI"];

const container: Variants = {
  hidden: {},
  show: {
    transition: {
      staggerChildren: 0.15,
      delayChildren: 0.3,
    },
  },
};

const item: Variants = {
  hidden: { opacity: 0, y: 50 },
  show: { opacity: 1, y: 0, transition: { duration: 0.8, ease: "easeOut" } },
};

export default function HeroSection() {
  return (
    <section
      style={{ position: "relative", overflow: "hidden" }}
      className="min-h-screen flex flex-col items-center justify-center bg-[#0a0a0a] py-20"
    >
      <ParticleBackground />

      <motion.div
        variants={container}
        initial="hidden"
        animate="show"
        style={{ position: "relative", zIndex: 10 }}
        className="text-center px-8 w-full max-w-3xl mx-auto flex flex-col items-center gap-6"
      >
        <motion.p variants={item} style={{ color: "#f0b429", fontFamily: "monospace", fontSize: "0.7rem", letterSpacing: "0.3em", textTransform: "uppercase" }}>
          Hello, I&apos;m
        </motion.p>

        <motion.div variants={item} style={{ lineHeight: 1 }}>
          <span style={{ fontSize: "clamp(2.5rem, 6vw, 4.5rem)", fontWeight: 800, color: "#ffffff", letterSpacing: "-0.02em" }}>
            Piyara
          </span>
        </motion.div>

        <motion.div variants={item} style={{ lineHeight: 1, marginTop: "-1rem" }}>
          <span style={{
            fontSize: "clamp(1.8rem, 4.5vw, 3.5rem)", fontWeight: 700,
            background: "linear-gradient(to right, #f0b429, #f7cc6f)",
            WebkitBackgroundClip: "text", WebkitTextFillColor: "transparent",
            letterSpacing: "-0.01em",
          }}>
            Morawakaarachchi
          </span>
        </motion.div>

        <motion.div variants={item} className="flex flex-wrap justify-center gap-2">
          {roles.map((role) => (
            <span key={role} style={{
              padding: "0.3rem 1rem", borderRadius: "9999px",
              border: "1px solid rgba(240,180,41,0.25)", color: "#a1a1aa",
              fontSize: "0.75rem", fontFamily: "monospace", transition: "all 0.2s",
            }}
              onMouseEnter={(e) => { (e.currentTarget as HTMLElement).style.borderColor = "#f0b429"; (e.currentTarget as HTMLElement).style.color = "#f0b429"; }}
              onMouseLeave={(e) => { (e.currentTarget as HTMLElement).style.borderColor = "rgba(240,180,41,0.25)"; (e.currentTarget as HTMLElement).style.color = "#a1a1aa"; }}
            >
              {role}
            </span>
          ))}
        </motion.div>

        <motion.p variants={item} style={{ color: "#a1a1aa", fontSize: "0.95rem", maxWidth: "32rem", lineHeight: 1.8, textAlign: "center" }}>
          Developing multimodal AI systems for lung cancer recurrence prediction
          using histopathology, clinical data, and Explainable AI.
        </motion.p>

        <motion.div variants={item} className="flex flex-col sm:flex-row gap-3 justify-center">
          <a href="#projects" style={{
            padding: "0.75rem 2rem", backgroundColor: "#f0b429", color: "#0a0a0a",
            borderRadius: "9999px", fontSize: "0.875rem", fontWeight: 700, textDecoration: "none",
            boxShadow: "0 0 20px rgba(240,180,41,0.3)", transition: "all 0.3s ease",
          }}
            onMouseEnter={(e) => { (e.currentTarget as HTMLElement).style.boxShadow = "0 0 35px rgba(240,180,41,0.55)"; (e.currentTarget as HTMLElement).style.transform = "translateY(-3px)"; }}
            onMouseLeave={(e) => { (e.currentTarget as HTMLElement).style.boxShadow = "0 0 20px rgba(240,180,41,0.3)"; (e.currentTarget as HTMLElement).style.transform = "translateY(0)"; }}
          >
            View My Work
          </a>
          <a href="#contact" style={{
            padding: "0.75rem 2rem", backgroundColor: "transparent", color: "#ffffff",
            borderRadius: "9999px", fontSize: "0.875rem", fontWeight: 500, textDecoration: "none",
            border: "1px solid #3f3f46", transition: "all 0.3s ease",
          }}
            onMouseEnter={(e) => { (e.currentTarget as HTMLElement).style.borderColor = "#f0b429"; (e.currentTarget as HTMLElement).style.color = "#f0b429"; }}
            onMouseLeave={(e) => { (e.currentTarget as HTMLElement).style.borderColor = "#3f3f46"; (e.currentTarget as HTMLElement).style.color = "#ffffff"; }}
          >
            Get In Touch
          </a>
        </motion.div>

        <motion.div variants={item} className="flex justify-center gap-5">
          {[
            { label: "GitHub", href: "https://github.com/piyara99", icon: <svg xmlns="http://www.w3.org/2000/svg" width="20" height="20" viewBox="0 0 24 24" fill="currentColor"><path d="M12 0C5.37 0 0 5.37 0 12c0 5.31 3.435 9.795 8.205 11.385.6.105.825-.255.825-.57 0-.285-.015-1.23-.015-2.235-3.015.555-3.795-.735-4.035-1.41-.135-.345-.72-1.41-1.23-1.695-.42-.225-1.02-.78-.015-.795.945-.015 1.62.87 1.845 1.23 1.08 1.815 2.805 1.305 3.495.99.105-.78.42-1.305.765-1.605-2.67-.3-5.46-1.335-5.46-5.925 0-1.305.465-2.385 1.23-3.225-.12-.3-.54-1.53.12-3.18 0 0 1.005-.315 3.3 1.23.96-.27 1.98-.405 3-.405s2.04.135 3 .405c2.295-1.56 3.3-1.23 3.3-1.23.66 1.65.24 2.88.12 3.18.765.84 1.23 1.905 1.23 3.225 0 4.605-2.805 5.625-5.475 5.925.435.375.81 1.095.81 2.22 0 1.605-.015 2.895-.015 3.3 0 .315.225.69.825.57A12.02 12.02 0 0 0 24 12c0-6.63-5.37-12-12-12z" /></svg> },
            { label: "LinkedIn", href: "https://www.linkedin.com/in/piyara-morawakaarachchi-20ab102a2/", icon: <svg xmlns="http://www.w3.org/2000/svg" width="20" height="20" viewBox="0 0 24 24" fill="currentColor"><path d="M20.447 20.452h-3.554v-5.569c0-1.328-.027-3.037-1.852-3.037-1.853 0-2.136 1.445-2.136 2.939v5.667H9.351V9h3.414v1.561h.046c.477-.9 1.637-1.85 3.37-1.85 3.601 0 4.267 2.37 4.267 5.455v6.286zM5.337 7.433a2.062 2.062 0 0 1-2.063-2.065 2.064 2.064 0 1 1 2.063 2.065zm1.782 13.019H3.555V9h3.564v11.452zM22.225 0H1.771C.792 0 0 .774 0 1.729v20.542C0 23.227.792 24 1.771 24h20.451C23.2 24 24 23.227 24 22.271V1.729C24 .774 23.2 0 22.222 0h.003z" /></svg> },
            { label: "Email", href: "mailto:piyaratharindie99@gmail.com", icon: <svg xmlns="http://www.w3.org/2000/svg" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><rect width="20" height="16" x="2" y="4" rx="2"/><path d="m22 7-8.97 5.7a1.94 1.94 0 0 1-2.06 0L2 7"/></svg> },
          ].map(({ label, href, icon }) => (
            <a key={label} href={href} target={label !== "Email" ? "_blank" : undefined} rel="noopener noreferrer" aria-label={label}
              style={{ color: "#52525b", transition: "color 0.2s" }}
              onMouseEnter={(e) => ((e.currentTarget as HTMLElement).style.color = "#f0b429")}
              onMouseLeave={(e) => ((e.currentTarget as HTMLElement).style.color = "#52525b")}
            >
              {icon}
            </a>
          ))}
        </motion.div>
      </motion.div>

      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 2 }}
        style={{ position: "absolute", bottom: "2rem", left: "50%", transform: "translateX(-50%)", zIndex: 10, display: "flex", flexDirection: "column", alignItems: "center", gap: "0.5rem" }}
      >
        <span style={{ fontFamily: "monospace", fontSize: "0.6rem", color: "#3f3f46", letterSpacing: "0.15em", textTransform: "uppercase" }}>Scroll</span>
        <motion.div animate={{ y: [0, 8, 0] }} transition={{ repeat: Infinity, duration: 2, ease: "easeInOut" }}>
          <svg xmlns="http://www.w3.org/2000/svg" width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="#3f3f46" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
            <path d="M12 5v14M5 12l7 7 7-7"/>
          </svg>
        </motion.div>
      </motion.div>
    </section>
  );
}