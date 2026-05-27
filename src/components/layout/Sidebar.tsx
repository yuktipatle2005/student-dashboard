"use client";

import { motion } from "framer-motion";

import {
  BookOpen,
  Home,
  Settings,
} from "lucide-react";

import { useState } from "react";

const items = [
  {
    label: "Dashboard",
    icon: Home,
  },
  {
    label: "Courses",
    icon: BookOpen,
  },
  {
    label: "Settings",
    icon: Settings,
  },
];

export default function Sidebar() {
  const [active, setActive] =
    useState("Dashboard");

  return (
    <aside className="hidden md:flex md:w-24 xl:w-72 flex-col border-r border-white/10 bg-[#0F1117] p-5">
      <h1 className="mb-10 hidden text-2xl font-bold xl:block">
        EduFlow
      </h1>

      <nav className="flex flex-col gap-3">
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
              className="relative flex items-center justify-center xl:justify-start gap-3 overflow-hidden rounded-2xl p-4 text-zinc-300"
            >
              {isActive && (
                <motion.div
                  layoutId="sidebar-highlight"
                  className="absolute inset-0 rounded-2xl bg-indigo-500/20"
                  transition={{
                    type: "spring",
                    stiffness: 300,
                    damping: 25,
                  }}
                />
              )}

              <item.icon
                size={20}
                className="relative z-10"
              />

              <span className="relative z-10 hidden xl:block">
                {item.label}
              </span>
            </button>
          );
        })}
      </nav>
    </aside>
  );
}