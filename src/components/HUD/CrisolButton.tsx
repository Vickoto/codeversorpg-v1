"use client";
import { motion } from "framer-motion";

export default function CrisolButton({ onToggle }: { onToggle: () => void }) {
  return (
    <motion.button
      onClick={onToggle}
      className="flex flex-col items-center justify-center w-14 h-14 rounded-full 
                 bg-gradient-to-br from-blue-600 to-purple-700 shadow-lg shadow-blue-500/40 
                 hover:scale-110 active:scale-95 transition-transform"
      whileTap={{ scale: 0.95 }}
    >
      <motion.div
        className="w-6 h-6 rounded-full bg-white/80 shadow-inner"
        animate={{ scale: [1, 1.2, 1], opacity: [0.9, 1, 0.9] }}
        transition={{ duration: 1.8, repeat: Infinity, ease: "easeInOut" }}
      />
    </motion.button>
  );
}
