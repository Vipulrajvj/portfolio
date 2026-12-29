"use client";
import { MotionConfig } from "framer-motion";

// "user" drops movement for visitors who ask for less motion, but keeps fades.
export default function Providers({ children }: { children: React.ReactNode }) {
  return <MotionConfig reducedMotion="user">{children}</MotionConfig>;
}
