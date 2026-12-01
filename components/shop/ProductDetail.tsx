"use client";

import { useState, useCallback, useMemo, startTransition } from "react";
import { AddToCartButton } from "@/components/shop/AddToCartButton";
import { AddonSelection } from "@/components/shop/AddonSelection";
import { ShopHeader } from "@/components/shop/ShopHeader";
import {
  CheckCircle2,
  BedDouble,
  Layers,
  Sparkles,
  ShieldCheck,
  Truck,
  Ruler,
  Check,
  ArrowDown,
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
    <div className="min-h-screen bg-[#FAF2FF] dark:bg-[#0D0115] flex flex-col font-sans">
      <ShopHeader />

      <main className="flex-1 py-10 md:py-16">
        <div className="container mx-auto px-4 md:px-6 max-w-6xl space-y-10">
          {/* Tarjeta Principal de Colchón */}
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-10 bg-white dark:bg-[#12021E] p-6 md:p-10 rounded-3xl shadow-sm border border-purple-100 dark:border-purple-900/60">
            {/* COLUMNA IZQUIERDA: Galería + Accesorios */}
            <div className="space-y-6">
              <div className="relative aspect-square overflow-hidden rounded-2xl bg-[#FAF2FF]/70 dark:bg-[#1A032A] border border-purple-100 dark:border-purple-900/50 shadow-sm group">
                <img
                  src={activeImage}
                  alt={product.name}
                  className="w-full h-full object-contain p-2 transform group-hover:scale-105 transition-transform duration-700 ease-out"
                />

                <div className="absolute top-4 left-4 flex gap-2">
                  <span className="bg-[#12021E] text-white text-[10px] font-bold px-3 py-1 rounded-full uppercase tracking-wider shadow-md">
                    {product.category}
                  </span>
                  {product.badge && (
                    <span className="bg-[#8B09CD] text-white text-[10px] font-black px-3 py-1 rounded-full uppercase tracking-wider shadow-md border border-white/30">
                      {product.badge}
                    </span>
                  )}
                </div>
              </div>

              {images.length > 1 && (
                <div className="flex gap-3 overflow-x-auto pb-2 scrollbar-none">
                  {images.map((img: string, idx: number) => (
                    <button
                      key={idx}
                      onClick={() => setActiveImage(img)}
                      className={`relative w-20 h-20 rounded-xl overflow-hidden border-2 flex-shrink-0 transition-all ${
                        activeImage === img
                          ? "border-[#8B09CD] ring-2 ring-[#8B09CD]/30 scale-105"
                          : "border-purple-100 dark:border-purple-900 opacity-70 hover:opacity-100"
                      }`}
                    >
                      <img src={img} alt={`Vista ${idx + 1}`} className="w-full h-full object-cover" />
                    </button>
                  ))}
                </div>
              )}

              {product.addons && product.addons.length > 0 && (
                <div className="space-y-3 pt-4 border-t border-purple-100 dark:border-purple-900/50">
                  <div className="flex items-center justify-between pb-1">
                    <h3 className="text-xs font-bold uppercase tracking-wider text-stone-700 dark:text-purple-200 flex items-center gap-2">
                      <Sparkles size={14} className="text-[#8B09CD]" />{" "}
                      {isSpanish ? "Complementa tu Descanso" : "Complete Your Sleep Setup"}
                    </h3>
                    <span className="text-[11px] font-medium text-stone-400">
                      {isSpanish ? "Click para añadir" : "Click to add"}
                    </span>
                  </div>
                  <AddonSelection addons={product.addons} onSelectionChange={handleSelectionChange} />
                </div>
              )}
            </div>

            {/* COLUMNA DERECHA: Especificaciones del Colchón */}
            <div className="flex flex-col space-y-6">
              <div>
                <span className="text-[#8B09CD] dark:text-[#D8B4FE] text-xs font-black uppercase tracking-[0.2em] block mb-1">
                  La Mega Tienda del Colchón • Barinas
                </span>
                <h1 className="text-3xl md:text-4xl font-serif font-black text-[#12021E] dark:text-white leading-tight mb-3">
                  {product.name}
                </h1>

                <div className="flex flex-wrap items-baseline gap-3">
                  <div className="flex items-baseline gap-2">
                    <span className="text-3xl md:text-4xl font-black text-[#8B09CD] dark:text-[#E9D5FF] transition-all">
                      ${combinedTotalPrice.toFixed(2)} USD
                    </span>
                    {addonsTotalPrice > 0 && (
                      <span className="text-xs text-stone-400 line-through font-bold">
                        ${basePrice.toFixed(2)}
                      </span>
                    )}
                  </div>

                  {addonsTotalPrice > 0 && (
                    <span className="bg-[#FAF2FF] dark:bg-[#1A032A] text-[#8B09CD] dark:text-[#D8B4FE] text-xs font-black px-3 py-1 rounded-full border border-purple-200 dark:border-purple-700 flex items-center gap-1 shadow-sm">
                      <Sparkles size={13} className="text-amber-500" /> +${addonsTotalPrice.toFixed(2)}{" "}
                      {isSpanish ? "en complementos" : "in accessories"}
                    </span>
                  )}
                </div>
              </div>

              {/* SELECTOR DE MEDIDA DEL COLCHÓN */}
              <div className="bg-[#FAF2FF]/70 dark:bg-[#1A032A] p-4 sm:p-5 rounded-2xl border border-purple-100 dark:border-purple-900/50 space-y-3">
                <div className="flex justify-between items-center text-xs">
                  <span className="font-bold uppercase tracking-wider text-stone-700 dark:text-purple-200 flex items-center gap-1.5">
                    <Ruler size={14} className="text-[#8B09CD]" />{" "}
                    {isSpanish ? "Medida Seleccionada" : "Selected Size"}
                  </span>
                  <span className="font-bold text-[#8B09CD] dark:text-white bg-white dark:bg-[#12021E] px-2.5 py-0.5 rounded-full border border-purple-200 dark:border-purple-800">
                    {selectedSize}
                  </span>
                </div>

                <div className="grid grid-cols-2 gap-2">
                  {MATTRESS_SIZES.map((sz) => {
                    const isSelected = selectedSize === sz.label;
                    return (
                      <button
                        key={sz.label}
                        type="button"
                        onClick={() => setSelectedSize(sz.label)}
                        className={`px-3 py-2.5 rounded-xl text-xs font-bold transition-all flex items-center justify-between border select-none ${
                          isSelected
                            ? "bg-[#8B09CD] text-white border-[#8B09CD] shadow-sm ring-2 ring-[#A507FA]/40"
                            : "bg-white dark:bg-[#12021E] text-stone-700 dark:text-purple-200 border-purple-200 dark:border-purple-800 hover:border-[#8B09CD]"
                        }`}
                      >
                        <span className="truncate">{sz.label}</span>
                        {isSelected && <Check size={13} className="text-amber-300 shrink-0 ml-1" />}
                      </button>
                    );
                  })}
                </div>
              </div>

              {/* SELECTOR DE FIRMEZA */}
              <div className="bg-[#FAF2FF]/70 dark:bg-[#1A032A] p-4 sm:p-5 rounded-2xl border border-purple-100 dark:border-purple-900/50 space-y-3">
                <div className="flex justify-between items-center text-xs">
                  <span className="font-bold uppercase tracking-wider text-stone-700 dark:text-purple-200 flex items-center gap-1.5">
                    <Layers size={14} className="text-[#8B09CD]" />{" "}
                    {isSpanish ? "Nivel de Firmeza" : "Firmness Level"}
                  </span>
                  <span className="font-bold text-[#8B09CD] dark:text-white">{selectedFirmness}</span>
                </div>

                <div className="flex flex-wrap gap-2">
                  {FIRMNESS_LEVELS.map((lvl) => {
                    const isSelected = selectedFirmness === lvl;
                    return (
                      <button
                        key={lvl}
                        type="button"
                        onClick={() => setSelectedFirmness(lvl)}
                        className={`px-3.5 py-2 rounded-xl text-xs font-bold transition-all border select-none ${
                          isSelected
                            ? "bg-[#8B09CD] text-white border-[#8B09CD] shadow-sm"
                            : "bg-white dark:bg-[#12021E] text-stone-700 dark:text-purple-200 border-purple-200 dark:border-purple-800 hover:border-[#8B09CD]"
                        }`}
                      >
                        {lvl}
                      </button>
                    );
                  })}
                </div>
              </div>

              {/* FICHA TÉCNICA DEL COLCHÓN */}
              <div className="bg-[#FAF2FF]/70 dark:bg-[#1A032A] rounded-2xl p-5 border border-purple-100 dark:border-purple-900/50 space-y-3">
                <h3 className="text-xs font-bold uppercase tracking-wider text-stone-600 dark:text-purple-300 flex items-center gap-2">
                  <Sparkles size={14} className="text-[#8B09CD]" />{" "}
                  {isSpanish ? "Especificaciones Técnicas" : "Technical Specifications"}
                </h3>

                <div className="grid grid-cols-2 gap-3 text-xs">
                  <div className="bg-white dark:bg-[#12021E] p-3 rounded-xl border border-purple-100 dark:border-purple-900/50 flex items-center gap-2.5">
                    <div className="p-2 bg-[#8B09CD]/10 text-[#8B09CD] rounded-lg">
                      <BedDouble size={16} />
                    </div>
                    <div>
                      <span className="text-stone-400 block text-[10px] uppercase font-bold">
                        {isSpanish ? "Estructura" : "Structure"}
                      </span>
                      <span className="font-bold text-stone-900 dark:text-white">
                        {product.structureType || "Ortopédico Reforzado"}
                      </span>
                    </div>
                  </div>

                  <div className="bg-white dark:bg-[#12021E] p-3 rounded-xl border border-purple-100 dark:border-purple-900/50 flex items-center gap-2.5">
                    <div className="p-2 bg-[#8B09CD]/10 text-[#8B09CD] rounded-lg">
                      <Layers size={16} />
                    </div>
                    <div>
                      <span className="text-stone-400 block text-[10px] uppercase font-bold">
                        {isSpanish ? "Acolchado / Altura" : "Pillow Top / Height"}
                      </span>
                      <span className="font-bold text-stone-900 dark:text-white">
                        {product.pillowTop || "Euro Top"} {product.heightCm ? `(${product.heightCm} cm)` : ""}
                      </span>
                    </div>
                  </div>

                  <div className="bg-white dark:bg-[#12021E] p-3 rounded-xl border border-purple-100 dark:border-purple-900/50 flex items-center gap-2.5">
                    <div className="p-2 bg-[#8B09CD]/10 text-[#8B09CD] rounded-lg">
                      <Truck size={16} />
                    </div>
                    <div>
                      <span className="text-stone-400 block text-[10px] uppercase font-bold">
                        {isSpanish ? "Despacho" : "Delivery"}
                      </span>
                      <span className="font-bold text-stone-900 dark:text-white">
                        {isSpanish ? "Barinas & Nacional" : "Barinas & Nationwide"}
                      </span>
                    </div>
                  </div>

                  <div className="bg-white dark:bg-[#12021E] p-3 rounded-xl border border-purple-100 dark:border-purple-900/50 flex items-center gap-2.5">
                    <div className="p-2 bg-[#8B09CD]/10 text-[#8B09CD] rounded-lg">
                      <ShieldCheck size={16} />
                    </div>
                    <div>
                      <span className="text-stone-400 block text-[10px] uppercase font-bold">
                        {isSpanish ? "Garantía" : "Warranty"}
                      </span>
                      <span className="font-bold text-stone-900 dark:text-white">
                        {product.warrantyYears || 5} {isSpanish ? "Años de Fábrica" : "Years Factory"}
                      </span>
                    </div>
                  </div>
                </div>
              </div>

              {product.features && product.features.length > 0 && (
                <div className="space-y-2">
                  <h3 className="text-xs font-bold uppercase tracking-wider text-stone-600 dark:text-purple-300">
                    {t('includesTitle')}
                  </h3>
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-2">
                    {product.features.map((feature: any, index: number) => (
                      <div
                        key={index}
                        className="flex items-center gap-2 text-xs bg-white dark:bg-[#1A032A] p-2.5 rounded-xl border border-purple-100 dark:border-purple-900/50"
                      >
                        <CheckCircle2 size={16} className="text-[#8B09CD] dark:text-[#D8B4FE] flex-shrink-0" />
                        <span className="font-medium text-stone-700 dark:text-purple-100">
                          <strong className="text-stone-900 dark:text-white">{feature.label}:</strong> {feature.value}
                        </span>
                      </div>
                    ))}
                  </div>
                </div>
              )}

              <div className="space-y-3 pt-2 border-t border-purple-100 dark:border-purple-900/40">
                <h3 className="text-xs font-bold uppercase tracking-wider text-stone-700 dark:text-purple-300">
                  {t('descriptionTitle')}
                </h3>
                <div className="bg-white dark:bg-[#1A032A] p-5 rounded-2xl border border-purple-100 dark:border-purple-900/50 space-y-2 text-sm text-stone-600 dark:text-purple-100/90 leading-relaxed">
                  {descriptionBullets.map((paragraph: string, i: number) => (
                    <div key={i} className="flex items-start gap-2.5">
                      <span className="w-1.5 h-1.5 rounded-full bg-[#8B09CD] mt-2 flex-shrink-0" />
                      <p>{paragraph}</p>
                    </div>
                  ))}
                </div>
              </div>

              <div className="pt-4 mt-auto space-y-3 relative">
                {lastAddonToast && (
                  <div className="p-3 bg-[#12021E] text-white rounded-2xl shadow-xl border border-[#A507FA]/40 flex items-center justify-between animate-in slide-in-from-bottom-2 duration-300">
                    <div className="flex items-center gap-2.5">
                      <div className="p-1.5 bg-[#8B09CD] rounded-lg text-white">
                        <Sparkles size={16} />
                      </div>
                      <div>
                        <span className="text-xs font-extrabold block text-white">
                          +1 {lastAddonToast.name} {isSpanish ? "añadido" : "added"}
                        </span>
                        <span className="text-[10px] text-purple-300 font-medium">
                          Total: ${combinedTotalPrice.toFixed(2)} USD
                        </span>
                      </div>
                    </div>
                    <span className="text-xs font-black text-white bg-white/20 px-2.5 py-1 rounded-full">
                      +${lastAddonToast.price.toFixed(2)}
                    </span>
                  </div>
                )}

                {selectedAddons.length > 0 && (
                  <div className="p-3.5 bg-gradient-to-r from-[#8B09CD] to-[#A507FA] text-white rounded-2xl shadow-lg flex items-center justify-between">
                    <div className="flex items-center gap-2.5">
                      <BedDouble size={20} className="text-amber-300" />
                      <span className="text-xs font-black tracking-wide">
                        {isSpanish
                          ? `🛏️ Colchón ${selectedSize} (${selectedFirmness}) listo para tu pedido`
                          : `🛏️ ${selectedSize} (${selectedFirmness}) configured!`}
                      </span>
                    </div>
                    <ArrowDown size={20} className="text-white animate-pulse" />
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
