"use client";

import { motion } from "framer-motion";
import { Button } from "@/components/ui/button";

export default function Hero() {
  return (
    <section className="min-h-screen flex flex-col items-center justify-center text-center px-4 sm:px-6 md:px-12 relative">
      <motion.h1
        initial={{ opacity: 0, y: 40 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 1 }}
        className="text-6xl md:text-8xl font-bold leading-tight glow"
      >
        Every version of my future...
        <br />
        had <span className="text-pink-400">you</span> in it.
      </motion.h1>

      <motion.p
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 1 }}
        className="mt-6 text-gray-300 max-w-2xl text-lg"
      >
        I know I made mistakes.
        But my love for you has always been real.
      </motion.p>

      <Button
        className="mt-10 rounded-full px-8 py-6 text-lg bg-pink-500 hover:bg-pink-600"
      >
        Please hear my heart once...
      </Button>
    </section>
  );
}