"use client";

import React, { useState, useEffect } from "react";
import Link from "next/link";
import { MessageCircle, Star, Award, ShieldCheck } from "lucide-react";

interface LuxuryHeroSectionProps {
  siteConfig?: any;
  heroProducts?: any[];
  locale?: string;
}

export const LuxuryHeroSection: React.FC<LuxuryHeroSectionProps> = ({
  siteConfig,
  heroProducts = [],
  locale = "es",
}) => {
  const isEnglish = locale === "en";
  const prefix = isEnglish ? "/en" : "";
  const whatsappUrl =
    siteConfig?.whatsappUrl ||
    "https://wa.me/584141584360?text=Hola!%20Quisiera%20informaci%C3%B3n%20sobre%20colchones.";

  const fallbackProduct = {
    name: "Colchón Ortopédico Matrimonial Luxury",
    slug: "",
    price: 180.0,
    badge: "Más Vendido",
    images: ["https://images.unsplash.com/photo-1631049307264-da0ec9d70304?w=800&q=80&auto=format"],
  };

  const [currentProduct, setCurrentProduct] = useState<any>(
    heroProducts && heroProducts.length > 0 ? heroProducts[0] : fallbackProduct
  );

  useEffect(() => {
    if (heroProducts && heroProducts.length > 1) {
      const randomIndex = Math.floor(Math.random() * heroProducts.length);
      setCurrentProduct(heroProducts[randomIndex]);
    } else if (heroProducts && heroProducts.length === 1) {
      setCurrentProduct(heroProducts[0]);
    }
  }, [heroProducts]);

  const activeProduct = currentProduct || fallbackProduct;
  const productImage =
    activeProduct.images && activeProduct.images.length > 0 && activeProduct.images[0]
      ? activeProduct.images[0]
      : fallbackProduct.images[0];
  const productPrice = typeof activeProduct.price === "number" ? activeProduct.price.toFixed(2) : "180.00";
  const productBadge = activeProduct.badge || "Calidad Ortopédica";
  const productLink = activeProduct.slug ? `${prefix}/productos/${activeProduct.slug}` : "#catalogo";

  return (
    <section className="relative overflow-hidden bg-white dark:bg-[#0D0115] py-12 lg:py-20 border-b border-purple-100 dark:border-purple-900/50 transition-colors duration-300 select-none">
      <div className="absolute top-0 right-1/4 w-[450px] h-[350px] bg-[#8B09CD]/15 rounded-full blur-[140px] pointer-events-none -z-0" />
      <div className="absolute bottom-10 left-10 w-[350px] h-[250px] bg-[#A507FA]/10 rounded-full blur-[120px] pointer-events-none -z-0" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-center">
          <div className="lg:col-span-7 flex flex-col items-start space-y-5 text-left">
            <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-[#FAF2FF] dark:bg-purple-950/60 border border-[#8B09CD]/30 text-[#8B09CD] dark:text-[#D8B4FE] shadow-sm">
              <span className="w-2 h-2 rounded-full bg-[#A507FA] animate-pulse" />
              <span className="text-[11px] font-bold uppercase tracking-widest font-mono">
                La Mega Tienda del Colchón • Barinas
              </span>
            </div>

            <div className="space-y-1.5">
              <span className="text-xs font-serif uppercase tracking-[0.25em] text-[#8B09CD] dark:text-amber-300 font-semibold block">
                Descanso Real • Avenida Sucre
              </span>
              <h1 className="text-4xl sm:text-5xl lg:text-6xl font-luxury-serif text-[#12021E] dark:text-white tracking-tight leading-[1.08] font-normal">
                {isEnglish ? "Sleep that makes you" : "Colchones para un"}{" "}
                <span className="font-script-custom text-[#8B09CD] dark:text-[#D8B4FE] text-6xl sm:text-7xl lg:text-8xl italic block mt-1">
                  {isEnglish ? "wake restored 💤" : "descanso real 💤"}
                </span>
              </h1>
            </div>

            <p className="text-sm sm:text-base text-stone-600 dark:text-purple-100/80 max-w-xl leading-relaxed font-medium">
              {isEnglish
                ? "Orthopedic, Pocket Spring, and Memory Foam mattresses delivered across Barinas and Venezuela with up to 10 years factory warranty."
                : "Colchones ortopédicos, resortes pocket, memory foam, almohadas y bases de alta resistencia con despacho en Barinas y envíos a toda Venezuela."}
            </p>

            <div className="flex flex-col sm:flex-row items-stretch sm:items-center gap-3 pt-2 w-full sm:w-auto">
              <Link
                href="#catalogo"
                className="px-8 py-3.5 rounded-xl bg-[#8B09CD] hover:bg-[#7405AD] text-white text-xs font-extrabold uppercase tracking-widest text-center shadow-md hover:shadow-xl hover:scale-105 active:scale-95 transition-all duration-300"
              >
                {isEnglish ? "EXPLORE MATTRESSES" : "EXPLORAR COLCHONES"}
              </Link>

              <a
                href={whatsappUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="px-8 py-3.5 rounded-xl bg-[#FAF2FF] dark:bg-[#1A032A] hover:bg-purple-100 dark:hover:bg-purple-900/50 text-[#12021E] dark:text-white border border-purple-200 dark:border-purple-800 text-xs font-bold uppercase tracking-wider text-center shadow-sm transition-all duration-300 flex items-center justify-center gap-2"
              >
                <MessageCircle size={16} className="text-emerald-600 dark:text-emerald-400" />
                <span>{isEnglish ? "ORDER ON WHATSAPP" : "PEDIR POR WHATSAPP"}</span>
              </a>
            </div>

            <div className="pt-4 flex flex-wrap items-center gap-y-2.5 gap-x-5 text-xs text-stone-600 dark:text-purple-200/80 font-semibold uppercase tracking-wider border-t border-purple-100 dark:border-purple-900/50 w-full">
              <div className="flex items-center gap-1.5">
                <div className="flex text-amber-500 text-sm">
                  <Star size={14} fill="currentColor" />
                  <Star size={14} fill="currentColor" />
                  <Star size={14} fill="currentColor" />
                  <Star size={14} fill="currentColor" />
                  <Star size={14} fill="currentColor" />
                </div>
                <span className="font-extrabold text-[#12021E] dark:text-white">4.9/5</span>
                <span className="text-[11px]">• 1000+ HOGARES FELICES</span>
              </div>

              <div className="flex items-center gap-2">
                <span className="w-1.5 h-1.5 rounded-full bg-[#8B09CD]" />
                <span className="text-[11px]">AV. SUCRE, BARINAS</span>
              </div>

              <div className="flex items-center gap-2">
                <span className="w-1.5 h-1.5 rounded-full bg-emerald-500" />
                <span className="text-[11px]">GARANTÍA DE FÁBRICA</span>
              </div>
            </div>
          </div>

          <div className="lg:col-span-5 relative flex justify-center items-center">
            <Link
              href={productLink}
              title={activeProduct.name || "Ver colchón"}
              className="relative w-full max-w-[420px] aspect-square rounded-full bg-gradient-to-tr from-[#FAF2FF] via-white to-purple-100 dark:from-[#12021E] dark:via-[#1A032A] dark:to-[#12021E] p-4 shadow-2xl border border-purple-200/80 dark:border-purple-800 group block cursor-pointer transition-transform duration-500 hover:scale-[1.02]"
            >
              <div className="relative w-full h-full rounded-full overflow-hidden shadow-inner">
                <img
                  alt={activeProduct.name || "Colchón Ortopédico"}
                  className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-105"
                  src={productImage}
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/40 via-transparent to-transparent pointer-events-none" />
              </div>

              <div className="absolute -bottom-3 left-4 sm:left-8 bg-white dark:bg-[#1A032A] px-4 py-3 rounded-2xl shadow-xl border border-purple-200 dark:border-purple-700 flex items-center gap-3">
                <div className="w-10 h-10 rounded-full bg-[#FAF2FF] dark:bg-purple-950/60 border border-[#8B09CD]/30 flex items-center justify-center text-[#8B09CD] dark:text-[#D8B4FE]">
                  <Award size={18} />
                </div>
                <div>
                  <span className="text-[10px] font-black uppercase tracking-wider text-[#8B09CD] dark:text-amber-300 block">
                    {productBadge}
                  </span>
                  <span className="text-xs font-bold text-[#12021E] dark:text-white">
                    ${productPrice} USD
                  </span>
                </div>
              </div>
            </Link>
          </div>
        </div>
      </div>
    </section>
  );
};
