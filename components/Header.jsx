"use client";

import { motion } from "motion/react";
import { User, SlidersHorizontal } from "lucide-react";

export default function Header({ sourceTab, onSelectUpload, onSelectCamera }) {
  const handleRefresh = () => {
    window.location.reload();
  };

  return (
    <header className="shrink-0 w-full flex flex-wrap items-center justify-between gap-4 px-5 py-3.5 bg-zinc-950/95 border-b border-zinc-800/80 backdrop-blur-md">
      {/* Left: Logo + AI Vision Studio + AutoMeasure */}
      <motion.button
        type="button"
        onClick={handleRefresh}
        whileHover={{ scale: 1.015 }}
        whileTap={{ scale: 0.97 }}
        title="Refresh AutoMeasure"
        className="flex items-center gap-3 cursor-pointer select-none text-left group"
      >
        <div className="w-10 h-10 rounded-xl bg-orange-500/15 border border-orange-500/35 flex items-center justify-center shadow-[0_0_20px_rgba(249,115,22,0.2)] group-hover:border-orange-500/60 transition-colors">
          <svg
            viewBox="0 0 24 24"
            fill="none"
            className="w-6 h-6"
            stroke="#f97316"
            strokeWidth="2"
            strokeLinecap="round"
            strokeLinejoin="round"
          >
            <circle cx="9.5" cy="9.5" r="5.5" />
            <circle cx="9.5" cy="9.5" r="2" />
            <path d="M9.5 15h10a1.5 1.5 0 0 1 1.5 1.5v1a1.5 1.5 0 0 1-1.5 1.5H9.5" />
            <path d="M13 15v2M16 15v1.5M19 15v2" />
          </svg>
        </div>

        <div className="leading-tight">
          <p className="text-[10px] font-semibold tracking-[0.18em] text-zinc-500 uppercase">
            AI Vision Studio
          </p>
          <p className="text-lg font-bold tracking-tight text-white">
            Auto<span className="text-orange-500">Measure</span>
          </p>
          <p className="text-[11px] text-zinc-400">
            See it. Measure it. Know it.
          </p>
        </div>
      </motion.button>

      {/* Center: Mode Switcher Pill */}
      <div className="inline-flex items-center gap-1 bg-zinc-900 border border-zinc-800 p-1 rounded-full shadow-inner">
        <button
          type="button"
          onClick={onSelectUpload}
          className={`px-5 py-2 rounded-full text-xs sm:text-sm font-medium transition-all cursor-pointer ${
            sourceTab === "upload"
              ? "bg-orange-500 text-white shadow-[0_0_20px_rgba(249,115,22,0.35)]"
              : "text-zinc-400 hover:text-zinc-200"
          }`}
        >
          Image Measure
        </button>
        <button
          type="button"
          onClick={onSelectCamera}
          className={`px-5 py-2 rounded-full text-xs sm:text-sm font-medium transition-all cursor-pointer ${
            sourceTab === "camera"
              ? "bg-orange-500 text-white shadow-[0_0_20px_rgba(249,115,22,0.35)]"
              : "text-zinc-400 hover:text-zinc-200"
          }`}
        >
          Live Camera
        </button>
      </div>

      {/* Right: CV Engine Ready + Utility Icons */}
      <div className="hidden sm:flex items-center gap-3">
        <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-zinc-900 border border-zinc-800 text-xs font-medium text-zinc-300">
          <span className="w-2 h-2 rounded-full bg-orange-500 animate-pulse shadow-[0_0_8px_#f97316]" />
          CV Engine Ready
        </div>

        <span className="h-5 w-px bg-zinc-800" />

        {/* <div className="flex items-center gap-1 bg-zinc-900 border border-zinc-800 rounded-full p-1">
          <button
            type="button"
            title="Profile"
            className="w-7 h-7 rounded-full flex items-center justify-center text-zinc-400 hover:text-white hover:bg-zinc-800 transition cursor-pointer"
          >
            <User className="w-3.5 h-3.5" />
          </button>
          <button
            type="button"
            title="Settings"
            className="w-7 h-7 rounded-full flex items-center justify-center text-zinc-400 hover:text-white hover:bg-zinc-800 transition cursor-pointer"
          >
            <SlidersHorizontal className="w-3.5 h-3.5" />
          </button>
        </div> */}
      </div>
    </header>
  );
}
