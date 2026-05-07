"use client";

export default function LoveCounter() {
  const startDate = new Date("2025-02-19");
  const now = new Date();

  const diff = now.getTime() - startDate.getTime();

  const days = Math.floor(diff / (1000 * 60 * 60 * 24));

  return (
    <section className="py-24 text-center">
      <h2 className="text-5xl handwritten text-pink-400">
        Loving You Since
      </h2>

      <p className="text-7xl font-bold mt-8 glow">
        {days} Days ❤️
      </p>
    </section>
  );
}