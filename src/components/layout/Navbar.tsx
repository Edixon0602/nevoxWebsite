"use client";

import * as React from "react";
import Link from "next/link";
import { usePathname, useRouter } from "next/navigation";
import { motion, AnimatePresence } from "motion/react";
import { List, X, Translate, WhatsappLogo } from "@phosphor-icons/react/dist/ssr";
import { WhatsAppLink } from "../ui/WhatsAppLink";
import { WHATSAPP_MESSAGES } from "@/lib/whatsapp";

import { Logo } from "../ui/Logo";

const NAV_LINKS = {
  es: [
    { href: "/", label: "Inicio" },
    { href: "/desarrollo-software", label: "Software" },
    { href: "/automatizacion", label: "Automatización & IA" },
    { href: "/marketing-digital", label: "Marketing" },
    { href: "/blog", label: "Blog" },
  ],
  en: [
    { href: "/en", label: "Home" },
    { href: "/en/desarrollo-software", label: "Software" },
    { href: "/en/automatizacion", label: "Automation & AI" },
    { href: "/en/marketing-digital", label: "Marketing" },
    { href: "/en/blog", label: "Blog" },
  ]
};

const ES_TO_EN_ROUTES: Record<string, string> = {
  "/": "/en",
  "/desarrollo-software": "/en/desarrollo-software",
  "/automatizacion": "/en/automatizacion",
  "/marketing-digital": "/en/marketing-digital",
  "/blog": "/en/blog",
  "/privacidad": "/en/privacidad",
  "/terminos": "/en/terminos",
};

const EN_TO_ES_ROUTES: Record<string, string> = {
  "/en": "/",
  "/en/desarrollo-software": "/desarrollo-software",
  "/en/automatizacion": "/automatizacion",
  "/en/marketing-digital": "/marketing-digital",
  "/en/blog": "/blog",
  "/en/privacidad": "/privacidad",
  "/en/terminos": "/terminos",
};

