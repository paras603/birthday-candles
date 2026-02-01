"use client";

import { motion } from "framer-motion";
import { useState, useEffect } from "react";

export default function Sparkle() {
  const [hydrated, setHydrated] = useState(false);
  const [left, setLeft] = useState("50%");
  const [color, setColor] = useState("#FBBF24");
  const [size, setSize] = useState(4);
  const [delay, setDelay] = useState(0);

  useEffect(() => {
    setHydrated(true);
    const colors = ["#F9A8D4", "#FBBF24", "#60A5FA", "#34D399", "#F87171", "#C084FC"];
    setColor(colors[Math.floor(Math.random() * colors.length)]);
    setLeft(`${Math.random() * 90}%`);
    setSize(2 + Math.random() * 4);
    setDelay(Math.random() * 5);
  }, []);

  if (!hydrated) return null;

  return (
    <motion.div
      className="absolute rounded-full"
      style={{
        width: size,
        height: size,
        backgroundColor: color,
        left,
      }}
      initial={{ y: 1000, opacity: 0, scale: 0 }}
      animate={{
        y: -50,
        opacity: [0, 0.8, 0],
        scale: [0, 1, 0.5],
      }}
      transition={{
        duration: 6 + Math.random() * 3,
        repeat: Infinity,
        repeatType: "loop",
        delay,
      }}
    />
  );
}
