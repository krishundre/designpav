"use client";

import { useEffect, useState } from "react";
import dynamic from "next/dynamic";
import { useReducedMotion } from "framer-motion";

/* WebGL particles are decoration: load ogl in its own chunk, client-only. */
const Particles = dynamic(() => import("./Particles"), { ssr: false });

/* Fewer particles on low-power devices. */
function particleBudget(): number {
  const cores = navigator.hardwareConcurrency ?? 8;
  const lowPower = cores <= 4 || window.matchMedia("(max-width: 640px)").matches;
  return lowPower ? 90 : 200;
}

export default function Background() {
  const shouldReduce = useReducedMotion() ?? false;
  const [particleCount, setParticleCount] = useState(0);

  /* Start the particles once the browser is idle, so they never compete
     with the first paint or hydration. */
  useEffect(() => {
    const start = () => setParticleCount(particleBudget());
    if ("requestIdleCallback" in window) {
      const id = window.requestIdleCallback(start, { timeout: 2000 });
      return () => window.cancelIdleCallback(id);
    }
    const id = setTimeout(start, 300);
    return () => clearTimeout(id);
  }, []);

  return (
    <div
      aria-hidden="true"
      className="fixed inset-0"
      style={{ zIndex: 0, background: "#050505", pointerEvents: "none" }}
    >
      {particleCount > 0 && (
        /* pointer-events: auto so hover interaction works */
        <div className="absolute inset-0" style={{ pointerEvents: "auto" }}>
          <Particles
            particleCount={particleCount}
            particleSpread={10}
            speed={0.1}
            particleColors={["#6D5EF8", "#8A7CFF", "#A89FFF", "#c1ef18", "#ffffff"]}
            moveParticlesOnHover={true}
            particleHoverFactor={1}
            alphaParticles={true}
            particleBaseSize={100}
            sizeRandomness={1}
            cameraDistance={20}
            disableRotation={shouldReduce}
            animate={!shouldReduce}
            pixelRatio={1}
          />
        </div>
      )}
    </div>
  );
}
