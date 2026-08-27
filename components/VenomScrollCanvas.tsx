"use client";

import { useEffect, useRef, useState } from "react";

export const FRAME_COUNT = 300;
const FRAME_PREFIX = "/venom_frames/ezgif-frame-";
const FRAME_EXT = ".jpg";

interface VenomScrollCanvasProps {
  onProgress?: (loaded: number, total: number) => void;
  onReady?: () => void;
  onError?: (err: Error) => void;
  showDebug?: boolean;
}

export default function VenomScrollCanvas({
  onProgress,
  onReady,
  onError,
  showDebug = false,
}: VenomScrollCanvasProps) {
  const canvasRef = useRef<HTMLCanvasElement | null>(null);
  const imagesRef = useRef<HTMLImageElement[]>([]);
  const currentFrameIndexRef = useRef<number>(0);
  const targetFrameIndexRef = useRef<number>(0);
  const animFrameIdRef = useRef<number | null>(null);
  const isLoadedRef = useRef<boolean>(false);

  const [debugInfo, setDebugInfo] = useState({
    loaded: 0,
    total: FRAME_COUNT,
    currentFrame: 1,
    scrollPct: 0,
  });

  useEffect(() => {
    let isMounted = true;
    let loadedCount = 0;
    const images: HTMLImageElement[] = new Array(FRAME_COUNT);

    const updateProgress = () => {
      if (!isMounted) return;
      if (onProgress) {
        onProgress(loadedCount, FRAME_COUNT);
      }
      if (showDebug) {
        setDebugInfo((prev) => ({ ...prev, loaded: loadedCount }));
      }
    };

    const renderCanvas = (index: number) => {
      const canvas = canvasRef.current;
      if (!canvas) return;
      const ctx = canvas.getContext("2d");
      if (!ctx) return;

      const img = imagesRef.current[index];
      if (!img || (!img.complete && !isLoadedRef.current)) return;

      const dpr = typeof window !== "undefined" ? window.devicePixelRatio || 1 : 1;
      const width = window.innerWidth;
      const height = window.innerHeight;

      if (canvas.width !== width * dpr || canvas.height !== height * dpr) {
        canvas.width = width * dpr;
        canvas.height = height * dpr;
      }

      ctx.save();
      ctx.scale(dpr, dpr);
      ctx.clearRect(0, 0, width, height);

      const imgWidth = img.naturalWidth || img.width || width;
      const imgHeight = img.naturalHeight || img.height || height;
      const imgRatio = imgWidth / imgHeight;
      const canvasRatio = width / height;

      let drawW: number, drawH: number, drawX: number, drawY: number;

      if (canvasRatio > imgRatio) {
        drawW = width + 2;
        drawH = (width / imgRatio) + 2;
        drawX = -1;
        drawY = ((height - (width / imgRatio)) / 2) - 1;
      } else {
        drawH = height + 2;
        drawW = (height * imgRatio) + 2;
        drawX = ((width - (height * imgRatio)) / 2) - 1;
        drawY = -1;
      }

      ctx.drawImage(img, drawX, drawY, drawW, drawH);
      ctx.restore();
    };

    const tick = () => {
      if (currentFrameIndexRef.current !== targetFrameIndexRef.current) {
        currentFrameIndexRef.current = targetFrameIndexRef.current;
        renderCanvas(currentFrameIndexRef.current);

        if (showDebug && isMounted) {
          setDebugInfo((prev) => ({
            ...prev,
            currentFrame: currentFrameIndexRef.current + 1,
          }));
        }
      }
      animFrameIdRef.current = requestAnimationFrame(tick);
    };

    const handleScroll = () => {
      if (typeof window === "undefined") return;
      const maxScroll = Math.max(
        1,
        document.documentElement.scrollHeight - window.innerHeight
      );
      const scrollY = window.scrollY || window.pageYOffset || 0;
      const progress = Math.min(1, Math.max(0, scrollY / maxScroll));

      const frameIdx = Math.min(
        FRAME_COUNT - 1,
        Math.max(0, Math.floor(progress * (FRAME_COUNT - 1)))
      );

      targetFrameIndexRef.current = frameIdx;

      if (showDebug && isMounted) {
        setDebugInfo((prev) => ({
          ...prev,
          scrollPct: Math.round(progress * 100),
        }));
      }
    };

    // Preload & Decode 300 Frames
    for (let i = 0; i < FRAME_COUNT; i++) {
      const frameNum = String(i + 1).padStart(3, "0");
      const img = new Image();
      img.src = `${FRAME_PREFIX}${frameNum}${FRAME_EXT}`;

      const onFrameLoaded = () => {
        loadedCount++;
        updateProgress();

        if (loadedCount === 1) {
          // Render first frame immediately to guarantee no blank canvas
          renderCanvas(0);
        }

        if (loadedCount === FRAME_COUNT) {
          isLoadedRef.current = true;
          // Initial canvas render of frame 001
          renderCanvas(0);
          if (onReady && isMounted) {
            onReady();
          }
        }
      };

      if (img.decode) {
        img
          .decode()
          .then(() => {
            onFrameLoaded();
          })
          .catch(() => {
            // Fallback if decode promise rejects
            if (img.complete) {
              onFrameLoaded();
            } else {
              img.onload = onFrameLoaded;
              img.onerror = () => {
                loadedCount++;
                updateProgress();
              };
            }
          });
      } else {
        img.onload = onFrameLoaded;
        img.onerror = () => {
          loadedCount++;
          updateProgress();
        };
      }

      images[i] = img;
    }

    imagesRef.current = images;

    // Check prefers-reduced-motion
    const prefersReducedMotion =
      typeof window !== "undefined" &&
      window.matchMedia("(prefers-reduced-motion: reduce)").matches;

    if (!prefersReducedMotion) {
      window.addEventListener("scroll", handleScroll, { passive: true });
      window.addEventListener("resize", handleScroll, { passive: true });
      animFrameIdRef.current = requestAnimationFrame(tick);
    } else {
      renderCanvas(0);
    }

    handleScroll();

    return () => {
      isMounted = false;
      if (animFrameIdRef.current) {
        cancelAnimationFrame(animFrameIdRef.current);
      }
      if (typeof window !== "undefined") {
        window.removeEventListener("scroll", handleScroll);
        window.removeEventListener("resize", handleScroll);
      }
    };
  }, [onProgress, onReady, onError, showDebug]);

  return (
    <>
      {/* Venom Fixed Background Canvas Stage */}
      <div className="fixed inset-0 z-0 pointer-events-none overflow-hidden bg-obsidian">
        <canvas
          ref={canvasRef}
          className="w-full h-full block object-cover opacity-100"
        />
        {/* Subtle Dark Vignette & Readability Gradient Overlay */}
        <div className="absolute inset-0 bg-gradient-to-b from-transparent via-obsidian/15 to-obsidian/75 pointer-events-none" />
      </div>

      {/* Development Debug HUD */}
      {showDebug && (
        <div className="fixed bottom-4 left-4 z-50 p-3 rounded-xl bg-card-dark/95 border border-venom-cyan font-mono text-[10px] text-symbiote-white space-y-1 shadow-2xl pointer-events-none">
          <div className="text-venom-cyan font-bold">// VENOM CANVAS DEBUG</div>
          <div>
            LOADED: {debugInfo.loaded} / {debugInfo.total}
          </div>
          <div>FRAME: {debugInfo.currentFrame} / 300</div>
          <div>SCROLL: {debugInfo.scrollPct}%</div>
        </div>
      )}
    </>
  );
}
