"use client";

import { useCallback, useEffect, useRef, useState } from "react";
import { motion } from "motion/react";

const LOGO_PAUSE_MS = 750;
const TURN_DURATION = 1.5;
const MAX_PRELOAD_MS = 4500;

const PAPER_BG = "#eceae4";
// Gentle ease-in-out — a smooth, even fold, the way you'd calmly turn a newspaper page up.
const TURN_EASE: [number, number, number, number] = [0.45, 0.05, 0.2, 1];

const PAPER_TEXTURE = `url("data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='300' height='300'%3E%3Cfilter id='a'%3E%3CfeTurbulence type='fractalNoise' baseFrequency='0.9' numOctaves='4' stitchTiles='stitch'/%3E%3C/filter%3E%3Crect width='300' height='300' filter='url(%23a)' opacity='0.18'/%3E%3C/svg%3E")`;

function PeelOverlay({ onComplete, startOpen }: { onComplete: () => void; startOpen: boolean }) {
  const [turning, setTurning] = useState(false);
  const [gone, setGone] = useState(false);
  const onCompleteRef = useRef(onComplete);
  onCompleteRef.current = onComplete;

  const finish = useCallback(() => {
    setTurning(true);
    window.setTimeout(() => {
      setGone(true);
      onCompleteRef.current();
    }, TURN_DURATION * 1000 + 60);
  }, []);

  useEffect(() => {
    if (!startOpen) return;
    const t = window.setTimeout(finish, LOGO_PAUSE_MS);
    return () => window.clearTimeout(t);
  }, [startOpen, finish]);

  if (gone) return null;

  return (
    <div
      className="preloader-peel-scene fixed inset-0 z-[100] overflow-hidden"
      style={{ perspective: "2600px", perspectiveOrigin: "50% 42%" }}
      role="status"
      aria-label="Loading"
    >
      {/* Shadow the turning page casts onto the sheet beneath it — sweeps bottom→top as it lifts. */}
      <motion.div
        className="pointer-events-none absolute inset-0"
        style={{ transformOrigin: "center top" }}
        initial={{ opacity: 0 }}
        animate={turning ? { opacity: [0, 0.55, 0.35, 0] } : { opacity: 0 }}
        transition={{ duration: TURN_DURATION, ease: TURN_EASE, times: [0, 0.4, 0.7, 1] }}
        aria-hidden
      >
        <div
          className="absolute inset-0"
          style={{
            background:
              "linear-gradient(350deg, rgba(0,0,0,0) 0%, rgba(0,0,0,0.10) 35%, rgba(0,0,0,0.22) 60%, rgba(0,0,0,0.05) 85%, rgba(0,0,0,0) 100%)",
          }}
        />
      </motion.div>

      {/* The page itself, hinged on the top edge — folds upward like turning a broadsheet page. */}
      <motion.div
        className="preloader-peel-sheet absolute inset-0 flex items-center justify-center"
        style={{
          backgroundColor: PAPER_BG,
          backgroundImage: PAPER_TEXTURE,
          transformOrigin: "50% 0%",
          transformStyle: "preserve-3d",
          backfaceVisibility: "visible",
          willChange: "transform",
        }}
        initial={{ rotateX: 0, boxShadow: "0 0 0 rgba(0,0,0,0)" }}
        animate={
          turning
            ? {
                // Bottom edge lifts and folds smoothly up and over the top hinge.
                rotateX: 180,
                boxShadow: [
                  "0 0 0 rgba(0,0,0,0)",
                  "0 24px 55px rgba(0,0,0,0.18)",
                  "0 34px 75px rgba(0,0,0,0.20)",
                  "0 6px 20px rgba(0,0,0,0.04)",
                ],
              }
            : { rotateX: 0, boxShadow: "0 0 0 rgba(0,0,0,0)" }
        }
        transition={{
          rotateX: { duration: TURN_DURATION, ease: TURN_EASE },
          boxShadow: { duration: TURN_DURATION, ease: TURN_EASE, times: [0, 0.35, 0.6, 1] },
        }}
      >
        {/* Logo — hidden once the page rolls past horizontal so the blank back shows through. */}
        <img
          src="/YNDYGOlogo.svg"
          alt="YNDYGO"
          className="h-12 sm:h-16 md:h-20 w-auto relative z-10"
          style={{ backfaceVisibility: "hidden" }}
        />

        {/* Curved-paper lighting: bright near the top hinge, shading toward the lifting bottom edge. */}
        <motion.div
          className="pointer-events-none absolute inset-0"
          style={{
            background:
              "linear-gradient(170deg, rgba(255,255,255,0.14) 0%, rgba(255,255,255,0) 22%, rgba(0,0,0,0.05) 62%, rgba(0,0,0,0.20) 100%)",
          }}
          initial={{ opacity: 0 }}
          animate={turning ? { opacity: [0, 0.9, 1, 0.4] } : { opacity: 0 }}
          transition={{ duration: TURN_DURATION, ease: TURN_EASE, times: [0, 0.3, 0.55, 1] }}
          aria-hidden
        />
      </motion.div>
    </div>
  );
}

export function NewspaperPreloader({ children }: { children: React.ReactNode }) {
  const [phase, setPhase] = useState<"loading" | "done">("loading");
  const [startOpen, setStartOpen] = useState(false);

  const finish = useCallback(() => setPhase("done"), []);

  useEffect(() => {
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
      setPhase("done");
      return;
    }

    let cancelled = false;
    document.body.style.overflow = "hidden";

    const logo = new Image();
    logo.onload = logo.onerror = () => {
      if (!cancelled) setStartOpen(true);
    };
    logo.src = "/YNDYGOlogo.svg";

    const safety = window.setTimeout(() => {
      if (!cancelled) finish();
    }, MAX_PRELOAD_MS);

    return () => {
      cancelled = true;
      window.clearTimeout(safety);
      document.body.style.overflow = "";
    };
  }, [finish]);

  useEffect(() => {
    if (phase === "done") document.body.style.overflow = "";
  }, [phase]);

  return (
    <>
      <div aria-hidden={phase === "loading"}>{children}</div>
      {phase === "loading" && <PeelOverlay onComplete={finish} startOpen={startOpen} />}
    </>
  );
}
