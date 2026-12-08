"use client";

import { useEffect, useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { Transition } from "@headlessui/react";
import { motion } from "framer-motion";
import { SPRING } from "@/components/motion/primitives";
import { site, waMessages, whatsappWithText } from "@/lib/site";

type NavbarProps = {
  transparentOnTop?: boolean;
};

export default function Navbar({ transparentOnTop = false }: NavbarProps) {
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const pathname = usePathname();

  useEffect(() => {
    if (isMenuOpen) document.body.classList.add("menu-open");
    else document.body.classList.remove("menu-open");
    return () => document.body.classList.remove("menu-open");
  }, [isMenuOpen]);

  useEffect(() => {
    const handleScroll = () => setScrolled(window.scrollY > 20);
    handleScroll();
    window.addEventListener("scroll", handleScroll, { passive: true });
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  const glass = scrolled || !transparentOnTop || isMenuOpen;

  return (
    <nav
      className={`fixed inset-x-0 top-0 z-50 border-b transition-[background-color,border-color] duration-300 ${
        glass ? "border-white/[0.07] bg-night/75 backdrop-blur-xl" : "border-transparent bg-transparent"
      }`}
    >
      <div className="mx-auto flex h-[4.25rem] max-w-7xl items-center justify-between gap-4 px-4 sm:px-6 lg:px-8">
        <Link href="/" className="flex shrink-0 items-center gap-2.5">
          <Image
            src="/images/logodelta.png"
            alt={site.fullName}
            width={48}
            height={48}
            className="h-11 w-11 rounded-xl object-contain"
            priority
          />
          <div className="leading-none">
            <span className="font-display block text-2xl font-semibold tracking-[0.06em] text-white sm:text-[1.6rem]">
              DELTA
            </span>
            <span className="mt-1 hidden text-[11px] tracking-wide text-white/60 sm:block">
              Serviços Contábeis
            </span>
          </div>
        </Link>

        <div className="hairline hidden items-center rounded-full bg-white/[0.03] p-1 lg:flex">
          {site.nav.map((item) => {
            const active = pathname === item.href;
            return (
              <Link
                key={item.href}
                href={item.href}
                className={`relative rounded-full px-4 py-1.5 text-[13px] font-medium transition-colors ${
                  active ? "text-night" : "text-white/70 hover:text-white"
                }`}
              >
                {active && (
                  <motion.span layoutId="nav-active" transition={SPRING} className="absolute inset-0 rounded-full bg-white" />
                )}
                <span className="relative">{item.name}</span>
              </Link>
            );
          })}
        </div>

        <a
          href={whatsappWithText(waMessages.nav)}
          target="_blank"
          rel="noopener noreferrer"
          className="hidden rounded-full bg-white px-5 py-2 text-sm font-semibold text-night transition duration-300 hover:-translate-y-0.5 hover:bg-[#0e7a3d] active:scale-[0.96] lg:inline-flex"
        >
          Quero ser cliente
        </a>

        <button
          type="button"
          onClick={() => setIsMenuOpen((o) => !o)}
          className="p-2 text-white lg:hidden"
          aria-label={isMenuOpen ? "Fechar menu" : "Abrir menu"}
        >
          <svg className="h-6 w-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path
              strokeLinecap="round"
              strokeLinejoin="round"
              strokeWidth="1.75"
              d={isMenuOpen ? "M6 18L18 6M6 6l12 12" : "M4 6h16M4 12h16M4 18h16"}
            />
          </svg>
        </button>
      </div>

      <Transition
        show={isMenuOpen}
        enter="transition-opacity duration-200"
        enterFrom="opacity-0"
        enterTo="opacity-100"
        leave="transition-opacity duration-150"
        leaveFrom="opacity-100"
        leaveTo="opacity-0"
      >
        <div className="fixed inset-0 z-[150] lg:hidden">
          <div className="absolute inset-0 bg-night" />
          <div className="relative flex min-h-full flex-col px-6 pb-12 pt-6">
            <div className="flex items-center justify-between">
              <span className="font-display text-2xl font-bold tracking-[0.1em] text-white">
                DELTA
              </span>
              <button
                type="button"
                onClick={() => setIsMenuOpen(false)}
                className="p-2 text-white"
                aria-label="Fechar menu"
              >
                <svg className="h-7 w-7" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    strokeWidth="1.75"
                    d="M6 18L18 6M6 6l12 12"
                  />
                </svg>
              </button>
            </div>
            <nav className="mt-14 flex flex-col">
              {site.nav.map((item, i) => (
                <Link
                  key={item.href}
                  href={item.href}
                  onClick={() => setIsMenuOpen(false)}
                  className="flex items-baseline gap-4 border-b border-white/10 py-4"
                >
                  <span className="font-mono text-xs text-white/35">
                    {String(i + 1).padStart(2, "0")}
                  </span>
                  <span className="font-display text-2xl font-medium text-white">{item.name}</span>
                </Link>
              ))}
              <a
                href={whatsappWithText(waMessages.nav)}
                target="_blank"
                rel="noopener noreferrer"
                onClick={() => setIsMenuOpen(false)}
                className="mt-10 rounded-full bg-[#0e7a3d] py-3.5 text-center text-sm font-semibold text-[#fff] active:scale-[0.96]"
              >
                Quero ser cliente
              </a>
            </nav>
          </div>
        </div>
      </Transition>
    </nav>
  );
}
