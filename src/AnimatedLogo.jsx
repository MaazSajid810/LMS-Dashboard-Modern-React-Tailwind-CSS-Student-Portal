// src/components/AnimatedLogo.jsx
import { motion } from "framer-motion";

export default function AnimatedLogo() {
  return (
    <motion.div
      initial={{ rotate: -180, scale: 0 }}
      animate={{ rotate: 0, scale: 1 }}
      transition={{ duration: 1, type: "spring" }}
      className="flex items-center justify-center w-10 h-10 rounded-full bg-gradient-to-r from-blue-500 to-purple-500 text-white font-bold shadow-lg"
    >
      H
    </motion.div>
  );
}
