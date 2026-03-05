"use client";

import React, { useId } from "react";

interface GlassCardProps {
  children: React.ReactNode;
  color: string;
  className?: string;
  style?: React.CSSProperties;
}

function hexToRgb(hex: string): [number, number, number] {
  const h = hex.replace("#", "");
  return [
    parseInt(h.slice(0, 2), 16),
    parseInt(h.slice(2, 4), 16),
    parseInt(h.slice(4, 6), 16),
  ];
}

const GlassCard = ({ children, color, className = "", style }: GlassCardProps) => {
  const uid = useId().replace(/:/g, "");
  const [r, g, b] = hexToRgb(color);

  const bg = `radial-gradient(ellipse at bottom right, rgba(${r},${g},${b},0.22) 0%, transparent 65%), rgba(0,0,0,0.6)`;

  const c0 = `rgba(${r},${g},${b},0)`;
  const c30 = `rgba(${r},${g},${b},0.3)`;
  const c70 = `rgba(${r},${g},${b},0.7)`;
  const c100 = `rgba(${r},${g},${b},1)`;

  const css = `
    @keyframes gc-spin-${uid} {
      0%   { transform: rotate(0deg);   }
      100% { transform: rotate(360deg); }
    }
    @keyframes gc-glow-${uid} {
      0%   { background-position: 0% 50%;   }
      50%  { background-position: 100% 50%; }
      100% { background-position: 0% 50%;   }
    }

    .gc-wrap-${uid} {
      position: relative;
      display: block;
      border-radius: 0.5rem;
      padding: 1.5px;
      overflow: hidden;
    }

    .gc-wrap-${uid}::before {
      content: "";
      position: absolute;
      inset: -60%;
      background: conic-gradient(
        from 0deg,
        ${c0}   0deg,
        ${c0}   60deg,
        ${c30}  80deg,
        ${c70}  110deg,
        ${c100} 150deg,
        ${c70}  190deg,
        ${c30}  220deg,
        ${c0}   260deg,
        ${c0}   360deg
      );
      animation: gc-spin-${uid} 6s linear infinite;
      will-change: transform;
    }

    .gc-wrap-${uid}::after {
      content: "";
      position: absolute;
      bottom: 0px;
      left: 15%;
      right: 15%;
      height: 4px;
      border-radius: 9999px;
      background: linear-gradient(90deg, ${c0}, ${c70}, ${c100}, ${c70}, ${c0});
      background-size: 300% 100%;
      animation: gc-glow-${uid} 3s linear infinite;
      filter: blur(4px);
      opacity: 0.9;
      pointer-events: none;
      will-change: background-position;
    }

    .gc-inner-${uid} {
      position: relative;
      z-index: 1;
      display: block;
      width: 100%;
      height: 100%;
      border-radius: calc(0.5rem - 1.5px);
      background: ${bg};
      backdrop-filter: blur(12px);
      -webkit-backdrop-filter: blur(12px);
      color: rgba(255, 255, 255, 0.85);
      font-family: inherit;
      transition: background 0.3s ease;
    }

    .gc-wrap-${uid}:hover .gc-inner-${uid} {
      background: ${bg};
    }
  `;

  return (
    <>
      <style>{css}</style>
      <div className={`gc-wrap-${uid} ${className}`} style={style}>
        <div className={`gc-inner-${uid}`}>{children}</div>
      </div>
    </>
  );
};

export default GlassCard;
