"use client";

import { motion } from "framer-motion";

import MotionWrapper from "../ui/MotionWrapper";

const bars = [40, 70, 55, 90, 65, 30, 80];

export default function ActivityCard() {
  return (
    <MotionWrapper className="glow-hover relative overflow-hidden rounded-[28px] border border-white/10 bg-[#0F1117] p-6 md:row-span-2">
      <div className="absolute inset-0 bg-gradient-to-br from-purple-500/10 to-cyan-500/5" />

      <section className="relative z-10">
        <p className="text-zinc-400">
          Weekly Activity
        </p>

        <h3 className="mt-2 text-2xl font-bold">
          18 Hours Learned
        </h3>

        <div className="mt-8 flex items-end gap-3">
          {bars.map((height, index) => (
            <motion.div
              key={index}
              initial={{
                height: 0,
              }}
              animate={{
                height,
              }}
              transition={{
                delay: index * 0.1,
                duration: 0.5,
              }}
              className="w-8 rounded-full bg-gradient-to-t from-indigo-500 to-cyan-400"
            />
          ))}
        </div>
      </section>
    </MotionWrapper>
  );
}