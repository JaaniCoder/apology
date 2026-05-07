"use client";

import { motion } from "framer-motion";
import { Card } from "@/components/ui/card";

const reasons = [
  "You made ordinary moments magical.",
  "Your smile became my peace.",
  "You loved me when I struggled to love myself.",
  "You are the safest feeling my heart has known.",
  "Life feels incomplete without your presence.",
  "Your existence changed me beautifully.",
];

export default function Reasons() {
  return (
    <section className="py-28 px-6">
      <h2 className="text-5xl font-bold text-center mb-16 text-pink-400">
        Reasons Why I Love You
      </h2>

      <div className="grid md:grid-cols-3 gap-8">
        {reasons.map((reason, i) => (
          <motion.div
            key={i}
            initial={{ opacity: 0, y: 40 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ delay: i * 0.2 }}
          >
            <Card className="glass p-8 text-white text-lg rounded-3xl">
              {reason}
            </Card>
          </motion.div>
        ))}
      </div>
    </section>
  );
}