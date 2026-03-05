"use client";

const rings = [
  { size: 160, delay: 0, color: "139, 92, 246", opacity: 0.65 },
  { size: 260, delay: 0.5, color: "139, 92, 246", opacity: 0.50 },
  { size: 370, delay: 1.0, color: "139, 92, 246", opacity: 0.38 },
  { size: 490, delay: 1.5, color: "99, 102, 241", opacity: 0.28 },
  { size: 620, delay: 2.0, color: "99, 102, 241", opacity: 0.18 },
  { size: 760, delay: 2.5, color: "20, 184, 166", opacity: 0.11 },
  { size: 910, delay: 3.0, color: "20, 184, 166", opacity: 0.07 },
  { size: 1070, delay: 3.5, color: "20, 184, 166", opacity: 0.04 },
  { size: 1240, delay: 4.0, color: "20, 184, 166", opacity: 0.02 },
];

const HeroBackground = () => {
  return (
    <>
      <style>{`
        @keyframes cosmic-pulse {
          0%, 100% { transform: scale(0.86); opacity: var(--op-lo); }
          50%       { transform: scale(1.08); opacity: var(--op-hi); }
        }
        @keyframes void-pulse {
          0%, 100% { transform: scale(1);    }
          50%       { transform: scale(1.04); }
        }
        .cosmic-ring {
          position: absolute;
          border-radius: 9999px;
          will-change: transform, opacity;
          animation: cosmic-pulse 4.5s ease-in-out infinite;
        }
        .cosmic-void {
          position: absolute;
          border-radius: 9999px;
          width: 80px;
          height: 80px;
          background: black;
          box-shadow: 0 0 40px 12px rgba(167,139,250,0.32), inset 0 0 50px rgba(0,0,0,1);
          will-change: transform;
          animation: void-pulse 3s ease-in-out 0.5s infinite;
        }
      `}</style>

      <div
        className="relative w-full flex items-center justify-center overflow-hidden pointer-events-none"
        style={{ height: "680px" }}
      >
        {rings.map((ring, i) => (
          <div
            key={i}
            className="cosmic-ring"
            style={{
              width: ring.size,
              height: ring.size,
              border: `1px solid rgba(${ring.color}, ${ring.opacity})`,
              boxShadow: `0 0 16px 3px rgba(${ring.color}, ${ring.opacity * 0.4})`,
              animationDelay: `${ring.delay}s`,
              "--op-lo": ring.opacity,
              "--op-hi": Math.min(ring.opacity * 1.7, 1),
            } as React.CSSProperties}
          />
        ))}

        <div className="cosmic-void" />
      </div>
    </>
  );
};

export default HeroBackground;
