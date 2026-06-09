"use client";

import { motion, useInView } from "framer-motion";
import { useRef } from "react";
import Image from "next/image";

const techStack = [
  "Python", "TensorFlow/Keras", "CNN", "OpenSlide",
  "Grad-CAM", "SHAP", "LIME", "scikit-learn",
  "Pandas", "Docker", "CI/CD", "Streamlit",
];

const metrics = [
  { value: "1025+", label: "Patients Analysed" },
  { value: "96.2%", label: "Subtype Confidence" },
  { value: "3", label: "Modalities Fused" },
  { value: "52.2%", label: "Recurrence Probability Output" },
];

const otherProjects = [
  {
    num: "01",
    title: "Hotel Room Booking System",
    description: "Full-stack booking platform with real-time availability, conflict-free concurrent reservations, and CI/CD pipeline for automated deployment.",
    tech: ["React", "Node.js", "MongoDB", "WebSockets", "Docker"],
    github: "https://github.com/piyara99",
  },
  {
    num: "02",
    title: "ABC Cinema Ticket Reservation",
    description: "Collision-free seat booking engine preventing double-bookings under concurrent load with secure PayPal payment integration.",
    tech: ["Java", "SQL", "PayPal API"],
    github: "https://github.com/piyara99",
  },
  {
    num: "03",
    title: "Autism Caregiver Mobile App",
    description: "Flutter/Firebase mobile app supporting caregivers of autistic children with behaviour tracking, mood monitoring, and on-device ML. Published at KDU 18th International Research Conference 2025.",
    tech: ["Flutter", "Firebase", "TensorFlow Lite"],
    github: "https://github.com/piyara99",
  },
];

const GitHubIcon = () => (
  <svg xmlns="http://www.w3.org/2000/svg" width="16" height="16" viewBox="0 0 24 24" fill="currentColor">
    <path d="M12 0C5.37 0 0 5.37 0 12c0 5.31 3.435 9.795 8.205 11.385.6.105.825-.255.825-.57 0-.285-.015-1.23-.015-2.235-3.015.555-3.795-.735-4.035-1.41-.135-.345-.72-1.41-1.23-1.695-.42-.225-1.02-.78-.015-.795.945-.015 1.62.87 1.845 1.23 1.08 1.815 2.805 1.305 3.495.99.105-.78.42-1.305.765-1.605-2.67-.3-5.46-1.335-5.46-5.925 0-1.305.465-2.385 1.23-3.225-.12-.3-.54-1.53.12-3.18 0 0 1.005-.315 3.3 1.23.96-.27 1.98-.405 3-.405s2.04.135 3 .405c2.295-1.56 3.3-1.23 3.3-1.23.66 1.65.24 2.88.12 3.18.765.84 1.23 1.905 1.23 3.225 0 4.605-2.805 5.625-5.475 5.925.435.375.81 1.095.81 2.22 0 1.605-.015 2.895-.015 3.3 0 .315.225.69.825.57A12.02 12.02 0 0 0 24 12c0-6.63-5.37-12-12-12z" />
  </svg>
);

