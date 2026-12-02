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
    <div className="group relative bg-dark-surface-container border border-dark-outline-variant rounded-md transition-colors duration-300 overflow-hidden hover:bg-dark-surface-container-high flex flex-col justify-between select-none">
      <Link
        href={productHref}
        draggable={false}
        onDragStart={(e) => e.preventDefault()}
        className="block relative select-none"
      >
        <div className="relative aspect-square overflow-hidden bg-dark-surface-container-low p-gutter-sm flex items-center justify-center">
          <img
            src={optimizedMainImage}
            alt={name}
            loading="lazy"
            decoding="async"
            draggable={false}
            onDragStart={(e) => e.preventDefault()}
            className={`w-full h-full object-cover rounded-sm select-none pointer-events-none transform group-hover:scale-105 transition-transform duration-500 ${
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
              className="absolute inset-0 w-full h-full object-cover rounded-sm p-gutter-sm select-none pointer-events-none transform scale-100 group-hover:scale-105 transition-transform duration-500 opacity-0 group-hover:opacity-100"
            />
          )}
          <div className="absolute inset-0 bg-gradient-to-t from-dark-surface-container-lowest/40 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300 pointer-events-none" />

          {/* Badge Categoría */}
          <div className="absolute top-3 left-3 z-10 pointer-events-none">
            <span className="bg-dark-surface-container-low border border-dark-outline-variant text-dark-primary text-[10px] font-extrabold px-2.5 py-1 rounded-sm uppercase tracking-wider shadow-md max-w-[130px] sm:max-w-[150px] truncate block">
              {category}
            </span>
          </div>

          {/* Insignia Destacada */}
          {badge && (
            <div className="absolute bottom-3 right-3 z-10 pointer-events-none">
              <span className="bg-dark-primary text-dark-on-primary text-[10px] font-extrabold px-2.5 py-1 rounded-sm uppercase tracking-wider shadow-md border border-dark-outline-variant flex items-center gap-gutter-xs max-w-[140px] truncate">
                <span className="material-symbols-outlined text-label-sm" aria-hidden="true">sparkles</span>
                <span className="truncate">{badge}</span>
              </span>
            </div>
          )}
        </div>
      </Link>

      <div className="p-gutter-lg sm:p-gutter-xl flex flex-col justify-between flex-grow bg-dark-surface-container">
        <div>
          <h3 className="font-headline text-headline-md text-dark-on-surface group-hover:text-dark-primary transition-colors mb-gutter-sm line-clamp-2">
            <Link
              href={productHref}
              draggable={false}
              onDragStart={(e) => e.preventDefault()}
            >
              {name}
            </Link>
          </h3>

          {(mattressSize || firmness) && (
            <p className="font-price text-label-sm text-dark-on-surface-variant mb-gutter-md truncate">
              {[mattressSize, firmness].filter(Boolean).join(" • ")}
            </p>
          )}

          <div className="flex items-center text-dark-on-surface-variant mb-gutter-md">
            <span className="material-symbols-outlined text-star-neon label-lg" style={{ fontVariationSettings: "'FILL' 1" }} aria-hidden="true">star</span>
            <span className="font-price text-label-sm text-dark-on-surface-variant ml-gutter-xs tabular-nums">(5.0)</span>
          </div>
        </div>

        <div className="flex justify-between items-center pt-gutter-md border-t border-dark-outline-variant mt-auto">
          <div>
            <span className="block font-price text-label-sm text-dark-on-surface-variant uppercase tabular-nums">
              {isSpanish ? "Desde" : "From"}
            </span>
            <span className="font-price text-price-lg text-dark-primary tabular-nums">${price.toFixed(2)} <span className="text-label-sm text-dark-on-surface-variant">USD</span></span>
          </div>

          <button
            onClick={() => addToCart({ id, name, price, image: optimizedMainImage })}
            className="px-gutter-md py-2.5 rounded font-label text-label-lg transition-colors shadow-sm cursor-pointer bg-dark-primary hover:bg-dark-on-primary-container text-dark-on-primary flex items-center gap-gutter-xs"
            title={isSpanish ? "Añadir al Carrito" : "Add to Cart"}
          >
            <span className="material-symbols-outlined label-lg" aria-hidden="true">shopping_bag</span>
            <span className="font-label text-label-lg hidden sm:inline">{t('addToCart')}</span>
          </button>
        </div>
      </div>
    </div>
  );
};
