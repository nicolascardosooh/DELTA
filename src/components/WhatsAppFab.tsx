"use client";

import { useEffect, useState } from "react";
import { usePathname } from "next/navigation";
import { AnimatePresence, motion } from "framer-motion";
import { waMessages, whatsappWithText } from "@/lib/site";
import { SPRING, WhatsAppIcon } from "@/components/motion/primitives";

const pageMessages: Record<string, string> = {
  "/Servicos": "Olá, equipe Delta! Estou vendo os serviços no site e quero saber qual atende a minha empresa.",
  "/Contato": "Olá, equipe Delta! Quero falar com um contador.",
  "/A-DELTA": "Olá, equipe Delta! Conheci o escritório pelo site e quero conversar.",
};

/** Smart floating WhatsApp: springs in after the visitor scrolls past the hero CTAs. */
export default function WhatsAppFab() {
  const pathname = usePathname() ?? "/";
  const [visible, setVisible] = useState(false);
  const threshold = pathname === "/" ? 560 : 240;

  useEffect(() => {
    const onScroll = () => setVisible(window.scrollY > threshold);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, [threshold]);

  if (pathname.startsWith("/gate")) return null;
  const message = pageMessages[pathname] ?? waMessages.fab;

  return (
    <AnimatePresence>
      {visible && (
        <motion.a
          key="wa-fab"
          href={whatsappWithText(message)}
          target="_blank"
          rel="noopener noreferrer"
          aria-label="Falar com um contador no WhatsApp"
          initial={{ opacity: 0, y: 24, scale: 0.8 }}
          animate={{ opacity: 1, y: 0, scale: 1 }}
          exit={{ opacity: 0, y: 24, scale: 0.8 }}
          whileHover={{ y: -3 }}
          whileTap={{ scale: 0.94 }}
          transition={SPRING}
          className="group fixed bottom-5 right-5 z-[100] flex items-center gap-3 rounded-full bg-[#0e7a3d] p-3.5 text-[#fff] shadow-[0_18px_40px_-12px_rgba(14,122,61,0.65)] sm:bottom-7 sm:right-7 sm:pr-5"
        >
          <span className="relative flex h-6 w-6 items-center justify-center">
            <span className="absolute inset-0 animate-ping rounded-full bg-white/40 motion-reduce:animate-none" />
            <WhatsAppIcon className="relative h-6 w-6" />
          </span>
          <span className="hidden text-sm font-semibold sm:inline">Fale com um contador</span>
        </motion.a>
      )}
    </AnimatePresence>
  );
}
