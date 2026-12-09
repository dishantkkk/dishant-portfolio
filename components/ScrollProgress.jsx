"use client";
import { motion, useScroll, useSpring } from "framer-motion";
export default function ScrollProgress() {
  const { scrollYProgress } = useScroll();
  const scaleX = useSpring(scrollYProgress, { stiffness: 120, damping: 30 });
  return <motion.div style={{ scaleX, top: "env(safe-area-inset-top, 0px)" }} className="fixed left-0 right-0 z-[60] h-[3px] origin-left bg-gradient-to-r from-accent to-signal" />;
}
