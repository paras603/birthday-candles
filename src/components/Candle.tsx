"use client";

import { motion, AnimatePresence } from "framer-motion";
import { useState, useEffect } from "react";

interface CandleProps {
  isBlown?: boolean; 
   className?: string; // ⬅ add this
  style?: React.CSSProperties; // ⬅ add this
}

export default function Candle({ isBlown = false }: CandleProps) {
  const [hydrated, setHydrated] = useState(false);

  useEffect(() => {
    setHydrated(true);
  }, []);

  if (!hydrated) return null;

  return (
    <div className="relative w-4 h-12 mx-1 flex flex-col items-center">
      <AnimatePresence>
        {!isBlown && (
          <motion.div
            className="w-2 h-2 bg-yellow-300 rounded-full shadow-lg"
            initial={{ opacity: 0, y: -10, scale: 0 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: -10, scale: 0 }}
            transition={{ duration: 0.5, repeat: Infinity, repeatType: "reverse" }}
          />
        )}
      </AnimatePresence>

      <div className="w-2 h-12 bg-pink-400 rounded-sm mt-1 shadow-inner" />

      <AnimatePresence>
        {isBlown && (
          <motion.div
            className="absolute -top-6 flex flex-col items-center"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
          >
            <motion.div
              className="w-2 h-2 bg-gray-300 rounded-full"
              initial={{ y: 0, opacity: 0 }}
              animate={{ y: -20, opacity: [0, 0.5, 0], scale: [0, 1, 0.5] }}
              transition={{ duration: 1, repeat: 1 }}
            />
            <motion.div
              className="text-pink-500 text-sm"
              initial={{ y: 0, opacity: 0, scale: 0 }}
              animate={{ y: -20, opacity: 1, scale: 1 }}
              transition={{ duration: 0.8 }}
            >
              ❤️
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}
