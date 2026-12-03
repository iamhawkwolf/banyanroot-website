"use client";

import { useEffect, useRef, useState } from "react";
import { Pause, Play } from "lucide-react";
import { BrowserFrame } from "./browser-frame";
import { DEMO_SEQUENCE } from "@/config/content";
import { prefersReducedMotion } from "@/lib/lenis-store";

const SECONDS = 5;

/**
 * Sequenced real screenshots that crossfade. Starts only when seen, has a pause button,
 * and never auto-advances under reduced motion.
 */
export function DemoSequence() {
  const [index, setIndex] = useState(0);
  const [playing, setPlaying] = useState(false);
  const [visible, setVisible] = useState(false);
  const [calm, setCalm] = useState(false);
  const ref = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const reduced = prefersReducedMotion();
    const t = window.setTimeout(() => {
      setCalm(reduced);
      setPlaying(!reduced);
    }, 0);
    const el = ref.current;
    if (!el) return () => window.clearTimeout(t);
    const io = new IntersectionObserver(([e]) => setVisible(e.isIntersecting), { threshold: 0.35 });
    io.observe(el);
    return () => {
      window.clearTimeout(t);
      io.disconnect();
    };
  }, []);

  const running = playing && visible && !calm;

  useEffect(() => {
    if (!running) return;
    const id = window.setTimeout(() => setIndex((i) => (i + 1) % DEMO_SEQUENCE.length), SECONDS * 1000);
    return () => window.clearTimeout(id);
  }, [running, index]);

  return (
    <div ref={ref}>
      <div className="relative aspect-[100/72] w-full">
        {DEMO_SEQUENCE.map((s, i) => (
          <div
            key={s.label}
            className="absolute inset-0 transition-[opacity,transform] duration-700 ease-[var(--ease)]"
            style={{ opacity: i === index ? 1 : 0, transform: i === index ? "none" : "scale(0.985)" }}
            aria-hidden={i !== index}
          >
            <BrowserFrame shot={s.shot} sizes="(min-width: 1024px) 640px, 100vw" />
          </div>
        ))}
      </div>

      <div className="mt-5 flex items-center gap-3">
        <div className="flex flex-1 flex-wrap gap-2" role="group" aria-label="Choose a screen">
          {DEMO_SEQUENCE.map((s, i) => (
            <button
              key={s.label}
              type="button"
              onClick={() => {
                setIndex(i);
                setPlaying(false);
              }}
              aria-pressed={i === index}
              className={`relative min-h-11 overflow-hidden rounded-full border px-4 text-sm font-medium transition-colors ${
                i === index
                  ? "border-blue-light bg-white/10 text-white"
                  : "border-white/20 text-white/75 hover:border-white/40 hover:text-white"
              }`}
            >
              {s.label}
              {i === index && running && (
                <span
                  key={index}
                  aria-hidden="true"
                  className="absolute inset-x-0 bottom-0 h-[3px] origin-left bg-blue"
                  style={{ animation: `grow-x ${SECONDS}s linear forwards` }}
                />
              )}
            </button>
          ))}
        </div>
        {!calm && (
          <button
            type="button"
            onClick={() => setPlaying((p) => !p)}
            className="inline-flex h-11 w-11 flex-none items-center justify-center rounded-full border border-white/20 text-white hover:border-white/40"
            aria-label={playing ? "Pause the slideshow" : "Play the slideshow"}
          >
            {playing ? <Pause size={16} aria-hidden="true" /> : <Play size={16} aria-hidden="true" />}
          </button>
        )}
      </div>
      <style>{`@keyframes grow-x{from{transform:scaleX(0)}to{transform:scaleX(1)}}`}</style>
    </div>
  );
}
