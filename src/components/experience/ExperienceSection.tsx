"use client";

import { motion, useInView } from "framer-motion";
import { useRef } from "react";

const timeline = [
  {
    type: "education",
    title: "BSc (Hons) Software Engineering",
    org: "NSBM Green University · University of Plymouth, UK",
    period: "2023 — 2026",
    location: "Colombo, Sri Lanka",
    description: [
      "Graduating with a focus on AI, backend systems, and software architecture",
      "Completed a final year individual research project on multimodal deep learning for NSCLC recurrence prediction",
      "Affiliated with the University of Plymouth, UK",
    ],
    tech: ["AI/ML", "Software Architecture", "Research", "Backend"],
  },
  {
    type: "work",
    title: "Software Engineering Intern",
    org: "Applantics Pvt Ltd",
    period: "Feb 2026 — May 2026",
    location: "Colombo, Sri Lanka",
    description: [
      "Designed and optimised relational database schemas and wrote complex migrations, improving data integrity and query efficiency in live systems",
      "Collaborated within an Agile team, contributing to production-level projects with code reviews and version control",
      "Identified and resolved edge-case bugs in backend logic across multiple services",
    ],
    tech: ["Git", "Agile", "SQL", "Backend"],
  },
  {
    type: "research",
    title: "Final Year Researcher",
    org: "NSBM Green University · University of Plymouth",
    period: "2025 — 2026",
    location: "Colombo, Sri Lanka",
    description: [
      "Designed and developed a multimodal AI system to predict NSCLC recurrence using histopathology imaging and clinical data",
      "Integrated Explainable AI techniques — Grad-CAM, SHAP, LIME — producing clinically interpretable outputs",
      "Built containerised deployment with Docker and CI/CD pipelines with a Streamlit dashboard",
    ],
    tech: ["Python", "TensorFlow", "Docker", "CI/CD", "Streamlit"],
  },
  {
    type: "research",
    title: "Research Author",
    org: "KDU 18th International Research Conference 2025",
    period: "2025",
    location: "Sri Lanka",
    description: [
      "Published research on enhancing support for caregivers of autistic children through mobile technology",
      "Contributed to the development of a Flutter/Firebase mobile application with TensorFlow Lite integration",
    ],
    tech: ["Flutter", "Firebase", "TensorFlow Lite", "Research"],
  },
];

const WorkIcon = () => (
  <svg xmlns="http://www.w3.org/2000/svg" width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round">
    <rect x="2" y="7" width="20" height="14" rx="2"/><path d="M16 7V5a2 2 0 0 0-2-2h-4a2 2 0 0 0-2 2v2"/>
  </svg>
);

const ResearchIcon = () => (
  <svg xmlns="http://www.w3.org/2000/svg" width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round">
    <circle cx="11" cy="11" r="8"/><path d="m21 21-4.35-4.35"/>
  </svg>
);

const EducationIcon = () => (
  <svg xmlns="http://www.w3.org/2000/svg" width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round">
    <path d="M22 10v6M2 10l10-5 10 5-10 5z"/><path d="M6 12v5c3 3 9 3 12 0v-5"/>
  </svg>
);

