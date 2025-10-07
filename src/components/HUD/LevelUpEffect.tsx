"use client";
import { motion, AnimatePresence } from "framer-motion";

export default function LevelUpEffect({
  trigger,
  color = "#00ffff",
}: {
  trigger: boolean;
  color?: string;
}) {
  return (
    <AnimatePresence>
      {trigger && (
        <>
          {/* Brillo circular expansivo */}
          <motion.div
            key="glow"
            initial={{ scale: 0, opacity: 1 }}
            animate={{ scale: 4, opacity: 0 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.6, ease: "easeOut" }}
            style={{
              position: "absolute",
              top: "50%",
              left: "50%",
              width: 100,
              height: 100,
              borderRadius: "50%",
              background: color,
              filter: "blur(20px)",
              transform: "translate(-50%, -50%)",
              pointerEvents: "none",
            }}
          />

          {/* Partículas flotantes */}
          {Array.from({ length: 8 }).map((_, i) => (
            <motion.div
              key={`spark-${i}`}
              initial={{
                opacity: 1,
                scale: 1,
                x: 0,
                y: 0,
                rotate: 0,
              }}
              animate={{
                opacity: 0,
                scale: 0.3,
                x: (Math.random() - 0.5) * 200,
                y: (Math.random() - 0.5) * 200,
                rotate: Math.random() * 360,
              }}
              transition={{
                duration: 0.8,
                ease: "easeOut",
              }}
              style={{
                position: "absolute",
                top: "50%",
                left: "50%",
                width: 6,
                height: 6,
                background: color,
                borderRadius: "50%",
                filter: "drop-shadow(0 0 4px white)",
              }}
            />
          ))}
        </>
      )}
    </AnimatePresence>
  );
}