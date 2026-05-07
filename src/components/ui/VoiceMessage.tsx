"use client";

export default function VoiceMessage() {
  return (
    <section className="py-24 text-center">
      <h2 className="text-5xl handwritten text-pink-400 mb-8">
        Hear My Voice
      </h2>

      <audio controls className="mx-auto">
        <source src="/audio/message.ogg" type="audio/mp3" />
      </audio>
    </section>
  );
}