export default function ExperienceSection() {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: "-100px" });

  return (
    <section id="experience" ref={ref} style={{ background: "linear-gradient(180deg, #0a0a0a 0%, #09090f 100%)", padding: "8rem 0", position: "relative" }}>
      <div style={{ position: "absolute", top: 0, left: 0, right: 0, height: "1px", background: "linear-gradient(90deg, transparent, #27272a, transparent)" }} />

      <div style={{ maxWidth: "1400px", margin: "0 auto", padding: "0 3rem" }}>

        <motion.p
          initial={{ opacity: 0, y: 20 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6 }}
          style={{ color: "#f0b429", fontFamily: "monospace", fontSize: "0.7rem", letterSpacing: "0.3em", textTransform: "uppercase", marginBottom: "1rem", textAlign: "center" }}
        >
          Experience
        </motion.p>

        <motion.h2
          initial={{ opacity: 0, y: 20 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6, delay: 0.1 }}
          style={{ fontSize: "clamp(1.8rem, 4vw, 2.5rem)", fontWeight: 700, color: "#ffffff", textAlign: "center", marginBottom: "4rem" }}
        >
          Education & Experience
        </motion.h2>

        <div style={{ maxWidth: "800px", margin: "0 auto", position: "relative" }}>

          {/* Animated vertical line */}
          <motion.div
            initial={{ scaleY: 0 }}
            animate={isInView ? { scaleY: 1 } : {}}
            transition={{ duration: 1.4, delay: 0.3, ease: "easeInOut" }}
            style={{
              position: "absolute", left: "20px", top: 0, bottom: 0,
              width: "1px",
              background: "linear-gradient(180deg, #f0b429, #27272a, transparent)",
              transformOrigin: "top",
            }}
          />

          <div style={{ display: "flex", flexDirection: "column", gap: "2.5rem" }}>
            {timeline.map((item, i) => (
              <motion.div
                key={item.title}
                initial={{ opacity: 0, x: -30 }}
                animate={isInView ? { opacity: 1, x: 0 } : {}}
                transition={{ duration: 0.6, delay: 0.4 + i * 0.15 }}
                style={{ display: "flex", gap: "2rem", paddingLeft: "0.5rem" }}
              >
                {/* Icon */}
                <motion.div
                  initial={{ scale: 0 }}
                  animate={isInView ? { scale: 1 } : {}}
                  transition={{ duration: 0.4, delay: 0.5 + i * 0.15, type: "spring" }}
                  style={{
                    width: "40px", height: "40px", borderRadius: "50%",
                    background: item.type === "education" ? "rgba(240,180,41,0.15)" : "#0d0d0d",
                    border: "1px solid #f0b429",
                    display: "flex", alignItems: "center", justifyContent: "center",
                    flexShrink: 0, color: "#f0b429", zIndex: 1,
                  }}
                >
                  {item.type === "work" ? <WorkIcon /> : item.type === "education" ? <EducationIcon /> : <ResearchIcon />}
                </motion.div>

                {/* Card */}
                <motion.div
                  whileHover={{ borderColor: "rgba(240,180,41,0.25)", y: -2 }}
                  style={{
                    flex: 1, padding: "1.5rem",
                    border: item.type === "education" ? "1px solid rgba(240,180,41,0.2)" : "1px solid #1a1a1a",
                    borderRadius: "12px",
                    background: item.type === "education" ? "rgba(240,180,41,0.03)" : "#0d0d0d",
                    transition: "border-color 0.2s",
                  }}
                >
                  {/* Education badge */}
                  {item.type === "education" && (
                    <div style={{ display: "inline-flex", alignItems: "center", gap: "6px", padding: "0.2rem 0.65rem", border: "1px solid rgba(240,180,41,0.3)", borderRadius: "9999px", marginBottom: "0.75rem", background: "rgba(240,180,41,0.05)" }}>
                      <div style={{ width: "4px", height: "4px", borderRadius: "50%", backgroundColor: "#f0b429" }} />
                      <span style={{ fontFamily: "monospace", fontSize: "0.62rem", color: "#f0b429", letterSpacing: "0.1em" }}>EDUCATION</span>
                    </div>
                  )}

                  <div style={{ display: "flex", justifyContent: "space-between", alignItems: "flex-start", marginBottom: "0.5rem", flexWrap: "wrap", gap: "0.5rem" }}>
                    <div>
                      <h3 style={{ color: "#ffffff", fontSize: "1rem", fontWeight: 600 }}>{item.title}</h3>
                      <p style={{ color: "#f0b429", fontSize: "0.82rem", marginTop: "0.2rem" }}>{item.org}</p>
                    </div>
                    <div style={{ textAlign: "right" }}>
                      <div style={{ fontFamily: "monospace", fontSize: "0.72rem", color: "#71717a" }}>{item.period}</div>
                      <div style={{ fontFamily: "monospace", fontSize: "0.68rem", color: "#52525b", marginTop: "0.2rem" }}>{item.location}</div>
                    </div>
                  </div>

                  <div style={{ margin: "1rem 0", height: "1px", background: "#1a1a1a" }} />

                  <ul style={{ display: "flex", flexDirection: "column", gap: "0.6rem", marginBottom: "1.25rem" }}>
                    {item.description.map((point, j) => (
                      <li key={j} style={{ display: "flex", gap: "0.75rem", alignItems: "flex-start" }}>
                        <div style={{ width: "4px", height: "4px", borderRadius: "50%", backgroundColor: "#f0b429", flexShrink: 0, marginTop: "0.45rem" }} />
                        <span style={{ color: "#c4c4c8", fontSize: "0.84rem", lineHeight: 1.7 }}>{point}</span>
                      </li>
                    ))}
                  </ul>

                  <div style={{ display: "flex", flexWrap: "wrap", gap: "0.5rem" }}>
                    {item.tech.map((t) => (
                      <span key={t} style={{ padding: "0.2rem 0.6rem", border: "1px solid #1e1e1e", borderRadius: "4px", fontSize: "0.68rem", color: "#71717a", fontFamily: "monospace", background: "#0a0a0a" }}>
                        {t}
                      </span>
                    ))}
                  </div>
                </motion.div>
              </motion.div>
            ))}
          </div>
        </div>
      </div>
      <div style={{ position: "absolute", bottom: 0, left: 0, right: 0, height: "1px", background: "linear-gradient(90deg, transparent, #27272a, transparent)" }} />
    </section>
  );
}