"use client";

import React, { useState } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { ShoppingCart, Menu, X, Fingerprint } from "lucide-react";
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
    { href: `${prefix}/productos`, label: isSpanish ? "Catálogo" : "Catalog" },
    { href: `${prefix}/productos?cat=Bases`, label: isSpanish ? "Bases y Somieres" : "Bases" },
    { href: `${prefix}/productos?cat=Almohadas`, label: isSpanish ? "Almohadas" : "Pillows" },
    { href: `${prefix}/nosotros`, label: isSpanish ? "Nosotros" : "About Us" },
    { href: `${prefix}/rastreo`, label: isSpanish ? "Rastreo" : "Tracking" },
    { href: `${prefix}/contacto`, label: isSpanish ? "Contacto" : "Contact" },
  ];

  const fallbackCollections = [
    {
      _id: "col-1", pill: isSpanish ? "Confort Clásico" : "Classic Comfort",
      name: isSpanish ? "Ortopédico Luxury" : "Orthopedic Luxury",
      reviews: "128", promo: isSpanish ? "Ahorra hasta $80" : "Save up to $80",
      description: isSpanish ? "Soporte lumbar firme y resortes reforzados." : "Firm lumbar support and reinforced coils.",
      oldPrice: 260, price: 180, badge: isSpanish ? "AHORRA $80" : "SAVE $80",
      image: "https://images.unsplash.com/photo-1631049307264-da0ec9d70304?w=700&auto=format&fit=crop&q=80",
      href: `${prefix}/productos?search=Ortopedico`,
    },
    {
      _id: "col-2", pill: isSpanish ? "Más Popular" : "Most Popular",
      name: isSpanish ? "Pocket VIP Hybrid" : "Pocket VIP Hybrid",
      reviews: "240", promo: isSpanish ? "Ahorra hasta $100" : "Save up to $100",
      description: isSpanish ? "Resortes independientes + Memory Foam." : "Pocket coils + Memory Foam.",
      oldPrice: 360, price: 260, badge: isSpanish ? "AHORRA $100" : "SAVE $100",
      image: "https://images.unsplash.com/photo-1540518614846-7ede433c4550?w=700&auto=format&fit=crop&q=80",
      href: `${prefix}/productos?search=Pocket`,
    },
    {
      _id: "col-3", pill: isSpanish ? "Más Avanzado" : "Most Advanced",
      name: isSpanish ? "King Imperial Elite" : "King Imperial Elite",
      reviews: "304", promo: isSpanish ? "Ahorra $120 + Almohadas" : "Save $120 + Pillows",
      description: isSpanish ? "Doble Pillow Top, gel refrescante, 10 años garantía." : "Double Pillow Top, cooling gel, 10yr warranty.",
      oldPrice: 460, price: 340, badge: "ELITE VIP",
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
    <div className="w-full min-h-screen bg-dark-surface text-dark-on-surface font-body antialiased">
      {/* Top Announcement Bar */}
      <div className="bg-dark-surface-container-lowest border-b border-dark-outline-variant">
        <div className="max-w-[1280px] mx-auto px-gutter-md lg:px-page-margin py-2 flex flex-wrap items-center justify-between gap-gutter-sm">
          <div className="flex items-center gap-gutter-sm">
            <span className="inline-block w-2 h-2 rounded-full bg-success" role="status"></span>
            <p className="font-price text-label-sm text-dark-on-surface-variant">
              SEMANA DE MEGA OFERTAS — HASTA 30% OFF + ALMOHADAS EN MODELOS SELECCIONADOS
            </p>
          </div>
          <div className="hidden sm:flex items-center gap-gutter-md">
            <span className="font-price text-label-sm text-dark-on-surface-variant">AV. SUCRE, BARINAS</span>
            <a href="#catalogo" className="font-price text-label-sm text-dark-primary hover:underline">VER OFERTAS</a>
          </div>
        </div>
      </div>

      {/* Sticky Editorial Header */}
      <header className="sticky top-0 z-40 bg-dark-surface/95 backdrop-blur-md border-b border-dark-outline-variant">
        <div className="max-w-[1280px] mx-auto px-gutter-md lg:px-page-margin h-20 flex items-center justify-between gap-gutter-lg">
          <Link href={prefix || "/"} className="flex items-center gap-gutter-md shrink-0" aria-label="La Mega Tienda del Colchón">
            <img src="/images/logo-mega.jpg" alt="Logo" className="h-11 w-auto rounded-sm border border-dark-outline-variant object-contain" />
          </Link>
          <nav aria-label="Principal" className="hidden lg:flex items-center gap-gutter-xl">
            {navLinks.map((link) => {
              const isActive = pathname === link.href || (link.href === "/" && pathname === "/");
              return (
                <Link key={link.href} href={link.href}
                  className={`font-label text-label-lg transition-colors ${
                    isActive ? "text-dark-on-surface border-b-2 border-dark-primary pb-0.5" : "text-dark-on-surface-variant hover:text-dark-primary"
                  }`}
                >
                  {link.label}
                </Link>
              );
            })}
          </nav>
          <div className="flex items-center gap-gutter-sm">
            <a href="https://wa.me/584141584360" target="_blank" rel="noopener"
              className="hidden sm:inline-flex items-center justify-center gap-gutter-sm px-gutter-lg py-3 rounded bg-dark-secondary-container text-dark-on-secondary-container border border-dark-outline-variant font-label text-label-lg hover:bg-dark-surface-container-highest">
              <span className="material-symbols-outlined text-title-md" aria-hidden="true">chat</span>
              <span className="font-label text-label-lg">0414-1584360</span>
            </a>
            <button id="open-cart-btn" type="button" aria-label="Carrito"
              className="relative inline-flex items-center justify-center w-11 h-11 rounded bg-dark-surface-container text-dark-on-surface border border-dark-outline-variant hover:bg-dark-surface-container-high">
              <span className="material-symbols-outlined text-title-lg" aria-hidden="true">shopping_bag</span>
              <span id="cart-count-badge" className="absolute -top-1.5 -right-1.5 min-w-[20px] h-5 px-1.5 rounded-full bg-dark-primary text-dark-on-primary font-price text-label-sm tabular-nums">{totalCount}</span>
            </button>
          </div>
        </div>
      </header>

      <main>
        {/* Hero */}
        <section id="inicio" className="reveal-section relative overflow-hidden bg-dark-surface border-b border-dark-outline-variant">
          <div className="pointer-events-none absolute inset-0 opacity-10" aria-hidden="true">
            <svg className="w-full h-full text-dark-primary" xmlns="http://www.w3.org/2000/svg">
              <defs>
                <pattern id="sleep-motif" width="160" height="160" patternUnits="userSpaceOnUse">
                  <rect x="20" y="36" width="56" height="36" rx="4" fill="none" stroke="currentColor" strokeWidth="1" />
                  <path d="M24 36 V24 H72 V36" fill="none" stroke="currentColor" strokeWidth="1" />
                  <rect x="28" y="28" width="18" height="8" rx="2" fill="none" stroke="currentColor" strokeWidth="1" />
                  <rect x="50" y="28" width="18" height="8" rx="2" fill="none" stroke="currentColor" strokeWidth="1" />
                  <rect x="104" y="96" width="32" height="32" rx="3" fill="none" stroke="currentColor" strokeWidth="1" />
                  <line x1="104" y1="112" x2="136" y2="112" stroke="currentColor" strokeWidth="1" />
                </pattern>
              </defs>
              <rect width="100%" height="100%" fill="url(#sleep-motif)" />
            </svg>
          </div>
          <div className="relative max-w-[1280px] mx-auto px-gutter-md lg:px-page-margin py-12 lg:py-20 grid grid-cols-1 lg:grid-cols-12 gap-gutter-xl items-center">
            <div className="lg:col-span-6 flex flex-col gap-gutter-lg">
              <div className="inline-flex items-center gap-gutter-sm self-start px-3 py-1.5 rounded-full bg-dark-surface-container border border-dark-outline-variant">
                <span className="material-symbols-outlined text-accent-gold text-title-md" style={{ fontVariationSettings: "'FILL' 1" }} aria-hidden="true">verified</span>
                <span className="font-price text-label-sm text-dark-on-surface">BARINAS • GARANTÍA DIRECTA DE FÁBRICA</span>
              </div>
              <h1 className="font-headline text-dark-on-surface text-balance" style={{ fontSize: "40px", lineHeight: "46px", letterSpacing: "-0.25px" }}>
                Descanso Ortopédico de Autor en Barinas
              </h1>
              <p className="font-body text-body-lg text-dark-on-surface-variant max-w-prose text-pretty">
                Colchones ortopédicos, resortes independientes Pocket y Memory Foam diseñados para alinear tu columna. Despacho el mismo día en Barinas y envíos a toda Venezuela.
              </p>
              <div className="flex flex-wrap items-center gap-gutter-md pt-gutter-xs">
                <a href="#catalogo" className="inline-flex items-center justify-center gap-gutter-sm px-gutter-lg py-3 rounded bg-dark-primary text-dark-on-primary font-label text-label-lg hover:bg-dark-on-primary-container transition-colors">
                  <span className="font-label text-label-lg">Explorar Colchones</span>
                  <span className="material-symbols-outlined text-title-md" aria-hidden="true">arrow_downward</span>
                </a>
                <a href="https://wa.me/584141584360" target="_blank" rel="noopener"
                  className="inline-flex items-center justify-center gap-gutter-sm px-gutter-lg py-3 rounded bg-dark-surface-container text-dark-on-surface border border-dark-outline-variant font-label text-label-lg hover:bg-dark-surface-container-high">
                  <span className="material-symbols-outlined text-title-md text-dark-primary" aria-hidden="true">support_agent</span>
                  <span className="font-label text-label-lg">Asesoría Personalizada</span>
                </a>
              </div>
            </div>
            <div className="lg:col-span-6 flex flex-col gap-gutter-md">
              <div className="relative rounded-lg overflow-hidden border border-dark-outline-variant bg-dark-surface-container-low">
                <img src="https://lh3.googleusercontent.com/aida/ALJJyrAeBiJqaDtjaUP3009rfqyGGzUrYQRrGe91MF__5ZpRu0HD_AeSIAB8xUnUmk3unZ2SQPbgarJG6_rJ-lVWPiWKN40nBInhC9WNL6c4Emg5C6NYAwTqTkCQcT7VAvaaQZ-lAUhpbli33P-bRCHBwA33RysGGIyHEWckqy_QhTVJcbZwhleF5BBTxccDoWRFJlp0S3rkcv5-D6P-_BqFxG6bKxPYFJTgGzQd8tn5bxwUZhtmNEqvAnkJ" alt="Colchón ortopédico" className="w-full h-72 sm:h-96 object-cover" />
                <div className="absolute inset-0 bg-gradient-to-t from-dark-surface-container-lowest via-dark-surface-container-lowest/40 to-transparent" />
                <div className="absolute bottom-0 inset-x-0 p-gutter-lg flex flex-col sm:flex-row sm:items-end justify-between gap-gutter-md">
                  <div className="flex flex-col gap-gutter-xs">
                    <span className="font-price text-label-sm text-accent-gold">EVENTO ESPECIAL DE DESCANSO</span>
                    <p className="font-headline text-headline-md text-dark-on-surface">Ahorra hasta $120 USD</p>
                    <p className="font-body text-body-md text-dark-on-surface-variant">Línea Ortopédica &amp; Pocket VIP • Envío gratis en Barinas</p>
                  </div>
                  <a href="#catalogo" className="shrink-0 inline-flex items-center gap-gutter-xs px-gutter-md py-2.5 rounded bg-dark-primary text-dark-on-primary font-label text-label-lg hover:bg-dark-on-primary-container transition-colors">
                    <span className="font-label text-label-lg">Ver Modelos</span>
                  </a>
                </div>
              </div>
            </div>
          </div>

          {/* Trust Bar */}
          <div className="border-t border-dark-outline-variant bg-dark-surface-container-lowest/60">
            <div className="max-w-[1280px] mx-auto px-gutter-md lg:px-page-margin grid grid-cols-2 lg:grid-cols-4 divide-y sm:divide-y-0 sm:divide-x divide-dark-outline-variant">
              {[["workspace_premium", "#1 en Barinas", "Calidad certificada"], ["local_shipping", "Despacho Rápido", "Entrega hoy en Barinas"], ["payments", "Pagos Flexibles", "Pago Móvil • Zelle • USD"], ["shield", "10 Años Garantía", "Respaldo directo de fábrica"]].map(([icon, t1, t2]) => (
                <div key={icon} className="py-gutter-lg sm:pr-gutter-lg flex items-center gap-gutter-md">
                  <span className={`material-symbols-outlined text-dark-primary text-headline-md`} aria-hidden="true">{icon}</span>
                  <div>
                    <p className="font-title text-title-md text-dark-on-surface">{t1}</p>
                    <p className="font-body text-body-md text-dark-on-surface-variant">{t2}</p>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* Línea Ortopédica Editorial Split */}
        <section id="ortopedica" className="reveal-section bg-dark-surface-container-low border-b border-dark-outline-variant py-16 lg:py-24">
          <div className="max-w-[1280px] mx-auto px-gutter-md lg:px-page-margin grid grid-cols-1 lg:grid-cols-12 gap-gutter-xl items-center">
            <div className="lg:col-span-6">
              <div className="rounded-lg overflow-hidden border border-dark-outline-variant bg-dark-surface-container">
                <img src="https://lh3.googleusercontent.com/aida/ALJJyrB2Bgs9lR9kIfeuZZS7QhcTHaejsbJKbLl8PMXIxLt_Me27SlymaqK0nQ-ZYSn1ZwwjN7CAi3Mt9qqw9_7dZYRQk5B4io8UPnyFhnwyLNeRQQUANfkHwsO_M8kP5Zxz0NBM_AkNy_ZnYruGUDoh7fLkEN2D4YYPxpGmwdwIq4teWf_nH-gm429E8pY2B5SN-0CtHeEOWTtj4wrk38mED141X_bnyFQ0mZ3VO7qs5cFloGB30FYvxl3cQr_N" alt="Detalle colchón ortopédico" className="w-full h-80 lg:h-[420px] object-cover" />
              </div>
            </div>
            <div className="lg:col-span-6 flex flex-col gap-gutter-lg">
              <span className="font-price text-label-sm text-dark-primary">LÍNEA ORTOPÉDICA • AV. SUCRE</span>
              <h2 className="font-headline text-headline-lg text-dark-on-surface text-balance" style={{ fontSize: "40px", lineHeight: "46px", letterSpacing: "-0.25px" }}>
                Respaldamos tu espalda cada noche.
              </h2>
              <p className="font-body text-body-lg text-dark-on-surface-variant text-pretty">
                ¿Amaneces con tensión lumbar? Nuestros sistemas ortopédicos y resortes independientes Pocket distribuyen el peso de forma uniforme para mantener tu columna alineada sin puntos de presión.
              </p>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-gutter-md pt-gutter-xs">
                <div className="p-gutter-md rounded bg-dark-surface-container border border-dark-outline-variant flex items-start gap-gutter-sm">
                  <span className="material-symbols-outlined text-dark-primary text-title-lg" aria-hidden="true">architecture</span>
                  <div>
                    <p className="font-title text-title-md text-dark-on-surface">Alineación Lumbar</p>
                    <p className="font-body text-body-md text-dark-on-surface-variant">Firmeza calibrada por zona</p>
                  </div>
                </div>
                <div className="p-gutter-md rounded bg-dark-surface-container border border-dark-outline-variant flex items-start gap-gutter-sm">
                  <span className="material-symbols-outlined text-dark-primary text-title-lg" aria-hidden="true">ac_unit</span>
                  <div>
                    <p className="font-title text-title-md text-dark-on-surface">Tejido Fresco</p>
                    <p className="font-body text-body-md text-dark-on-surface-variant">Jacquard transpirable</p>
                  </div>
                </div>
              </div>
              <div className="mt-4">
                <a href="#catalogo" className="inline-flex items-center justify-center gap-gutter-sm px-gutter-lg py-3 rounded bg-dark-secondary-container text-dark-on-secondary-container border border-dark-outline-variant font-label text-label-lg hover:bg-dark-surface-container-highest transition-colors">
                  <span className="font-label text-label-lg">Ver Línea Ortopédica</span>
                  <span className="material-symbols-outlined text-title-md" aria-hidden="true">arrow_forward</span>
                </a>
              </div>
            </div>
          </div>
        </section>

        {/* Catálogo */}
        <section id="catalogo" className="reveal-section bg-dark-surface border-b border-dark-outline-variant py-16 lg:py-24">
          <div className="max-w-[1280px] mx-auto px-gutter-md lg:px-page-margin flex flex-col gap-gutter-xl">
            <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-gutter-lg">
              <div className="flex flex-col gap-gutter-sm">
                <span className="font-price text-label-sm text-dark-primary">CATÁLOGO EN STOCK • DESPACHO INMEDIATO</span>
                <h2 className="font-headline text-headline-lg text-dark-on-surface" style={{ fontSize: "40px", lineHeight: "46px", letterSpacing: "-0.25px" }}>
                  Nuestras Colecciones Más Populares
                </h2>
              </div>
              <div data-component-id="tabs-horizontal" className="inline-flex flex-wrap items-center gap-gutter-xs p-gutter-xs rounded-full bg-dark-surface-container border border-dark-outline-variant">
                {["Todos (4)", "Ortopédicos", "Pocket VIP", "Combos & Almohadas"].map((label, i) => (
                  <button key={label} role="tab" aria-selected={i === 0}
                    className={`font-label text-label-lg transition-colors ${i === 0 ? "bg-dark-primary text-dark-on-primary" : "text-dark-on-surface-variant hover:text-dark-on-surface hover:bg-dark-surface-container"}`}>
                    {label}
                  </button>
                ))}
              </div>
            </div>
            <div id="product-grid" className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-4 gap-gutter-lg items-stretch">
              {featuredCollections.map((col) => (
                <article key={String(col._id)} data-category={col.pill} className="product-card flex flex-col justify-between gap-gutter-md p-gutter-lg rounded-md bg-dark-surface-container border border-dark-outline-variant hover:bg-dark-surface-container-high transition-colors">
                  <div className="flex flex-col gap-gutter-md">
                    <div className="relative rounded overflow-hidden bg-dark-surface-container-low">
                      <img src={col.image} alt={col.name} className="w-full h-48 object-cover" />
                      <span className="absolute top-3 left-3 px-2.5 py-1 rounded-full bg-dark-surface-container-lowest/90 border border-dark-outline-variant font-price text-label-sm text-dark-primary">
                        {col.badge}
                      </span>
                    </div>
                    <header className="flex flex-col gap-gutter-xs">
                      <div className="flex items-center justify-between gap-gutter-xs">
                        <span className="font-price text-label-sm text-dark-on-surface-variant">{col.pill}</span>
                        <span className="font-price text-label-sm text-star-neon tabular-nums">★ 4.8 ({col.reviews})</span>
                      </div>
                      <h3 className="font-headline text-headline-md text-dark-on-surface">{col.name}</h3>
                      <p className="font-body text-body-md text-dark-on-surface-variant">{col.description}</p>
                    </header>
                  </div>
                  <footer className="flex items-center justify-between pt-gutter-md border-t border-dark-outline-variant">
                    <div>
                      <span className="block font-price text-label-sm text-dark-on-surface-variant line-through tabular-nums">${col.oldPrice.toFixed(2)}</span>
                      <span className="font-price text-price-lg text-dark-primary tabular-nums">${col.price.toFixed(2)}</span>
                    </div>
                    <button type="button" data-product={col.name} data-price={col.price} className="add-to-cart-btn px-gutter-md py-2.5 rounded bg-dark-primary text-dark-on-primary font-label text-label-lg hover:bg-dark-on-primary-container transition-colors">
                      <span className="font-label text-label-lg">Agregar</span>
                    </button>
                  </footer>
                </article>
              ))}
            </div>
          </div>
        </section>

        {/* Despacho Barinas & Showroom */}
        <section id="despacho" className="reveal-section bg-dark-surface-container-low border-b border-dark-outline-variant py-16 lg:py-24">
          <div className="max-w-[1280px] mx-auto px-gutter-md lg:px-page-margin">
            <div className="rounded-lg bg-dark-surface-container border border-dark-outline-variant overflow-hidden grid grid-cols-1 lg:grid-cols-12">
              <div className="lg:col-span-6 p-gutter-lg lg:p-gutter-xl flex flex-col justify-between gap-gutter-lg border-b lg:border-b-0 lg:border-r border-dark-outline-variant">
                <div className="flex flex-col gap-gutter-md">
                  <span className="font-price text-label-sm text-dark-primary">DESPACHO RÁPIDO EN BARINAS Y ENVÍOS NACIONALES</span>
                  <h2 className="font-headline text-headline-md text-dark-on-surface text-balance">¿Quieres recibir tu colchón nuevo hoy mismo en casa?</h2>
                  <p className="font-body text-body-lg text-dark-on-surface-variant text-pretty">
                    Entregamos colchones sellados de fábrica en toda Barinas y coordinamos envíos asegurados al resto del país con Pago Móvil, Zelle o efectivo.
                  </p>
                  <div className="flex flex-wrap gap-gutter-sm pt-gutter-xs">
                    {["Av. Sucre / Centro", "Alto Barinas", "La Cinqueña", "Ciudad Varyná", "Los Pozones", "Barinitas • Socopó", "Guanare • Nacional"].map((zone) => (
                      <span key={zone} className="px-3 py-1.5 rounded-full bg-dark-surface-container-high border border-dark-outline-variant font-price text-label-sm text-dark-on-surface">{zone}</span>
                    ))}
                  </div>
                </div>
                <div className="flex flex-wrap items-center gap-gutter-md pt-gutter-md border-t border-dark-outline-variant">
                  <a href="https://wa.me/584141584360" target="_blank" rel="noopener"
                    className="inline-flex items-center justify-center gap-gutter-sm px-gutter-lg py-3 rounded bg-dark-primary text-dark-on-primary font-label text-label-lg hover:bg-dark-on-primary-container transition-colors">
                    <span className="material-symbols-outlined text-title-md" aria-hidden="true">chat</span>
                    <span className="font-label text-label-lg">Pedir por WhatsApp</span>
                  </a>
                  <span className="font-price text-label-sm text-dark-on-surface-variant tabular-nums">TEL: 0414-1584360</span>
                </div>
              </div>
              <div id="showroom" className="lg:col-span-6 flex flex-col">
                <img src="https://lh3.googleusercontent.com/aida/ALJJyrAZRFFKW3nmU645Xg54eAFxriZYGdGhLQcd9Hhv_Ih9JLnZihJMI-7SeRWzFpaL7Lc-MB2WD0zFCXbv_J3cBnuxt9z2wD-Prl06fgWzvkkhMLuSh7J4hmXKjrW-xy3LURKF9QrP3155Q2zWmTldH2pQEQTOeMDf3zc6pr1NkjXV7O2plJkyZlKLSn83h_x-L7eZQ7JMrBzsIG_s6rbTG1OamzdwPsXhDSKBv3JR_VysG6_odKWNayQ1imdG" alt="Showroom Barinas" className="w-full h-60 object-cover border-b border-dark-outline-variant" />
                <div className="p-gutter-lg lg:p-gutter-xl flex flex-col gap-gutter-md flex-1 justify-between">
                  <div className="flex flex-col gap-gutter-xs">
                    <span className="font-price text-label-sm text-dark-primary">SHOWROOM BARINAS • TIENDA FÍSICA</span>
                    <h3 className="font-headline text-headline-md text-dark-on-surface">Avenida Sucre, Barinas 5201</h3>
                    <p className="font-body text-body-md text-dark-on-surface-variant">
                      Prueba cada colchón en tienda, retiro inmediato y asesoría personalizada sin compromiso.
                    </p>
                  </div>
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-gutter-md pt-gutter-sm border-t border-dark-outline-variant">
                    <div>
                      <span className="block font-price text-label-sm text-dark-on-surface-variant">CORREO</span>
                      <span className="font-body text-body-md text-dark-on-surface">contacto@lamegatiendadelcolchon.com</span>
                    </div>
                    <div className="sm:text-right flex sm:justify-end items-center">
                      <a href="https://maps.google.com/?q=Avenida+Sucre+Barinas+Venezuela" target="_blank" rel="noopener"
                        className="inline-flex items-center gap-gutter-xs font-label text-label-lg text-dark-primary hover:underline">
                        <span className="material-symbols-outlined text-title-md" aria-hidden="true">location_on</span>
                        <span className="font-label text-label-lg">Abrir en Google Maps</span>
                      </a>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* Reseñas */}
        <section id="resenas" className="reveal-section bg-dark-surface border-b border-dark-outline-variant py-16 lg:py-24">
          <div className="max-w-[1280px] mx-auto px-gutter-md lg:px-page-margin flex flex-col gap-gutter-xl">
            <div className="flex flex-col md:flex-row md:items-end justify-between gap-gutter-md">
              <div className="flex flex-col gap-gutter-xs">
                <span className="font-price text-label-sm text-accent-gold">RESEÑAS VERIFICADAS EN BARINAS</span>
                <h2 className="font-headline text-headline-lg text-dark-on-surface" style={{ fontSize: "40px", lineHeight: "46px", letterSpacing: "-0.25px" }}>
                  Lo que dicen nuestros clientes
                </h2>
              </div>
              <div className="flex items-center gap-gutter-md px-gutter-md py-2.5 rounded bg-dark-surface-container border border-dark-outline-variant">
                <span className="material-symbols-outlined text-star-neon text-title-lg" style={{ fontVariationSettings: "'FILL' 1" }} aria-hidden="true">star</span>
                <span className="font-price text-price-lg text-dark-on-surface tabular-nums">4.9 / 5.0</span>
                <span className="font-body text-body-md text-dark-on-surface-variant">+180 opiniones en Barinas</span>
              </div>
            </div>
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-gutter-lg items-stretch">
              <div className="lg:col-span-8 grid grid-cols-1 md:grid-cols-3 gap-gutter-md">
                {["Carlos M.", "Alejandro V.", "Mariana R."].map((author, i) => (
                  <article key={author} className="flex flex-col justify-between gap-gutter-md p-gutter-lg rounded-md bg-dark-surface-container border border-dark-outline-variant">
                    <div className="flex flex-col gap-gutter-sm">
                      <span className="font-price text-label-sm text-star-neon">★★★★★</span>
                      <p className="font-body text-body-md text-dark-on-surface text-pretty">
                        {i === 0 ? "¡Excelente colchón ortopédico! Se terminaron mis dolores de espalda y la entrega en Alto Barinas fue el mismo día." : i === 1 ? "Compré un combo Queen con almohadas viscoelásticas en la tienda de la Av. Sucre. Atención de primera y súper cómodo." : "La calidad de las telas y la garantía directa de fábrica me dieron total confianza. Recomendados 100% en Barinas."}
                      </p>
                    </div>
                    <footer className="pt-gutter-sm border-t border-dark-outline-variant">
                      <p className="font-title text-title-md text-dark-on-surface">{author}</p>
                      <p className="font-price text-label-sm text-dark-on-surface-variant">{i === 0 ? "ALTO BARINAS" : i === 1 ? "AV. SUCRE" : "CIUDAD VARYNÁ"}</p>
                    </footer>
                  </article>
                ))}
              </div>
              <aside className="lg:col-span-4 p-gutter-lg rounded-md bg-dark-surface-container-high border border-dark-outline-variant flex flex-col justify-between gap-gutter-md">
                <div className="flex items-center justify-between gap-gutter-sm">
                  <div>
                    <span className="font-price text-label-sm text-dark-primary">COMUNIDAD</span>
                    <p className="font-title text-title-md text-dark-on-surface">@lamegatiendadelcolchon</p>
                  </div>
                  <a href="https://instagram.com/lamegatiendadelcolchon" target="_blank" rel="noopener"
                    className="px-3 py-1.5 rounded bg-dark-primary text-dark-on-primary font-label text-label-lg">
                    <span className="font-label text-label-lg">Seguir</span>
                  </a>
                </div>
                <img src="https://lh3.googleusercontent.com/aida/ALJJyrCo1JTnrANuQYtwB6FYdvgnwI7z4xWw-WbXdKt_nV8kfDL5BaHRKIZMufXbsLPOKkmR_R25uPP4VZ9B3659c3ztF82F2HxfK415L6JrCYNzXaxq4FfgFwVgG6IxFXo1N4_FF0pCHvMtmNIF-ou5bK0p_0ZXmqngrr-GAfa8duI-B7fQMyl8gX36q8RXqkTuvig8eHpdEn-x_e7P0IlPoSCVXt3H8B_8evAUoyT2984J_Z4_zp0cUNXtoY-rUcmwloM" alt="Entrega colchón" className="w-full h-36 object-cover rounded border border-dark-outline-variant" />
                <p className="font-body text-body-md text-dark-on-surface-variant">
                  Entregas diarias en toda Barinas, combos de descanso y asesoría en vivo desde nuestro showroom en Av. Sucre.
                </p>
              </aside>
            </div>
          </div>
        </section>

        {/* Footer */}
        <footer className="bg-dark-surface-container-lowest border-t border-dark-outline-variant pb-16">
          <div className="max-w-[1280px] mx-auto px-gutter-md lg:px-page-margin py-12 lg:py-16 grid grid-cols-1 md:grid-cols-12 gap-gutter-xl">
            <div className="md:col-span-4 flex flex-col gap-gutter-md">
              <img src="/images/logo-mega.jpg" alt="Logo La Mega Tienda del Colchón" className="h-12 w-auto self-start rounded-sm border border-dark-outline-variant object-contain" />
              <p className="font-body text-body-md text-dark-on-surface-variant">
                Avenida Sucre, Barinas 5201, Venezuela • Envíos a toda Venezuela • 0414-1584360
              </p>
            </div>
            <div className="md:col-span-4 flex flex-col gap-gutter-sm">
              <h3 className="font-price text-label-sm text-dark-primary">HORARIO DE TIENDA</h3>
              <p className="font-body text-body-md text-dark-on-surface-variant">Lunes a Viernes: 8:30 AM – 6:00 PM</p>
              <p className="font-body text-body-md text-dark-on-surface-variant">Sábado: 9:00 AM – 5:00 PM</p>
              <p className="font-body text-body-md text-dark-on-surface-variant">Domingo: Atención por WhatsApp y entregas</p>
            </div>
            <div className="md:col-span-4 flex flex-col gap-gutter-md">
              <h3 className="font-price text-label-sm text-dark-primary">RECIBE OFERTAS DE COLCHONES</h3>
              <form id="newsletter-form" className="flex flex-col sm:flex-row gap-gutter-sm">
                <label className="relative flex-1 flex items-center">
                  <span className="sr-only">Correo electrónico</span>
                  <span aria-hidden="true" className="material-symbols-outlined absolute left-3 text-dark-on-surface-variant text-title-md">mail</span>
                  <input type="email" required placeholder="tu@correo.com" inputmode="email"
                    className="w-full pl-10 pr-gutter-md py-3 rounded bg-dark-surface-container text-dark-on-surface placeholder-dark-outline border border-dark-outline-variant focus:border-dark-primary focus:ring-1 focus:ring-dark-primary font-body text-body-md" />
                </label>
                <button type="submit"
                  className="self-center inline-flex items-center justify-center gap-gutter-sm px-gutter-lg py-3 rounded bg-dark-primary text-dark-on-primary font-label text-label-lg hover:bg-dark-on-primary-container transition-colors">
                  <span className="font-label text-label-lg">Suscribirme</span>
                </button>
              </form>
              <p id="newsletter-feedback" className="hidden font-body text-body-md text-success">¡Listo! Te enviaremos nuestras próximas promociones en Barinas.</p>
            </div>
          </div>
          <div className="border-t border-dark-outline-variant">
            <div className="max-w-[1280px] mx-auto px-gutter-md lg:px-page-margin py-gutter-lg flex flex-wrap items-center justify-between gap-gutter-md">
              <p className="font-price text-label-sm text-dark-on-surface-variant">
                © 2026 LA MEGA TIENDA DEL COLCHÓN • PAGO MÓVIL • ZELLE • EFECTIVO USD • VISA • MASTERCARD • BINANCE
              </p>
              <div className="flex items-center gap-gutter-md">
                <a href="/productos" className="font-price text-label-sm text-dark-on-surface-variant hover:text-dark-primary">CATÁLOGO</a>
                <a href="/contacto" className="font-price text-label-sm text-dark-on-surface-variant hover:text-dark-primary">CONTACTO</a>
              </div>
            </div>
          </div>
        </footer>

        {/* Radio Colchón floating */}
        <div className="fixed bottom-5 right-5 z-40">
          <button id="radio-toggle" type="button"
            className="inline-flex items-center gap-gutter-sm px-gutter-md py-2.5 rounded-full bg-dark-surface-container-lowest border border-dark-outline-variant text-dark-on-surface shadow-lg hover:bg-dark-surface-container transition-colors">
            <span className="w-2.5 h-2.5 rounded-full bg-success" aria-hidden="true"></span>
            <span className="material-symbols-outlined text-title-md text-dark-primary" aria-hidden="true">radio</span>
            <span id="radio-label" className="font-price text-label-sm">RADIO COLCHÓN • EN VIVO</span>
            <span id="radio-play-icon" className="material-symbols-outlined text-title-md text-dark-primary" aria-hidden="true">play_arrow</span>
          </button>
        </div>

        {/* Cart Drawer */}
        <div id="cart-drawer" className="fixed inset-0 z-50 hidden" role="dialog" aria-modal="true" aria-labelledby="cart-title">
          <div id="cart-backdrop" className="fixed inset-0 bg-dark-surface-container-lowest/80" />
          <div className="fixed inset-y-0 right-0 w-full max-w-md bg-dark-surface-container border-l border-dark-outline-variant p-gutter-lg flex flex-col justify-between">
            <div className="flex flex-col gap-gutter-lg">
              <div className="flex items-center justify-between border-b border-dark-outline-variant pb-gutter-md">
                <h2 id="cart-title" className="font-headline text-headline-md text-dark-on-surface">Tu Pedido</h2>
                <button id="close-cart-btn" type="button" aria-label="Cerrar carrito"
                  className="w-10 h-10 rounded bg-dark-surface-container-low border border-dark-outline-variant flex items-center justify-center text-dark-on-surface">
                  <span className="material-symbols-outlined" aria-hidden="true">close</span>
                </button>
              </div>
              <div id="cart-items" className="flex flex-col gap-gutter-sm">
                <p className="font-body text-body-md text-dark-on-surface-variant">Aún no has agregado colchones a tu pedido.</p>
              </div>
            </div>
            <div className="border-t border-dark-outline-variant pt-gutter-md flex flex-col gap-gutter-md">
              <div className="flex items-center justify-between">
                <span className="font-title text-title-md text-dark-on-surface-variant">Total estimado</span>
                <span id="cart-total" className="font-price text-price-lg text-dark-primary tabular-nums">$0.00</span>
              </div>
              <a id="whatsapp-checkout" href="https://wa.me/584141584360" target="_blank" rel="noopener"
                className="w-full inline-flex items-center justify-center gap-gutter-sm px-gutter-lg py-3 rounded bg-dark-primary text-dark-on-primary font-label text-label-lg hover:bg-dark-on-primary-container transition-colors">
                <span className="material-symbols-outlined text-title-md" aria-hidden="true">chat</span>
                <span className="font-label text-label-lg">Coordinar por WhatsApp</span>
              </a>
            </div>
          </div>
        </div>

        {isBioModalOpen && (
          <CustomerBiometricModal isOpen={isBioModalOpen} onClose={() => setIsBioModalOpen(false)} />
        )}
      </main>

      <script>
        (function () {
          var reveals = document.querySelectorAll('.reveal-section');
          if ('IntersectionObserver' in window) {
            var observer = new IntersectionObserver(function (entries) {
              entries.forEach(function (entry) {
                if (entry.isIntersecting) {
                  entry.target.classList.remove('will-reveal');
                  entry.target.classList.add('is-visible');
                }
              });
            }, { threshold: 0.1 });
            reveals.forEach(function (el) { observer.observe(el); });
          }
          var cart = [];
          var drawer = document.getElementById('cart-drawer');
          var badge = document.getElementById('cart-count-badge');
          var itemsEl = document.getElementById('cart-items');
          var totalEl = document.getElementById('cart-total');
          function renderCart() {
            badge.textContent = String(cart.length);
            if (cart.length === 0) {
              itemsEl.innerHTML = '<p class="font-body text-body-md text-dark-on-surface-variant">Aún no has agregado colchones a tu pedido.</p>';
              totalEl.textContent = '$0.00';
              return;
            }
            var sum = 0;
            itemsEl.innerHTML = cart.map(function (item) {
              sum += item.price;
              return '<div class="flex items-center justify-between p-gutter-md rounded bg-dark-surface-container-low border border-dark-outline-variant"><span class="font-title text-title-md text-dark-on-surface">' + item.name + '</span><span class="font-price text-label-lg text-dark-primary tabular-nums">$' + item.price + '.00</span></div>';
            }).join('');
            totalEl.textContent = '$' + sum + '.00';
          }
          document.querySelectorAll('.add-to-cart-btn').forEach(function (btn) {
            btn.addEventListener('click', function () {
              cart.push({ name: btn.getAttribute('data-product'), price: Number(btn.getAttribute('data-price')) });
              renderCart();
              drawer.classList.remove('hidden');
            });
          });
          document.getElementById('open-cart-btn').addEventListener('click', function () { drawer.classList.remove('hidden'); });
          document.getElementById('close-cart-btn').addEventListener('click', function () { drawer.classList.add('hidden'); });
          document.getElementById('cart-backdrop').addEventListener('click', function () { drawer.classList.add('hidden'); });
          var radioPlaying = false;
          var radioBtn = document.getElementById('radio-toggle');
          var radioLabel = document.getElementById('radio-label');
          radioBtn.addEventListener('click', function () {
            radioPlaying = !radioPlaying;
            radioLabel.textContent = radioPlaying ? 'RADIO COLCHÓN • SONANDO' : 'RADIO COLCHÓN • EN VIVO';
          });
          document.getElementById('newsletter-form').addEventListener('submit', function (e) {
            e.preventDefault();
            document.getElementById('newsletter-feedback').classList.remove('hidden');
          });
        })();
      </script>
    </div>
  );
}
