"use client";

import { useState } from "react";
import { motion } from "framer-motion";

export default function PasswordGate({
  onUnlock,
}: {
  onUnlock: () => void;
}) {
  const [password, setPassword] = useState("");

  const correctPassword = "mylove";

  const handleUnlock = () => {
    if (password === correctPassword) {
      onUnlock();
    } else {
      alert("Wrong password ❤️");
    }
  };

  return (
    <div className="h-screen flex items-center justify-center px-6">
      <motion.div
        initial={{ scale: 0.8, opacity: 0 }}
        animate={{ scale: 1, opacity: 1 }}
        className="glass p-10 rounded-3xl w-full max-w-md text-center"
      >
        <h1 className="text-5xl handwritten mb-6 text-pink-400">
          Only For You
        </h1>

        <input
          type="password"
          placeholder="Enter our special word..."
          value={password}
          onChange={(e) => setPassword(e.target.value)}
          className="w-full bg-white/10 p-4 rounded-xl outline-none"
        />

        <button
          onClick={handleUnlock}
          className="mt-6 bg-pink-500 hover:bg-pink-600 px-6 py-3 rounded-full"
        >
          Open My Heart
        </button>
      </motion.div>
    </div>
  );
}