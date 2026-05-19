"use client";
import { motion } from "framer-motion";
import { Zap, Target, Heart, Users, ChevronRight } from "lucide-react";
import { Card, CardContent } from "@/components/ui/card";
import { Separator } from "@/components/ui/separator";

const aboutStats = [
  {
    icon: <Zap className="h-5 w-5 sm:h-6 sm:w-6" />,
    label: "Experience",
    value: "5+",
  },
  {
    icon: <Target className="h-5 w-5 sm:h-6 sm:w-6" />,
    label: "Projects",
    value: "25+",
  },
  {
    icon: <Heart className="h-5 w-5 sm:h-6 sm:w-6" />,
    label: "Clients",
    value: "20+",
  },
  {
    icon: <Users className="h-5 w-5 sm:h-6 sm:w-6" />,
    label: "Teams",
    value: "10+",
  },
];

const AboutSection = () => {
  return (
    <section
      id="about"
      className="py-20 md:py-32 relative z-10 bg-[#020205] text-white overflow-hidden"
    >
      {/* Background ambient gradient */}
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[800px] h-[800px] bg-gradient-to-br from-amber-500/10 to-orange-600/5 rounded-full blur-[100px] pointer-events-none opacity-50" />

      <div className="container px-4 md:px-6 relative max-w-7xl mx-auto">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-8 items-center">
          {/* Left Column: Visual/HUD */}
          <motion.div
            className="lg:col-span-5 flex flex-col items-center lg:items-start justify-center relative"
            initial={{ opacity: 0, x: -50 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8 }}
          >
            <div className="relative w-64 h-64 sm:w-80 sm:h-80 mx-auto lg:mx-0">
              {/* Outer HUD Ring */}
              <motion.div
                className="absolute inset-0 rounded-full border border-gray-800"
                animate={{ rotate: -360 }}
                transition={{ duration: 25, repeat: Infinity, ease: "linear" }}
              >
                <div className="absolute top-0 left-1/2 -translate-x-1/2 w-4 h-1 bg-amber-500" />
                <div className="absolute bottom-0 left-1/2 -translate-x-1/2 w-4 h-1 bg-amber-500" />
              </motion.div>

              {/* Inner HUD Ring */}
              <motion.div
                className="absolute inset-8 rounded-full border border-dashed border-amber-500/20"
                animate={{ rotate: 360 }}
                transition={{ duration: 35, repeat: Infinity, ease: "linear" }}
              />

              {/* Center Avatar */}
              <div className="absolute inset-12 rounded-full border-2 border-amber-500/40 bg-black/60 flex items-center justify-center backdrop-blur-md overflow-hidden z-10 shadow-[0_0_40px_rgba(245,158,11,0.15)]">
                <div className="absolute inset-0 bg-gradient-to-br from-amber-400/20 to-orange-600/20" />
                <span className="text-amber-400 text-5xl sm:text-6xl font-light tracking-tighter z-10">
                  KM
                </span>
              </div>

              {/* Orbiting Element */}
              <motion.div
                className="absolute top-1/2 left-1/2 w-full h-full"
                animate={{ rotate: 360 }}
                transition={{ duration: 10, repeat: Infinity, ease: "linear" }}
                style={{ originX: 0.5, originY: 0.5, x: "-50%", y: "-50%" }}
              >
                <div
                  className="absolute top-0 left-1/2 w-2 h-2 rounded-full bg-amber-400 shadow-[0_0_10px_2px_rgba(251,191,36,0.6)]"
                  style={{ transform: "translate(-50%, -50%)" }}
                />
              </motion.div>
            </div>

            <motion.div
              className="mt-8 flex flex-col items-center lg:items-start text-center lg:text-left z-20"
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: 0.4, duration: 0.6 }}
            >
              <div className="flex items-center gap-2 mb-2">
                <div className="w-2 h-2 rounded-full bg-amber-500 animate-pulse" />
                <span className="text-amber-500 text-xs font-bold uppercase tracking-[0.3em]">
                  Operative Status
                </span>
              </div>
              <h3 className="text-xl text-white font-medium tracking-wide">
                Kushal Mondal
              </h3>
              <p className="text-slate-400 text-sm mt-1">
                Exploration Division • ID 8472
              </p>
            </motion.div>
          </motion.div>

          {/* Right Column: Content & Stats */}
          <motion.div
            className="lg:col-span-7 flex flex-col"
            initial={{ opacity: 0, x: 50 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8 }}
          >
            <div className="flex items-center gap-4 mb-6">
              <h2 className="text-3xl sm:text-4xl lg:text-5xl font-bold bg-gradient-to-r from-amber-400 to-orange-500 bg-clip-text text-transparent">
                Subject Outline
              </h2>
              <Separator className="flex-1 bg-gray-800" />
            </div>

            {/* Bio */}
            <div className="relative mb-10">
              <div className="absolute -left-4 top-0 bottom-0 w-[2px] bg-gradient-to-b from-amber-500 to-transparent hidden sm:block" />
              <p className="text-base sm:text-lg text-slate-300 leading-relaxed font-light tracking-wide">
                Beside a little bit of Coding, I thrive on the deep
                understandings of computer behaviours, low-level communications,
                and successfully executing planned deadlines. Navigating through
                complex systems is like charting unknown stars—every line of
                code is a coordinate discovery.
              </p>
            </div>

            {/* Bento Grid Stats */}
            <div className="grid grid-cols-2 gap-4 sm:gap-6">
              {aboutStats.map((stat, index) => (
                <motion.div
                  key={index}
                  initial={{ opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ delay: 0.2 + index * 0.1, duration: 0.5 }}
                >
                  <Card className="bg-black/30 border-gray-800/50 backdrop-blur-md rounded-none relative overflow-hidden group hover:border-amber-500/30 transition-colors h-full">
                    {/* Hover internal gradient beam */}
                    <div className="absolute inset-0 bg-gradient-to-br from-amber-500/5 to-orange-500/5 opacity-0 group-hover:opacity-100 transition-opacity duration-500" />

                    <CardContent className="p-5 sm:p-6 flex flex-col items-start relative z-10">
                      <div className="flex items-center justify-between w-full mb-4">
                        <div className="w-10 h-10 flex items-center justify-center bg-gray-900 border border-gray-800 text-amber-500 group-hover:text-amber-400 group-hover:border-amber-500/50 transition-colors">
                          {stat.icon}
                        </div>
                        <ChevronRight className="w-4 h-4 text-gray-700 group-hover:text-amber-500/50 transition-colors" />
                      </div>

                      <div className="text-2xl sm:text-4xl font-bold text-white mb-1 tracking-tighter">
                        {stat.value}
                      </div>
                      <div className="text-xs text-slate-500 uppercase tracking-[0.2em] font-medium group-hover:text-amber-400/80 transition-colors">
                        {stat.label}
                      </div>
                    </CardContent>
                  </Card>
                </motion.div>
              ))}
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
};

export default AboutSection;
