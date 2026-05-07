"use client";

import { motion } from "framer-motion";

export default function FloatingRoses() {
  return (
    <>
      {[...Array(10)].map((_, i) => (
        <motion.div
          key={i}
          animate={{
            y: [-20, 20, -20],
            rotate: [0, 10, -10, 0],
          }}
          transition={{
            duration: 6 + i,
            repeat: Infinity,
          }}
          className="fixed text-4xl"
          style={{
            left: `${i * 10}%`,
            top: `${Math.random() * 80}%`,
          }}
        >
          🌹
        </motion.div>
      ))}
    </>
  );
}