export default function ProjectsSection() {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: "-100px" });

  return (
    <section
      id="projects"
      ref={ref}
      style={{
        background: "linear-gradient(180deg, #0a0a0a 0%, #09090f 50%, #0a0a0a 100%)",
        padding: "8rem 0",
        position: "relative",
      }}
    >
      <div style={{ position: "absolute", top: 0, left: 0, right: 0, height: "1px", background: "linear-gradient(90deg, transparent, #27272a, transparent)" }} />

      {/* Wider container — 90% of screen up to 1400px */}
      <div style={{ maxWidth: "1400px", margin: "0 auto", padding: "0 3rem" }}>

        <motion.p
          initial={{ opacity: 0, y: 20 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6 }}
          style={{ color: "#f0b429", fontFamily: "monospace", fontSize: "0.7rem", letterSpacing: "0.3em", textTransform: "uppercase", marginBottom: "1rem", textAlign: "center" }}
        >
          Projects
        </motion.p>

        <motion.h2
          initial={{ opacity: 0, y: 20 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6, delay: 0.1 }}
          style={{ fontSize: "clamp(1.8rem, 4vw, 2.5rem)", fontWeight: 700, color: "#ffffff", textAlign: "center", marginBottom: "3rem" }}
        >
          Things I&apos;ve Built
        </motion.h2>

        {/* NSCLC Featured Card */}
        <motion.div
          initial={{ opacity: 0, y: 40 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.8, delay: 0.2 }}
          style={{
            border: "1px solid #1e1e1e",
            borderTop: "2px solid #f0b429",
            borderRadius: "16px",
            overflow: "hidden",
            marginBottom: "3rem",
            background: "#0d0d0d",
            position: "relative",
          }}
        >
          <div style={{ position: "absolute", top: 0, left: "20%", right: "20%", height: "1px", background: "linear-gradient(90deg, transparent, rgba(240,180,41,0.3), transparent)", pointerEvents: "none" }} />

          {/* Header row */}
          <div style={{ padding: "1.75rem 2rem", borderBottom: "1px solid #1a1a1a", display: "flex", justifyContent: "space-between", alignItems: "center", flexWrap: "wrap", gap: "1rem" }}>
            <div>
              <div style={{ display: "inline-flex", alignItems: "center", gap: "6px", padding: "0.2rem 0.65rem", border: "1px solid rgba(240,180,41,0.3)", borderRadius: "9999px", marginBottom: "0.75rem", background: "rgba(240,180,41,0.05)" }}>
                <div style={{ width: "5px", height: "5px", borderRadius: "50%", backgroundColor: "#f0b429" }} />
                <span style={{ fontFamily: "monospace", fontSize: "0.65rem", color: "#f0b429", letterSpacing: "0.12em" }}>FEATURED PROJECT</span>
              </div>
              <h3 style={{ fontSize: "clamp(1.2rem, 2.5vw, 1.7rem)", fontWeight: 700, color: "#ffffff", lineHeight: 1.3 }}>
                Multimodal Deep Learning for{" "}
                <span style={{ color: "#f0b429" }}>NSCLC Recurrence Prediction</span>
              </h3>
            </div>
            <a href="https://github.com/piyara99"
              style={{ display: "flex", alignItems: "center", gap: "6px", padding: "0.5rem 1.25rem", border: "1px solid #f0b429", borderRadius: "9999px", color: "#f0b429", textDecoration: "none", fontSize: "0.8rem", fontFamily: "monospace", transition: "all 0.2s", whiteSpace: "nowrap", flexShrink: 0 }}
              onMouseEnter={(e) => { (e.currentTarget as HTMLElement).style.background = "#f0b429"; (e.currentTarget as HTMLElement).style.color = "#0a0a0a"; }}
              onMouseLeave={(e) => { (e.currentTarget as HTMLElement).style.background = "transparent"; (e.currentTarget as HTMLElement).style.color = "#f0b429"; }}
            >
              <GitHubIcon /> View on GitHub
            </a>
          </div>

          {/* Content grid */}
          <div style={{ display: "grid", gridTemplateColumns: "1.5fr 1fr" }}>

            {/* Left — screenshot */}
            <div style={{ padding: "1.5rem 2rem", borderRight: "1px solid #1a1a1a" }}>
              <p style={{ fontFamily: "monospace", fontSize: "0.65rem", color: "#71717a", letterSpacing: "0.2em", textTransform: "uppercase", marginBottom: "1rem" }}>
                Live Dashboard
              </p>
              <div style={{ borderRadius: "8px", overflow: "hidden", border: "1px solid #27272a", position: "relative" }}>
                <Image
                  src="/dashboard.png"
                  alt="NSCLC AI Prediction System Dashboard"
                  width={900}
                  height={560}
                  style={{ width: "100%", height: "auto", display: "block" }}
                />
                <div style={{ position: "absolute", bottom: "0.75rem", left: "0.75rem", padding: "0.3rem 0.75rem", background: "rgba(10,10,10,0.9)", border: "1px solid #27272a", borderRadius: "6px", fontFamily: "monospace", fontSize: "0.65rem", color: "#a1a1aa" }}>
                  Streamlit · Grad-CAM · SHAP
                </div>
              </div>

              {/* Tech stack */}
              <div style={{ marginTop: "1.25rem", display: "flex", flexWrap: "wrap", gap: "0.5rem", alignItems: "center" }}>
                <span style={{ fontFamily: "monospace", fontSize: "0.62rem", color: "#52525b", marginRight: "0.25rem", letterSpacing: "0.1em" }}>STACK</span>
                {techStack.map((tech) => (
                  <span key={tech} style={{ padding: "0.2rem 0.6rem", border: "1px solid #1e1e1e", borderRadius: "4px", fontSize: "0.68rem", color: "#71717a", fontFamily: "monospace", background: "#0a0a0a" }}>
                    {tech}
                  </span>
                ))}
              </div>
            </div>

            {/* Right — metrics + description */}
            <div style={{ display: "flex", flexDirection: "column" }}>
              {/* Metrics grid */}
              <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", borderBottom: "1px solid #1a1a1a" }}>
                {metrics.map((m, i) => (
                  <div key={m.label} style={{
                    padding: "1.25rem 1.5rem",
                    borderRight: i % 2 === 0 ? "1px solid #1a1a1a" : "none",
                    borderBottom: i < 2 ? "1px solid #1a1a1a" : "none",
                  }}>
                    <div style={{ fontSize: "1.5rem", fontWeight: 700, color: "#f0b429", fontFamily: "monospace" }}>{m.value}</div>
                    <div style={{ fontSize: "0.72rem", color: "#a1a1aa", marginTop: "0.3rem", lineHeight: 1.4 }}>{m.label}</div>
                  </div>
                ))}
              </div>

              {/* Description */}
              <div style={{ padding: "1.5rem" }}>
                <p style={{ color: "#c4c4c8", fontSize: "0.88rem", lineHeight: 1.8, marginBottom: "1rem" }}>
                  A multimodal deep learning system fusing CNN-extracted histopathology features with structured clinical data to predict NSCLC recurrence, outperforming single-modality baselines.
                </p>
                <p style={{ color: "#c4c4c8", fontSize: "0.88rem", lineHeight: 1.8 }}>
                  Integrated Grad-CAM, SHAP, and LIME for clinically interpretable outputs. Containerised with Docker and delivered via CI/CD pipelines.
                </p>
              </div>
            </div>
          </div>
        </motion.div>

        {/* Other Projects */}
        <motion.p
          initial={{ opacity: 0 }}
          animate={isInView ? { opacity: 1 } : {}}
          transition={{ duration: 0.6, delay: 0.4 }}
          style={{ fontFamily: "monospace", fontSize: "0.68rem", color: "#52525b", letterSpacing: "0.25em", textTransform: "uppercase", marginBottom: "1.5rem" }}
        >
          Other Projects
        </motion.p>

        <div style={{ display: "grid", gridTemplateColumns: "repeat(3, 1fr)", gap: "1rem" }}>
          {otherProjects.map((project, i) => (
            <motion.div
              key={project.title}
              initial={{ opacity: 0, y: 20 }}
              animate={isInView ? { opacity: 1, y: 0 } : {}}
              transition={{ duration: 0.5, delay: 0.5 + i * 0.1 }}
              whileHover={{ y: -4, borderColor: "#f0b429" }}
              style={{ padding: "1.5rem", border: "1px solid #1a1a1a", borderRadius: "12px", background: "#0d0d0d", position: "relative", overflow: "hidden", transition: "border-color 0.2s ease", cursor: "default" }}
            >
              <div style={{ position: "absolute", top: "0.75rem", right: "1rem", fontSize: "3rem", fontWeight: 800, color: "#111111", fontFamily: "monospace", lineHeight: 1, userSelect: "none" }}>
                {project.num}
              </div>

              <div style={{ display: "flex", justifyContent: "space-between", alignItems: "flex-start", marginBottom: "0.75rem" }}>
                <h3 style={{ color: "#ffffff", fontSize: "0.95rem", fontWeight: 600, lineHeight: 1.4, maxWidth: "75%", position: "relative", zIndex: 1 }}>
                  {project.title}
                </h3>
                <a href={project.github} style={{ color: "#3f3f46", transition: "color 0.2s", zIndex: 1 }}
                  onMouseEnter={(e) => ((e.currentTarget as HTMLElement).style.color = "#f0b429")}
                  onMouseLeave={(e) => ((e.currentTarget as HTMLElement).style.color = "#3f3f46")}
                >
                  <GitHubIcon />
                </a>
              </div>

              <p style={{ color: "#a1a1aa", fontSize: "0.82rem", lineHeight: 1.6, marginBottom: "1.25rem", position: "relative", zIndex: 1 }}>
                {project.description}
              </p>

              <div style={{ display: "flex", flexWrap: "wrap", gap: "0.75rem", position: "relative", zIndex: 1 }}>
                {project.tech.map((t) => (
                  <span key={t} style={{ fontSize: "0.7rem", color: "#f0b429", fontFamily: "monospace" }}>
                    {t}
                  </span>
                ))}
              </div>
            </motion.div>
          ))}
        </div>
      </div>

      <div style={{ position: "absolute", bottom: 0, left: 0, right: 0, height: "1px", background: "linear-gradient(90deg, transparent, #27272a, transparent)" }} />
    </section>
  );
}