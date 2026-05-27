"use client";

import { motion } from "framer-motion";

import { itemVariants } from "@/lib/motion";

export default function MotionWrapper({
  children,
  className = "",
}: {
  children: React.ReactNode;
  className?: string;
}) {
  return (
    <motion.article
      variants={itemVariants}
      whileHover={{
        scale: 1.02,
      }}
      transition={{
        type: "spring",
        stiffness: 300,
        damping: 20,
      }}
      className={className}
    >
      {children}
    </motion.article>
  );
}