"use client";

import React from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { ArrowRight, ShieldCheck, Layers, Sparkles } from "lucide-react";

export function SealyCollectionsShowcase() {
  const pathname = usePathname();
  const isEnglish = pathname?.startsWith("/en");
  const isSpanish = !isEnglish;
  const prefix = isEnglish ? "/en" : "";

  const collections = [
    {
      id: "ortopedica",
      title: isSpanish ? "Línea Ortopédica" : "Orthopedic Line",
      subtitle: isSpanish ? "Soporte Lumbar Firme" : "Firm Lumbar Support",
      description: isSpanish
        ? "Resortes Bonnell reforzados y espuma de alta densidad para alinear tu columna toda la noche."
        : "Reinforced Bonnell coils and high-density foam for all-night spinal alignment.",
      badge: isSpanish ? "Más Vendida" : "Best Seller",
      image: "https://images.unsplash.com/photo-1631049307264-da0ec9d70304?w=800&auto=format&fit=crop&q=80",
      href: `${prefix}/productos?search=Ortopedico`,
      icon: ShieldCheck,
    },
    {
      id: "pocket-vip",
      title: isSpanish ? "Línea Pocket VIP" : "Pocket VIP Line",
      subtitle: isSpanish ? "Cero Transferencia de Movimiento" : "Zero Motion Transfer",
      description: isSpanish
        ? "Resortes encapsulados individualmente que se adaptan a cada zona de tu cuerpo sin interrupciones."
        : "Individually encased pocket coils that contour to your body without partner disturbance.",
      badge: isSpanish ? "Confort Hotelero" : "Hotel Comfort",
      image: "https://images.unsplash.com/photo-1540518614846-7ede433c4550?w=800&auto=format&fit=crop&q=80",
      href: `${prefix}/productos?search=Pocket`,
      icon: Layers,
    },
    {
      id: "hibrida-elite",
      title: isSpanish ? "Línea Híbrida & Gel" : "Hybrid & Gel Line",
      subtitle: isSpanish ? "Doble Pillow Top + Memory Foam" : "Double Pillow Top + Memory Foam",
      description: isSpanish
        ? "La combinación perfecta entre frescura termorreguladora y alivio profundo de puntos de presión."
        : "The ultimate blend of cooling memory foam and deep pressure-point relief.",
      badge: isSpanish ? "Edición Elite" : "Elite Edition",
      image: "https://images.unsplash.com/photo-1584100936595-c0654b55a2e2?w=800&auto=format&fit=crop&q=80",
      href: `${prefix}/productos?search=King`,
      icon: Sparkles,
    },
  ];

  return (
    <section className="w-full bg-white dark:bg-[#0D0115] py-14 sm:py-20 border-b border-purple-100 dark:border-purple-900/40 select-none">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Trust Strip estilo Sealy en Morado */}
        <div className="mb-12 rounded-2xl bg-gradient-to-r from-[#12021E] via-[#5B21B6] to-[#8B09CD] text-white p-5 sm:p-6 flex flex-col sm:flex-row items-center justify-between gap-4 shadow-lg">
          <div className="text-center sm:text-left">
            <span className="text-[10px] font-black uppercase tracking-[0.25em] text-amber-300 block">
              {isSpanish ? "RESPALDAMOS TU COLUMNA CADA NOCHE" : "WE HAVE YOUR BACK EVERY NIGHT"}
            </span>
            <h2 className="text-lg sm:text-2xl font-serif font-black text-white mt-0.5">
              {isSpanish
                ? "La Mega Tienda #1 del Colchón en Barinas"
                : "#1 Mattress Store in Barinas"}
            </h2>
          </div>
          <Link
            href={`${prefix}/productos`}
            className="px-6 py-3 rounded-full bg-white text-[#8B09CD] hover:bg-purple-50 font-black text-xs uppercase tracking-wider shadow-md transition-transform hover:scale-105 shrink-0 flex items-center gap-2"
          >
            <span>{isSpanish ? "Explorar Catálogo" : "Shop Mattresses"}</span>
            <ArrowRight size={14} />
          </Link>
        </div>

        {/* Título de Colecciones */}
        <div className="text-center max-w-2xl mx-auto mb-10 space-y-2">
          <span className="text-[11px] font-black uppercase tracking-[0.25em] text-[#8B09CD] dark:text-[#D8B4FE]">
            {isSpanish ? "TECNOLOGÍA DEL DESCANSO" : "SLEEP TECHNOLOGY"}
          </span>
          <h3 className="text-2xl sm:text-4xl font-serif font-black text-[#12021E] dark:text-white tracking-tight">
            {isSpanish ? "Nuestras Colecciones Más Populares" : "Our Most Popular Collections"}
          </h3>
        </div>

        {/* 3 Tarjetas de Colección estilo Sealy en Morado */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 lg:gap-8">
          {collections.map((col) => {
            const Icon = col.icon;
            return (
              <Link
                key={col.id}
                href={col.href}
                className="group rounded-3xl overflow-hidden bg-[#FAF2FF]/60 dark:bg-[#1A032A] border border-purple-200/80 dark:border-purple-800/60 shadow-sm hover:shadow-xl hover:border-[#8B09CD] transition-all duration-300 flex flex-col"
              >
                <div className="relative h-56 sm:h-64 overflow-hidden">
                  <img
                    src={col.image}
                    alt={col.title}
                    className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-700"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-[#12021E]/70 via-transparent to-transparent" />
                  <span className="absolute top-4 left-4 bg-[#8B09CD] text-white text-[10px] font-black uppercase tracking-wider px-3 py-1 rounded-full shadow-md">
                    {col.badge}
                  </span>
                  <div className="absolute bottom-4 left-4 right-4 text-white">
                    <span className="text-[10px] font-bold uppercase tracking-widest text-purple-200 flex items-center gap-1.5">
                      <Icon size={12} className="text-amber-300" />
                      {col.subtitle}
                    </span>
                    <h4 className="text-xl font-serif font-black">{col.title}</h4>
                  </div>
                </div>

                <div className="p-6 flex flex-col justify-between flex-1">
                  <p className="text-xs sm:text-sm text-stone-600 dark:text-purple-100/80 leading-relaxed mb-5">
                    {col.description}
                  </p>
                  <span className="inline-flex items-center gap-2 text-xs font-black uppercase tracking-wider text-[#8B09CD] dark:text-[#D8B4FE] group-hover:translate-x-1 transition-transform">
                    <span>{isSpanish ? "Ver Colección" : "Shop Collection"}</span>
                    <ArrowRight size={14} />
                  </span>
                </div>
              </Link>
            );
          })}
        </div>
      </div>
    </section>
  );
}
