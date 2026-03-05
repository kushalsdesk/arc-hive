"use client";
import { motion } from "framer-motion";
import { Zap, Target, Heart, Users } from "lucide-react";
import GlassCard from "@/components/ui/glass-card";

const aboutStats = [
  {
    icon: <Zap className="h-5 w-5 sm:h-6 sm:w-6" />,
    label: "Years of Experience",
    value: "5+",
    color: "from-yellow-400 to-orange-500",
    borderColor: "#f97316",
  },
  {
    icon: <Target className="h-5 w-5 sm:h-6 sm:w-6" />,
    label: "Projects Completed",
    value: "25+",
    color: "from-green-400 to-blue-500",
    borderColor: "#22c55e",
  },
  {
    icon: <Heart className="h-5 w-5 sm:h-6 sm:w-6" />,
    label: "Happy Clients",
    value: "20+",
    color: "from-pink-400 to-red-500",
    borderColor: "#f472b6",
  },
  {
    icon: <Users className="h-5 w-5 sm:h-6 sm:w-6" />,
    label: "Team Projects",
    value: "10+",
    color: "from-purple-400 to-indigo-500",
    borderColor: "#c084fc",
  },
];

const AboutSection = () => {
  return (
    <section id="about" className="py-16 md:py-12 relative z-10">
      <div className="container px-4 md:px-6 relative max-w-7xl mx-auto">
        <div className="mx-auto max-w-4xl text-center">

          {/* Avatar */}
          <motion.div
            className="mb-10 sm:mb-10 flex justify-center"
            initial={{ scale: 0, rotate: -180 }}
            whileInView={{ scale: 1, rotate: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8 }}
          >
            <div className="relative">
              <div className="relative w-40 h-40 sm:w-52 sm:h-52 md:w-60 md:h-60 flex items-center justify-center">
                <motion.div
                  className="absolute inset-0"
                  animate={{ rotate: 360 }}
                  transition={{ duration: 12, repeat: Number.POSITIVE_INFINITY, ease: "linear" }}
                >
                </motion.div>
                <div className="relative z-10">
                  <img
                    src="images/astra.png"
                    alt="Astronaut Bunny"
                    width={120}
                    height={120}
                    className="mb-10 md:mb-20 sm:w-24 sm:h-24 md:w-60 md:h-60 object-contain"
                  />
                </div>
              </div>
              <motion.div
                className="absolute mb-2 -bottom-10 sm:-bottom-8 left-1/2 -translate-x-1/2 bg-gray-900/80 backdrop-blur-sm border border-blue-400/50 rounded-md px-3 py-1 sm:px-4 sm:py-2 text-xs sm:text-sm md:text-base text-blue-400 font-medium whitespace-nowrap z-30"
                animate={{ opacity: [0.8, 1, 0.8] }}
                transition={{ duration: 3, repeat: Number.POSITIVE_INFINITY, ease: "easeInOut" }}
              >
                Kushal Mondal
              </motion.div>
            </div>
          </motion.div>

          {/* Bio */}
          <motion.p
            className="mb-8 sm:mb-12 text-base sm:text-lg md:text-xl text-slate-300 max-w-3xl mx-auto leading-relaxed px-4"
            initial={{ y: 30, opacity: 0 }}
            whileInView={{ y: 0, opacity: 1 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6, delay: 0.3 }}
          >
            Beside a little bit of Coding, Love Understandings of Computer Behaviours,
            Low Level Communications, Planned Deadlines and Caracals.
          </motion.p>

          {/* Stat Cards */}
          <div className="grid grid-cols-2 lg:grid-cols-4 gap-4 sm:gap-6 mb-10">
            {aboutStats.map((stat, index) => (
              <motion.div
                key={index}
                className="h-full"
                initial={{ y: 50, opacity: 0 }}
                whileInView={{ y: 0, opacity: 1 }}
                viewport={{ once: true }}
                transition={{ duration: 0.6, delay: index * 0.1 }}
              >
                <GlassCard color={stat.borderColor} className="h-full w-full">
                  <div className="p-4 sm:p-6 text-center">
                    <motion.div
                      className={`inline-flex items-center justify-center w-10 h-10 sm:w-12 sm:h-12 rounded-full bg-linear-to-r ${stat.color} mb-3 sm:mb-4`}
                      whileHover={{ scale: 1.1, rotate: 360 }}
                      transition={{ duration: 0.3 }}
                    >
                      {stat.icon}
                    </motion.div>
                    <motion.div
                      className="text-xl sm:text-2xl font-bold text-white mb-1 sm:mb-2"
                      initial={{ scale: 0 }}
                      whileInView={{ scale: 1 }}
                      viewport={{ once: true }}
                      transition={{ duration: 0.5, delay: index * 0.1 + 0.3 }}
                    >
                      {stat.value}
                    </motion.div>
                    <div className="text-xs sm:text-sm text-slate-400 leading-tight">
                      {stat.label}
                    </div>
                  </div>
                </GlassCard>
              </motion.div>
            ))}
          </div>

        </div>
      </div>
    </section>
  );
};

export default AboutSection;
