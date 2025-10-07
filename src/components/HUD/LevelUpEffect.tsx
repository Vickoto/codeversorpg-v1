"use client";
import { motion } from "framer-motion";
import { useEffect, useState } from "react";

interface LevelUpEffectProps {
  trigger: boolean;
  color?: string;
}

export default function LevelUpEffect({ trigger, color = "#00ffcc" }: LevelUpEffectProps) {
  const [active, setActive] = useState(false);

  useEffect(() => {
    if (trigger) {
      setActive(true);
      const timeout = setTimeout(() => setActive(false), 1200);
      return () => clearTimeout(timeout);
    }
  }, [trigger]);

  if (!active) return null;

  const particles = Array.from({ length: 14 });

  return (
    <motion.div
      className="absolute inset-0 pointer-events-none"
      initial={{ opacity: 0 }}
      animate={{ opacity: [0, 1, 1, 0] }}
      transition={{ duration: 1.2 }}
    >
      {/* 💫 Pulso de luz */}
      <motion.div
        className="absolute inset-0 rounded-xl"
        style={{ background: `${color}33`, filter: "blur(6px)" }}
        initial={{ scale: 0.9, opacity: 0.5 }}
        animate={{ scale: [0.9, 1.2, 1], opacity: [0.5, 1, 0] }}
        transition={{ duration: 1.2 }}
      />

      {/* ✨ Partículas flotantes */}
      {particles.map((_, i) => (
        <motion.span
          key={i}
          className="absolute rounded-full"
          style={{
            width: "4px",
            height: "4px",
            background: color,
            left: "50%",
            top: "50%",
            transformOrigin: "center",
          }}
          initial={{
            opacity: 1,
            scale: 0.8,
            x: 0,
            y: 0,
          }}
          animate={{
            opacity: 0,
            scale: 1.2,
            x: (Math.random() - 0.5) * 160,
            y: (Math.random() - 0.5) * 80,
          }}
          transition={{ duration: 1.2, ease: "easeOut" }}
        />
      ))}
    </motion.div>
  );
}
