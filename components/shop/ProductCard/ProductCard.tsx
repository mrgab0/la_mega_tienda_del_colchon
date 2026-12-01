"use client";

import Link from 'next/link';
import { usePathname } from 'next/navigation';
import React from 'react';
import { useCart } from "@/components/shop/Cart/CartContext";
import { useTranslations } from "next-intl";
import { ShoppingBag, Sparkles } from "lucide-react";

interface ProductCardProps {
  id: string;
  name: string;
  slug: string;
  price: number;
  category: string;
  badge?: string;
  image: string;
  secondaryImage?: string;
  mattressSize?: string;
  firmness?: string;
}

export const ProductCard: React.FC<ProductCardProps> = ({
  id,
  name,
  slug,
  price,
  category,
  badge,
  image,
  secondaryImage,
  mattressSize,
  firmness,
}) => {
  const { addToCart } = useCart();
  const t = useTranslations("common");
  const pathname = usePathname();
  const isEnglish = pathname?.startsWith("/en");
  const isSpanish = !isEnglish;
  const productHref = isEnglish ? `/en/productos/${slug}` : `/productos/${slug}`;

  const optimizeImageUrl = (url: string) => {
    if (!url) return "https://images.unsplash.com/photo-1631049307264-da0ec9d70304?w=600&q=80&auto=format";
    if (url.includes("images.unsplash.com") && !url.includes("w=")) {
      return `${url}${url.includes("?") ? "&" : "?"}w=600&q=80&auto=format`;
    }
    return url;
  };

  const optimizedMainImage = optimizeImageUrl(image);
  const optimizedSecondaryImage = secondaryImage ? optimizeImageUrl(secondaryImage) : undefined;

  return (
    <div className="group relative bg-white dark:bg-[#12021E] rounded-2xl transition-all duration-500 overflow-hidden border border-purple-100 dark:border-purple-900/60 hover:border-[#8B09CD]/50 shadow-[0px_4px_20px_rgba(139,9,205,0.06)] hover:shadow-[0px_16px_36px_rgba(139,9,205,0.16)] hover:-translate-y-1 flex flex-col justify-between select-none">
      <Link
        href={productHref}
        draggable={false}
        onDragStart={(e) => e.preventDefault()}
        className="block relative select-none"
      >
        <div className="relative aspect-square overflow-hidden bg-[#FAF2FF]/60 dark:bg-[#1A032A] p-2.5 flex items-center justify-center">
          <img
            src={optimizedMainImage}
            alt={name}
            loading="lazy"
            decoding="async"
            draggable={false}
            onDragStart={(e) => e.preventDefault()}
            className={`w-full h-full object-cover rounded-xl select-none pointer-events-none transform group-hover:scale-105 transition-all duration-700 ease-out ${
              optimizedSecondaryImage ? 'group-hover:opacity-0' : ''
            }`}
          />
          {optimizedSecondaryImage && (
            <img
              src={optimizedSecondaryImage}
              alt={`${name} - alternativa`}
              loading="lazy"
              decoding="async"
              draggable={false}
              onDragStart={(e) => e.preventDefault()}
              className="absolute inset-0 w-full h-full object-cover rounded-xl p-2.5 select-none pointer-events-none transform scale-100 group-hover:scale-105 transition-all duration-700 ease-out opacity-0 group-hover:opacity-100"
            />
          )}
          <div className="absolute inset-0 bg-gradient-to-t from-[#12021E]/40 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300 pointer-events-none" />

          {/* Badge Categoría */}
          <div className="absolute top-3 left-3 z-10 pointer-events-none">
            <span className="bg-white/95 dark:bg-[#12021E]/95 backdrop-blur-xs text-[#8B09CD] dark:text-[#D8B4FE] text-[10px] font-black px-2.5 py-1 rounded-full uppercase tracking-wider border border-purple-200 dark:border-purple-700 shadow-md max-w-[130px] sm:max-w-[150px] truncate block">
              {category}
            </span>
          </div>

          {/* Insignia Destacada */}
          {badge && (
            <div className="absolute bottom-3 right-3 z-10 pointer-events-none">
              <span className="bg-[#8B09CD]/95 dark:bg-[#A507FA]/95 backdrop-blur-xs text-white text-[10px] font-black px-2.5 py-1 rounded-full uppercase tracking-wider shadow-md border border-white/30 flex items-center gap-1 max-w-[140px] truncate">
                <Sparkles size={10} className="text-amber-300 shrink-0" />
                <span className="truncate">{badge}</span>
              </span>
            </div>
          )}
        </div>
      </Link>

      <div className="p-4 sm:p-5 flex flex-col justify-between flex-grow bg-white dark:bg-[#12021E]">
        <div>
          <h3 className="font-serif font-bold text-sm sm:text-base text-[#12021E] dark:text-white group-hover:text-[#8B09CD] dark:group-hover:text-[#D8B4FE] transition-colors mb-1 line-clamp-2">
            <Link
              href={productHref}
              draggable={false}
              onDragStart={(e) => e.preventDefault()}
            >
              {name}
            </Link>
          </h3>

          {(mattressSize || firmness) && (
            <p className="text-[11px] font-semibold text-purple-700 dark:text-purple-300 mb-1.5 truncate">
              {[mattressSize, firmness].filter(Boolean).join(" • ")}
            </p>
          )}

          <div className="flex items-center text-[11px] text-amber-500 mb-2">
            <span>★★★★★</span>
            <span className="text-stone-400 dark:text-purple-300/70 ml-1.5 text-[10px] font-medium">(5.0)</span>
          </div>
        </div>

        <div className="flex justify-between items-center pt-2.5 border-t border-purple-100 dark:border-purple-900/60 mt-auto">
          <div>
            <span className="text-[10px] uppercase tracking-wider text-stone-500 dark:text-purple-300/80 block font-semibold">
              {isSpanish ? "Desde" : "From"}
            </span>
            <span className="text-base sm:text-lg font-black text-[#8B09CD] dark:text-[#E9D5FF] font-serif">
              ${price.toFixed(2)} USD
            </span>
          </div>

          <button
            onClick={() => addToCart({ id, name, price, image: optimizedMainImage })}
            className="bg-[#8B09CD] hover:bg-[#7405AD] dark:bg-[#A507FA] dark:hover:bg-[#8B09CD] text-white px-3 sm:px-3.5 py-2 rounded-xl active:scale-95 transition-all duration-300 font-bold text-xs shadow-sm flex items-center gap-1.5 hover:scale-105"
            title={isSpanish ? "Añadir al Carrito" : "Add to Cart"}
          >
            <ShoppingBag size={13} />
            <span className="hidden sm:inline">{t('addToCart')}</span>
          </button>
        </div>
      </div>
    </div>
  );
};
