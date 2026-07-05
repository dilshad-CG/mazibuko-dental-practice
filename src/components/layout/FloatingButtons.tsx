"use client";

import { useEffect, useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Phone, MessageCircle } from "lucide-react";
import { telHref, whatsappHref } from "@/lib/site";

/**
 * Floating WhatsApp + Call buttons (desktop / tablet).
 * Hidden on mobile where the bottom CTA bar takes over.
 */
export function FloatingButtons() {
  const [show, setShow] = useState(false);

  useEffect(() => {
    const onScroll = () => setShow(window.scrollY > 480);
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  return (
    <AnimatePresence>
      {show && (
        <motion.div
          initial={{ opacity: 0, scale: 0.8, x: 20 }}
          animate={{ opacity: 1, scale: 1, x: 0 }}
          exit={{ opacity: 0, scale: 0.8, x: 20 }}
          className="fixed bottom-6 right-6 z-40 hidden flex-col gap-3 lg:flex"
        >
          <a
            href={telHref}
            aria-label="Call Mazibuko Dental Practice"
            className="group flex h-14 w-14 items-center justify-center rounded-full bg-brand-700 text-white shadow-card transition-transform hover:scale-105"
          >
            <Phone className="h-6 w-6" />
          </a>
          <a
            href={whatsappHref}
            target="_blank"
            rel="noopener noreferrer"
            aria-label="Book on WhatsApp"
            className="relative flex h-16 w-16 items-center justify-center rounded-full bg-[#25D366] text-white shadow-card transition-transform hover:scale-105"
          >
            <span className="absolute inset-0 animate-ping rounded-full bg-[#25D366] opacity-30" />
            <MessageCircle className="h-7 w-7" />
          </a>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
