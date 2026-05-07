"use client";

import { motion } from "framer-motion";

export default function Envelope({
  onOpen,
}: {
  onOpen: () => void;
}) {
  return (
    <div className="h-screen flex items-center justify-center">
      <motion.div
        whileHover={{ scale: 1.05 }}
        onClick={onOpen}
        className="cursor-pointer"
      >
        <div className="w-80 h-56 bg-pink-400 relative rounded-xl shadow-2xl">
          <motion.div
            initial={{ rotateX: 0 }}
            whileHover={{ rotateX: -180 }}
            transition={{ duration: 1 }}
            className="absolute top-0 left-0 w-full h-28 bg-pink-300 origin-top"
            style={{
              clipPath: "polygon(0 0, 50% 100%, 100% 0)",
            }}
          />
        </div>

        <p className="text-center mt-6 handwritten text-4xl">
          Open When Ready ❤️
        </p>
      </motion.div>
    </div>
  );
}