"use client";
import { motion } from "framer-motion";

const words = ["Reliable", "backends,", "built", "to", "scale"];

export default function Headline() {
  return (
    <p aria-label={words.join(" ")} className="mt-3 text-xl font-extrabold tracking-tight sm:text-3xl">
      {words.map((word, i) => (
        <motion.span
          key={word}
          aria-hidden="true"
          className={`mr-[0.25em] inline-block ${i > 1 ? "text-brand" : ""}`}
          initial={{ opacity: 0, filter: "blur(12px)" }}
          animate={{ opacity: 1, filter: "blur(0px)" }}
          transition={{ duration: 0.8, delay: i * 0.2 }}
        >
          {word}
        </motion.span>
      ))}
    </p>
  );
}
