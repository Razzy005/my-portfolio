"use client";

import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";

export default function PageTransition() {
  const [done, setDone] = useState(false);

  return (
    <AnimatePresence>
      {!done && (
        <motion.div
          className="fixed inset-0 z-[9995] bg-[#060612] pointer-events-none flex items-center justify-center"
          initial={{ opacity: 1 }}
          animate={{ opacity: 0 }}
          transition={{ duration: 0.8, delay: 0.55, ease: "easeOut" }}
          onAnimationComplete={() => setDone(true)}
        >
          <motion.span
            initial={{ opacity: 0, scale: 0.88 }}
            animate={{ opacity: [0, 1, 1, 0], scale: [0.88, 1, 1, 0.95] }}
            transition={{ duration: 0.75, times: [0, 0.2, 0.7, 1], ease: "easeInOut" }}
            className="font-serif text-5xl font-black text-white select-none"
          >
            EG<span className="text-gradient">.</span>
          </motion.span>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
