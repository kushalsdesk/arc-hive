"use client";

import { useEffect, useRef, useCallback } from "react";
import createGlobe, { type COBEOptions } from "cobe";
import { useSpring } from "framer-motion";

const GLOBE_CONFIG: COBEOptions = {
  width: 600,
  height: 600,
  onRender: () => {},
  devicePixelRatio: 2,
  phi: 0,
  theta: 0.3,
  dark: 1,
  diffuse: 0.4,
  mapSamples: 8000,
  mapBrightness: 2.5,
  baseColor: [0.05, 0.05, 0.15],
  markerColor: [0.4, 0.8, 1],
  glowColor: [0.15, 0.1, 0.4],
  markers: [
    { location: [22.5726, 88.3639], size: 0.08 },
    { location: [37.7749, -122.4194], size: 0.05 },
    { location: [51.5074, -0.1278], size: 0.05 },
    { location: [35.6762, 139.6503], size: 0.05 },
    { location: [-33.8688, 151.2093], size: 0.04 },
    { location: [48.8566, 2.3522], size: 0.04 },
  ],
};

interface GlobeProps {
  className?: string;
  config?: Partial<COBEOptions>;
  color?: [number, number, number];
}

export function Globe({ className = "", config = {}, color }: GlobeProps) {
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const pointerInteracting = useRef<number | null>(null);
  const pointerInteractionMovement = useRef(0);
  const phiRef = useRef(0);

  const r = useSpring(0, { stiffness: 100, damping: 30 });

  const updatePointerInteraction = useCallback((value: number | null) => {
    pointerInteracting.current = value;
    if (canvasRef.current) {
      canvasRef.current.style.cursor = value !== null ? "grabbing" : "grab";
    }
  }, []);

  const updateMovement = useCallback(
    (clientX: number) => {
      if (pointerInteracting.current !== null) {
        const delta = clientX - pointerInteracting.current;
        pointerInteractionMovement.current = delta;
        r.set(delta / 200);
      }
    },
    [r],
  );

  useEffect(() => {
    if (!canvasRef.current) return;

    const [cr, cg, cb] = color ?? [0.15, 0.1, 0.4];

    // Map land at low brightness of the same hue
    const baseColor: [number, number, number] = [
      cr * 0.35,
      cg * 0.35,
      cb * 0.35,
    ];

    // Markers fully saturated in the same hue
    const markerColor: [number, number, number] = [cr, cg, cb];

    // Glow slightly dimmed
    const glowColor: [number, number, number] = [cr * 0.7, cg * 0.7, cb * 0.7];

    const globe = createGlobe(canvasRef.current, {
      ...GLOBE_CONFIG,
      ...config,
      baseColor,
      markerColor,
      glowColor,
      width: canvasRef.current.offsetWidth * 2,
      height: canvasRef.current.offsetHeight * 2,
      onRender: (state) => {
        if (!pointerInteracting.current) phiRef.current += 0.01;
        state.phi = phiRef.current + r.get();
        state.width = canvasRef.current!.offsetWidth * 2;
        state.height = canvasRef.current!.offsetHeight * 2;
      },
    });

    setTimeout(() => {
      if (canvasRef.current) canvasRef.current.style.opacity = "1";
    }, 100);

    return () => globe.destroy();
  }, [color, config, r]);

  return (
    <div
      className={`absolute inset-0 mx-auto aspect-square w-full max-w-150 ${className}`}
    >
      <canvas
        ref={canvasRef}
        className="size-full opacity-0 transition-opacity duration-500 [contain-[layout_paint_size]]"
        onPointerDown={(e) =>
          updatePointerInteraction(
            e.clientX - pointerInteractionMovement.current,
          )
        }
        onPointerUp={() => updatePointerInteraction(null)}
        onPointerOut={() => updatePointerInteraction(null)}
        onMouseMove={(e) => updateMovement(e.clientX)}
        onTouchMove={(e) =>
          e.touches[0] && updateMovement(e.touches[0].clientX)
        }
      />
    </div>
  );
}
