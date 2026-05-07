"use client";

import { useState, useEffect } from "react";
import Lenis from "lenis";
import PasswordGate from "@/components/ui/PasswordGate";
import Envelope from "@/components/ui/Envelope";
import PersonalQuotes from "@/components/ui/PersonalQuotes";

import Hero from "@/components/ui/Hero";
import LoveLetter from "@/components/ui/LoveLetter";
import Reasons from "@/components/ui/Reasons";
import FinalMessage from "@/components/ui/FinalMessage";

import Stars from "@/components/ui/Stars";
import FloatingHearts from "@/components/ui/FloatingHearts";
import FloatingRoses from "@/components/ui/FloatingRoses";

import MusicPlayer from "@/components/ui/MusicPlayer";
import VoiceMessage from "@/components/ui/VoiceMessage";
import Gallery from "@/components/ui/Gallery";
import LoveCounter from "@/components/ui/LoveCounter";
import CursorTrail from "@/components/ui/CursorTrail";

export default function Home() {
  const [unlocked, setUnlocked] = useState(false);
  const [opened, setOpened] = useState(false);

  useEffect(() => {
    const lenis = new Lenis();

    function raf(time: number) {
      lenis.raf(time);
      requestAnimationFrame(raf);
    }
    requestAnimationFrame(raf);
  }, []);
  
  if (!unlocked) {
    return <PasswordGate onUnlock={() => setUnlocked(true)} />;
  }

  if (!opened) {
    return <Envelope onOpen={() => setOpened(true)} />;
  }

  return (
    <main className="relative">
      <Stars />
      <FloatingHearts />
      <FloatingRoses />
      <CursorTrail />
      <MusicPlayer />

      <Hero />
      <LoveLetter />
      <LoveCounter />
      <Gallery />
      <VoiceMessage />
      <PersonalQuotes />
      <Reasons />
      <FinalMessage />
    </main>
  );
}