export const Navbar = () => {
  const [isOpen, setIsOpen] = React.useState(false);
  const pathname = usePathname() || "";
  const router = useRouter();

  const isEn = pathname.startsWith('/en');
  const lang = isEn ? 'en' : 'es';
  const links = NAV_LINKS[lang];

  const whatsappMessage = pathname.includes('/desarrollo-software')
    ? (isEn ? WHATSAPP_MESSAGES.software_en : WHATSAPP_MESSAGES.software_es)
    : pathname.includes('/automatizacion')
    ? (isEn ? WHATSAPP_MESSAGES.automatizacion_en : WHATSAPP_MESSAGES.automatizacion_es)
    : pathname.includes('/marketing-digital')
    ? (isEn ? WHATSAPP_MESSAGES.marketing_en : WHATSAPP_MESSAGES.marketing_es)
    : pathname.startsWith('/blog')
    ? WHATSAPP_MESSAGES.blog_es
    : (isEn ? WHATSAPP_MESSAGES.home_en : WHATSAPP_MESSAGES.home_es);

  const handleLanguageSwitch = () => {
    const normalizedPath =
      pathname.length > 1 && pathname.endsWith('/')
        ? pathname.slice(0, -1)
        : pathname || '/';

    if (isEn) {
      const newPath = EN_TO_ES_ROUTES[normalizedPath] ?? '/';
      router.push(newPath);
    } else {
      const newPath =
        ES_TO_EN_ROUTES[normalizedPath] ??
        (normalizedPath.startsWith('/blog/') ? '/en/blog' : '/en');
      router.push(newPath);
    }
    setIsOpen(false);
  };

  return (
    <>
      <motion.nav
        initial={{ y: -100, opacity: 0 }}
        animate={{ y: 0, opacity: 1 }}
        transition={{ duration: 0.8, ease: [0.32, 0.72, 0, 1] }}
        className="fixed top-6 left-0 right-0 z-50 flex justify-center px-4"
      >
        <div className="flex items-center justify-between w-full max-w-4xl px-4 py-2.5 rounded-2xl bg-surface/90 backdrop-blur-xl border border-white/10 shadow-2xl">
          <Link href={isEn ? "/en" : "/"} className="pl-2">
            <Logo />
          </Link>

          {/* Desktop Nav */}
          <div className="hidden md:flex items-center gap-1 bg-white/[0.04] px-1.5 py-1 rounded-xl border border-white/5">
            {links.map((link) => {
              const isActive = pathname === link.href;
              return (
                <Link
                  key={link.href}
                  href={link.href}
                  className={`px-3.5 py-1.5 text-sm font-medium rounded-lg transition-colors ${
                    isActive
                      ? "bg-white/10 text-text-primary"
                      : "text-text-secondary hover:text-text-primary hover:bg-white/5"
                  }`}
                >
                  {link.label}
                </Link>
              );
            })}
          </div>

          <div className="hidden md:flex items-center gap-3">
            <button
              onClick={handleLanguageSwitch}
              className="flex items-center gap-2 px-3 py-1.5 text-xs font-semibold text-text-secondary hover:text-text-primary transition-colors uppercase tracking-widest rounded-lg hover:bg-white/5"
            >
              <Translate className="w-4 h-4" />
              {isEn ? 'ES' : 'EN'}
            </button>
            <WhatsAppLink
              source="navbar_desktop"
              message={whatsappMessage}
              className="inline-flex items-center justify-center gap-2 rounded-xl bg-accent text-bg py-2 px-5 text-xs font-semibold tracking-tight hover:bg-accent-hover transition-all active:scale-[0.98] shadow-sm"
            >
              <WhatsappLogo weight="fill" className="w-4 h-4" />
              <span>WhatsApp</span>
            </WhatsAppLink>
          </div>

          {/* Mobile Toggle */}
          <button
            className="md:hidden p-2 text-text-secondary hover:text-text-primary transition-colors"
            onClick={() => setIsOpen(true)}
            aria-label="Open menu"
          >
            <List className="w-6 h-6" />
          </button>
        </div>
      </motion.nav>

      {/* Mobile Menu Overlay */}
      <AnimatePresence>
        {isOpen && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 z-[60] bg-bg/95 backdrop-blur-3xl flex flex-col px-6 py-8"
          >
            <div className="flex justify-between items-center mb-12">
              <button
                onClick={handleLanguageSwitch}
                className="flex items-center gap-2 px-4 py-2 text-sm font-semibold text-text-primary bg-white/5 rounded-xl border border-white/10"
              >
                <Translate className="w-4 h-4" />
                {isEn ? 'Ver en Español' : 'View in English'}
              </button>
              <button
                className="p-2 text-text-secondary hover:text-text-primary transition-colors"
                onClick={() => setIsOpen(false)}
                aria-label="Close menu"
              >
                <X className="w-8 h-8" />
              </button>
            </div>
            
            <div className="flex flex-col gap-6 text-center mt-12">
              {links.map((link, i) => (
                <motion.div
                  key={link.href}
                  initial={{ y: 20, opacity: 0 }}
                  animate={{ y: 0, opacity: 1 }}
                  transition={{ delay: 0.1 * i, ease: [0.32, 0.72, 0, 1] }}
                >
                  <Link
                    href={link.href}
                    onClick={() => setIsOpen(false)}
                    className="text-4xl font-display font-medium text-text-primary"
                  >
                    {link.label}
                  </Link>
                </motion.div>
              ))}
              
              <motion.div
                initial={{ y: 20, opacity: 0 }}
                animate={{ y: 0, opacity: 1 }}
                transition={{ delay: 0.4, ease: [0.32, 0.72, 0, 1] }}
                className="mt-8"
              >
                <WhatsAppLink
                  source="navbar_mobile"
                  message={whatsappMessage}
                  onClick={() => setIsOpen(false)}
                  className="w-full inline-flex items-center justify-center gap-2.5 rounded-xl bg-accent text-bg py-4 px-6 text-lg font-semibold tracking-tight hover:bg-accent-hover transition-all active:scale-[0.98] shadow-sm"
                >
                  <WhatsappLogo weight="fill" className="w-5 h-5" />
                  <span>{isEn ? "Chat on WhatsApp" : "Hablar por WhatsApp"}</span>
                </WhatsAppLink>
              </motion.div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
};
