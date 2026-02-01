"use client";

import { useState, useCallback } from "react";
import Candle from "./Candle";
import Balloon from "./Balloon";
import Sparkle from "./Sparkle";
import confetti from "canvas-confetti";
import { useBlowDetector } from "@/src/hooks/useBlowDetector";
import { motion, AnimatePresence } from "framer-motion";

const TOTAL_CANDLES = 5;

export default function Cake() {
  const [blownCount, setBlownCount] = useState<number>(0);
  const [started, setStarted] = useState<boolean>(false);

  const handleBlow = useCallback(() => {
    setBlownCount((prev) => {
      if (prev >= TOTAL_CANDLES) return prev;
      const next = prev + 1;
      if (next === TOTAL_CANDLES) celebrate();
      return next;
    });
  }, []);

  const { startListening } = useBlowDetector(handleBlow);

  const handleStart = async () => {
    await startListening();
    setStarted(true);
  };

  return (
    <div className="relative w-full h-screen flex justify-center items-center overflow-hidden bg-gradient-to-b from-pink-50 via-purple-50 to-pink-100">
      {/* Balloons */}
      {Array.from({ length: 6 }).map((_, i) => (
        <Balloon key={i} />
      ))}

      {/* Sparkles */}
      {Array.from({ length: 25 }).map((_, i) => (
        <Sparkle key={i} />
      ))}

      <AnimatePresence mode="wait">
        {!started ? (
          // Front of the card
          <motion.div
            key="card-front"
            className="bg-white rounded-2xl shadow-2xl w-80 sm:w-96 p-8 flex flex-col items-center justify-center text-center cursor-pointer"
            initial={{ rotateY: 180, opacity: 0 }}
            animate={{ rotateY: 0, opacity: 1 }}
            exit={{ rotateY: 180, opacity: 0 }}
            transition={{ duration: 0.8 }}
            onClick={handleStart}
          >
            <h1 className="text-3xl sm:text-4xl font-bold text-pink-600 mb-4">
              🎉 A Special Birthday Surprise 🎉
            </h1>
            <p className="text-pink-500 mb-6">
              Click the card to open your surprise 🎂
            </p>
            <motion.button
              className="px-6 py-3 bg-pink-400 hover:bg-pink-500 text-white rounded-full text-lg shadow-lg transition transform hover:scale-105"
              whileTap={{ scale: 0.95 }}
            >
              Open Card 🎂
            </motion.button>
          </motion.div>
        ) : (
          // Back of the card – interactive cake + wish
          <motion.div
            key="card-back"
            className="relative z-10 flex flex-col items-center justify-center text-center px-4"
            initial={{ rotateY: -180, opacity: 0 }}
            animate={{ rotateY: 0, opacity: 1 }}
            exit={{ rotateY: 180, opacity: 0 }}
            transition={{ duration: 0.8 }}
          >
            {/* Main birthday wish */}
            <motion.p
              className="text-xl sm:text-2xl font-semibold text-pink-600 mb-6"
              initial={{ opacity: 0, y: -20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 1 }}
            >
              My heart beats for you. Wishing you the happiest birthday. You're not just my girlfriend—you're my everything.
            </motion.p>

            {/* Cake */}
            {/* Cake */}
<div className="relative w-64 sm:w-80 h-44 sm:h-48 flex flex-col justify-end items-center">
  <div className="relative w-full h-32 sm:h-36 bg-pink-200 rounded-t-full shadow-lg flex justify-center items-end">
    
    {/* Candles positioned at the top */}
    {Array.from({ length: TOTAL_CANDLES }).map((_, index) => (
      <Candle
        key={index}
        isBlown={index < blownCount}
        className="absolute top-[-10px]" // ⬅ move candles above cake
        style={{ left: `${10 + index * 16}%` }} // spread evenly
      />
    ))}

  </div>
</div>


            {/* Instruction / wish */}
            {blownCount < TOTAL_CANDLES ? (
              <p className="mt-4 text-pink-500 text-base sm:text-lg">
                Blow gently into your mic 💨
              </p>
            ) : (
              <motion.p
                className="mt-6 text-xl sm:text-2xl font-semibold text-pink-600 animate-pulse"
                initial={{ scale: 0.8 }}
                animate={{ scale: 1 }}
                transition={{ duration: 0.5 }}
              >
                Make a wish 💖✨
              </motion.p>
            )}
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}

function celebrate(): void {
  confetti({
    particleCount: 200,
    spread: 90,
    origin: { y: 0.6 },
    colors: ["#F472B6", "#FBBF24", "#60A5FA", "#34D399", "#F87171", "#C084FC"],
    shapes: ["circle", "square", "star"],
  });
}
