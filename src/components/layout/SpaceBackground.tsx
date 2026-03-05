"use client";

import { FlickeringGrid } from "@/components/ui/flickering-grid";

const SpaceBackground = () => {
  return (
    <div className="fixed inset-0 overflow-hidden pointer-events-none">
      <div className="absolute inset-0 bg-black" />

      <FlickeringGrid
        className="absolute inset-0 z-0 size-full"
        squareSize={2}
        gridGap={10}
        color="#ffffff"
        maxOpacity={0.18}
        flickerChance={0.05}
      />

      <div className="absolute top-1/4 left-1/4 w-96 h-96 bg-gradient-radial from-purple-900/20 to-transparent rounded-full blur-3xl" />
      <div className="absolute bottom-1/3 right-1/3 w-80 h-80 bg-gradient-radial from-blue-900/15 to-transparent rounded-full blur-3xl" />
    </div>
  );
};

export default SpaceBackground;
