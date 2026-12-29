"use client";

import { useEffect, useRef, useState } from "react";
import Header from "../components/Header";
import CameraPanel from "../components/CameraPanel";
import ResultsPanel from "../components/ResultsPanel";
import { analyzeMeasurement } from "../lib/api";

export default function AutoMeasurePage() {
  const videoRef = useRef(null);
  const streamRef = useRef(null);
  const canvasRef = useRef(null);
  const lastBlobRef = useRef(null);

  const [sourceTab, setSourceTab] = useState("upload");
  const [mode, setMode] = useState("person");
  const [refType, setRefType] = useState("card");
  const [unit, setUnit] = useState("cm");
  const [cameraActive, setCameraActive] = useState(false);
  const [facingMode, setFacingMode] = useState("user");
  const [capturedUrl, setCapturedUrl] = useState(null);
  const [loading, setLoading] = useState(false);
  const [result, setResult] = useState(null);
  const [error, setError] = useState("");
  const [tiltDeg, setTiltDeg] = useState(0);

  useEffect(() => {
    const handleOrientation = (e) => {
      if (typeof e.beta === "number") {
        setTiltDeg(Math.round(e.beta - 90));
      }
    };
    window.addEventListener("deviceorientation", handleOrientation);
    return () =>
      window.removeEventListener("deviceorientation", handleOrientation);
  }, []);

  const isLevel = Math.abs(tiltDeg) <= 6;

  const stopCamera = () => {
    if (streamRef.current) {
      streamRef.current.getTracks().forEach((t) => t.stop());
      streamRef.current = null;
    }
    if (videoRef.current) {
      videoRef.current.srcObject = null;
    }
    setCameraActive(false);
  };

  const startCamera = async (desiredFacing = facingMode) => {
    setError("");
    setResult(null);
    setCapturedUrl(null);
    setSourceTab("camera");

    if (streamRef.current) {
      streamRef.current.getTracks().forEach((t) => t.stop());
      streamRef.current = null;
    }

    try {
      const stream = await navigator.mediaDevices.getUserMedia({
        video: {
          facingMode: desiredFacing,
          width: { ideal: 1280 },
          height: { ideal: 720 },
        },
        audio: false,
      });
      streamRef.current = stream;
      setFacingMode(desiredFacing);
      setCameraActive(true);

      // Attach immediately if the <video> element is already mounted
      if (videoRef.current) {
        videoRef.current.srcObject = stream;
        await videoRef.current.play().catch(() => {});
      }
    } catch {
      setError(
        "Camera access denied or selected camera unavailable. Try switching camera or upload a photo.",
      );
    }
  };

  const handleSwitchCamera = () => {
    const nextFacing = facingMode === "user" ? "environment" : "user";
    startCamera(nextFacing);
  };

  useEffect(() => {
    if (cameraActive && videoRef.current && streamRef.current) {
      videoRef.current.srcObject = streamRef.current;
      videoRef.current.play().catch(() => {});
    }
  }, [cameraActive, facingMode]);

  const analyzeBlob = async (blob) => {
    if (!blob) return;
    lastBlobRef.current = blob;
    setLoading(true);
    setError("");
    setResult(null);

    // Guarantee a minimum 2.5-second laser scan animation
    const minScanTime = new Promise((resolve) => setTimeout(resolve, 2500));

    try {
      const [data] = await Promise.all([
        analyzeMeasurement(blob, mode, refType),
        minScanTime,
      ]);
      if (data.error) setError(data.error);
      else setResult(data);
    } catch {
      await minScanTime;
      setError(
        "Could not reach backend API. Make sure the server is running and reachable.",
      );
    } finally {
      setLoading(false);
    }
  };

  const handleRetry = () => {
    if (lastBlobRef.current) {
      analyzeBlob(lastBlobRef.current);
    }
  };

  const capturePhoto = () => {
    const video = videoRef.current;
    const canvas = canvasRef.current;
    if (!video || !canvas) return;

    canvas.width = video.videoWidth;
    canvas.height = video.videoHeight;
    const ctx = canvas.getContext("2d");

    if (facingMode === "user") {
      ctx.translate(canvas.width, 0);
      ctx.scale(-1, 1);
    }
    ctx.drawImage(video, 0, 0);

    canvas.toBlob(
      (blob) => {
        if (!blob) return;
        setCapturedUrl(URL.createObjectURL(blob));
        stopCamera();
        analyzeBlob(blob);
      },
      "image/jpeg",
      0.92,
    );
  };

  const handleUpload = (e) => {
    const file = e.target.files?.[0];
    if (!file) return;
    stopCamera();
    setSourceTab("upload");
    setCapturedUrl(URL.createObjectURL(file));
    analyzeBlob(file);
  };

  return (
    <main className="min-h-screen lg:h-screen lg:overflow-hidden bg-[#0c0c0c] text-zinc-100 px-4 py-3 md:px-6 flex flex-col">
      <div className="max-w-6xl w-full mx-auto flex-1 min-h-0 flex flex-col gap-3">
        <Header
          sourceTab={sourceTab}
          onSelectUpload={() => {
            stopCamera();
            setSourceTab("upload");
          }}
          onSelectCamera={() => {
            setSourceTab("camera");
            if (!cameraActive) startCamera(facingMode);
          }}
        />

        <section className="flex-1 min-h-0 grid grid-cols-1 lg:grid-cols-2 gap-4 items-stretch">
          <CameraPanel
            sourceTab={sourceTab}
            mode={mode}
            setMode={setMode}
            refType={refType}
            setRefType={setRefType}
            loading={loading}
            cameraActive={cameraActive}
            facingMode={facingMode}
            onSwitchCamera={handleSwitchCamera}
            capturedUrl={capturedUrl}
            isLevel={isLevel}
            tiltDeg={tiltDeg}
            videoRef={videoRef}
            canvasRef={canvasRef}
            onStartCamera={() => startCamera(facingMode)}
            onStopCamera={stopCamera}
            onCapture={capturePhoto}
            onUpload={handleUpload}
            onRetry={handleRetry}
          />

          <ResultsPanel
            unit={unit}
            setUnit={setUnit}
            loading={loading}
            error={error}
            result={result}
            capturedUrl={capturedUrl}
          />
        </section>
      </div>

      <footer className="shrink-0 w-full max-w-6xl mx-auto border-t border-zinc-800/80 pt-3 mt-4 text-center">
        <p className="text-xs text-zinc-500">
          © 2026 Md Nawazish Alam. All rights reserved.
        </p>
      </footer>
    </main>
  );
}
