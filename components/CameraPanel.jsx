"use client";

import { useState, useRef } from "react";
import { motion } from "motion/react";
import {
  User,
  Box,
  Upload,
  Camera,
  RefreshCw,
  Loader2,
  Sun,
  Ruler,
  CreditCard,
  FileText,
} from "lucide-react";

export default function CameraPanel({
  sourceTab,
  mode,
  setMode,
  refType,
  setRefType,
  cameraActive,
  facingMode,
  loading,
  onSwitchCamera,
  capturedUrl,
  isLevel,
  tiltDeg,
  videoRef,
  canvasRef,
  onStartCamera,
  onStopCamera,
  onCapture,
  onUpload,
  onRetry,
}) {
  const [spinCount, setSpinCount] = useState(0);
  const [isDragging, setIsDragging] = useState(false);
  const fileInputRef = useRef(null);

  const handleFlip = () => {
    setSpinCount((c) => c + 1);
    onSwitchCamera();
  };

  const handleDrop = (e) => {
    e.preventDefault();
    setIsDragging(false);
    const file = e.dataTransfer.files?.[0];
    if (file && file.type.startsWith("image/")) {
      onUpload({ target: { files: [file] } });
    }
  };

  return (
    <div className="bg-zinc-900/80 border border-zinc-800 rounded-2xl p-5 flex flex-col h-full min-h-0 gap-4 shadow-xl overflow-hidden">
      {/* Header */}
      <div className="shrink-0 flex items-center justify-between gap-3 pb-3 border-b border-zinc-800">
        <h2 className="text-base sm:text-lg font-semibold text-white">
          Measurement Setup
        </h2>
        <span className="text-[11px] font-medium px-3 py-1 rounded-full bg-zinc-950 border border-zinc-700/80 text-zinc-300 tracking-wide">
          MODE {mode === "person" ? "01 / 02" : "02 / 02"}
        </span>
      </div>

      {/* Interactive Mode Selector */}
      <div className="shrink-0 space-y-2.5">
        <p className="text-xs font-medium text-zinc-300">
          Interactive Mode Selector
        </p>
        <div className="grid grid-cols-2 gap-3">
          <button
            type="button"
            onClick={() => setMode("person")}
            className={`rounded-xl p-3.5 text-center border transition-all cursor-pointer flex flex-col items-center gap-1.5 ${
              mode === "person"
                ? "bg-orange-500/15 border-orange-500/70 shadow-[0_0_20px_rgba(249,115,22,0.18)]"
                : "bg-zinc-950/70 border-zinc-800 hover:border-zinc-700"
            }`}
          >
            <User
              className={`w-6 h-6 ${
                mode === "person" ? "text-orange-500" : "text-zinc-400"
              }`}
              strokeWidth={1.9}
            />
            <span className="text-sm font-semibold text-white">
              Human Height
            </span>
            <span className="text-[11px] text-zinc-400">
              Head-to-toe calculation
            </span>
          </button>

          <button
            type="button"
            onClick={() => setMode("object")}
            className={`rounded-xl p-3.5 text-center border transition-all cursor-pointer flex flex-col items-center gap-1.5 ${
              mode === "object"
                ? "bg-orange-500/15 border-orange-500/70 shadow-[0_0_20px_rgba(249,115,22,0.18)]"
                : "bg-zinc-950/70 border-zinc-800 hover:border-zinc-700"
            }`}
          >
            <Box
              className={`w-6 h-6 ${
                mode === "object" ? "text-orange-500" : "text-zinc-400"
              }`}
              strokeWidth={1.9}
            />
            <span className="text-sm font-semibold text-white">
              Object (L × B)
            </span>
            <span className="text-[11px] text-zinc-400">
              Length, breadth &amp; volume
            </span>
          </button>
        </div>
      </div>

      {/* Upload Area & Guidelines */}
      <div className="flex-1 min-h-0 flex flex-col gap-2">
        <div className="shrink-0 flex items-center justify-between gap-2">
          <p className="text-xs font-medium text-zinc-300">
            {sourceTab === "camera"
              ? "Live Camera & Guidelines"
              : "Upload Area & Guidelines"}
          </p>

          {/* Compact Reference Toggle */}
          <div className="flex items-center gap-1 bg-zinc-950/70 border border-zinc-800 rounded-lg p-0.5">
            <button
              type="button"
              onClick={() => setRefType("card")}
              className={`px-2 py-0.5 rounded-md text-[10px] font-medium flex items-center gap-1 transition cursor-pointer ${
                refType === "card"
                  ? "bg-orange-500/20 text-orange-300 border border-orange-500/50"
                  : "text-zinc-400 hover:text-zinc-200 border border-transparent"
              }`}
            >
              <CreditCard className="w-3 h-3" />
              ATM Card
            </button>
            <button
              type="button"
              onClick={() => setRefType("a4")}
              className={`px-2 py-0.5 rounded-md text-[10px] font-medium flex items-center gap-1 transition cursor-pointer ${
                refType === "a4"
                  ? "bg-orange-500/20 text-orange-300 border border-orange-500/50"
                  : "text-zinc-400 hover:text-zinc-200 border border-transparent"
              }`}
            >
              <FileText className="w-3 h-3" />
              A4 Paper
            </button>
          </div>
        </div>

        <div
          onDragOver={(e) => {
            e.preventDefault();
            if (sourceTab === "upload") setIsDragging(true);
          }}
          onDragLeave={() => setIsDragging(false)}
          onDrop={handleDrop}
          className={`relative flex-1 min-h-0 rounded-xl border p-3 flex flex-col justify-between gap-3 overflow-hidden transition-colors ${
            isDragging
              ? "bg-orange-500/10 border-orange-500"
              : "bg-zinc-950/70 border-zinc-800"
          }`}
        >
          <canvas ref={canvasRef} className="hidden" />

          {/* Corner Bracket Accents */}
          <span className="pointer-events-none absolute top-3 left-3 w-4 h-4 border-t-2 border-l-2 border-orange-500/70 rounded-tl-sm" />
          <span className="pointer-events-none absolute top-3 right-3 w-4 h-4 border-t-2 border-r-2 border-orange-500/70 rounded-tr-sm" />
          <span className="pointer-events-none absolute bottom-12 left-3 w-4 h-4 border-b-2 border-l-2 border-orange-500/70 rounded-bl-sm" />
          <span className="pointer-events-none absolute bottom-12 right-3 w-4 h-4 border-b-2 border-r-2 border-orange-500/70 rounded-br-sm" />

          {/* Inner Viewport */}
          <div className="relative flex-1 min-h-0 py-4 px-4 rounded-lg border border-dashed border-zinc-700/80 bg-[#0c0c0c]/90 flex items-center justify-center overflow-hidden">
            {cameraActive && (
              <>
                <video
                  ref={videoRef}
                  autoPlay
                  playsInline
                  muted
                  className={`w-full h-full object-contain ${
                    facingMode === "user" ? "-scale-x-100" : ""
                  }`}
                />

                {/* Tilt Leveler Pill */}
                <div
                  className={`absolute top-3 left-1/2 -translate-x-1/2 px-3 py-1 rounded-full text-[11px] font-medium backdrop-blur border whitespace-nowrap ${
                    isLevel
                      ? "bg-orange-500/20 border-orange-400/70 text-orange-200"
                      : "bg-amber-500/20 border-amber-400/60 text-amber-200"
                  }`}
                >
                  {isLevel
                    ? "Level ✓ Hold steady"
                    : `Tilt: ${tiltDeg}° (hold upright)`}
                </div>

                {/* Switch Camera Button */}
                <motion.button
                  type="button"
                  onClick={handleFlip}
                  whileHover={{ scale: 1.05 }}
                  whileTap={{ scale: 0.94 }}
                  transition={{ type: "spring", stiffness: 400, damping: 22 }}
                  title="Switch Camera"
                  className="group absolute bottom-3 right-3 px-3 py-1.5 rounded-full bg-zinc-950/80 hover:bg-zinc-900 border border-zinc-700 hover:border-orange-500/60 text-xs font-medium text-zinc-100 backdrop-blur-md flex items-center gap-1.5 cursor-pointer"
                >
                  <motion.span
                    animate={{ rotate: spinCount * 180 }}
                    transition={{ type: "spring", stiffness: 260, damping: 20 }}
                    className="text-orange-400"
                  >
                    <RefreshCw className="w-3.5 h-3.5" strokeWidth={2.4} />
                  </motion.span>
                  {facingMode === "user" ? "Rear" : "Selfie"}
                </motion.button>
              </>
            )}

            {!cameraActive && capturedUrl && (
              <div className="relative w-full h-full flex items-center justify-center bg-black/50">
                <img
                  src={capturedUrl}
                  alt="Captured"
                  className="max-h-full w-auto object-contain"
                />
                {loading && (
                  <div className="absolute inset-0 bg-orange-500/5 pointer-events-none">
                    <div className="animate-scan absolute left-0 right-0 h-0.5 bg-gradient-to-r from-transparent via-orange-500 to-transparent shadow-[0_0_16px_4px_rgba(249,115,22,0.65)]" />
                  </div>
                )}
              </div>
            )}

            {!cameraActive && !capturedUrl && (
              <div className="relative flex flex-col items-center justify-center text-center px-4 gap-3 select-none">
                {/* Subtle Dashed Human Silhouette in Person Mode */}
                {mode === "person" && sourceTab === "upload" && (
                  <svg
                    viewBox="0 0 120 180"
                    className="absolute inset-0 m-auto h-[78%] opacity-20 pointer-events-none"
                    fill="none"
                    stroke="#a1a1aa"
                    strokeWidth="1.5"
                    strokeDasharray="4 4"
                  >
                    <circle cx="60" cy="24" r="14" />
                    <path d="M40 48c0-6 8-10 20-10s20 4 20 10l8 36c1 5-4 8-8 5l-6-16v40l6 56h-12l-8-46-8 46H40l6-56V73l-6 16c-4 3-9 0-8-5l8-36z" />
                  </svg>
                )}

                {sourceTab === "camera" ? (
                  <div className="relative w-12 h-12 rounded-xl bg-orange-500/10 border border-orange-500/30 flex items-center justify-center text-orange-400">
                    <Camera className="w-6 h-6" />
                  </div>
                ) : (
                  <motion.button
                    type="button"
                    disabled={loading}
                    onClick={() => fileInputRef.current?.click()}
                    whileHover={loading ? {} : { scale: 1.08 }}
                    whileTap={loading ? {} : { scale: 0.92 }}
                    className="relative w-12 h-12 rounded-xl bg-orange-500/10 hover:bg-orange-500/20 border border-orange-500/30 hover:border-orange-500/60 flex items-center justify-center text-orange-400 shadow-[0_0_20px_rgba(249,115,22,0.12)] cursor-pointer transition-colors"
                    title="Upload Photo"
                  >
                    <Upload className="w-5 h-5" />
                  </motion.button>
                )}

                <div className="relative space-y-0.5">
                  <h3 className="text-sm font-semibold text-white">
                    {sourceTab === "camera"
                      ? "Ready to Capture"
                      : "Ready to Upload Photo"}
                  </h3>
                  <p className="text-[11px] text-zinc-400">
                    {sourceTab === "camera"
                      ? "Start camera to capture & measure"
                      : "Drag & drop or browse from your device"}
                  </p>
                </div>
              </div>
            )}
          </div>

          {/* 3 Guideline Pills */}
          <div className="shrink-0 flex flex-wrap items-center justify-center gap-2 text-[10px] text-zinc-300">
            <span className="px-2.5 py-1 rounded-full bg-zinc-900 border border-zinc-800 flex items-center gap-1">
              <Sun className="w-3 h-3 text-orange-400" />
              Clear Lighting
            </span>
            <span className="px-2.5 py-1 rounded-full bg-zinc-900 border border-zinc-800 flex items-center gap-1">
              <User className="w-3 h-3 text-orange-400" />
              {mode === "person"
                ? "Standing Upright"
                : `Keep ${refType === "card" ? "Card" : "A4"} Flat`}
            </span>
            <span className="px-2.5 py-1 rounded-full bg-zinc-900 border border-zinc-800 flex items-center gap-1">
              <Ruler className="w-3 h-3 text-orange-400" />
              {mode === "person" ? "Full Body Frame" : "Flat Surface"}
            </span>
          </div>
        </div>
      </div>

      {/* Bottom Action Buttons */}
      <div className="shrink-0 flex flex-col sm:flex-row gap-2.5">
        {sourceTab === "camera" ? (
          cameraActive ? (
            <>
              <motion.button
                whileHover={{ scale: 1.015 }}
                whileTap={{ scale: 0.97 }}
                onClick={onCapture}
                className="flex-1 py-2.5 rounded-xl bg-orange-500 hover:bg-orange-400 text-white text-sm font-semibold shadow-lg shadow-orange-500/25 cursor-pointer"
              >
                Capture &amp; Measure
              </motion.button>
              <motion.button
                whileHover={{ scale: 1.015 }}
                whileTap={{ scale: 0.97 }}
                onClick={onStopCamera}
                className="flex-1 sm:flex-none sm:px-5 py-2.5 rounded-xl bg-red-950/40 hover:bg-red-900/50 border border-red-500/40 text-red-400 text-sm font-medium cursor-pointer"
              >
                ■ Stop
              </motion.button>
            </>
          ) : (
            <motion.button
              whileHover={{ scale: 1.015 }}
              whileTap={{ scale: 0.97 }}
              onClick={onStartCamera}
              className="w-full py-2.5 rounded-xl bg-orange-500 hover:bg-orange-400 text-white text-sm font-semibold shadow-lg shadow-orange-500/25 cursor-pointer"
            >
              ● Start Camera
            </motion.button>
          )
        ) : (
          <>
            <input
              ref={fileInputRef}
              type="file"
              accept="image/*"
              disabled={loading}
              onChange={onUpload}
              className="hidden"
            />
            {capturedUrl ? (
              <>
                <motion.button
                  type="button"
                  disabled={loading}
                  onClick={onRetry}
                  whileHover={loading ? {} : { scale: 1.015 }}
                  whileTap={loading ? {} : { scale: 0.97 }}
                  className={`flex-1 flex items-center justify-center gap-2 py-2.5 rounded-xl text-sm font-semibold transition shadow-lg ${
                    loading
                      ? "bg-orange-500/60 text-white/80 cursor-not-allowed shadow-none"
                      : "bg-orange-500 hover:bg-orange-400 text-white cursor-pointer shadow-orange-500/25"
                  }`}
                >
                  {loading ? (
                    <>
                      <Loader2 className="w-4 h-4 animate-spin" />
                      Scanning Image...
                    </>
                  ) : (
                    <>
                      <RefreshCw className="w-4 h-4" />
                      Retry / Measure Again
                    </>
                  )}
                </motion.button>

                <motion.button
                  type="button"
                  disabled={loading}
                  onClick={() => fileInputRef.current?.click()}
                  whileHover={loading ? {} : { scale: 1.015 }}
                  whileTap={loading ? {} : { scale: 0.97 }}
                  className="flex-1 sm:flex-none sm:px-5 flex items-center justify-center gap-2 py-2.5 rounded-xl bg-zinc-800 hover:bg-zinc-700 border border-zinc-700 text-zinc-100 text-sm font-medium cursor-pointer disabled:opacity-50"
                >
                  <Upload className="w-4 h-4" />
                  New Photo
                </motion.button>
              </>
            ) : (
              <motion.button
                type="button"
                disabled={loading}
                onClick={() => fileInputRef.current?.click()}
                whileHover={loading ? {} : { scale: 1.015 }}
                whileTap={loading ? {} : { scale: 0.97 }}
                className={`w-full flex items-center justify-center gap-2 py-3 rounded-xl text-sm font-semibold select-none transition ${
                  loading
                    ? "bg-orange-500/60 text-white/80 cursor-not-allowed"
                    : "bg-orange-500 hover:bg-orange-400 active:bg-orange-600 text-white cursor-pointer shadow-lg shadow-orange-500/25"
                }`}
              >
                {loading ? (
                  <>
                    <Loader2 className="w-4 h-4 animate-spin" />
                    Scanning Image...
                  </>
                ) : (
                  <>
                    <Upload className="w-4 h-4" />
                    Upload Photo to Measure
                  </>
                )}
              </motion.button>
            )}
          </>
        )}
      </div>
    </div>
  );
}
