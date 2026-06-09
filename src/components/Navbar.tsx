"use client";

import { useEffect, useState } from "react";
import { motion } from "framer-motion";

const navLinks = [
  { label: "About", href: "#about" },
  { label: "Projects", href: "#projects" },
  { label: "Skills", href: "#skills" },
  { label: "Experience", href: "#experience" },
  { label: "Contact", href: "#contact" },
];

export default function Navbar() {
  const [scrolled, setScrolled] = useState(false);
  const [activeSection, setActiveSection] = useState("");
  const [menuOpen, setMenuOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 50);
      const sections = navLinks.map((l) => l.href.replace("#", ""));
      for (const section of [...sections].reverse()) {
        const el = document.getElementById(section);
        if (el && window.scrollY >= el.offsetTop - 100) {
          setActiveSection(section);
          break;
        }
      }
    };
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  return (
    <motion.nav
      initial={{ opacity: 0, y: -20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.6, delay: 0.2 }}
      style={{
        position: "fixed", top: 0, left: 0, right: 0, zIndex: 100,
        padding: "1rem 2rem",
        display: "flex", alignItems: "center", justifyContent: "space-between",
        transition: "all 0.3s ease",
        backgroundColor: scrolled ? "rgba(10,10,10,0.9)" : "transparent",
        backdropFilter: scrolled ? "blur(12px)" : "none",
        borderBottom: scrolled ? "1px solid #1a1a1a" : "1px solid transparent",
      }}
    >
      <a href="#" style={{ fontFamily: "monospace", fontSize: "0.95rem", color: "#ffffff", textDecoration: "none", letterSpacing: "0.05em", display: "flex", alignItems: "center", gap: "4px" }}>
        <span style={{ color: "#f0b429" }}>P</span>M
        <span style={{ display: "inline-block", width: "5px", height: "5px", backgroundColor: "#f0b429", borderRadius: "50%", marginLeft: "2px", marginBottom: "1px" }} />
      </a>

      <div className="hidden md:flex" style={{ display: "flex", gap: "2rem", alignItems: "center" }}>
        {navLinks.map((link) => {
          const isActive = activeSection === link.href.replace("#", "");
          return (
            <a key={link.label} href={link.href}
              style={{ fontFamily: "monospace", fontSize: "0.78rem", color: isActive ? "#f0b429" : "#71717a", textDecoration: "none", letterSpacing: "0.05em", transition: "color 0.2s", position: "relative" }}
              onMouseEnter={(e) => ((e.target as HTMLElement).style.color = "#ffffff")}
              onMouseLeave={(e) => ((e.target as HTMLElement).style.color = isActive ? "#f0b429" : "#71717a")}
            >
              {isActive && <span style={{ position: "absolute", bottom: "-4px", left: 0, right: 0, height: "1px", backgroundColor: "#f0b429" }} />}
              {link.label}
            </a>
          );
        })}
        <a href="/resume.pdf" target="_blank" rel="noopener noreferrer"
          style={{ fontFamily: "monospace", fontSize: "0.78rem", color: "#f0b429", textDecoration: "none", border: "1px solid #f0b429", padding: "0.35rem 1rem", borderRadius: "9999px", letterSpacing: "0.05em", transition: "all 0.2s" }}
          onMouseEnter={(e) => { (e.target as HTMLElement).style.backgroundColor = "#f0b429"; (e.target as HTMLElement).style.color = "#0a0a0a"; }}
          onMouseLeave={(e) => { (e.target as HTMLElement).style.backgroundColor = "transparent"; (e.target as HTMLElement).style.color = "#f0b429"; }}
        >
          Resume
        </a>
      </div>

      <button onClick={() => setMenuOpen(!menuOpen)} className="md:hidden"
        style={{ background: "none", border: "none", cursor: "pointer", display: "flex", flexDirection: "column", gap: "5px", padding: "4px" }}
      >
        {[0, 1, 2].map((i) => (
          <span key={i} style={{ display: "block", width: "22px", height: "1.5px", backgroundColor: "#ffffff", transition: "all 0.3s", opacity: menuOpen && i === 1 ? 0 : 1 }} />
        ))}
      </button>

      {menuOpen && (
        <motion.div initial={{ opacity: 0, y: -10 }} animate={{ opacity: 1, y: 0 }}
          style={{ position: "absolute", top: "100%", left: 0, right: 0, backgroundColor: "rgba(10,10,10,0.97)", backdropFilter: "blur(12px)", borderBottom: "1px solid #1a1a1a", padding: "1.5rem 2rem", display: "flex", flexDirection: "column", gap: "1.5rem" }}
          className="md:hidden"
        >
          {navLinks.map((link) => (
            <a key={link.label} href={link.href} onClick={() => setMenuOpen(false)}
              style={{ fontFamily: "monospace", fontSize: "0.9rem", color: "#71717a", textDecoration: "none" }}
            >
              {link.label}
            </a>
          ))}
          <a href="/resume.pdf" target="_blank" rel="noopener noreferrer"
            style={{ fontFamily: "monospace", fontSize: "0.9rem", color: "#f0b429", textDecoration: "none" }}
          >
            Resume
          </a>
        </motion.div>
      )}
    </motion.nav>
  );
}