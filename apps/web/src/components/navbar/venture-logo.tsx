"use client";

import { motion } from "motion/react";
import Link from "next/link";
import { useState } from "react";

/**
 * Brand logo — "M" lettermark icon + wordmark.
 */
export function VentureLogo() {
  const [hovered, setHovered] = useState(false);

  return (
    <Link
      href="/"
      className="flex items-center gap-2"
      onMouseEnter={() => setHovered(true)}
      onMouseLeave={() => setHovered(false)}
    >
      {/* Icon container — no scale, just glow on hover */}
      <motion.div
        className="relative flex size-7 items-center justify-center rounded-lg bg-gradient-to-br from-pink-500 via-fuchsia-500 to-violet-600"
        animate={
          hovered
            ? { boxShadow: "0 0 16px 2px rgba(236,72,153,0.45)" }
            : { boxShadow: "0 4px 6px -1px rgba(236,72,153,0.2)" }
        }
        transition={{ duration: 0.3, ease: "easeOut" }}
      >
        <svg
          viewBox="0 0 32 32"
          fill="none"
          className="size-full p-1"
          aria-hidden="true"
        >
          {/* M lettermark — brightens on hover */}
          <motion.path
            d="M7 25V8l9 11 9-11v17"
            stroke="white"
            strokeLinecap="round"
            strokeLinejoin="round"
            fill="none"
            animate={
              hovered
                ? { strokeWidth: 4.5, opacity: 1 }
                : { strokeWidth: 4, opacity: 0.9 }
            }
            transition={{ duration: 0.25, ease: "easeOut" }}
          />

          {/* Spark — tiny dot shoots from arrow tip on hover */}
          <motion.circle
            cx="16"
            cy="6"
            r="1.2"
            fill="white"
            animate={
              hovered
                ? { opacity: 0, y: -8, scale: 0.2 }
                : { opacity: 0, y: 0, scale: 0.5 }
            }
            initial={{ opacity: 0 }}
            transition={{ duration: 0.5, ease: "easeOut", delay: 0.12 }}
          />
          {/* Left spark */}
          <motion.circle
            cx="12"
            cy="8"
            r="0.8"
            fill="white"
            animate={
              hovered
                ? { opacity: 0, y: -6, x: -3, scale: 0.1 }
                : { opacity: 0, y: 0, x: 0, scale: 0.5 }
            }
            initial={{ opacity: 0 }}
            transition={{ duration: 0.45, ease: "easeOut", delay: 0.15 }}
          />
          {/* Right spark */}
          <motion.circle
            cx="20"
            cy="8"
            r="0.8"
            fill="white"
            animate={
              hovered
                ? { opacity: 0, y: -6, x: 3, scale: 0.1 }
                : { opacity: 0, y: 0, x: 0, scale: 0.5 }
            }
            initial={{ opacity: 0 }}
            transition={{ duration: 0.45, ease: "easeOut", delay: 0.18 }}
          />

          {/* Exhaust glow — fades in at bottom of V on hover */}
          <motion.ellipse
            cx="16"
            cy="26"
            rx="4"
            ry="2"
            fill="white"
            animate={hovered ? { opacity: 0.25, ry: 3 } : { opacity: 0, ry: 2 }}
            transition={{ duration: 0.3, ease: "easeOut", delay: 0.06 }}
          />
        </svg>

        {/* Shine overlay — intensifies on hover */}
        <motion.div
          className="absolute inset-0 rounded-lg bg-gradient-to-t from-transparent to-white/15"
          animate={hovered ? { opacity: 1.5 } : { opacity: 1 }}
          transition={{ duration: 0.3 }}
        />
      </motion.div>

      {/* Wordmark */}
      <span className="text-sm font-bold tracking-tight text-neutral-900 dark:text-white">
        Mohamed{" "}
        <span className="bg-gradient-to-r from-pink-500 to-violet-500 bg-clip-text text-transparent">
          Rani
        </span>
      </span>
    </Link>
  );
}
