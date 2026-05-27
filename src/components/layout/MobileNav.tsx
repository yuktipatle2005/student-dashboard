"use client";

import {
  BookOpen,
  Home,
  Settings,
} from "lucide-react";

import { motion } from "framer-motion";

import { useState } from "react";

const items = [
  {
    icon: Home,
    label: "Home",
  },
  {
    icon: BookOpen,
    label: "Courses",
  },
  {
    icon: Settings,
    label: "Settings",
  },
];

export default function MobileNav() {
  const [active, setActive] =
    useState("Home");

  return (
    <nav className="fixed bottom-4 left-1/2 z-50 flex w-[90%] max-w-sm -translate-x-1/2 items-center justify-around rounded-3xl border border-white/10 bg-black/80 p-4 backdrop-blur-xl md:hidden">
      {items.map((item) => {
        const isActive =
          active === item.label;

        return (
          <button
            key={item.label}
            aria-label={item.label}
            onClick={() =>
              setActive(item.label)
            }
            className="relative flex flex-col items-center gap-1 overflow-hidden rounded-2xl px-4 py-2 text-zinc-400 transition hover:text-white"
          >
            {isActive && (
              <motion.div
                layoutId="mobile-nav"
                className="absolute inset-0 rounded-2xl bg-indigo-500/20"
                transition={{
                  type: "spring",
                  stiffness: 300,
                  damping: 25,
                }}
              />
            )}

            <item.icon
              size={22}
              className="relative z-10"
            />

            <span className="relative z-10 text-xs">
              {item.label}
            </span>
          </button>
        );
      })}
    </nav>
  );
}