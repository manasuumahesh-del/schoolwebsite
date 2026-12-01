"use client";
import Image from "next/image";
import { AnimatePresence, motion } from "framer-motion";
import { useEffect, useState } from "react";

/** Brief branded loading screen on first visit of the session. */
export function PageLoader() {
  const [show, setShow] = useState(false);
  useEffect(() => {
    if (sessionStorage.getItem("svm-loaded")) return;
    setShow(true);
    sessionStorage.setItem("svm-loaded", "1");
    const t = setTimeout(() => setShow(false), 1400);
    return () => clearTimeout(t);
  }, []);
  return (
    <AnimatePresence>
      {show && (
        <motion.div
          className="fixed inset-0 z-[100] grid place-items-center bg-navy-950"
          exit={{ opacity: 0, transition: { duration: 0.6, ease: "easeInOut" } }}
        >
          <div className="flex flex-col items-center">
            <motion.div initial={{ scale: 0.6, opacity: 0 }} animate={{ scale: 1, opacity: 1 }} transition={{ duration: 0.7, ease: [0.22, 1, 0.36, 1] }}
              className="relative">
              <span className="absolute -inset-3 animate-spin rounded-full border-2 border-gold-400/20 border-t-gold-400 [animation-duration:1.4s]" />
              <Image src="/images/logo.png" alt="" width={96} height={96} priority className="h-24 w-24 rounded-full" />
            </motion.div>
            <motion.p initial={{ opacity: 0, y: 8 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.3 }}
              className="mt-8 font-kannada text-xl text-gold-300">
              ಶಾಂತಿನಿಕೇತನ ವಿದ್ಯಾ ಮಂದಿರ
            </motion.p>
          </div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
