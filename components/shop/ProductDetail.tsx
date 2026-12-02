"use client";

import { useState, useCallback, useMemo, startTransition } from "react";
import { AddToCartButton } from "@/components/shop/AddToCartButton";
import { AddonSelection } from "@/components/shop/AddonSelection";
import { ShopHeader } from "@/components/shop/ShopHeader";
import {
  BedDouble,
  Layers,
  Sparkles,
  ShieldCheck,
  Truck,
  Check,
} from "lucide-react";
import { useTranslations } from "next-intl";
import { usePathname } from "next/navigation";

const MATTRESS_SIZES = [
  { label: "Individual (1.00 x 1.90m)", short: "Individual" },
  { label: "Matrimonial (1.40 x 1.90m)", short: "Matrimonial" },
  { label: "Queen Size (1.60 x 1.90m)", short: "Queen Size" },
  { label: "King Size (2.00 x 2.00m)", short: "King Size" },
];

const FIRMNESS_LEVELS = ["Suave", "Media", "Firme", "Ortopédico", "Extra Firme"];

export const ProductDetail = ({ product }: { product: any }) => {
  const t = useTranslations("ProductDetail");
  const pathname = usePathname();
  const isEnglish = pathname?.startsWith("/en");
  const isSpanish = !isEnglish;
  const [selectedAddons, setSelectedAddons] = useState<
    { addonId: string; value?: string; price?: number; name?: string; customText?: string }[]
  >([]);
  const [lastAddonToast, setLastAddonToast] = useState<{ name: string; price: number } | null>(null);

  const images = useMemo(
    () =>
      product.images && product.images.length > 0
        ? product.images
        : ["https://images.unsplash.com/photo-1631049307264-da0ec9d70304?auto=format&fit=crop&q=80&w=800"],
    [product.images]
  );

  const [activeImage, setActiveImage] = useState(images[0]);

  const initialSize = product.mattressSize || MATTRESS_SIZES[1].label;
  const [selectedSize, setSelectedSize] = useState<string>(initialSize);

  const initialFirmness = product.firmness || "Ortopédico";
  const [selectedFirmness, setSelectedFirmness] = useState<string>(initialFirmness);

  const basePrice = Number(product.price || 0);

  const effectiveDescription = useMemo(() => {
    if (isSpanish) return product.description || "";
    return product.description_en || product.description || "";
  }, [isSpanish, product.description, product.description_en]);

  const descriptionBullets = useMemo(
    () =>
      effectiveDescription
        .split("\n")
        .map((line: string) => line.trim())
        .filter((line: string) => line.length > 0),
    [effectiveDescription]
  );

  const { addonsTotalPrice, combinedTotalPrice } = useMemo(() => {
    const addonsTotal = selectedAddons.reduce((acc, curr) => acc + (curr.price || 0), 0);
    return {
      addonsTotalPrice: addonsTotal,
      combinedTotalPrice: basePrice + addonsTotal,
    };
  }, [selectedAddons, basePrice]);

  const handleSelectionChange = useCallback(
    (newSelection: { addonId: string; value?: string; price?: number; name?: string; customText?: string }[]) => {
      setSelectedAddons(newSelection);
      if (newSelection.length > selectedAddons.length) {
        const added = newSelection[newSelection.length - 1];
        if (added && added.name) {
          startTransition(() => {
            setLastAddonToast({ name: added.name || "Accesorio", price: added.price || 0 });
          });
          setTimeout(() => {
            startTransition(() => {
              setLastAddonToast(null);
            });
          }, 4500);
        }
      }
    },
    [selectedAddons.length]
  );

  const finalAddons = useMemo(() => {
    const list = [...selectedAddons];
    if (selectedSize) {
      list.unshift({
        addonId: "mattress-size",
        name: isSpanish ? `Medida: ${selectedSize}` : `Size: ${selectedSize}`,
        value: selectedSize,
        price: 0,
      });
    }
    if (selectedFirmness) {
      list.push({
        addonId: "mattress-firmness",
        name: isSpanish ? `Firmeza: ${selectedFirmness}` : `Firmness: ${selectedFirmness}`,
        value: selectedFirmness,
        price: 0,
      });
    }
    return list;
  }, [selectedAddons, selectedSize, selectedFirmness, isSpanish]);

  return (
    <div className="min-h-screen bg-dark-surface text-dark-on-surface font-body antialiased flex flex-col">
      <ShopHeader />

      <main className="flex-1 py-gutter-xl md:py-section">
        <div className="max-w-[1280px] mx-auto px-gutter-md lg:px-page-margin space-y-section">
          {/* Tarjeta Principal de Colchón */}
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-gutter-xl bg-dark-surface-container border border-dark-outline-variant rounded-md p-gutter-lg md:p-gutter-xl">
            {/* COLUMNA IZQUIERDA: Galería + Accesorios */}
            <div className="space-y-gutter-lg">
              <div className="relative aspect-square overflow-hidden rounded-sm border border-dark-outline-variant bg-dark-surface-container-low shadow-sm group">
                <img
                  src={activeImage}
                  alt={product.name}
                  className="w-full h-full object-contain p-gutter-sm transform group-hover:scale-105 transition-transform duration-500 ease-out"
                />

                <div className="absolute top-gutter-sm left-gutter-sm flex gap-gutter-xs">
                  <span className="bg-dark-surface-container-lowest border border-dark-outline-variant text-dark-primary text-[10px] font-extrabold px-2.5 py-1 rounded-sm uppercase tracking-wider shadow-md">
                    {product.category}
                  </span>
                  {product.badge && (
                    <span className="bg-dark-primary text-dark-on-primary text-[10px] font-extrabold px-2.5 py-1 rounded-sm uppercase tracking-wider shadow-md border border-dark-outline-variant">
                      {product.badge}
                    </span>
                  )}
                </div>
              </div>

              {images.length > 1 && (
                <div className="flex gap-gutter-sm overflow-x-auto pb-2 scrollbar-none">
                  {images.map((img: string, idx: number) => (
                    <button
                      key={idx}
                      onClick={() => setActiveImage(img)}
                      className={`relative w-20 h-20 rounded-sm overflow-hidden border-2 flex-shrink-0 transition-all ${
                        activeImage === img
                          ? "border-dark-primary ring-2 ring-dark-primary/30 scale-105"
                          : "border-dark-outline-variant dark:border-dark-outline opacity-70 hover:opacity-100"
                      }`}
                    >
                      <img src={img} alt={`Vista ${idx + 1}`} className="w-full h-full object-cover" />
                    </button>
                  ))}
                </div>
              )}

              {product.addons && product.addons.length > 0 && (
                <div className="space-y-gutter-md pt-gutter-md border-t border-dark-outline-variant">
                  <div className="flex items-center justify-between pb-gutter-xs">
                    <h3 className="font-label text-label-sm text-dark-on-surface-variant uppercase tracking-wider flex items-center gap-gutter-xs">
                      <span className="material-symbols-outlined text-title-md text-dark-primary" aria-hidden="true">sparkles</span>
                      {isSpanish ? "Complementa tu Descanso" : "Complete Your Sleep Setup"}
                    </h3>
                    <span className="font-price text-label-sm text-dark-on-surface-variant">
                      {isSpanish ? "Click para añadir" : "Click to add"}
                    </span>
                  </div>
                  <AddonSelection addons={product.addons} onSelectionChange={handleSelectionChange} />
                </div>
              )}
            </div>

            {/* COLUMNA DERECHA: Especificaciones del Colchón */}
            <div className="flex flex-col space-y-gutter-lg">
              <div>
                <span className="font-price text-label-sm text-dark-primary uppercase tracking-wider block mb-gutter-xs">
                  La Mega Tienda del Colchón • Barinas
                </span>
                <h1 className="font-display text-dark-on-surface text-balance" style={{ fontSize: "40px", lineHeight: "46px", letterSpacing: "-0.25px" }}>
                  {product.name}
                </h1>

                <div className="flex flex-wrap items-baseline gap-gutter-md">
                  <div className="flex items-baseline gap-gutter-sm">
                    <span className="font-price text-price-lg text-dark-primary tabular-nums transition-all">
                      ${combinedTotalPrice.toFixed(2)}
                    </span>
                    <span className="font-label text-label-lg text-dark-on-surface-variant">USD</span>
                    {addonsTotalPrice > 0 && (
                      <span className="text-stone-400 block text-[10px] line-through font-bold">
                        ${basePrice.toFixed(2)}
                      </span>
                    )}
                  </div>

                  {addonsTotalPrice > 0 && (
                    <span className="bg-dark-surface-container-high border border-dark-outline-variant text-dark-on-surface font-price text-label-sm px-gutter-md py-1.5 rounded-sm border flex items-center gap-gutter-xs shadow-sm">
                      <span className="material-symbols-outlined text-title-md text-star-neon" style={{ fontVariationSettings: "'FILL' 1" }} aria-hidden="true">sparkles</span>
                      +${addonsTotalPrice.toFixed(2)}{" "}
                      {isSpanish ? "en complementos" : "in accessories"}
                    </span>
                  )}
                </div>
              </div>

              {/* SELECTOR DE MEDIDA DEL COLCHÓN */}
              <div className="bg-dark-surface-container-low border border-dark-outline-variant rounded-sm p-gutter-md md:p-gutter-lg space-y-gutter-md">
                <div className="flex justify-between items-center text-xs">
                  <span className="font-label text-label-sm text-dark-on-surface-variant uppercase tracking-wider flex items-center gap-gutter-xs">
                    <span className="material-symbols-outlined text-title-md text-dark-primary" aria-hidden="true">straighten</span>
                    {isSpanish ? "Medida Seleccionada" : "Selected Size"}
                  </span>
                  <span className="font-label text-label-sm text-dark-primary bg-dark-surface-container-lowest px-gutter-md py-0.5 rounded-full border border-dark-outline-variant">
                    {selectedSize}
                  </span>
                </div>

                <div className="grid grid-cols-2 gap-gutter-sm">
                  {MATTRESS_SIZES.map((sz) => {
                    const isSelected = selectedSize === sz.label;
                    return (
                      <button
                        key={sz.label}
                        type="button"
                        onClick={() => setSelectedSize(sz.label)}
                        className={`px-gutter-md py-2 rounded-sm text-label-sm font-label transition-all border select-none flex items-center justify-between ${
                          isSelected
                            ? "bg-dark-primary text-dark-on-primary border-dark-primary shadow-sm ring-2 ring-dark-primary/40"
                            : "bg-dark-surface-container-lowest text-dark-on-surface-variant border-dark-outline-variant hover:border-dark-primary"
                        }`}
                      >
                        <span className="truncate">{sz.label}</span>
                        {isSelected && <span className="material-symbols-outlined text-title-md text-accent-gold" aria-hidden="true">check</span>}
                      </button>
                    );
                  })}
                </div>
              </div>

              {/* SELECTOR DE FIRMEZA */}
              <div className="bg-dark-surface-container-low border border-dark-outline-variant rounded-sm p-gutter-md md:p-gutter-lg space-y-gutter-md">
                <div className="flex justify-between items-center text-xs">
                  <span className="font-label text-label-sm text-dark-on-surface-variant uppercase tracking-wider flex items-center gap-gutter-xs">
                    <span className="material-symbols-outlined text-title-md text-dark-primary" aria-hidden="true">layers</span>
                    {isSpanish ? "Nivel de Firmeza" : "Firmness Level"}
                  </span>
                  <span className="font-label text-label-sm text-dark-primary">{selectedFirmness}</span>
                </div>

                <div className="flex flex-wrap gap-gutter-sm">
                  {FIRMNESS_LEVELS.map((lvl) => {
                    const isSelected = selectedFirmness === lvl;
                    return (
                      <button
                        key={lvl}
                        type="button"
                        onClick={() => setSelectedFirmness(lvl)}
                        className={`px-gutter-md py-2 rounded-sm text-label-sm font-label transition-all border select-none ${
                          isSelected
                            ? "bg-dark-primary text-dark-on-primary border-dark-primary shadow-sm"
                            : "bg-dark-surface-container-lowest text-dark-on-surface-variant border-dark-outline-variant hover:border-dark-primary"
                        }`}
                      >
                        {lvl}
                      </button>
                    );
                  })}
                </div>
              </div>

              {/* FICHA TÉCNICA DEL COLCHÓN */}
              <div className="bg-dark-surface-container-low border border-dark-outline-variant rounded-sm p-gutter-lg space-y-gutter-md">
                <h3 className="font-label text-label-sm text-dark-on-surface-variant uppercase tracking-wider flex items-center gap-gutter-xs">
                  <span className="material-symbols-outlined text-title-md text-dark-primary" aria-hidden="true">sparkles</span>
                  {isSpanish ? "Especificaciones Técnicas" : "Technical Specifications"}
                </h3>

                <div className="grid grid-cols-2 gap-gutter-md text-xs">
                  <div className="bg-dark-surface-container-lowest p-gutter-md rounded-sm border border-dark-outline-variant flex items-center gap-gutter-sm">
                    <div className="p-gutter-sm bg-dark-primary text-dark-on-primary rounded-sm">
                      <span className="material-symbols-outlined text-label-sm" aria-hidden="true">beddouble</span>
                    </div>
                    <div>
                      <span className="font-price text-label-sm text-dark-on-surface-variant block text-[10px] uppercase font-bold">
                        {isSpanish ? "Estructura" : "Structure"}
                      </span>
                      <span className="font-body text-body-md text-dark-on-surface">
                        {product.structureType || "Ortopédico Reforzado"}
                      </span>
                    </div>
                  </div>

                  <div className="bg-dark-surface-container-lowest p-gutter-md rounded-sm border border-dark-outline-variant flex items-center gap-gutter-sm">
                    <div className="p-gutter-sm bg-dark-primary text-dark-on-primary rounded-sm">
                      <span className="material-symbols-outlined text-label-sm" aria-hidden="true">layers</span>
                    </div>
                    <div>
                      <span className="font-price text-label-sm text-dark-on-surface-variant block text-[10px] uppercase font-bold">
                        {isSpanish ? "Acolchado / Altura" : "Pillow Top / Height"}
                      </span>
                      <span className="font-body text-body-md text-dark-on-surface">
                        {product.pillowTop || "Euro Top"} {product.heightCm ? `(${product.heightCm} cm)` : ""}
                      </span>
                    </div>
                  </div>

                  <div className="bg-dark-surface-container-lowest p-gutter-md rounded-sm border border-dark-outline-variant flex items-center gap-gutter-sm">
                    <div className="p-gutter-sm bg-dark-primary text-dark-on-primary rounded-sm">
                      <span className="material-symbols-outlined text-label-sm" aria-hidden="true">local_shipping</span>
                    </div>
                    <div>
                      <span className="font-price text-label-sm text-dark-on-surface-variant block text-[10px] uppercase font-bold">
                        {isSpanish ? "Despacho" : "Delivery"}
                      </span>
                      <span className="font-body text-body-md text-dark-on-surface">
                        {isSpanish ? "Barinas & Nacional" : "Barinas & Nationwide"}
                      </span>
                    </div>
                  </div>

                  <div className="bg-dark-surface-container-lowest p-gutter-md rounded-sm border border-dark-outline-variant flex items-center gap-gutter-sm">
                    <div className="p-gutter-sm bg-dark-primary text-dark-on-primary rounded-sm">
                      <span className="material-symbols-outlined text-label-sm" aria-hidden="true">verified</span>
                    </div>
                    <div>
                      <span className="font-price text-label-sm text-dark-on-surface-variant block text-[10px] uppercase font-bold">
                        {isSpanish ? "Garantía" : "Warranty"}
                      </span>
                      <span className="font-body text-body-md text-dark-on-surface">
                        {product.warrantyYears || 5} {isSpanish ? "Años de Fábrica" : "Years Factory"}
                      </span>
                    </div>
                  </div>
                </div>
              </div>

              {product.features && product.features.length > 0 && (
                <div className="space-y-gutter-sm">
                  <h3 className="font-label text-label-sm text-dark-on-surface-variant uppercase tracking-wider">
                    {t('includesTitle')}
                  </h3>
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-gutter-sm">
                    {product.features.map((feature: any, index: number) => (
                      <div
                        key={index}
                        className="flex items-center gap-gutter-sm text-xs bg-dark-surface-container-lowest p-gutter-md rounded-sm border border-dark-outline-variant"
                      >
                        <span className="material-symbols-outlined text-title-md text-dark-primary" aria-hidden="true">check_circle</span>
                        <span className="font-body text-body-md text-dark-on-surface-variant">
                          <strong className="text-dark-on-surface">{feature.label}:</strong> {feature.value}
                        </span>
                      </div>
                    ))}
                  </div>
                </div>
              )}

              <div className="space-y-gutter-md pt-gutter-md border-t border-dark-outline-variant">
                <h3 className="font-label text-label-sm text-dark-on-surface-variant uppercase tracking-wider">
                  {t('descriptionTitle')}
                </h3>
                <div className="bg-dark-surface-container-lowest p-gutter-lg rounded-sm border border-dark-outline-variant space-y-gutter-sm text-sm text-dark-on-surface-variant leading-relaxed">
                  {descriptionBullets.map((paragraph: string, i: number) => (
                    <div key={i} className="flex items-start gap-gutter-sm">
                      <span className="w-2 h-2 rounded-full bg-dark-primary mt-2 flex-shrink-0" />
                      <p>{paragraph}</p>
                    </div>
                  ))}
                </div>
              </div>

              <div className="pt-gutter-md mt-auto space-y-gutter-md relative">
                {lastAddonToast && (
                  <div className="p-gutter-md bg-dark-surface-container-lowest border border-dark-outline-variant text-dark-on-surface rounded-sm shadow-xl flex items-center justify-between">
                    <div className="flex items-center gap-gutter-md">
                      <div className="p-gutter-sm bg-dark-primary text-dark-on-primary rounded-sm">
                        <span className="material-symbols-outlined text-title-md" aria-hidden="true">sparkles</span>
                      </div>
                      <div>
                        <span className="font-label text-label-sm text-dark-on-surface block">
                          +1 {lastAddonToast.name} {isSpanish ? "añadido" : "added"}
                        </span>
                        <span className="font-price text-label-sm text-dark-on-surface-variant">
                          Total: ${combinedTotalPrice.toFixed(2)} USD
                        </span>
                      </div>
                    </div>
                    <span className="font-price text-label-sm text-dark-primary bg-dark-surface-container-low px-gutter-md py-1 rounded-full">
                      +${lastAddonToast.price.toFixed(2)}
                    </span>
                  </div>
                )}

                {selectedAddons.length > 0 && (
                  <div className="p-gutter-md bg-gradient-to-r from-dark-primary to-dark-secondary-container text-dark-on-primary rounded-sm shadow-lg flex items-center justify-between">
                    <div className="flex items-center gap-gutter-md">
                      <span className="material-symbols-outlined text-title-lg text-accent-gold" aria-hidden="true">beddouble</span>
                      <span className="font-label text-label-sm text-dark-on-primary">
                        {isSpanish
                          ? `🛏️ Colchón ${selectedSize} (${selectedFirmness}) listo para tu pedido`
                          : `🛏️ ${selectedSize} (${selectedFirmness}) configured!`}
                      </span>
                    </div>
                    <span className="material-symbols-outlined text-title-md text-dark-on-surface-variant" aria-hidden="true">arrow_drop_down</span>
                  </div>
                )}

                <AddToCartButton
                  product={{
                    ...product,
                    price: combinedTotalPrice,
                    selectedAddons: finalAddons,
                  }}
                />
              </div>
            </div>
          </div>
        </div>
      </main>
    </div>
  );
};
