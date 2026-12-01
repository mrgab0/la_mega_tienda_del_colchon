"use client";

import { useState, useEffect, useRef } from "react";
import Link from "next/link";
import { LanguageSwitcher } from "@/components/shop/LanguageSwitcher";
import { ThemeToggle } from "@/components/shop/ThemeToggle";
import dynamic from "next/dynamic";
import { MegaMenuDropdown } from "@/components/shop/MegaMenuDropdown";
import { Fingerprint, Instagram, Facebook, MessageCircle, ChevronDown, Menu, X } from "lucide-react";
import { useTranslations } from "next-intl";

const CustomerBiometricModal = dynamic(
  () => import("@/components/auth/CustomerBiometricModal").then((m) => m.CustomerBiometricModal),
  { ssr: false }
);

interface StickyNavProps {
  siteConfig?: any;
}

export function StickyNav({ siteConfig }: StickyNavProps) {
  const [isSticky, setIsSticky] = useState(false);
  const [isBioModalOpen, setIsBioModalOpen] = useState(false);
  const [isMegaMenuOpen, setIsMegaMenuOpen] = useState(false);
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
  const scrollRef = useRef<HTMLDivElement>(null);
  const t = useTranslations("nav");

  useEffect(() => {
    const handleScroll = () => {
      setIsSticky(window.scrollY > 180);
    };
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  const enableSocials = siteConfig?.enableHeaderSocials !== false;
  const instagramUrl = siteConfig?.instagramUrl || "https://www.instagram.com/lamegatiendadelcolchon/reels/";
  const facebookUrl = siteConfig?.facebookUrl || "https://www.facebook.com";
  const whatsappUrl = siteConfig?.whatsappUrl || "https://wa.me/584141584360";

  const navLinks = [
    { href: "/", label: t("home") },
    { href: "/productos", label: "Colchones", isMega: true },
    { href: "/rastreo", label: t("tracking") },
    { href: "/nosotros", label: t("about") },
    { href: "/contacto", label: t("contact") },
    { href: "/checkout", label: t("cart") },
  ];

  return (
    <>
      <nav
        className={`w-full z-50 transition-all duration-300 border-y border-purple-200 dark:border-purple-900/50 ${
          isSticky
            ? "fixed top-0 bg-white/95 dark:bg-[#12021E]/95 backdrop-blur-lg shadow-[0_10px_30px_rgba(139,9,205,0.12)] py-0"
            : "relative bg-white/95 dark:bg-[#12021E]/95 backdrop-blur-md py-1"
        }`}
      >
        <div className="max-w-7xl w-full mx-auto px-4 sm:px-6 lg:px-8 flex items-center justify-between gap-4 xl:gap-6 relative">
          {/* LADO IZQUIERDO: Logo La Mega Tienda del Colchón */}
          <div className="flex items-center gap-4 py-2 flex-shrink-0 relative z-10">
            <Link href="/" className="flex items-center gap-3.5 group flex-shrink-0">
              <div className="w-16 h-16 sm:w-20 sm:h-20 rounded-2xl overflow-hidden border-2 border-[#8B09CD] shadow-xl group-hover:scale-105 group-active:scale-95 transition-transform bg-[#8B09CD] flex-shrink-0">
                <img
                  src={siteConfig?.logoUrl || "/images/logo-mega.jpg"}
                  alt="La Mega Tienda del Colchón Logo"
                  className="w-full h-full object-cover"
                />
              </div>
              <div className="hidden sm:flex flex-col">
                <span className="font-serif font-black text-lg sm:text-xl text-stone-900 dark:text-white tracking-tight flex-shrink-0 leading-tight">
                  La Mega Tienda{" "}
                  <span className="text-[#8B09CD] dark:text-[#D8B4FE]">del Colchón</span>
                </span>
                <span className="text-[10px] tracking-[0.22em] uppercase font-bold text-[#8B09CD] dark:text-purple-300">
                  Av. Sucre • Barinas
                </span>
              </div>
            </Link>

            {enableSocials && (
              <div className="hidden 2xl:flex items-center gap-1.5 ml-2 pl-3 border-l border-purple-200 dark:border-purple-800/50">
                {instagramUrl && (
                  <a
                    href={instagramUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="p-2 text-[#8B09CD] dark:text-purple-200 hover:bg-[#8B09CD] hover:text-white transition-all bg-[#FAF2FF] dark:bg-[#1A032A] rounded-md shadow-xs"
                    title="Instagram"
                  >
                    <Instagram size={16} />
                  </a>
                )}
                {facebookUrl && (
                  <a
                    href={facebookUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="p-2 text-[#8B09CD] dark:text-purple-200 hover:bg-[#8B09CD] hover:text-white transition-all bg-[#FAF2FF] dark:bg-[#1A032A] rounded-md shadow-xs"
                    title="Facebook"
                  >
                    <Facebook size={16} />
                  </a>
                )}
                {whatsappUrl && (
                  <a
                    href={whatsappUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="p-2 text-emerald-700 dark:text-emerald-400 hover:bg-emerald-600 hover:text-white transition-all bg-[#FAF2FF] dark:bg-[#1A032A] rounded-md shadow-xs"
                    title="WhatsApp Directo"
                  >
                    <MessageCircle size={16} />
                  </a>
                )}
              </div>
            )}
          </div>

          {/* CENTRO: Botones de Navegación */}
          <div
            ref={scrollRef}
            className="hidden lg:flex flex-1 min-w-0 items-center justify-center overflow-x-auto whitespace-nowrap [&::-webkit-scrollbar]:hidden font-bold uppercase tracking-wider 2xl:tracking-[0.16em] px-2 relative z-0 h-full"
            onMouseLeave={() => setIsMegaMenuOpen(false)}
          >
            {navLinks.map((link, idx) => (
              <div
                key={idx}
                className="relative h-full flex items-center"
                onMouseEnter={() => link.isMega && setIsMegaMenuOpen(true)}
              >
                <Link
                  href={link.href}
                  className="px-3.5 xl:px-5 2xl:px-6 h-16 xl:h-20 flex items-center justify-center rounded-none text-stone-900 dark:text-gray-100 hover:text-[#8B09CD] dark:hover:text-[#D8B4FE] border-b-2 border-transparent hover:border-[#8B09CD] dark:hover:border-[#A507FA] transition-all duration-200 tracking-widest uppercase font-bold text-xs xl:text-[13px] hover:bg-purple-50/50 dark:hover:bg-purple-950/30"
                >
                  <span>{link.label}</span>
                  {link.isMega && (
                    <ChevronDown
                      size={13}
                      className={`ml-1 transition-transform duration-300 ${isMegaMenuOpen ? "rotate-180 text-[#8B09CD]" : ""}`}
                    />
                  )}
                </Link>
              </div>
            ))}
          </div>

          {/* Mega Menú Flotante */}
          <div onMouseEnter={() => setIsMegaMenuOpen(true)} onMouseLeave={() => setIsMegaMenuOpen(false)}>
            <MegaMenuDropdown isOpen={isMegaMenuOpen} onClose={() => setIsMegaMenuOpen(false)} />
          </div>

          {/* DERECHA: Controles Auxiliares y Menú Móvil */}
          <div className="flex items-center gap-2 flex-shrink-0 relative z-10">
            <button
              onClick={() => setIsBioModalOpen(true)}
              className="flex items-center gap-1.5 bg-[#FAF2FF] dark:bg-[#1A032A] text-[#8B09CD] dark:text-purple-200 border border-purple-200 dark:border-purple-800 px-3 py-2.5 rounded-lg text-xs font-bold shadow-xs hover:shadow hover:-translate-y-0.5 active:scale-95 transition-all duration-200"
              title="Acceso con Huella / Face ID (Passkeys)"
            >
              <Fingerprint size={16} />
              <span className="hidden 2xl:inline text-[11px]">Huella</span>
            </button>

            <ThemeToggle />
            <LanguageSwitcher />

            <button
              onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
              className="lg:hidden p-2.5 rounded-lg bg-[#8B09CD] text-white border border-purple-400/30"
              aria-label="Menú"
            >
              {isMobileMenuOpen ? <X size={18} /> : <Menu size={18} />}
            </button>
          </div>
        </div>

        {/* Menú Móvil Desplegable */}
        {isMobileMenuOpen && (
          <div className="lg:hidden border-t border-purple-100 dark:border-purple-900/50 bg-white dark:bg-[#12021E] px-4 py-4 space-y-2">
            {navLinks.map((link, idx) => (
              <Link
                key={idx}
                href={link.href}
                onClick={() => setIsMobileMenuOpen(false)}
                className="block px-4 py-2.5 rounded-xl bg-[#FAF2FF] dark:bg-[#1A032A] text-stone-900 dark:text-white font-bold text-xs uppercase hover:bg-[#8B09CD] hover:text-white transition-colors"
              >
                {link.label}
              </Link>
            ))}
          </div>
        )}
      </nav>

      <CustomerBiometricModal isOpen={isBioModalOpen} onClose={() => setIsBioModalOpen(false)} />
    </>
  );
}
