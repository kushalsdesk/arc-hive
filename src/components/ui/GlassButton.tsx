"use client";

interface GlassButtonProps extends React.ButtonHTMLAttributes<HTMLButtonElement> {
  children: React.ReactNode;
}

const GlassButton = ({ children, className = "", onClick, ...props }: GlassButtonProps) => {
  return (
    <>
      <style>{`
        @keyframes border-spin {
          0%   { transform: rotate(0deg);   }
          100% { transform: rotate(360deg); }
        }
        @keyframes glow-sweep {
          0%   { background-position: 0% 50%;   }
          50%  { background-position: 100% 50%; }
          100% { background-position: 0% 50%;   }
        }

        .glass-wrap {
          position: relative;
          display: inline-flex;
          border-radius: 0.5rem;
          padding: 1.5px;
          overflow: hidden;
        }

        /* The spinning gradient that creates the animated border */
        .glass-wrap::before {
          content: "";
          position: absolute;
          inset: -60%;
          background: conic-gradient(
            from 0deg,
            transparent 0deg,
            transparent 60deg,
            #14b8a6 90deg,
            #7c3aed 150deg,
            #06b6d4 200deg,
            #a855f7 260deg,
            #14b8a6 300deg,
            transparent 330deg,
            transparent 360deg
          );
          animation: border-spin 6s linear infinite;
          will-change: transform;
        }

        /* Bottom glow */
        .glass-wrap::after {
          content: "";
          position: absolute;
          bottom: 0px;
          left: 15%;
          right: 15%;
          height: 4px;
          border-radius: 9999px;
          background: linear-gradient(90deg, #14b8a6, #7c3aed, #06b6d4, #a855f7, #14b8a6);
          background-size: 300% 100%;
          animation: glow-sweep 3s linear infinite;
          filter: blur(4px);
          opacity: 0.9;
          pointer-events: none;
          will-change: background-position;
        }

        .glass-inner {
          position: relative;
          z-index: 1;
          display: inline-flex;
          align-items: center;
          justify-content: center;
          width: 100%;
          border-radius: calc(0.5rem - 1.5px);
          padding: 0.6rem 1.4rem;
          background: rgba(5, 5, 15, 0.75);
          backdrop-filter: blur(12px);
          -webkit-backdrop-filter: blur(12px);
          font-size: 0.875rem;
          font-weight: 600;
          font-family: inherit;
          color: rgba(255,255,255,0.85);
          cursor: pointer;
          border: none;
          outline: none;
          transition: background 0.2s, color 0.2s;
          white-space: nowrap;
        }

        .glass-inner:hover {
          background: rgba(20, 184, 166, 0.1);
          color: #fff;
        }

        .glass-inner:active {
          transform: scale(0.97);
        }
      `}</style>

      <div className={`glass-wrap ${className}`}>
        <button className="glass-inner" onClick={onClick} {...props}>
          {children}
        </button>
      </div>
    </>
  );
};

export default GlassButton;
