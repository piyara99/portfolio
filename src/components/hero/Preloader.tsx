"use client";

import { useEffect, useState } from "react";
import { motion, AnimatePresence } from "framer-motion";

interface PreloaderProps {
  onComplete: () => void;
}

const FULL_NAME = "Piyara Morawakaarachchi";
const TYPING_SPEED = 80;
const PAUSE_AFTER = 800;
const FADE_DURATION = 600;

export default function Preloader({ onComplete }: PreloaderProps) {
  const [displayedText, setDisplayedText] = useState("");
  const [showCursor, setShowCursor] = useState(true);
  const [fading, setFading] = useState(false);
  const [visible, setVisible] = useState(true);

  useEffect(() => {
    let index = 0;
    const typeInterval = setInterval(() => {
      if (index < FULL_NAME.length) {
        setDisplayedText(FULL_NAME.slice(0, index + 1));
        index++;
      } else {
        clearInterval(typeInterval);
        setTimeout(() => {
          setFading(true);
          setTimeout(() => { setVisible(false); onComplete(); }, FADE_DURATION);
        }, PAUSE_AFTER);
      }
    }, TYPING_SPEED);

    const cursorInterval = setInterval(() => setShowCursor((prev) => !prev), 500);
    return () => { clearInterval(typeInterval); clearInterval(cursorInterval); };
  }, [onComplete]);

  if (!visible) return null;

  return (
    <AnimatePresence>
      <motion.div
        initial={{ opacity: 1 }}
        animate={{ opacity: fading ? 0 : 1 }}
        transition={{ duration: FADE_DURATION / 1000 }}
        style={{ position: "fixed", inset: 0, zIndex: 9999, backgroundColor: "#0a0a0a", display: "flex", flexDirection: "column", alignItems: "center", justifyContent: "center", gap: "1rem" }}
      >
        <div style={{ fontFamily: "monospace", fontSize: "0.75rem", color: "#f0b429", letterSpacing: "0.2em", marginBottom: "0.5rem", opacity: 0.7 }}>
          &gt; initializing...
        </div>
        <div style={{ fontFamily: "monospace", fontSize: "clamp(1.2rem, 4vw, 2rem)", color: "#ffffff", letterSpacing: "0.05em", display: "flex", alignItems: "center", gap: "2px", minHeight: "2.5rem" }}>
          <span>{displayedText}</span>
          <span style={{ display: "inline-block", width: "2px", height: "1.2em", backgroundColor: "#f0b429", opacity: showCursor ? 1 : 0, marginLeft: "2px" }} />
        </div>
        <div style={{ marginTop: "2rem", width: "200px", height: "1px", backgroundColor: "#1a1a1a", overflow: "hidden" }}>
          <motion.div
            initial={{ width: "0%" }}
            animate={{ width: "100%" }}
            transition={{ duration: (FULL_NAME.length * TYPING_SPEED) / 1000 + 0.5, ease: "linear" }}
            style={{ height: "100%", backgroundColor: "#f0b429" }}
          />
        </div>
      </motion.div>
    </AnimatePresence>
  );
}
