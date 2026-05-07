"use client";

import { Heart } from "lucide-react";
import { motion } from "framer-motion";

export default function FloatingHearts() {
  return (
    <>
      {[...Array(15)].map((_, i) => (
        <motion.div
          key={i}
          initial={{ y: "100vh", opacity: 0 }}
          animate={{
            y: "-10vh",
            opacity: [0, 1, 0],
            x: [0, 30, -30, 0],
          }}
          transition={{
            duration: 10 + i,
            repeat: Infinity,
            delay: i * 0.5,
          }}
          className="fixed bottom-0"
          style={{
            left: `${i * 7}%`,
          }}
        >
          <Heart className="text-pink-400 fill-pink-400 opacity-30" />
        </motion.div>
      ))}
    </>
  );
}