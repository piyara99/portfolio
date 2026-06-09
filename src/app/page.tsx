"use client";

import { useState } from "react";
import { motion } from "framer-motion";
import HeroSection from "@/components/hero/HeroSection";
import Preloader from "@/components/hero/Preloader";
import Navbar from "@/components/Navbar";
import AboutSection from "@/components/about/AboutSection";
import ProjectsSection from "@/components/projects/ProjectsSection";
import SkillsSection from "@/components/skills/SkillsSection";
import ExperienceSection from "@/components/experience/ExperienceSection";
import ContactSection from "@/components/contact/ContactSection";

export default function Home() {
  const [loaded, setLoaded] = useState(false);

  return (
    <main>
      <Preloader onComplete={() => setLoaded(true)} />
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: loaded ? 1 : 0 }}
        transition={{ duration: 0.8 }}
      >
        <Navbar />
        <HeroSection />
        <AboutSection />
        <ProjectsSection />
        <SkillsSection />
        <ExperienceSection />
        <ContactSection />
      </motion.div>
    </main>
  );
}