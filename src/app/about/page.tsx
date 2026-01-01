"use client";

import { useRef } from "react";

export default function Home() {
  const imageRef = useRef<HTMLImageElement | null>(null);

  return (
    <div
      className="min-h-screen flex flex-col items-center justify-center bg-cover bg-center"
      style={{ backgroundImage: "url('/logo2.jpeg')" }}
    >
      {/* Center Image */}
      <img
        ref={imageRef}
        src="/ali hasnain.jpeg"
        alt="Center Pic"
        className="w-48 h-48 rounded-full border-4 border-white mb-4"
      />

      {/* Text under image */}
      <p className="text-green-800 text-xl font-semibold text-center">
        Welcome to My Next.js Project
      </p>
    </div>
  );
}