"use client";

import { useEffect } from "react";

export default function CursorTrail() {
  useEffect(() => {
    const move = (e: MouseEvent) => {
      const heart = document.createElement("div");

      heart.innerHTML = "❤️";

      heart.style.position = "fixed";
      heart.style.left = e.clientX + "px";
      heart.style.top = e.clientY + "px";
      heart.style.pointerEvents = "none";
      heart.style.fontSize = "16px";

      document.body.appendChild(heart);

      setTimeout(() => {
        heart.remove();
      }, 800);
    };

    window.addEventListener("mousemove", move);

    return () => window.removeEventListener("mousemove", move);
  }, []);

  return null;
}