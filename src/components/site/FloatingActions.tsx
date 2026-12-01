"use client";
import { useEffect, useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { ArrowUp } from "lucide-react";
import { SCHOOL } from "@/lib/site";
import { WhatsappIcon } from "@/components/ui/SocialIcons";

export function FloatingActions() {
  const [show, setShow] = useState(false);
  useEffect(() => {
    const on = () => setShow(window.scrollY > 700);
    window.addEventListener("scroll", on, { passive: true });
    return () => window.removeEventListener("scroll", on);
  }, []);
  return (
    <div className="fixed bottom-5 right-5 z-40 flex flex-col items-end gap-3">
      <AnimatePresence>
        {show && (
          <motion.button
            initial={{ opacity: 0, scale: 0.8 }} animate={{ opacity: 1, scale: 1 }} exit={{ opacity: 0, scale: 0.8 }}
            onClick={() => window.scrollTo({ top: 0, behavior: "smooth" })}
            className="grid h-11 w-11 place-items-center rounded-full bg-white text-navy-900 shadow-soft ring-1 ring-navy-100 hover:bg-navy-50"
            aria-label="Back to top"
          >
            <ArrowUp className="h-5 w-5" />
          </motion.button>
        )}
      </AnimatePresence>
      <a
        href={`https://wa.me/${SCHOOL.whatsapp}?text=${encodeURIComponent("Hello, I would like to know about admissions at Shanthinikethana Vidya Mandir.")}`}
        target="_blank" rel="noopener noreferrer"
        className="grid h-14 w-14 place-items-center rounded-full bg-[#25D366] text-white shadow-lg transition hover:scale-105"
        aria-label="Chat with the school on WhatsApp"
      >
        <WhatsappIcon className="h-7 w-7" />
      </a>
    </div>
  );
}
