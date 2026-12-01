"use client";

import React, { useState } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import {
  MapPin,
  ShoppingCart,
  Menu,
  X,
  Truck,
  ShieldCheck,
  Award,
  Moon,
  Star,
  Fingerprint,
} from "lucide-react";
import { useCart } from "@/components/shop/Cart/CartContext";
import { ThemeToggle } from "@/components/shop/ThemeToggle";
import { LanguageSwitcher } from "@/components/shop/LanguageSwitcher";
import dynamic from "next/dynamic";

const CustomerBiometricModal = dynamic(
  () => import("@/components/auth/CustomerBiometricModal").then((m) => m.CustomerBiometricModal),
  { ssr: false }
);

interface SealyHomeReplicaProps {
  siteConfig?: any;
  products?: any[];
  locale?: string;
}

export function SealyHomeReplica({
  siteConfig,
  products = [],
  locale = "es",
}: SealyHomeReplicaProps) {
  const pathname = usePathname();
  const isEnglish = locale === "en" || pathname?.startsWith("/en");
  const isSpanish = !isEnglish;
  const prefix = isEnglish ? "/en" : "";

  const { cartItems } = useCart();
  const totalCount = cartItems.reduce((acc, item) => acc + item.quantity, 0);
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
  const [isBioModalOpen, setIsBioModalOpen] = useState(false);

  const navLinks = [
    { href: `${prefix}/productos`, label: isSpanish ? "Colchones" : "Mattresses" },
    { href: `${prefix}/productos?cat=Bases`, label: isSpanish ? "Bases y Somieres" : "Bases" },
    { href: `${prefix}/productos?cat=Almohadas`, label: isSpanish ? "Almohadas" : "Pillows & Bedding" },
    { href: `${prefix}/nosotros`, label: isSpanish ? "Nosotros" : "About Us" },
    { href: `${prefix}/rastreo`, label: isSpanish ? "Rastreo" : "Tracking" },
    { href: `${prefix}/contacto`, label: isSpanish ? "Contacto" : "Contact" },
  ];

  // 3 Colecciones Populares (usando productos reales de BD si existen, o fallback limpio)
  const fallbackCollections = [
    {
      _id: "col-1",
      pill: isSpanish ? "Confort Clásico" : "Classic Comfort",
      name: isSpanish ? "Ortopédico Luxury" : "Orthopedic Luxury",
      reviews: "128",
      promo: isSpanish ? "Ahorra hasta $80" : "Save up to $80",
      description: isSpanish
        ? "Soporte lumbar firme y resortes reforzados para alinear tu columna a un precio accesible."
        : "Ultra-responsive orthopedic support and comfort at an affordable price.",
      oldPrice: 260,
      price: 180,
      badge: isSpanish ? "AHORRA $80" : "SAVE $80",
      image: "https://images.unsplash.com/photo-1631049307264-da0ec9d70304?w=700&auto=format&fit=crop&q=80",
      href: `${prefix}/productos?search=Ortopedico`,
    },
    {
      _id: "col-2",
      pill: isSpanish ? "Más Popular" : "Most Popular",
      name: isSpanish ? "Pocket VIP Hybrid" : "Pocket VIP Hybrid",
      reviews: "240",
      promo: isSpanish ? "Ahorra hasta $100" : "Save up to $100",
      description: isSpanish
        ? "Resortes independientes Pocket + Memory Foam para cero transferencia de movimiento."
        : "Best selling mattress combining pocket coils and memory foam for unmatched comfort.",
      oldPrice: 360,
      price: 260,
      badge: isSpanish ? "AHORRA $100" : "SAVE $100",
      image: "https://images.unsplash.com/photo-1540518614846-7ede433c4550?w=700&auto=format&fit=crop&q=80",
      href: `${prefix}/productos?search=Pocket`,
    },
    {
      _id: "col-3",
      pill: isSpanish ? "Más Avanzado" : "Most Advanced",
      name: isSpanish ? "King Imperial Elite" : "King Imperial Elite",
      reviews: "304",
      promo: isSpanish ? "Ahorra $120 + Almohadas" : "Save $120 + Free Pillows",
      description: isSpanish
        ? "Nuestra colección superior con Doble Pillow Top, gel refrescante y 10 años de garantía."
        : "Our superior collection with cooling gel and premium hotel-grade materials.",
      oldPrice: 460,
      price: 340,
      badge: isSpanish ? "ELITE VIP" : "ELITE VIP",
      image: "https://images.unsplash.com/photo-1584100936595-c0654b55a2e2?w=700&auto=format&fit=crop&q=80",
      href: `${prefix}/productos?search=King`,
    },
  ];

  const featuredCollections = fallbackCollections.map((col, idx) => {
    const dbProd = products[idx];
    if (!dbProd) return col;
    return {
      ...col,
      _id: dbProd._id || col._id,
      name: dbProd.name || col.name,
      price: typeof dbProd.price === "number" ? dbProd.price : col.price,
      oldPrice: typeof dbProd.price === "number" ? Math.round(dbProd.price * 1.3) : col.oldPrice,
      image: dbProd.images?.[0] || col.image,
      href: dbProd.slug ? `${prefix}/productos/${dbProd.slug}` : col.href,
      badge: dbProd.badge || col.badge,
    };
  });

  return (
    <div className="w-full bg-white dark:bg-[#0D0115] text-[#12021E] dark:text-white transition-colors duration-300">
      {/* 1. TOP ANNOUNCEMENT BAR (Morado Oscuro estilo Sealy) */}
      <div className="w-full bg-[#12021E] text-white text-xs py-2 px-4 border-b border-purple-900/50">
        <div className="max-w-7xl mx-auto flex flex-col sm:flex-row items-center justify-between gap-1 text-center sm:text-left">
          <div className="font-medium tracking-wide">
            <span className="font-bold text-[#D8B4FE]">
              {isSpanish ? "Semana de Mega Ofertas" : "Mega Sleep Event"}
            </span>{" "}
            —{" "}
            {isSpanish
              ? "Hasta 30% OFF + Almohadas en Colchones Seleccionados"
              : "Up to 30% OFF + Free Pillows on Selected Mattresses"}{" "}
            <Link href={`${prefix}/productos`} className="underline font-bold text-amber-300 ml-1">
              {isSpanish ? "Ver Ofertas" : "Shop Now"}
            </Link>
          </div>
          <Link
            href={`${prefix}/contacto`}
            className="hidden sm:inline-flex items-center gap-1 text-purple-200 hover:text-white font-semibold"
          >
            <MapPin size={13} className="text-amber-300" />
            <span>Av. Sucre, Barinas</span>
          </Link>
        </div>
      </div>

      {/* 2. CLEAN WHITE NAVBAR ESTILO SEALY */}
      <header className="sticky top-0 z-40 w-full bg-white/95 dark:bg-[#12021E]/95 backdrop-blur-md border-b border-purple-100 dark:border-purple-900/50 shadow-xs">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 h-16 sm:h-20 flex items-center justify-between gap-4">
          {/* Logo cuadrado morado + links */}
          <div className="flex items-center gap-6 lg:gap-8">
            <Link href={prefix || "/"} className="flex items-center gap-2.5 group shrink-0">
              <div className="w-11 h-11 sm:w-12 sm:h-12 rounded-lg overflow-hidden bg-[#8B09CD] border border-purple-300 shadow-sm group-hover:scale-105 transition-transform">
                <img
                  src="/images/logo-mega.jpg"
                  alt="La Mega Tienda del Colchón"
                  className="w-full h-full object-cover"
                />
              </div>
              <span className="hidden sm:block font-serif font-black text-base lg:text-lg text-[#12021E] dark:text-white leading-tight">
                La Mega Tienda{" "}
                <span className="text-[#8B09CD] dark:text-[#D8B4FE]">del Colchón</span>
              </span>
            </Link>

            <nav className="hidden lg:flex items-center gap-6 text-xs font-bold text-stone-700 dark:text-purple-100">
              {navLinks.map((link) => (
                <Link
                  key={link.href}
                  href={link.href}
                  className="hover:text-[#8B09CD] dark:hover:text-[#D8B4FE] transition-colors whitespace-nowrap"
                >
                  {link.label}
                </Link>
              ))}
            </nav>
          </div>

          {/* Right Controls */}
          <div className="flex items-center gap-2 sm:gap-3">
            <button
              type="button"
              onClick={() => setIsBioModalOpen(true)}
              className="hidden sm:flex items-center justify-center w-9 h-9 rounded-full bg-[#FAF2FF] dark:bg-[#1A032A] text-[#8B09CD] dark:text-purple-200 border border-purple-200 dark:border-purple-800 hover:bg-purple-100 transition-colors"
              title="Acceso Biométrico"
            >
              <Fingerprint size={16} />
            </button>

            <ThemeToggle />
            <LanguageSwitcher />

            <Link
              href={`${prefix}/checkout`}
              className="relative inline-flex items-center gap-1.5 px-3 py-2 rounded-full bg-[#8B09CD] hover:bg-[#7405AD] text-white text-xs font-bold shadow-sm transition-colors"
            >
              <ShoppingCart size={16} />
              <span>{totalCount}</span>
            </Link>

            <button
              type="button"
              onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
              className="lg:hidden p-2 rounded-lg bg-[#FAF2FF] dark:bg-[#1A032A] text-[#8B09CD] dark:text-white border border-purple-200 dark:border-purple-800"
              aria-label="Menú"
            >
              {isMobileMenuOpen ? <X size={18} /> : <Menu size={18} />}
            </button>
          </div>
        </div>

        {/* Mobile Menu */}
        {isMobileMenuOpen && (
          <div className="lg:hidden border-t border-purple-100 dark:border-purple-900/50 bg-white dark:bg-[#12021E] px-4 py-3 space-y-1.5">
            {navLinks.map((link) => (
              <Link
                key={link.href}
                href={link.href}
                onClick={() => setIsMobileMenuOpen(false)}
                className="block px-3 py-2 rounded-lg text-xs font-bold text-[#12021E] dark:text-white hover:bg-[#FAF2FF] dark:hover:bg-purple-950/60"
              >
                {link.label}
              </Link>
            ))}
          </div>
        )}
      </header>

      {/* 3. HERO BANNER ESTILO SEALY CON PANEL LATERAL TRANSLÚCIDO */}
      <section className="relative w-full min-h-[460px] sm:min-h-[540px] flex items-center overflow-hidden bg-[#12021E]">
        <img
          src="https://images.unsplash.com/photo-1631049307264-da0ec9d70304?w=1600&auto=format&fit=crop&q=85"
          alt="Colchón de Lujo La Mega Tienda del Colchón"
          className="absolute inset-0 w-full h-full object-cover object-center opacity-85"
        />
        <div className="absolute inset-0 bg-gradient-to-r from-[#12021E]/75 via-[#12021E]/35 to-transparent" />

        <div className="relative z-10 max-w-7xl mx-auto w-full px-4 sm:px-6 lg:px-8 py-12 grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
          {/* Left Hero Headline */}
          <div className="lg:col-span-7 text-center lg:text-left space-y-4">
            <h1 className="text-3xl sm:text-5xl lg:text-[52px] font-serif font-black text-white leading-tight drop-shadow-md">
              {isSpanish
                ? "La Mega Tienda #1 del Colchón*"
                : "#1 Mattress Store in Barinas*"}
            </h1>
            <p className="text-sm sm:text-base text-purple-100 max-w-xl mx-auto lg:mx-0 font-medium drop-shadow">
              {isSpanish
                ? "Colchones ortopédicos, resortes pocket y memory foam con garantía directa de fábrica."
                : "Orthopedic, pocket spring and memory foam mattresses with direct factory warranty."}
            </p>
            <div className="pt-1">
              <Link
                href="#catalogo"
                className="inline-block bg-[#8B09CD] hover:bg-[#7405AD] text-white font-extrabold text-xs sm:text-sm px-8 py-3.5 rounded-full shadow-xl transition-transform hover:scale-105"
              >
                {isSpanish ? "Ver Colchones" : "Shop Now"}
              </Link>
            </div>
          </div>

          {/* Right Translucent Promo Card (EXACT Sealy layout) */}
          <div className="lg:col-span-5 flex justify-center lg:justify-end">
            <div className="w-full max-w-sm bg-white/92 dark:bg-[#12021E]/92 backdrop-blur-md rounded-2xl p-6 sm:p-8 text-center shadow-2xl border border-purple-200/70 dark:border-purple-700/60 space-y-4">
              <div>
                <span className="text-[10px] font-black uppercase tracking-widest text-rose-600 dark:text-amber-300 block">
                  {isSpanish ? "POR TIEMPO LIMITADO" : "ENDS TODAY"}
                </span>
                <p className="text-xs font-bold text-[#8B09CD] dark:text-[#D8B4FE] mt-0.5">
                  {isSpanish ? "Evento Especial de Descanso" : "Mega Sleep Savings Event"}
                </p>
              </div>

              <div>
                <h2 className="text-2xl sm:text-3xl font-black text-[#8B09CD] dark:text-white">
                  {isSpanish ? "Ahorra hasta $120" : "Save up to $120"}
                </h2>
                <p className="text-xs text-stone-600 dark:text-purple-200 mt-1">
                  {isSpanish
                    ? "en nuestra Línea Ortopédica & Pocket VIP"
                    : "on our Orthopedic & Pocket VIP Collection"}
                </p>
              </div>

              <div className="flex items-center justify-center gap-3 text-xs text-stone-400">
                <span className="h-px flex-1 bg-purple-200 dark:bg-purple-800" />
                <span>+</span>
                <span className="h-px flex-1 bg-purple-200 dark:bg-purple-800" />
              </div>

              <div>
                <p className="text-lg font-black text-[#8B09CD] dark:text-[#D8B4FE]">
                  {isSpanish ? "Envío Gratis en Barinas" : "Free Delivery in Barinas"}
                </p>
                <p className="text-xs text-stone-600 dark:text-purple-200 mt-0.5">
                  {isSpanish ? "Pago Móvil • Zelle • Efectivo" : "Pago Móvil • Zelle • Cash"}
                </p>
              </div>

              <Link
                href={`${prefix}/productos`}
                className="block w-full bg-[#8B09CD] hover:bg-[#7405AD] text-white font-extrabold text-xs sm:text-sm py-3.5 rounded-full shadow-md transition-all hover:scale-[1.02]"
              >
                {isSpanish ? "Comprar Colchones" : "Shop Mattresses"}
              </Link>
            </div>
          </div>
        </div>
      </section>

      {/* 4. 4-COLUMN TRUST STRIP (EXACT Sealy gray/lavender bar) */}
      <section className="w-full bg-[#FAF2FF] dark:bg-[#1A032A] border-b border-purple-100 dark:border-purple-900/50 py-6">
        <div className="max-w-6xl mx-auto px-4 grid grid-cols-2 md:grid-cols-4 gap-6 text-center md:text-left">
          <div className="flex items-center justify-center md:justify-start gap-3">
            <Award className="w-8 h-8 text-[#8B09CD] dark:text-[#D8B4FE] shrink-0" strokeWidth={1.6} />
            <div>
              <p className="text-xs font-black text-[#12021E] dark:text-white">
                {isSpanish ? "#1 en Barinas" : "#1 in Barinas"}
              </p>
              <p className="text-[11px] text-stone-600 dark:text-purple-200/80">
                {isSpanish ? "Calidad garantizada" : "Quality you can trust"}
              </p>
            </div>
          </div>

          <div className="flex items-center justify-center md:justify-start gap-3">
            <Truck className="w-8 h-8 text-[#8B09CD] dark:text-[#D8B4FE] shrink-0" strokeWidth={1.6} />
            <div>
              <p className="text-xs font-black text-[#12021E] dark:text-white">
                {isSpanish ? "Envío Rápido" : "Fast Delivery"}
              </p>
              <p className="text-[11px] text-stone-600 dark:text-purple-200/80">
                {isSpanish ? "Barinas y toda Venezuela" : "Barinas & Nationwide"}
              </p>
            </div>
          </div>

          <div className="flex items-center justify-center md:justify-start gap-3">
            <Moon className="w-8 h-8 text-[#8B09CD] dark:text-[#D8B4FE] shrink-0" strokeWidth={1.6} />
            <div>
              <p className="text-xs font-black text-[#12021E] dark:text-white">
                {isSpanish ? "Confort Real" : "Real Comfort"}
              </p>
              <p className="text-[11px] text-stone-600 dark:text-purple-200/80">
                {isSpanish ? "Asesoría personalizada" : "Expert sleep guidance"}
              </p>
            </div>
          </div>

          <div className="flex items-center justify-center md:justify-start gap-3">
            <ShieldCheck className="w-8 h-8 text-[#8B09CD] dark:text-[#D8B4FE] shrink-0" strokeWidth={1.6} />
            <div>
              <p className="text-xs font-black text-[#12021E] dark:text-white">
                {isSpanish ? "10 Años Garantía" : "10 Year Warranty"}
              </p>
              <p className="text-[11px] text-stone-600 dark:text-purple-200/80">
                {isSpanish ? "Respaldo directo" : "Sleep worry-free"}
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* 5. "WE HAVE YOUR BACK / RESPALDAMOS TU ESPALDA" 2-COLUMN SECTION */}
      <section className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 py-14 sm:py-20">
        <div className="grid grid-cols-1 md:grid-cols-2 gap-10 items-center">
          <div className="flex justify-center">
            <div className="relative w-full max-w-md rounded-3xl overflow-hidden shadow-xl border-2 border-purple-200 dark:border-purple-800">
              <img
                src="https://images.unsplash.com/photo-1505693416388-ac5ce068fe85?w=800&auto=format&fit=crop&q=80"
                alt="Descanso Ortopédico"
                className="w-full h-72 sm:h-80 object-cover"
              />
              <div className="absolute bottom-3 left-3 bg-[#8B09CD] text-white text-[10px] font-black uppercase tracking-wider px-3 py-1 rounded-full shadow">
                Av. Sucre • Barinas
              </div>
            </div>
          </div>

          <div className="text-center md:text-left space-y-4">
            <div className="inline-flex items-center gap-2">
              <img
                src="/images/logo-mega.jpg"
                alt="Logo"
                className="w-9 h-9 rounded-lg object-cover border border-[#8B09CD]"
              />
              <span className="text-xs font-black uppercase tracking-[0.2em] text-[#8B09CD] dark:text-[#D8B4FE]">
                LÍNEA ORTOPÉDICA
              </span>
            </div>

            <h2 className="text-3xl sm:text-4xl font-serif font-black text-[#12021E] dark:text-white">
              {isSpanish ? "Respaldamos tu espalda." : "We have your back."}
            </h2>

            <p className="text-sm text-stone-600 dark:text-purple-200/85 leading-relaxed max-w-md mx-auto md:mx-0">
              {isSpanish
                ? "¿Cansado de amanecer con dolor lumbar? Nuestros colchones ortopédicos y resortes Pocket mantienen tu columna alineada para un descanso profundo y reparador."
                : "Tired of nagging back aches? Our orthopedic and pocket coil mattresses keep your spine aligned for deep, restorative sleep."}
            </p>

            <div>
              <Link
                href={`${prefix}/productos`}
                className="inline-block bg-[#8B09CD] hover:bg-[#7405AD] text-white font-bold text-xs px-7 py-3 rounded-full shadow-md transition-transform hover:scale-105"
              >
                {isSpanish ? "Conocer Más" : "Learn More"}
              </Link>
            </div>
          </div>
        </div>
      </section>

      {/* 6. LAVENDER AWARD BAND (Replacing Sealy's Light Blue #B8D0EB Band) */}
      <section className="relative w-full bg-[#E9D5FF] dark:bg-[#1A032A] py-8 px-4 text-center border-y border-purple-200 dark:border-purple-800/60">
        <div className="max-w-4xl mx-auto">
          <div className="inline-flex items-center justify-center w-14 h-14 rounded-full bg-[#12021E] text-white font-black text-[10px] leading-tight border-2 border-[#8B09CD] shadow-lg mb-2">
            #1<br />TOP
          </div>
          <h3 className="text-lg sm:text-xl font-bold text-[#12021E] dark:text-white">
            {isSpanish
              ? "La Tienda de Colchones Más Confiable de Barinas"
              : "Most Trusted Mattress Store in Barinas"}
          </h3>
          <p className="text-xs font-bold text-[#5B21B6] dark:text-[#D8B4FE] mt-0.5">
            La Mega Tienda del Colchón • Avenida Sucre
          </p>
        </div>
      </section>

      {/* 7. "OUR MOST POPULAR COLLECTIONS" 3-COLUMN CARDS (EXACT Sealy Style in Purple) */}
      <section className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 py-14 sm:py-20">
        <div className="text-center mb-10 space-y-1.5">
          <p className="text-xs font-bold text-[#8B09CD] dark:text-[#D8B4FE]">
            {isSpanish ? "Hay un colchón perfecto para ti" : "There's a mattress perfect for you"}
          </p>
          <h2 className="text-2xl sm:text-4xl font-serif font-black text-[#8B09CD] dark:text-white">
            {isSpanish ? "Nuestras Colecciones Más Populares" : "Our Most Popular Collections"}
          </h2>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {featuredCollections.map((col) => (
            <div key={String(col._id)} className="flex flex-col items-center text-center group">
              <Link href={col.href} className="relative w-full h-52 mb-4 flex items-center justify-center">
                <img
                  src={col.image}
                  alt={col.name}
                  className="w-full h-full object-cover rounded-2xl shadow-md group-hover:scale-[1.03] transition-transform duration-500"
                />
                <span className="absolute top-3 right-3 w-14 h-14 rounded-full bg-[#8B09CD] text-white text-[10px] font-black flex items-center justify-center leading-tight shadow-lg border-2 border-white">
                  {col.badge}
                </span>
              </Link>

              <span className="inline-block px-3 py-1 rounded-full bg-[#E9D5FF] dark:bg-purple-900/70 text-[#5B21B6] dark:text-purple-200 text-[11px] font-bold mb-2">
                {col.pill}
              </span>

              <h3 className="text-lg font-serif font-black text-[#12021E] dark:text-white">
                {col.name}
              </h3>

              <div className="flex items-center justify-center gap-1 text-[#8B09CD] dark:text-amber-400 text-xs my-1.5">
                {[...Array(5)].map((_, i) => (
                  <Star key={i} size={13} fill="currentColor" />
                ))}
                <span className="text-stone-500 dark:text-purple-300 font-semibold ml-1">
                  {col.reviews} {isSpanish ? "Reseñas" : "Reviews"}
                </span>
              </div>

              <p className="text-xs font-extrabold text-[#8B09CD] dark:text-[#D8B4FE] mb-2">
                {col.promo}
              </p>

              <p className="text-xs text-stone-600 dark:text-purple-200/80 leading-relaxed mb-4 max-w-xs">
                {col.description}
              </p>

              <div className="mt-auto space-y-3 w-full flex flex-col items-center">
                <div>
                  <span className="text-[11px] text-stone-500 dark:text-purple-300 block">
                    {isSpanish ? "Desde" : "Starting at"}
                  </span>
                  <span className="text-xs text-stone-400 line-through block">
                    ${col.oldPrice.toFixed(2)}
                  </span>
                  <span className="text-xl font-black text-[#8B09CD] dark:text-amber-300">
                    ${col.price.toFixed(2)} USD
                  </span>
                </div>

                <Link
                  href={col.href}
                  className="inline-block bg-[#8B09CD] hover:bg-[#7405AD] text-white font-bold text-xs px-8 py-2.5 rounded-full shadow-md transition-transform hover:scale-105"
                >
                  {isSpanish ? "Comprar Ahora" : "Shop Now"}
                </Link>
              </div>
            </div>
          ))}
        </div>
      </section>

      {isBioModalOpen && (
        <CustomerBiometricModal isOpen={isBioModalOpen} onClose={() => setIsBioModalOpen(false)} />
      )}
    </div>
  );
}
