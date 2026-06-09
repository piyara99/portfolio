"use client";

import { motion, useInView } from "framer-motion";
import { useRef } from "react";

export default function ContactSection() {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: "-100px" });

  return (
    <>
      {/* CTA Section */}
      <section
        id="contact"
        ref={ref}
        style={{
          background: "linear-gradient(135deg, #0d0d0d 0%, #0a0a14 100%)",
          padding: "8rem 0",
          position: "relative",
          overflow: "hidden",
        }}
      >
        <div style={{ position: "absolute", top: 0, left: 0, right: 0, height: "1px", background: "linear-gradient(90deg, transparent, #27272a, transparent)" }} />

        {/* Background glow */}
        <div style={{ position: "absolute", top: "50%", left: "50%", transform: "translate(-50%, -50%)", width: "600px", height: "600px", background: "radial-gradient(circle, rgba(240,180,41,0.04) 0%, transparent 70%)", pointerEvents: "none" }} />

        <div style={{ maxWidth: "700px", margin: "0 auto", padding: "0 3rem", textAlign: "center", position: "relative", zIndex: 1 }}>

          <motion.p
            initial={{ opacity: 0, y: 20 }}
            animate={isInView ? { opacity: 1, y: 0 } : {}}
            transition={{ duration: 0.6 }}
            style={{ color: "#f0b429", fontFamily: "monospace", fontSize: "0.7rem", letterSpacing: "0.3em", textTransform: "uppercase", marginBottom: "1.5rem" }}
          >
            Contact
          </motion.p>

          <motion.h2
            initial={{ opacity: 0, y: 20 }}
            animate={isInView ? { opacity: 1, y: 0 } : {}}
            transition={{ duration: 0.6, delay: 0.1 }}
            style={{ fontSize: "clamp(2rem, 5vw, 3.5rem)", fontWeight: 700, color: "#ffffff", lineHeight: 1.2, marginBottom: "1.5rem" }}
          >
            Let&apos;s Build Something
            <span style={{ display: "block", color: "#f0b429" }}>Meaningful Together</span>
          </motion.h2>

          <motion.p
            initial={{ opacity: 0 }}
            animate={isInView ? { opacity: 1 } : {}}
            transition={{ duration: 0.6, delay: 0.2 }}
            style={{ color: "#a1a1aa", fontSize: "1rem", lineHeight: 1.8, marginBottom: "2.5rem" }}
          >
            Whether you&apos;re interested in collaborating on AI research, software
            development, or healthcare innovation — I&apos;m always open to discussing
            new opportunities.
          </motion.p>

          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={isInView ? { opacity: 1, y: 0 } : {}}
            transition={{ duration: 0.6, delay: 0.3 }}
            style={{ display: "flex", gap: "1rem", justifyContent: "center", flexWrap: "wrap" }}
          >
            <a
              href="mailto:piyaratharindie99@gmail.com"
              style={{
                padding: "0.85rem 2rem",
                backgroundColor: "#f0b429",
                color: "#0a0a0a",
                borderRadius: "9999px",
                fontSize: "0.9rem",
                fontWeight: 700,
                textDecoration: "none",
                boxShadow: "0 0 25px rgba(240,180,41,0.3)",
                transition: "all 0.3s ease",
              }}
              onMouseEnter={(e) => { (e.currentTarget as HTMLElement).style.boxShadow = "0 0 40px rgba(240,180,41,0.5)"; (e.currentTarget as HTMLElement).style.transform = "translateY(-2px)"; }}
              onMouseLeave={(e) => { (e.currentTarget as HTMLElement).style.boxShadow = "0 0 25px rgba(240,180,41,0.3)"; (e.currentTarget as HTMLElement).style.transform = "translateY(0)"; }}
            >
              Say Hello
            </a>
            <a
              href="/resume.pdf"
              target="_blank"
              rel="noopener noreferrer"
              style={{
                padding: "0.85rem 2rem",
                backgroundColor: "transparent",
                color: "#ffffff",
                borderRadius: "9999px",
                fontSize: "0.9rem",
                fontWeight: 500,
                textDecoration: "none",
                border: "1px solid #3f3f46",
                transition: "all 0.3s ease",
              }}
              onMouseEnter={(e) => { (e.currentTarget as HTMLElement).style.borderColor = "#f0b429"; (e.currentTarget as HTMLElement).style.color = "#f0b429"; }}
              onMouseLeave={(e) => { (e.currentTarget as HTMLElement).style.borderColor = "#3f3f46"; (e.currentTarget as HTMLElement).style.color = "#ffffff"; }}
            >
              Download Resume
            </a>
          </motion.div>

          {/* Social links */}
          <motion.div
            initial={{ opacity: 0 }}
            animate={isInView ? { opacity: 1 } : {}}
            transition={{ duration: 0.6, delay: 0.4 }}
            style={{ display: "flex", justifyContent: "center", gap: "2rem", marginTop: "3rem" }}
          >
            {[
              { label: "LinkedIn", href: "https://www.linkedin.com/in/piyara-morawakaarachchi-20ab102a2/", icon: <svg xmlns="http://www.w3.org/2000/svg" width="18" height="18" viewBox="0 0 24 24" fill="currentColor"><path d="M20.447 20.452h-3.554v-5.569c0-1.328-.027-3.037-1.852-3.037-1.853 0-2.136 1.445-2.136 2.939v5.667H9.351V9h3.414v1.561h.046c.477-.9 1.637-1.85 3.37-1.85 3.601 0 4.267 2.37 4.267 5.455v6.286zM5.337 7.433a2.062 2.062 0 0 1-2.063-2.065 2.064 2.064 0 1 1 2.063 2.065zm1.782 13.019H3.555V9h3.564v11.452zM22.225 0H1.771C.792 0 0 .774 0 1.729v20.542C0 23.227.792 24 1.771 24h20.451C23.2 24 24 23.227 24 22.271V1.729C24 .774 23.2 0 22.222 0h.003z" /></svg> },
              { label: "GitHub", href: "https://github.com/piyara99", icon: <svg xmlns="http://www.w3.org/2000/svg" width="18" height="18" viewBox="0 0 24 24" fill="currentColor"><path d="M12 0C5.37 0 0 5.37 0 12c0 5.31 3.435 9.795 8.205 11.385.6.105.825-.255.825-.57 0-.285-.015-1.23-.015-2.235-3.015.555-3.795-.735-4.035-1.41-.135-.345-.72-1.41-1.23-1.695-.42-.225-1.02-.78-.015-.795.945-.015 1.62.87 1.845 1.23 1.08 1.815 2.805 1.305 3.495.99.105-.78.42-1.305.765-1.605-2.67-.3-5.46-1.335-5.46-5.925 0-1.305.465-2.385 1.23-3.225-.12-.3-.54-1.53.12-3.18 0 0 1.005-.315 3.3 1.23.96-.27 1.98-.405 3-.405s2.04.135 3 .405c2.295-1.56 3.3-1.23 3.3-1.23.66 1.65.24 2.88.12 3.18.765.84 1.23 1.905 1.23 3.225 0 4.605-2.805 5.625-5.475 5.925.435.375.81 1.095.81 2.22 0 1.605-.015 2.895-.015 3.3 0 .315.225.69.825.57A12.02 12.02 0 0 0 24 12c0-6.63-5.37-12-12-12z" /></svg> },
              { label: "Email", href: "mailto:piyaratharindie99@gmail.com", icon: <svg xmlns="http://www.w3.org/2000/svg" width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><rect width="20" height="16" x="2" y="4" rx="2"/><path d="m22 7-8.97 5.7a1.94 1.94 0 0 1-2.06 0L2 7"/></svg> },
            ].map(({ label, href, icon }) => (
              <a key={label} href={href} target={label !== "Email" ? "_blank" : undefined} rel="noopener noreferrer" aria-label={label}
                style={{ color: "#52525b", transition: "color 0.2s", display: "flex", alignItems: "center", gap: "0.4rem", fontSize: "0.8rem", textDecoration: "none" }}
                onMouseEnter={(e) => ((e.currentTarget as HTMLElement).style.color = "#f0b429")}
                onMouseLeave={(e) => ((e.currentTarget as HTMLElement).style.color = "#52525b")}
              >
                {icon}
                <span style={{ fontFamily: "monospace" }}>{label}</span>
              </a>
            ))}
          </motion.div>
        </div>
      </section>

      {/* Footer */}
      <footer style={{ background: "#080808", borderTop: "1px solid #1a1a1a", padding: "2rem 3rem", display: "flex", justifyContent: "space-between", alignItems: "center", flexWrap: "wrap", gap: "1rem" }}>
        <div style={{ fontFamily: "monospace", fontSize: "0.8rem", color: "#3f3f46" }}>
          <span style={{ color: "#f0b429" }}>P</span>M
          <span style={{ display: "inline-block", width: "4px", height: "4px", backgroundColor: "#f0b429", borderRadius: "50%", marginLeft: "3px", marginBottom: "1px", verticalAlign: "middle" }} />
        </div>
        <p style={{ fontFamily: "monospace", fontSize: "0.72rem", color: "#3f3f46", textAlign: "center" }}>
          © 2026 Piyara Morawakaarachchi · Designed & Built from Scratch
        </p>
        <div style={{ display: "flex", gap: "1.5rem" }}>
          {[
            { label: "GitHub", href: "https://github.com/piyara99" },
            { label: "LinkedIn", href: "https://www.linkedin.com/in/piyara-morawakaarachchi-20ab102a2/" },
          ].map(({ label, href }) => (
            <a key={label} href={href} target="_blank" rel="noopener noreferrer"
              style={{ fontFamily: "monospace", fontSize: "0.72rem", color: "#3f3f46", textDecoration: "none", transition: "color 0.2s" }}
              onMouseEnter={(e) => ((e.currentTarget as HTMLElement).style.color = "#f0b429")}
              onMouseLeave={(e) => ((e.currentTarget as HTMLElement).style.color = "#3f3f46")}
            >
              {label}
            </a>
          ))}
        </div>
      </footer>
    </>
  );
}