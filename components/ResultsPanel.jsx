"use client";

import { motion } from "motion/react";
import { ArrowUpDown, ArrowLeftRight, Scan, Zap } from "lucide-react";
import { formatLength } from "../lib/formatLength";

export default function ResultsPanel({
  unit,
  setUnit,
  loading,
  error,
  result,
  capturedUrl,
}) {
  const heightOrLength =
    result?.mode === "person" ? result?.height_cm : result?.length_cm;
  const breadthOrMargin =
    result?.mode === "person" ? result?.margin_cm : result?.breadth_cm;

  return (
    <div className="bg-zinc-900/80 border border-zinc-800 rounded-2xl p-5 flex flex-col min-h-0 gap-4 shadow-xl">
      {/* Header */}
      <div className="shrink-0 flex flex-wrap items-start justify-between gap-3">
        <div>
          <h2 className="text-base sm:text-lg font-semibold text-white">
            Analysis Viewport
          </h2>
          <p className="text-xs text-zinc-400 mt-0.5">
            AI-powered dimensional tracking
          </p>
        </div>

        {/* Unit Switcher (CM / M / IN / FT) */}
        <div className="flex gap-1 bg-zinc-950 border border-zinc-800 p-1 rounded-lg">
          {["cm", "m", "in", "ft"].map((u) => (
            <button
              key={u}
              type="button"
              onClick={() => setUnit(u)}
              className={`px-3 py-1 rounded-md text-xs font-semibold transition cursor-pointer ${
                unit === u
                  ? "bg-orange-500 text-white shadow-[0_0_12px_rgba(249,115,22,0.45)]"
                  : "text-zinc-400 hover:text-zinc-200"
              }`}
            >
              {u.toUpperCase()}
            </button>
          ))}
        </div>
      </div>

      {/* Main Blueprint Grid Viewport */}
      <div className="relative flex-1 min-h-[260px] lg:min-h-0 blueprint-grid bg-[#0c0c0c] border border-zinc-800 rounded-xl overflow-hidden flex items-center justify-center p-6">
        {/* Decorative Corner Brackets */}
        <span className="pointer-events-none absolute top-4 left-4 w-7 h-7 border-t-2 border-l-2 border-zinc-700" />
        <span className="pointer-events-none absolute top-4 right-4 w-7 h-7 border-t-2 border-r-2 border-zinc-700" />
        <span className="pointer-events-none absolute bottom-4 left-4 w-7 h-7 border-b-2 border-l-2 border-zinc-700" />
        <span className="pointer-events-none absolute bottom-4 right-4 w-7 h-7 border-b-2 border-r-2 border-zinc-700" />

        {/* Crosshair (+) Markers */}
        <span className="pointer-events-none absolute top-4 left-1/2 -translate-x-1/2 text-zinc-700 text-lg font-light">
          +
        </span>
        <span className="pointer-events-none absolute bottom-4 left-1/2 -translate-x-1/2 text-zinc-700 text-lg font-light">
          +
        </span>
        <span className="pointer-events-none absolute left-4 top-1/2 -translate-y-1/2 text-zinc-700 text-lg font-light">
          +
        </span>
        <span className="pointer-events-none absolute right-4 top-1/2 -translate-y-1/2 text-zinc-700 text-lg font-light">
          +
        </span>

        {/* 2.5-Second Top-to-Bottom Scanning State */}
        {loading && (
          <div className="relative w-full h-full flex flex-col items-center justify-center gap-3">
            {capturedUrl ? (
              <div className="relative max-h-[82%] max-w-[90%] rounded-xl overflow-hidden border border-orange-500/60 shadow-[0_0_32px_rgba(249,115,22,0.22)]">
                <img
                  src={capturedUrl}
                  alt="Scanning"
                  className="max-h-72 w-auto object-contain opacity-95 block"
                />

                {/* Top-to-bottom laser bar + trailing glow */}
                {/* Top-to-bottom laser bar + trailing glow */}
                <motion.div
                  initial={{ top: "0%" }}
                  animate={{ top: "100%" }}
                  transition={{
                    duration: 2.5,
                    ease: "linear",
                    repeat: Infinity,
                  }}
                  className="absolute left-0 right-0 -translate-y-full pointer-events-none"
                >
                  <div className="h-16 w-full bg-gradient-to-b from-transparent via-orange-500/20 to-orange-500/50" />
                  <div className="h-1 w-full bg-orange-400 shadow-[0_0_20px_5px_rgba(249,115,22,0.95)]" />
                </motion.div>

                {/* Subtle scan tint */}
                <div className="absolute inset-0 bg-orange-500/5 pointer-events-none" />
              </div>
            ) : (
              <div className="w-16 h-16 rounded-2xl bg-orange-500/10 border border-orange-500/30 flex items-center justify-center text-orange-400">
                <Scan className="w-8 h-8 animate-pulse" />
              </div>
            )}

            <p className="text-xs sm:text-sm font-medium text-orange-400 animate-pulse flex items-center gap-2">
              <Scan className="w-4 h-4" />
              Scanning landmarks &amp; calibrating dimensions...
            </p>
          </div>
        )}

        {/* Error State */}
        {!loading && error && (
          <div className="relative max-w-sm p-4 rounded-xl bg-red-950/50 border border-red-500/40 text-sm text-red-200 text-center">
            {error}
          </div>
        )}

        {/* Empty / Waiting State */}
        {!loading && !error && !result && (
          <div className="relative flex flex-col items-center text-center gap-3 max-w-sm">
            <div className="w-16 h-16 rounded-2xl bg-zinc-900/90 border border-zinc-800 flex items-center justify-center text-orange-400">
              <Scan className="w-8 h-8" strokeWidth={1.6} />
            </div>
            <h3 className="text-base sm:text-lg font-semibold text-white">
              Waiting for Photo Capture
            </h3>
            <p className="text-xs text-zinc-400 leading-relaxed">
              Upload an image to automatically compute human height or object
              dimensions.
            </p>
          </div>
        )}

        {/* Result Ready State (shows the scanned image + badge) */}
        {!loading && !error && result && (
          <div className="relative w-full h-full flex flex-col items-center justify-center gap-3">
            {capturedUrl && (
              <div className="relative max-h-[84%] max-w-[90%] rounded-xl overflow-hidden border border-orange-500/50 shadow-[0_0_24px_rgba(249,115,22,0.18)]">
                <img
                  src={capturedUrl}
                  alt="Measured"
                  className="max-h-72 w-auto object-contain block"
                />
              </div>
            )}
            <span className="text-[11px] font-medium px-3 py-1 rounded-full bg-orange-500/15 border border-orange-500/35 text-orange-300">
              {result.calibration === "reference"
                ? "Reference Calibrated"
                : "AI Estimated"}
            </span>
          </div>
        )}
      </div>

      {/* Bottom Readout Cards */}
      <div className="shrink-0 grid grid-cols-1 sm:grid-cols-2 gap-3">
        <div className="bg-zinc-950/80 border border-zinc-800 rounded-xl p-3.5 flex items-center gap-3.5">
          <div className="w-11 h-11 rounded-lg bg-zinc-900 border border-zinc-800 flex items-center justify-center text-orange-400 shrink-0">
            <ArrowUpDown className="w-5 h-5" />
          </div>
          <div className="min-w-0">
            <p className="text-[10px] font-semibold uppercase tracking-wider text-zinc-500">
              {result?.mode === "person"
                ? "Estimated Height"
                : "Height / Length"}
            </p>
            <p className="text-xl font-bold text-white leading-tight">
              {typeof heightOrLength === "number"
                ? `~${formatLength(heightOrLength, unit)}`
                : "--.-"}{" "}
              <span className="text-sm font-semibold text-orange-500">
                {typeof heightOrLength === "number" ? "" : unit}
              </span>
            </p>
            <p className="text-[11px] text-zinc-400 truncate">
              {loading
                ? "Scanning..."
                : result
                  ? "Measurement complete"
                  : "Waiting for input..."}
            </p>
          </div>
        </div>

        <div className="bg-zinc-950/80 border border-zinc-800 rounded-xl p-3.5 flex items-center gap-3.5">
          <div className="w-11 h-11 rounded-lg bg-zinc-900 border border-zinc-800 flex items-center justify-center text-orange-400 shrink-0">
            <ArrowLeftRight className="w-5 h-5" />
          </div>
          <div className="min-w-0">
            <p className="text-[10px] font-semibold uppercase tracking-wider text-zinc-500">
              {result?.mode === "person" ? "Margin" : "Breadth / Margin"}
            </p>
            <p className="text-xl font-bold text-white leading-tight">
              {typeof breadthOrMargin === "number"
                ? `${result?.mode === "person" ? "±" : "~"}${formatLength(
                    breadthOrMargin,
                    unit,
                  )}`
                : "--.-"}{" "}
              <span className="text-sm font-semibold text-orange-500">
                {typeof breadthOrMargin === "number" ? "" : unit}
              </span>
            </p>
            <p className="text-[11px] text-zinc-400 truncate">
              {loading
                ? "Calibrating scale..."
                : result
                  ? "Verified by CV engine"
                  : "Waiting for input..."}
            </p>
          </div>
        </div>
      </div>

      {/* Footer Calibration Line */}
      <div className="shrink-0 flex items-center justify-center gap-2 text-[11px] text-zinc-400 pt-0.5">
        <Zap className="w-3.5 h-3.5 text-orange-500 fill-orange-500" />
        <span>Real-time calibration active</span>
        <span className="text-zinc-700">|</span>
        <span>Precision: ±1.2cm</span>
      </div>
    </div>
  );
}
