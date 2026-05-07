"use client";

import { motion } from "framer-motion";

export default function Stars() {
  return (
    <>
      {[...Array(80)].map((_, i) => (
        <motion.div
          key={i}
          animate={{
            opacity: [0.2, 1, 0.2],
          }}
          transition={{
            duration: 2 + Math.random() * 4,
            repeat: Infinity,
          }}
          className="fixed bg-white rounded-full"
          style={{
            width: 2,
            height: 2,
            top: `${Math.random() * 100}%`,
            left: `${Math.random() * 100}%`,
          }}
        />
      ))}
    </>
  );
}