"use client";

import Link from "next/link";
import { useState } from "react";
import { usePathname } from "next/navigation";
import { ShoppingCart, Fingerprint, Menu, X } from "lucide-react";
import { useCart } from "@/components/shop/Cart/CartContext";
import { LanguageSwitcher } from "@/components/shop/LanguageSwitcher";
import { ThemeToggle } from "@/components/shop/ThemeToggle";
import { CustomerBiometricModal } from "@/components/auth/CustomerBiometricModal";
import { useTranslations } from "next-intl";

export const ShopHeader = () => {
  const pathname = usePathname();
  const isEnglish = pathname?.startsWith("/en");
  const isSpanish = !isEnglish;
  const langPrefix = isEnglish ? "/en" : "";

  const { cartItems } = useCart();
  const totalCount = cartItems.reduce((acc, item) => acc + item.quantity, 0);
  const [isBioModalOpen, setIsBioModalOpen] = useState(false);
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
  const t = useTranslations("nav");

  const navLinks = [
    { href: isEnglish ? "/en" : "/", label: t("home") },
    { href: `${langPrefix}/productos`, label: isSpanish ? "Colchones" : "Mattresses" },
    { href: `${langPrefix}/rastreo`, label: t("tracking") },
    { href: `${langPrefix}/nosotros`, label: t("about") },
    { href: `${langPrefix}/contacto`, label: t("contact") },
  ];

  return (
    <>
      <header
        className="sticky top-0 z-40 backdrop-blur-md border-b border-purple-100 dark:border-purple-900/40 shadow-sm transition-all"
        style={{
          backgroundColor: "var(--theme-header-bg, rgba(255, 255, 255, 0.96))",
          color: "var(--theme-header-text, inherit)",
        }}
      >
        <div className="max-w-7xl w-full mx-auto px-4 sm:px-6 lg:px-8 h-20 flex items-center justify-between gap-2 sm:gap-4 xl:gap-6 relative">
          {/* Logo Presionable hacia el Home */}
          <Link href={isEnglish ? "/en" : "/"} className="flex items-center gap-3 group flex-shrink-0 relative z-10">
            <div className="w-11 h-11 sm:w-12 sm:h-12 rounded-xl overflow-hidden border-2 border-[#8B09CD]/50 shadow-md group-hover:scale-105 group-active:scale-95 transition-transform bg-[#8B09CD] flex-shrink-0">
              <img
                src="/images/logo-mega.jpg"
                alt="La Mega Tienda del Colchón Logo"
                className="w-full h-full object-cover"
              />
            </div>
            <div className="hidden xl:block flex-shrink-0">
              <span className="text-base font-serif font-black text-stone-900 dark:text-white tracking-tight group-hover:text-[#8B09CD] dark:group-hover:text-purple-300 transition-colors block leading-tight">
                La Mega Tienda{" "}
                <span className="text-[#8B09CD] dark:text-[#D8B4FE]">del Colchón</span>
              </span>
              <span className="text-[9px] uppercase tracking-widest text-purple-700/80 dark:text-purple-300 font-bold block">
                Av. Sucre • Barinas, VE
              </span>
            </div>
          </Link>

          {/* Navegación Central (Escritorio) */}
          <nav className="hidden lg:flex flex-1 min-w-0 items-center justify-center overflow-x-auto whitespace-nowrap [&::-webkit-scrollbar]:hidden font-bold text-[11px] xl:text-xs uppercase tracking-wider 2xl:tracking-[0.14em] px-2 gap-1.5 xl:gap-2 2xl:gap-3 py-2 relative z-0">
            {navLinks.map((link, idx) => (
              <Link
                key={idx}
                href={link.href}
                className="px-3 xl:px-4 py-2 rounded-full bg-[#FAF2FF]/80 dark:bg-[#1A032A] text-stone-900 dark:text-white shadow-xs hover:shadow-md hover:bg-[#8B09CD] hover:text-white dark:hover:bg-[#A507FA] dark:hover:text-white hover:-translate-y-0.5 active:scale-95 transition-all duration-200 border border-purple-200/70 dark:border-purple-800/60"
              >
                {link.label}
              </Link>
            ))}
          </nav>

          {/* Acciones Derecha */}
          <div className="flex items-center gap-2 flex-shrink-0 relative z-10">
            <button
              onClick={() => setIsBioModalOpen(true)}
              className="flex items-center gap-1.5 bg-[#FAF2FF] dark:bg-[#1A032A] text-[#5B21B6] dark:text-purple-200 border border-purple-200 dark:border-purple-800/60 px-2.5 xl:px-3 py-2 rounded-full text-xs font-bold shadow-xs hover:shadow-md hover:border-[#8B09CD] hover:-translate-y-0.5 active:scale-95 transition-all duration-200"
              title={isSpanish ? "Acceso con Huella / Face ID" : "Biometric Access / Face ID"}
            >
              <Fingerprint size={16} />
              <span className="hidden 2xl:inline text-[11px]">{isSpanish ? "Huella" : "Passkey"}</span>
            </button>

            <div className="hover:-translate-y-0.5 active:scale-95 transition-all duration-200">
              <ThemeToggle />
            </div>
            <div className="hover:-translate-y-0.5 active:scale-95 transition-all duration-200">
              <LanguageSwitcher />
            </div>

            {/* Cart Button */}
            <div className="relative ml-1">
              <Link
                href={`${langPrefix}/checkout`}
                className="flex items-center gap-1.5 xl:gap-2 bg-[#8B09CD] hover:bg-[#7405AD] text-white px-3 xl:px-4 2xl:px-5 py-2 2xl:py-2.5 rounded-full font-bold text-xs transition-all shadow-md border border-purple-400/30"
                style={{
                  backgroundColor: "var(--theme-btn-primary-bg, #8B09CD)",
                  color: "var(--theme-btn-primary-text, #ffffff)",
                }}
              >
                <ShoppingCart size={18} />
                <span className="hidden 2xl:inline">{isSpanish ? "Carrito" : "Cart"}</span>
                {totalCount > 0 && (
                  <span className="bg-amber-400 text-[#12021E] text-[10px] font-black px-2 py-0.5 rounded-full">
                    {totalCount}
                  </span>
                )}
              </Link>
            </div>

            {/* Botón Toggle de Menú Móvil */}
            <button
              onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
              className="lg:hidden p-2 rounded-full bg-[#FAF2FF] dark:bg-[#1A032A] text-[#8B09CD] dark:text-white border border-purple-200 dark:border-purple-800 hover:bg-purple-100 dark:hover:bg-purple-900/40 active:scale-95 transition-all"
              aria-label={isMobileMenuOpen ? (isSpanish ? "Contraer menú" : "Close menu") : (isSpanish ? "Desplegar menú" : "Open menu")}
            >
              {isMobileMenuOpen ? <X size={20} /> : <Menu size={20} />}
            </button>
          </div>
        </div>

        {/* MENÚ MÓVIL DESPLEGABLE */}
        {isMobileMenuOpen && (
          <div className="lg:hidden border-t border-purple-100 dark:border-purple-900/40 bg-white/98 dark:bg-[#12021E]/98 backdrop-blur-xl px-4 py-4 space-y-2 shadow-lg animate-in fade-in slide-in-from-top-2 duration-200">
            <nav className="flex flex-col gap-2">
              {navLinks.map((link, idx) => (
                <Link
                  key={idx}
                  href={link.href}
                  onClick={() => setIsMobileMenuOpen(false)}
                  className="flex items-center justify-between px-4 py-3 rounded-2xl bg-[#FAF2FF] dark:bg-[#1A032A] text-stone-900 dark:text-white font-bold text-sm shadow-xs active:scale-[0.98] transition-all hover:bg-[#8B09CD] hover:text-white"
                >
                  <span>{link.label}</span>
                  <span className="text-xs text-[#8B09CD] dark:text-purple-300">→</span>
                </Link>
              ))}
            </nav>
          </div>
        )}
      </header>

      <CustomerBiometricModal
        isOpen={isBioModalOpen}
        onClose={() => setIsBioModalOpen(false)}
      />
    </>
  );
};
