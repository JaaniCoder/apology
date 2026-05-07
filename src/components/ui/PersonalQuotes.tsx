"use client";

import { motion } from "framer-motion";

const quotes = [
  {
    text: "You were never just a person to me. You became my peace.",
  },
  {
    text: "Even silence feels softer when it belongs to you.",
  },
  {
    text: "I still replay your smile in my hardest moments.",
  },
  {
    text: "Some people enter lives. You entered my soul.",
  },
  {
    text: "If love had a face in my world, it would always look like you.",
  },
];

export default function PersonalQuotes() {
  return (
    <section className="py-32 px-6">
      <h2 className="text-center text-6xl handwritten text-pink-400 mb-20">
        Things My Heart Never Stops Saying
      </h2>

      <div className="space-y-10 max-w-5xl mx-auto">
        {quotes.map((quote, i) => (
          <motion.div
            key={i}
            initial={{ opacity: 0, y: 60 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ delay: i * 0.2 }}
            className="
              glass rounded-3xl p-8
              text-center text-2xl
              leading-relaxed
              dancing
            "
          >
            “{quote.text}”
          </motion.div>
        ))}
      </div>
    </section>
  );
}