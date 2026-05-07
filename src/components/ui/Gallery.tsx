"use client";

import Image from "next/image";
import { motion } from "framer-motion";

const images = [
  "/memories/1.jpeg",
  "/memories/2.jpeg",
  "/memories/3.jpeg",
  "/memories/4.jpeg",
  "/memories/5.jpeg",
  "/memories/6.jpeg",
  "/memories/7.jpeg",
  "/memories/8.jpeg"
];

export default function Gallery() {
  return (
    <section className="py-28 px-4 sm:px-6">
      <h2 className="text-5xl sm:text-6xl handwritten text-center text-pink-400 mb-16">
        Our Memories
      </h2>

      <div className="grid grid-cols-1 sm:grid-cols-2 gap-6 max-w-6xl mx-auto">
        {images.map((src, i) => (
          <motion.div
            whileHover={{ scale: 1.03, rotate: 1 }}
            key={i}
            transition={{ type: "spring", stiffness: 200 }}
            className="relative overflow-hidden rounded-4xl glass"
          >
            <div className="relative w-full aspect-4/5">
              <Image
                src={src}
                alt={`Memory ${i + 1}`}
                fill
                className="rounded-4xl object-cover"
                priority={i < 2}
              />

              <div className="absolute inset-0 bg-linear-to-t from-black/50 to-transparent z-10" />
              <div className="absolute bottom-4 left-4 z-20">
                <p className="text-white text-xl handwritten">
                  A memory close to my heart ❤️
                </p>
              </div>
            </div>
          </motion.div>
        ))}
      </div>
    </section>
  );
}
