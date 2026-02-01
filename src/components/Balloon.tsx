"use client";

import { motion } from "framer-motion";
import { useState, useEffect } from "react";

export default function Balloon() {
  const [hydrated, setHydrated] = useState(false);
  const [left, setLeft] = useState("50%");
  const [color, setColor] = useState("#F472B6");
  const [delay, setDelay] = useState(0);

  useEffect(() => {
    setHydrated(true);
    const colors = ["#F472B6", "#FBBF24", "#60A5FA", "#34D399", "#F87171", "#C084FC"];
    setColor(colors[Math.floor(Math.random() * colors.length)]);
    setLeft(`${Math.random() * 90}%`);
    setDelay(Math.random() * 3);
  }, []);

  if (!hydrated) return null;

  return (
    <motion.div
      className="absolute w-6 h-8 rounded-full"
      style={{ backgroundColor: color, left }}
      initial={{ y: 1000, opacity: 0 }}
      animate={{ y: -100, opacity: [0, 1, 0] }}
      transition={{
        duration: 8 + Math.random() * 4,
        repeat: Infinity,
        repeatType: "loop",
        delay,
      }}
    >
      <div className="w-px h-6 bg-gray-300" style={{ margin: "0 auto", marginTop: 8 }} />
    </motion.div>
  );
}
