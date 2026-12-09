"use client";

// Recordings play where they sit: muted, looping, no player chrome. Browsers
// only autoplay muted media, so the element carries `muted`; anything
// off-screen or under a reduced-motion preference is paused instead of playing
// unseen.

import { useEffect, useRef } from "react";

export function CaseStudyVideo({
  src,
  poster,
  alt,
  width,
  height,
}: {
  src: string;
  poster: string;
  alt: string;
  width: number;
  height: number;
}) {
  const ref = useRef<HTMLVideoElement>(null);

  useEffect(() => {
    const video = ref.current;
    if (!video) {
      return;
    }

    const motion = window.matchMedia("(prefers-reduced-motion: reduce)");
    let visible = false;

    const play = () => {
      if (!visible || motion.matches) {
        return;
      }

      void video.play().catch(() => {
        // A blocked play() leaves the poster frame in place.
      });
    };

    const observer = new IntersectionObserver(
      (entries) => {
        visible = entries[0]?.isIntersecting ?? false;

        if (visible) {
          play();
        } else {
          video.pause();
        }
      },
      { rootMargin: "200px 0px" },
    );

    const onMotionChange = () => {
      if (motion.matches) {
        video.pause();
      } else {
        play();
      }
    };

    observer.observe(video);
    motion.addEventListener("change", onMotionChange);

    return () => {
      observer.disconnect();
      motion.removeEventListener("change", onMotionChange);
    };
  }, []);

  return (
    <video
      ref={ref}
      src={src}
      poster={poster}
      muted
      loop
      playsInline
      preload="metadata"
      aria-label={alt}
      style={{ aspectRatio: `${width} / ${height}` }}
    />
  );
}