"use client";

import { motion, useReducedMotion } from "framer-motion";

export default function ScrollReveal({ children, delay = 0 }) {
  const reduceMotion = useReducedMotion();

  return (
    <motion.section
      initial={
        reduceMotion
          ? { opacity: 1, y: 0 }
          : { opacity: 0, y: 38 }
      }
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{
        once: true,
        amount: 0.12,
      }}
      transition={{
        duration: reduceMotion ? 0 : 0.85,
        delay: reduceMotion ? 0 : delay,
        ease: [0.22, 1, 0.36, 1],
      }}
      style={{
        width: "100%",
        background: "transparent",
        border: "none",
        padding: 0,
        margin: 0,
      }}
    >
      {children}
    </motion.section>
  );
}