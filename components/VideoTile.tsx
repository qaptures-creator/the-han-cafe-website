"use client";

import { useEffect, useRef, useState } from "react";
import { motion } from "framer-motion";
import { useReducedMotion } from "@/lib/useReducedMotion";

/**
 * Muted, looping reel in a gallery tile. It only loads and plays while on
 * screen (preload="none" + IntersectionObserver), so it costs nothing until
 * the visitor scrolls to it. Reduced-motion visitors get the poster and
 * native controls instead of autoplay.
 */
export function VideoTile({
  src,
  poster,
  label,
  className,
  delay = 0,
}: {
  src: string;
  poster: string;
  label: string;
  className: string;
  delay?: number;
}) {
  const reduced = useReducedMotion();
  const ref = useRef<HTMLVideoElement>(null);
  const [muted, setMuted] = useState(true);

  useEffect(() => {
    const video = ref.current;
    if (!video || reduced) return;
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          video.play().catch(() => {});
        } else {
          video.pause();
        }
      },
      { threshold: 0.25 },
    );
    observer.observe(video);
    return () => observer.disconnect();
  }, [reduced]);

  const toggleSound = () => {
    const video = ref.current;
    if (!video) return;
    video.muted = !muted;
    setMuted(!muted);
    if (video.paused) video.play().catch(() => {});
  };

  return (
    <motion.div
      initial={reduced ? { opacity: 1 } : { opacity: 0, clipPath: "inset(12% 0 12% 0)" }}
      whileInView={{ opacity: 1, clipPath: "inset(0% 0 0% 0)" }}
      viewport={{ once: true, margin: "-10% 0px" }}
      transition={{ duration: reduced ? 0 : 1.1, delay: reduced ? 0 : delay, ease: [0.16, 1, 0.3, 1] }}
      className={className}
    >
      <div className="relative h-full w-full overflow-hidden rounded-sm bg-ink">
        <video
          ref={ref}
          src={src}
          poster={poster}
          aria-label={label}
          muted
          loop
          playsInline
          preload="none"
          controls={reduced}
          className="h-full w-full object-cover"
        />

        {!reduced && (
          <button
            type="button"
            onClick={toggleSound}
            aria-pressed={!muted}
            aria-label={muted ? "Turn sound on" : "Turn sound off"}
            className="absolute bottom-3 right-3 flex h-10 w-10 items-center justify-center rounded-full bg-ink/55 text-cream backdrop-blur-sm transition-colors hover:bg-ink/75"
          >
            <svg viewBox="0 0 24 24" className="h-[18px] w-[18px]" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round" aria-hidden>
              <path d="M4 9v6h4l5 4V5L8 9H4z" fill="currentColor" stroke="none" />
              {muted ? (
                <path d="M17 9l5 6M22 9l-5 6" />
              ) : (
                <path d="M16.5 8.5a5 5 0 0 1 0 7M19 6a8.5 8.5 0 0 1 0 12" />
              )}
            </svg>
          </button>
        )}
      </div>
    </motion.div>
  );
}
