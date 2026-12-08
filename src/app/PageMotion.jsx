"use client";

import { useRef } from "react";
import { usePathname } from "next/navigation";
import {
  motion,
  useScroll,
  useSpring,
  useTransform,
} from "framer-motion";

export default function PageMotion({ children }) {
  const pageRef = useRef(null);
  const pathname = usePathname();

  // Track scrolling across the entire page
  const { scrollYProgress } = useScroll({
    target: pageRef,
    offset: ["start start", "end start"],
  });

  // Create a subtle upward parallax movement
  const parallaxY = useTransform(
    scrollYProgress,
    [0, 1],
    [0, -65]
  );

  // Smooth the scroll movement
  const smoothParallaxY = useSpring(parallaxY, {
    stiffness: 60,
    damping: 22,
    mass: 0.45,
  });

  return (
    <motion.main
      key={pathname}
      ref={pageRef}
      initial={{
        opacity: 0,
        y: 100,
        scale: 0.985,
        filter: "blur(8px)",
      }}
      animate={{
        opacity: 1,
        y: 0,
        scale: 1,
        filter: "blur(0px)",
      }}
      transition={{
        duration: 1.25,
        ease: [0.16, 1, 0.3, 1],
      }}
      style={{
        width: "100%",
        overflowX: "clip",
      }}
    >
      <motion.div
        style={{
          width: "100%",
          y: smoothParallaxY,
          willChange: "transform",
        }}
      >
        {children}
      </motion.div>
    </motion.main>
  );
}