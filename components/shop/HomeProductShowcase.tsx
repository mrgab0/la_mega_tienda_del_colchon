"use client";

import React, { useState, useMemo } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { ProductCard } from "@/components/shop/ProductCard/ProductCard";
import { Sparkles, ArrowRight } from "lucide-react";

interface HomeProductShowcaseProps {
  products: any[];
}

export function HomeProductShowcase({ products }: HomeProductShowcaseProps) {
  const pathname = usePathname();
  const isEnglish = pathname?.startsWith("/en");
  const isSpanish = !isEnglish;
  const allLabel = isSpanish ? "TODOS" : "ALL";

  const [selectedCategory, setSelectedCategory] = useState<string>(allLabel);

  const filterCategories = useMemo(() => {
    const set = new Set<string>();
    products.forEach((p) => {
      if (p.category) {
        set.add(p.category.trim());
      }
    });
    return [allLabel, ...Array.from(set)];
  }, [products, allLabel]);

  const filteredProducts = useMemo(() => {
    if (selectedCategory === "ALL" || selectedCategory === "TODOS") {
      return products;
    }
    return products.filter((p) => p.category?.trim().toLowerCase() === selectedCategory.toLowerCase());
  }, [products, selectedCategory]);

  return (
    <section
      className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16 sm:py-24 z-20 relative select-none"
      data-purpose="product-collection"
      id="catalogo"
    >
      {/* Encabezado Editorial */}
      <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-10">
        <div className="space-y-2">
          <div className="flex items-center gap-2">
            <span className="w-2 h-2 rounded-full bg-[#8B09CD] animate-pulse" />
            <span className="text-[11px] font-bold uppercase tracking-[0.3em] text-[#8B09CD] dark:text-[#D8B4FE]">
              {isSpanish ? "M Á S   V E N D I D O S" : "B E S T   S E L L E R S"}
            </span>
          </div>

          <h2 className="text-2xl sm:text-3xl lg:text-4xl font-serif font-bold text-[#12021E] dark:text-white tracking-tight">
            {isSpanish ? "Colchones & Descanso de Lujo" : "Mattresses & Sleep Collection"}
          </h2>

          <p className="text-xs sm:text-sm text-stone-600 dark:text-purple-200/80 max-w-2xl leading-relaxed font-medium">
            {isSpanish
              ? "Colchones ortopédicos, resortes pocket, memory foam, almohadas y combos con entrega directa desde nuestra tienda en Avenida Sucre, Barinas."
              : "Orthopedic, pocket spring, memory foam mattresses, pillows and sleep combos shipped directly from our Barinas showroom."}
          </p>
        </div>

        <div className="flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-[#FAF2FF] dark:bg-[#1A032A] border border-purple-200 dark:border-purple-800/60 text-[#8B09CD] dark:text-[#D8B4FE] text-xs font-bold shrink-0 self-start md:self-auto">
          <span className="w-2 h-2 rounded-full bg-emerald-500 animate-ping" />
          <span className="font-mono">{filteredProducts.length}/{products.length} {isSpanish ? "EN STOCK" : "IN STOCK"}</span>
          <span className="text-purple-300 dark:text-purple-600">•</span>
          <span className="hidden sm:inline">{isSpanish ? "Despacho Inmediato" : "Immediate Dispatch"}</span>
        </div>
      </div>

      {/* Chips de Filtro Interactivo */}
      {filterCategories.length > 1 && (
        <div className="flex items-center gap-2 overflow-x-auto pb-4 mb-8 scrollbar-none">
          {filterCategories.map((cat) => {
            const isActive = selectedCategory === cat;
            return (
              <button
                key={cat}
                type="button"
                onClick={() => setSelectedCategory(cat)}
                className={`px-4 py-2 rounded-full text-xs font-bold uppercase tracking-wider whitespace-nowrap transition-all duration-300 active:scale-95 shadow-sm ${
                  isActive
                    ? "bg-[#8B09CD] text-white dark:bg-[#A507FA] dark:text-white shadow-md scale-105"
                    : "bg-[#FAF2FF] hover:bg-purple-100 text-[#12021E] dark:bg-[#1A032A] dark:text-purple-200 dark:hover:bg-purple-900/50 border border-purple-200/80 dark:border-purple-800/60"
                }`}
              >
                {cat}
              </button>
            );
          })}
        </div>
      )}

      {/* Cuadrícula de Productos */}
      <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-5 gap-x-4 gap-y-10 animate-in fade-in duration-300">
        {filteredProducts.length > 0 ? (
          filteredProducts.map((product: any) => (
            <ProductCard
              key={product._id.toString()}
              id={product._id.toString()}
              name={product.name}
              slug={product.slug}
              price={product.price}
              category={product.category}
              badge={product.badge}
              mattressSize={product.mattressSize}
              firmness={product.firmness}
              image={product.images && product.images.length > 0 ? product.images[0] : ""}
              secondaryImage={product.images && product.images.length > 1 ? product.images[1] : undefined}
            />
          ))
        ) : (
          <div className="col-span-full text-center py-16 bg-[#FAF2FF] dark:bg-[#1A032A] rounded-3xl border border-purple-200/60 dark:border-purple-800/40 p-8">
            <Sparkles className="w-10 h-10 text-[#8B09CD]/50 dark:text-purple-400 mx-auto mb-3" />
            <p className="text-stone-700 dark:text-purple-200 font-semibold text-sm">
              {isSpanish ? "No hay productos en esta categoría por el momento." : "No products in this category at the moment."}
            </p>
            <button
              onClick={() => setSelectedCategory(allLabel)}
              className="mt-4 px-5 py-2 rounded-full bg-[#8B09CD] text-white text-xs font-bold uppercase tracking-wider hover:bg-[#7405AD] transition-colors"
            >
              {isSpanish ? "Ver Todo el Catálogo" : "View Full Catalog"}
            </button>
          </div>
        )}
      </div>

      {/* Botón Ver Todo el Catálogo */}
      <div className="mt-14 text-center">
        <Link
          href={isEnglish ? "/en/productos" : "/productos"}
          className="inline-flex items-center gap-2 bg-[#8B09CD] hover:bg-[#7405AD] dark:bg-[#A507FA] dark:hover:bg-[#8B09CD] text-white text-xs font-bold tracking-widest uppercase px-10 py-4 transition-all duration-300 rounded-full shadow-lg shadow-[#8B09CD]/30 hover:shadow-xl hover:scale-105 active:scale-95 group"
        >
          <span>
            {isSpanish
              ? `VER TODO EL CATÁLOGO (${products.length} PRODUCTOS)`
              : `VIEW FULL CATALOG (${products.length} PRODUCTS)`}
          </span>
          <ArrowRight size={14} className="group-hover:translate-x-1 transition-transform" />
        </Link>
      </div>
    </section>
  );
}
