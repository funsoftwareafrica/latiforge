"use client";

import { useEffect, useRef } from "react";

/* Reveal animé du monogramme LF (hailuo) : lecture automatique en boucle,
   muette. Si l'utilisateur préfère réduire les animations, la vidéo ne
   démarre pas — le poster (lockup statique) reste affiché à sa place. */
export function LogoReveal({ className }: { className?: string }) {
  const ref = useRef<HTMLVideoElement>(null);

  useEffect(() => {
    const video = ref.current;
    if (!video) return;
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    video.play().catch(() => {
      /* lecture auto refusée par le navigateur : on reste sur le poster */
    });
  }, []);

  return (
    <video
      ref={ref}
      className={className}
      src="/latiforge-reveal-logo.mp4"
      poster="/lockup.png"
      muted
      loop
      playsInline
      preload="metadata"
      aria-label="Animation du monogramme LF de Latiforge qui s'assemble pièce par pièce"
    />
  );
}
