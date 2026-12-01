"use client";

import React, { useState } from "react";
import Link from "next/link";
import dynamic from "next/dynamic";
import {
  Phone,
  Truck,
  ShieldCheck,
  MapPin,
  Fingerprint,
  Menu,
  X,
  ArrowRight,
  Radio,
} from "lucide-react";
import { ThemeToggle } from "@/components/shop/ThemeToggle";
import { LanguageSwitcher } from "@/components/shop/LanguageSwitcher";

const CustomerBiometricModal = dynamic(
  () => import("@/components/auth/CustomerBiometricModal").then((m) => m.CustomerBiometricModal),
  { ssr: false }
);

interface StitchMobileHeaderAndHeroProps {
  siteConfig?: any;
  heroProducts?: any[];
  locale?: string;
}

export const StitchMobileHeaderAndHero: React.FC<StitchMobileHeaderAndHeroProps> = ({
  siteConfig,
  heroProducts = [],
  locale = "es",
}) => {
  const [isBioModalOpen, setIsBioModalOpen] = useState(false);
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);

  const isEnglish = locale === "en";
  const isSpanish = !isEnglish;
  const phone = siteConfig?.contactPhone || "0414-1584360";
  const cleanPhone = phone.replace(/[^\d+]/g, "") || "584141584360";

  const prefix = isEnglish ? "/en" : "";

  const fallbackProduct = {
    name: "Colchón Ortopédico Matrimonial Luxury",
    slug: "",
    images: ["https://images.unsplash.com/photo-1631049307264-da0ec9d70304?w=800&auto=format&fit=crop&q=80"],
  };

  const activeProduct =
    heroProducts && heroProducts.length > 0 && heroProducts[0]
      ? heroProducts[0]
      : fallbackProduct;

  const featuredProductLink = activeProduct?.slug
    ? `${prefix}/productos/${activeProduct.slug}`
    : "#catalogo";

  const featuredProductImage =
    activeProduct?.images && activeProduct.images.length > 0 && activeProduct.images[0]
      ? activeProduct.images[0]
      : fallbackProduct.images[0];

  const featuredProductTitle =
    activeProduct?.name ||
    (isSpanish
      ? "Colchón Destacado — La Mega Tienda del Colchón"
      : "Featured Mattress — La Mega Tienda del Colchón");

  // 5 Categorías circulares de Descanso y Colchones
  const categories = [
    {
      id: "ortopedicos",
      name: isSpanish ? "ORTOPÉDICOS" : "ORTHOPEDIC",
      ringGradient: "from-[#8B09CD] to-[#D8B4FE]",
      image: "https://images.unsplash.com/photo-1631049307264-da0ec9d70304?w=400&auto=format&fit=crop&q=80",
      href: `${prefix}/productos?search=Ortopedico`,
      twoLines: isSpanish ? ["COLCHONES", "ORTOPÉDICOS"] : ["ORTHOPEDIC", "MATTRESS"],
    },
    {
      id: "pocket-vip",
      name: "POCKET VIP",
      ringGradient: "from-[#A507FA] to-[#F3E0FF]",
      image: "https://images.unsplash.com/photo-1540518614846-7ede433c4550?w=400&auto=format&fit=crop&q=80",
      href: `${prefix}/productos?search=Pocket`,
      twoLines: ["RESORTES", "POCKET VIP"],
    },
    {
      id: "king-queen",
      name: "KING & QUEEN",
      ringGradient: "from-[#5B21B6] to-[#C084FC]",
      image: "https://images.unsplash.com/photo-1584100936595-c0654b55a2e2?w=400&auto=format&fit=crop&q=80",
      href: `${prefix}/productos?search=King`,
      twoLines: ["KING &", "QUEEN SIZE"],
    },
    {
      id: "almohadas",
      name: isSpanish ? "ALMOHADAS" : "PILLOWS",
      ringGradient: "from-[#8B09CD] to-[#E9D5FF]",
      image: "https://images.unsplash.com/photo-1584100936595-c0654b55a2e2?w=400&auto=format&fit=crop&q=80",
      href: `${prefix}/productos?cat=Almohadas`,
      twoLines: isSpanish ? ["ALMOHADAS", "& GEL"] : ["COOLING", "PILLOWS"],
    },
    {
      id: "combos",
      name: isSpanish ? "COMBOS AHORRO" : "SLEEP COMBOS",
      ringGradient: "from-[#A507FA] to-[#FDE68A]",
      image: "https://images.unsplash.com/photo-1505693416388-ac5ce068fe85?w=400&auto=format&fit=crop&q=80",
      href: `${prefix}/productos?cat=Combos`,
      twoLines: isSpanish ? ["COMBOS", "DESCANSO"] : ["SLEEP", "COMBOS"],
    },
  ];

  const navLinks = [
    { href: `${prefix}/`, label: isSpanish ? "Inicio" : "Home" },
    { href: `${prefix}/productos`, label: isSpanish ? "Colchones" : "Mattresses" },
    { href: `${prefix}/rastreo`, label: isSpanish ? "Rastreo" : "Tracking" },
    { href: `${prefix}/nosotros`, label: isSpanish ? "Nosotros" : "About Us" },
    { href: `${prefix}/contacto`, label: isSpanish ? "Contacto" : "Contact" },
    { href: `${prefix}/checkout`, label: isSpanish ? "Carrito" : "Cart" },
  ];

  return (
    <div className="w-full bg-[#FAF2FF]/40 dark:bg-[#0D0115] transition-colors duration-300">
      {/* 1. TOP RIBBON: MORADO ELÉCTRICO #8B09CD COMO MEGA.JFIF */}
      <div
        className="py-2 px-3 text-center border-b border-purple-900/20 flex items-center justify-center gap-2 transition-colors"
        style={{
          backgroundColor: "var(--theme-announcement-bg, #8B09CD)",
          color: "var(--theme-announcement-text, #FFFFFF)",
        }}
      >
        <Phone className="w-3.5 h-3.5 text-amber-300 shrink-0" />
        <a
          href={`tel:${cleanPhone}`}
          className="text-[10.5px] sm:text-xs font-bold tracking-wider text-white uppercase hover:underline"
        >
          {isSpanish
            ? `AV. SUCRE, BARINAS • ENVÍOS NACIONALES • WHATSAPP ${phone} →`
            : `AV. SUCRE, BARINAS • NATIONWIDE SHIPPING • WHATSAPP ${phone} →`}
        </a>
      </div>

      {/* 2. VALUE PROPS ROW (3 COLUMNS) */}
      <div className="grid grid-cols-3 divide-x divide-purple-100 dark:divide-purple-900/50 border-b border-purple-100 dark:border-purple-900/40 bg-white dark:bg-[#12021E] py-2.5 px-1 text-center max-w-6xl mx-auto">
        <div className="flex flex-col items-center justify-center px-1">
          <Truck className="w-4 h-4 text-[#8B09CD] dark:text-[#D8B4FE] mb-1" />
          <span className="text-[7.5px] sm:text-[9.5px] font-bold text-stone-800 dark:text-purple-100 leading-tight uppercase tracking-tight">
            {isSpanish ? (
              <>
                DESPACHO RÁPIDO
                <br />
                BARINAS Y VENEZUELA
              </>
            ) : (
              <>
                FAST DELIVERY
                <br />
                BARINAS &amp; NATIONAL
              </>
            )}
          </span>
        </div>

        <div className="flex flex-col items-center justify-center px-1">
          <ShieldCheck className="w-4 h-4 text-[#8B09CD] dark:text-[#D8B4FE] mb-1" />
          <span className="text-[7.5px] sm:text-[9.5px] font-bold text-stone-800 dark:text-purple-100 leading-tight uppercase tracking-tight">
            {isSpanish ? (
              <>
                GARANTÍA DIRECTA
                <br />
                HASTA 10 AÑOS
              </>
            ) : (
              <>
                FACTORY WARRANTY
                <br />
                UP TO 10 YEARS
              </>
            )}
          </span>
        </div>

        <div className="flex flex-col items-center justify-center px-1">
          <MapPin className="w-4 h-4 text-[#8B09CD] dark:text-[#D8B4FE] mb-1" />
          <span className="text-[7.5px] sm:text-[9.5px] font-bold text-stone-800 dark:text-purple-100 leading-tight uppercase tracking-tight">
            {isSpanish ? (
              <>
                TIENDA FÍSICA
                <br />
                AV. SUCRE, BARINAS
              </>
            ) : (
              <>
                SHOWROOM
                <br />
                AV. SUCRE, BARINAS
              </>
            )}
          </span>
        </div>
      </div>

      {/* 3. MAIN HEADER / NAVBAR */}
      <header className="max-w-7xl mx-auto px-4 py-3 flex items-center justify-between gap-3 relative">
        {/* Brand Logo basado en mega.jfif */}
        <div className="flex items-center gap-3">
          <Link href={prefix || "/"} className="flex items-center group">
            <div className="w-14 h-14 rounded-2xl border-2 border-[#8B09CD] bg-[#8B09CD] overflow-hidden shadow-md group-hover:scale-105 transition-transform">
              <img
                src="/images/logo-mega.jpg"
                alt="La Mega Tienda del Colchón"
                className="w-full h-full object-cover"
              />
            </div>
          </Link>

          <div className="hidden sm:flex flex-col text-left">
            <span className="font-serif font-black text-lg lg:text-xl text-stone-900 dark:text-white leading-tight">
              La Mega Tienda{" "}
              <span className="text-[#8B09CD] dark:text-[#D8B4FE]">del Colchón</span>
            </span>
            <span className="text-[9.5px] tracking-[0.2em] uppercase font-bold text-[#8B09CD] dark:text-purple-300">
              Barinas • Confort &amp; Descanso
            </span>
          </div>
        </div>

        {/* Links para Pantallas Medianas / Grandes */}
        <nav className="hidden md:flex items-center gap-4 lg:gap-6 font-bold uppercase tracking-wider text-xs text-stone-800 dark:text-purple-100">
          {navLinks.map((link, idx) => (
            <Link
              key={idx}
              href={link.href}
              className="px-3 py-1.5 rounded-full hover:bg-[#8B09CD] hover:text-white dark:hover:bg-[#A507FA] transition-all"
            >
              {link.label}
            </Link>
          ))}
        </nav>

        {/* Actions / Toggles */}
        <div className="flex items-center gap-1.5 sm:gap-2">
          <button
            type="button"
            onClick={() => setIsBioModalOpen(true)}
            className="w-9 h-9 rounded-full bg-[#FAF2FF] dark:bg-[#1A032A] border border-purple-200 dark:border-purple-800 flex items-center justify-center text-[#8B09CD] dark:text-purple-200 hover:bg-purple-100 dark:hover:bg-purple-900/50 transition-colors shadow-xs"
            title={isSpanish ? "Acceso biométrico / Registro seguro" : "Biometric access / Secure login"}
            aria-label={isSpanish ? "Acceso biométrico" : "Biometric access"}
          >
            <Fingerprint className="w-4 h-4" />
          </button>

          <ThemeToggle />

          <div className="flex items-center">
            <LanguageSwitcher />
          </div>

          <button
            type="button"
            onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
            className="w-9 h-9 rounded-xl bg-[#8B09CD] text-white flex items-center justify-center hover:bg-[#7405AD] transition-colors shadow-sm md:hidden"
            aria-label={isSpanish ? "Menú móvil" : "Mobile menu"}
          >
            {isMobileMenuOpen ? <X className="w-4 h-4" /> : <Menu className="w-4 h-4" />}
          </button>
        </div>
      </header>

      {/* Menú Móvil Desplegable */}
      {isMobileMenuOpen && (
        <div className="md:hidden border-y border-purple-200 dark:border-purple-900/50 bg-white/98 dark:bg-[#12021E]/98 backdrop-blur-xl px-4 py-3 space-y-1.5 shadow-lg animate-in fade-in duration-200">
          {navLinks.map((link, idx) => (
            <Link
              key={idx}
              href={link.href}
              onClick={() => setIsMobileMenuOpen(false)}
              className="flex items-center justify-between py-2.5 px-3 rounded-xl text-stone-900 dark:text-white font-bold text-xs uppercase hover:bg-[#8B09CD] hover:text-white transition-colors"
            >
              <span>{link.label}</span>
              <ArrowRight className="w-3.5 h-3.5 text-[#8B09CD] dark:text-[#D8B4FE]" />
            </Link>
          ))}
        </div>
      )}

      {/* 4. HIGHLIGHT PILL */}
      <div className="px-4 mt-1 mb-4 max-w-md mx-auto">
        <div className="bg-[#F3E0FF] dark:bg-[#1A032A] py-1.5 px-3 rounded-full text-center border border-[#D48FFF]/60 dark:border-purple-700/50 shadow-xs">
          <span className="text-[9.5px] font-black tracking-[0.16em] text-[#8B09CD] dark:text-[#D8B4FE] uppercase">
            • LA MEGA TIENDA DEL COLCHÓN • BARINAS •
          </span>
        </div>
      </div>

      {/* 5. HERO SECTION WITH 2-COLUMN LAYOUT */}
      <section className="px-4 relative overflow-hidden max-w-5xl mx-auto">
        {/* Subtle Purple Ambient Background Glow */}
        <div className="absolute -top-10 -right-10 w-64 h-64 bg-[#8B09CD]/15 dark:bg-[#A507FA]/20 rounded-full blur-3xl pointer-events-none -z-10" />

        <div className="flex items-start justify-between gap-3 sm:gap-8">
          {/* Left Editorial Column */}
          <div className="w-[56%] sm:w-[58%] pt-2 z-10">
            <p className="text-[8.5px] sm:text-[10px] font-bold tracking-[0.18em] text-[#8B09CD] dark:text-[#F59E0B] uppercase mb-1.5 flex items-center gap-1">
              <span>{isSpanish ? "AV. SUCRE • BARINAS, VENEZUELA" : "AV. SUCRE • BARINAS, VENEZUELA"}</span>
            </p>

            <h1 className="text-[26px] sm:text-4xl lg:text-5xl leading-[1.08] text-[#12021E] dark:text-white font-serif mb-1 font-black tracking-tight">
              {isSpanish ? (
                <>
                  El descanso
                  <br />
                  que mereces
                </>
              ) : (
                <>
                  The rest
                  <br />
                  you deserve
                </>
              )}
            </h1>

            <div className="text-[34px] sm:text-5xl lg:text-6xl leading-[0.95] text-[#8B09CD] dark:text-[#D8B4FE] font-script-custom mb-3 pl-1 italic">
              {isSpanish ? "cada noche 💤" : "every night 💤"}
            </div>

            <p className="text-[10.5px] sm:text-sm leading-[1.45] text-stone-700 dark:text-purple-100/90 mb-4 max-w-[230px] sm:max-w-lg font-medium">
              {isSpanish
                ? "Colchones ortopédicos, resortes pocket, memory foam, almohadas y combos descanso con garantía de fábrica."
                : "Orthopedic mattresses, pocket springs, memory foam, pillows and sleep combos with factory warranty."}
            </p>

            <div className="flex flex-wrap items-center gap-2.5">
              <a
                href="#catalogo"
                className="inline-flex items-center gap-2 bg-[#8B09CD] hover:bg-[#7405AD] text-white text-[10.5px] sm:text-xs font-extrabold px-5 py-2.5 rounded-full shadow-lg shadow-[#8B09CD]/30 transition-all hover:scale-105 active:scale-95"
              >
                <span>{isSpanish ? "VER COLCHONES" : "SHOP MATTRESSES"}</span>
                <span>→</span>
              </a>

              <a
                href="https://radiocolchon.com"
                target="_blank"
                rel="noopener noreferrer"
                className="hidden sm:inline-flex items-center gap-1.5 bg-white dark:bg-[#1A032A] text-[#8B09CD] dark:text-purple-200 border border-purple-200 dark:border-purple-700 text-xs font-bold px-4 py-2.5 rounded-full shadow-xs hover:border-[#8B09CD] transition-all"
              >
                <Radio className="w-3.5 h-3.5 animate-pulse" />
                <span>Radio Colchón</span>
              </a>
            </div>
          </div>

          {/* Right Photographic Column: Colchón Destacado */}
          <div className="w-[44%] sm:w-[42%] relative -mr-1 sm:mr-0 mt-1">
            <Link
              href={featuredProductLink}
              className="block group"
              title={featuredProductTitle}
            >
              <div className="relative w-full aspect-[4/5] rounded-2xl overflow-hidden shadow-xl border-2 border-purple-200/80 dark:border-purple-700/60 bg-white dark:bg-[#1A032A] group-hover:scale-[1.02] transition-transform duration-300">
                <img
                  src={featuredProductImage}
                  className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                  alt={featuredProductTitle}
                />
                <div className="absolute bottom-2 left-2 right-2 bg-[#12021E]/85 backdrop-blur-sm text-white px-2.5 py-1.5 rounded-xl border border-purple-400/30 hidden sm:flex items-center justify-between">
                  <span className="text-[10px] font-bold truncate">{featuredProductTitle}</span>
                  <span className="text-[10px] font-black text-amber-300 ml-2 shrink-0">VIP</span>
                </div>
              </div>
            </Link>
            {/* Acentos decorativos morados */}
            <div className="absolute -bottom-2 -left-2 w-5 h-5 bg-[#8B09CD] rounded-full shadow-md opacity-85 pointer-events-none" />
            <div className="absolute bottom-3 -right-1 w-3.5 h-3.5 bg-[#A507FA] rounded-full shadow-md opacity-80 pointer-events-none" />
          </div>
        </div>
      </section>

      {/* 6. 5 CIRCULAR CATEGORIES DE COLCHONES */}
      <section className="mt-8 mb-6 px-3 max-w-5xl mx-auto">
        <div className="grid grid-cols-5 gap-1.5 sm:gap-4 text-center items-start">
          {categories.map((cat) => (
            <Link
              key={cat.id}
              href={cat.href}
              className="flex flex-col items-center group cursor-pointer transition-transform hover:scale-105 active:scale-95"
            >
              <div
                className={`w-14 h-14 sm:w-20 sm:h-20 rounded-full p-0.5 bg-gradient-to-tr ${cat.ringGradient} shadow-md flex items-center justify-center`}
              >
                <img
                  src={cat.image}
                  className="w-full h-full rounded-full object-cover border-2 border-white dark:border-[#12021E]"
                  alt={cat.name}
                />
              </div>
              <span className="text-[8px] sm:text-[10px] font-extrabold text-stone-800 dark:text-purple-100 tracking-tight leading-tight uppercase mt-2 group-hover:text-[#8B09CD] dark:group-hover:text-[#D8B4FE] transition-colors">
                {cat.twoLines.map((line, lIdx) => (
                  <React.Fragment key={lIdx}>
                    {line}
                    {lIdx < cat.twoLines.length - 1 && <br />}
                  </React.Fragment>
                ))}
              </span>
            </Link>
          ))}
        </div>
      </section>

      {/* Modal Biométrico */}
      {isBioModalOpen && (
        <CustomerBiometricModal
          isOpen={isBioModalOpen}
          onClose={() => setIsBioModalOpen(false)}
        />
      )}
    </div>
  );
};
