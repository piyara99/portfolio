"use client";

import { motion, useInView } from "framer-motion";
import { useRef } from "react";
import dynamic from "next/dynamic";
import { useCounter } from "@/lib/useCounter";

const AIVisualization = dynamic(() => import("./AIVisualization"), { ssr: false });

const stats = [
  { value: 1025, suffix: "+", label: "NSCLC Patients Analysed" },
  { value: 3, suffix: "", label: "Modalities Fused" },
  { value: 2025, suffix: "", label: "Research Published" },
  { value: 4, suffix: "+", label: "Years Coding" },
];

function StatCard({ value, suffix, label, animate }: { value: number; suffix: string; label: string; animate: boolean }) {
  const count = useCounter(value, 2000, animate);
  return (
    <div style={{ padding: "1rem 1.25rem", border: "1px solid #1a1a1a", borderRadius: "10px", background: "#0d0d0d" }}>
      <div style={{ fontSize: "1.6rem", fontWeight: 700, color: "#f0b429", fontFamily: "monospace" }}>
        {count}{suffix}
      </div>
      <div style={{ fontSize: "0.7rem", color: "#71717a", marginTop: "0.2rem", lineHeight: 1.4 }}>{label}</div>
    </div>
  );
}

export default function AboutSection() {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: "-100px" });

  return (
    <section id="about" ref={ref} style={{ background: "linear-gradient(180deg, #0a0a0a 0%, #09090f 100%)", padding: "8rem 0", position: "relative" }}>
      <div style={{ position: "absolute", top: 0, left: 0, right: 0, height: "1px", background: "linear-gradient(90deg, transparent, #27272a, transparent)" }} />

      <div style={{ maxWidth: "1400px", margin: "0 auto", padding: "0 3rem" }}>

        <motion.p
          initial={{ opacity: 0, y: 20 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6 }}
          style={{ color: "#f0b429", fontFamily: "monospace", fontSize: "0.7rem", letterSpacing: "0.3em", textTransform: "uppercase", marginBottom: "3rem", textAlign: "center" }}
        >
          About Me
        </motion.p>

        <div style={{ display: "grid", gridTemplateColumns: "1fr 1.4fr", gap: "5rem", alignItems: "center" }}>

          {/* Left — AI Visualization */}
          <motion.div
            initial={{ opacity: 0, x: -40 }}
            animate={isInView ? { opacity: 1, x: 0 } : {}}
            transition={{ duration: 0.8, delay: 0.2 }}
            style={{ display: "flex", flexDirection: "column", gap: "2rem" }}
          >
            <AIVisualization />

            {/* Animated stats */}
            <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: "0.75rem" }}>
              {stats.map((stat) => (
                <StatCard key={stat.label} value={stat.value} suffix={stat.suffix} label={stat.label} animate={isInView} />
              ))}
            </div>
          </motion.div>

          {/* Right — Story */}
          <motion.div
            initial={{ opacity: 0, x: 40 }}
            animate={isInView ? { opacity: 1, x: 0 } : {}}
            transition={{ duration: 0.8, delay: 0.4 }}
            style={{ display: "flex", flexDirection: "column", gap: "1.5rem" }}
          >
            <h2 style={{ fontSize: "clamp(1.8rem, 4vw, 2.8rem)", fontWeight: 700, color: "#ffffff", lineHeight: 1.2 }}>
              Building AI that
              <span style={{ display: "block", color: "#f0b429" }}>saves lives.</span>
            </h2>

            <p style={{ color: "#c4c4c8", lineHeight: 1.8, fontSize: "0.92rem" }}>
              I&apos;m a final-year Software Engineering student at NSBM Green University (University of Plymouth) with a deep interest in applying AI to real-world healthcare problems.
            </p>

            <p style={{ color: "#c4c4c8", lineHeight: 1.8, fontSize: "0.92rem" }}>
              My final year research project focused on predicting recurrence in Non-Small Cell Lung Cancer patients using a multimodal deep learning system — combining whole-slide histopathology imaging, clinical data, and Explainable AI techniques including Grad-CAM, SHAP, and LIME.
            </p>

            <p style={{ color: "#c4c4c8", lineHeight: 1.8, fontSize: "0.92rem" }}>
              Beyond research, I&apos;ve worked as a Software Engineering Intern at Applantics, building production backend systems, optimising database schemas, and shipping features within Agile sprints.
            </p>

            <div style={{ display: "flex", flexWrap: "wrap", gap: "0.5rem", marginTop: "0.5rem" }}>
              {["Python", "TensorFlow", "Next.js", "Docker", "Node.js", "PostgreSQL", "CI/CD", "Research"].map((tag) => (
                <span key={tag} style={{ padding: "0.25rem 0.75rem", border: "1px solid #1e1e1e", borderRadius: "9999px", fontSize: "0.75rem", color: "#71717a", fontFamily: "monospace", background: "#0d0d0d" }}>
                  {tag}
                </span>
              ))}
            </div>

            <div style={{ display: "flex", gap: "1rem", marginTop: "0.5rem", flexWrap: "wrap" }}>
              <a href="#projects" style={{ padding: "0.65rem 1.5rem", backgroundColor: "#f0b429", color: "#0a0a0a", borderRadius: "9999px", fontSize: "0.85rem", fontWeight: 700, textDecoration: "none", transition: "all 0.2s" }}
                onMouseEnter={(e) => { (e.currentTarget as HTMLElement).style.boxShadow = "0 0 20px rgba(240,180,41,0.3)"; }}
                onMouseLeave={(e) => { (e.currentTarget as HTMLElement).style.boxShadow = "none"; }}
              >
                See My Work
              </a>
              <a href="/resume.pdf" target="_blank" rel="noopener noreferrer" style={{ padding: "0.65rem 1.5rem", border: "1px solid #27272a", color: "#a1a1aa", borderRadius: "9999px", fontSize: "0.85rem", fontWeight: 500, textDecoration: "none", transition: "all 0.2s" }}
                onMouseEnter={(e) => { (e.currentTarget as HTMLElement).style.borderColor = "#f0b429"; (e.currentTarget as HTMLElement).style.color = "#f0b429"; }}
                onMouseLeave={(e) => { (e.currentTarget as HTMLElement).style.borderColor = "#27272a"; (e.currentTarget as HTMLElement).style.color = "#a1a1aa"; }}
              >
                Download CV
              </a>
            </div>
          </motion.div>
        </div>
      </div>
      <div style={{ position: "absolute", bottom: 0, left: 0, right: 0, height: "1px", background: "linear-gradient(90deg, transparent, #27272a, transparent)" }} />
    </section>
  );
}
