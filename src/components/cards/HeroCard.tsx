"use client";

import MotionWrapper from "../ui/MotionWrapper";

export default function HeroCard() {
  return (
    <MotionWrapper className="glow-hover relative overflow-hidden rounded-[32px] border border-white/10 bg-[#0F1117] p-8 md:col-span-2">
      <div className="absolute inset-0 bg-gradient-to-br from-indigo-500/20 to-cyan-500/10" />

      <section className="relative z-10">
        <p className="text-zinc-400">
          Welcome Back 👋
        </p>

        <h2 className="mt-3 text-3xl font-bold md:text-4xl">
          Ready to continue learning?
        </h2>

        <div className="mt-6 inline-flex rounded-full border border-emerald-500/20 bg-emerald-500/10 px-4 py-2 text-sm text-emerald-400">
          🔥 12 Day Streak
        </div>
      </section>
    </MotionWrapper>
  );
}