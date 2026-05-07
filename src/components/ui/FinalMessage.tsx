"use client";

import { motion } from "framer-motion";

export default function FinalMessage() {
  return (
    <section className="min-h-screen flex items-center justify-center px-6 text-center">
      <motion.div
        initial={{ opacity: 0 }}
        whileInView={{ opacity: 1 }}
        transition={{ duration: 2 }}
      >
        <h2 className="text-6xl font-bold text-pink-400">
          I Still Choose You.
        </h2>

        <p className="mt-8 max-w-2xl text-xl text-gray-300 leading-9">
          Even if you need time.
          Even if you’re hurt.
          Even if things feel broken right now.
          <br /><br />
          My heart still finds home in you.
        </p>
      </motion.div>
    </section>
  );
}