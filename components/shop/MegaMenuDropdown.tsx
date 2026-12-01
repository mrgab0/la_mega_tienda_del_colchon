"use client";

import Link from "next/link";
import { BedDouble, Layers, ShieldCheck, Sparkles, ArrowRight, Ruler, Crown, Package } from "lucide-react";

interface MegaMenuDropdownProps {
  isOpen: boolean;
  onClose: () => void;
}

export function MegaMenuDropdown({ isOpen, onClose }: MegaMenuDropdownProps) {
  if (!isOpen) return null;

  const sizes = [
    { name: "Colchón Individual (1.00 x 1.90m)", href: "/productos?search=Individual", icon: Ruler, badge: "1 Plaza" },
    { name: "Colchón Matrimonial (1.40 x 1.90m)", href: "/productos?search=Matrimonial", icon: BedDouble, badge: "Popular" },
    { name: "Colchón Queen Size (1.60 x 1.90m)", href: "/productos?search=Queen", icon: Crown },
    { name: "Colchón King Size (2.00 x 2.00m)", href: "/productos?search=King", icon: Sparkles, badge: "VIP" },
  ];

  const technologies = [
    { name: "Colchones Ortopédicos", href: "/productos?search=Ortopédico", icon: ShieldCheck, badge: "Top" },
    { name: "Resortes Pocket Encapsulados", href: "/productos?search=Pocket", icon: Layers },
    { name: "Espuma Memory Foam & Gel", href: "/productos?search=Memory", icon: Sparkles },
    { name: "Línea Hotelera Doble Pillow Top", href: "/productos?search=Pillow", icon: Crown, badge: "Confort" },
  ];

  const accessories = [
    { name: "Almohadas Cervicales & Gel", href: "/productos?cat=Almohadas", tag: "Descanso" },
    { name: "Bases y Somieres Reforzados", href: "/productos?cat=Bases", tag: "Madera" },
    { name: "Protectores Impermeables", href: "/productos?cat=adicionales", tag: "Nuevo" },
    { name: "Combos Colchón + Base + Almohadas", href: "/productos?cat=Combos", tag: "Ahorro" },
  ];

  return (
    <div
      className="absolute top-full left-1/2 -translate-x-1/2 mt-2 w-[92vw] max-w-5xl bg-white/98 dark:bg-[#12021E]/98 backdrop-blur-2xl rounded-3xl border border-purple-200 dark:border-purple-800/60 shadow-[0_20px_50px_rgba(139,9,205,0.18)] dark:shadow-[0_20px_50px_rgba(0,0,0,0.85)] p-6 sm:p-8 z-50 transition-all duration-300 animate-in fade-in slide-in-from-top-3"
      onMouseLeave={onClose}
    >
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
        {/* Columna 1: Por Medida */}
        <div className="space-y-4">
          <div className="flex items-center gap-2 border-b border-purple-100 dark:border-purple-800/50 pb-2">
            <Ruler size={16} className="text-[#8B09CD] dark:text-[#D8B4FE]" />
            <h4 className="font-serif font-bold text-sm tracking-wider uppercase text-stone-900 dark:text-white">
              Por Medida
            </h4>
          </div>
          <ul className="space-y-2.5">
            {sizes.map((item, idx) => {
              const Icon = item.icon;
              return (
                <li key={idx}>
                  <Link
                    href={item.href}
                    onClick={onClose}
                    className="group flex items-center justify-between text-xs font-semibold text-stone-700 dark:text-gray-300 hover:text-[#8B09CD] dark:hover:text-[#D8B4FE] p-1.5 rounded-xl hover:bg-[#FAF2FF] dark:hover:bg-purple-950/60 transition-all"
                  >
                    <span className="flex items-center gap-2">
                      <Icon size={14} className="text-[#8B09CD]/80 dark:text-[#D8B4FE] group-hover:scale-110 transition-transform" />
                      {item.name}
                    </span>
                    {item.badge && (
                      <span className="text-[9px] font-extrabold px-2 py-0.5 rounded-full bg-[#FAF2FF] dark:bg-purple-900/60 text-[#8B09CD] dark:text-purple-200 border border-purple-200 dark:border-purple-700">
                        {item.badge}
                      </span>
                    )}
                  </Link>
                </li>
              );
            })}
          </ul>
        </div>

        {/* Columna 2: Tecnología & Firmeza */}
        <div className="space-y-4">
          <div className="flex items-center gap-2 border-b border-purple-100 dark:border-purple-800/50 pb-2">
            <Layers size={16} className="text-[#8B09CD] dark:text-[#D8B4FE]" />
            <h4 className="font-serif font-bold text-sm tracking-wider uppercase text-stone-900 dark:text-white">
              Firmeza & Estructura
            </h4>
          </div>
          <ul className="space-y-2.5">
            {technologies.map((item, idx) => {
              const Icon = item.icon;
              return (
                <li key={idx}>
                  <Link
                    href={item.href}
                    onClick={onClose}
                    className="group flex items-center justify-between text-xs font-semibold text-stone-700 dark:text-gray-300 hover:text-[#8B09CD] dark:hover:text-[#D8B4FE] p-1.5 rounded-xl hover:bg-[#FAF2FF] dark:hover:bg-purple-950/60 transition-all"
                  >
                    <span className="flex items-center gap-2">
                      <Icon size={14} className="text-[#8B09CD]/80 dark:text-[#D8B4FE] group-hover:scale-110 transition-transform" />
                      {item.name}
                    </span>
                    {item.badge && (
                      <span className="text-[9px] font-extrabold px-2 py-0.5 rounded-full bg-amber-100 text-amber-800 dark:bg-amber-950/60 dark:text-amber-300">
                        {item.badge}
                      </span>
                    )}
                  </Link>
                </li>
              );
            })}
          </ul>
        </div>

        {/* Columna 3: Complementos & Combos */}
        <div className="space-y-4">
          <div className="flex items-center gap-2 border-b border-purple-100 dark:border-purple-800/50 pb-2">
            <Package size={16} className="text-[#8B09CD] dark:text-[#D8B4FE]" />
            <h4 className="font-serif font-bold text-sm tracking-wider uppercase text-stone-900 dark:text-white">
              Complementos
            </h4>
          </div>
          <ul className="space-y-2.5">
            {accessories.map((item, idx) => (
              <li key={idx}>
                <Link
                  href={item.href}
                  onClick={onClose}
                  className="flex items-center justify-between text-xs font-semibold text-stone-700 dark:text-gray-300 hover:text-[#8B09CD] dark:hover:text-[#D8B4FE] p-1.5 rounded-xl hover:bg-[#FAF2FF] dark:hover:bg-purple-950/60 transition-all"
                >
                  <span>🛏️ {item.name}</span>
                  {item.tag && (
                    <span className="text-[9px] font-extrabold px-2 py-0.5 rounded-md bg-purple-50 dark:bg-purple-950/80 text-[#8B09CD] dark:text-purple-200 border border-purple-200 dark:border-purple-800/60">
                      {item.tag}
                    </span>
                  )}
                </Link>
              </li>
            ))}
          </ul>
        </div>

        {/* Columna 4: Banner Visual Promocional */}
        <div className="relative rounded-2xl overflow-hidden group bg-gradient-to-br from-[#8B09CD] via-[#7405AD] to-[#12021E] p-5 text-white flex flex-col justify-between shadow-lg border border-purple-400/30">
          <div className="relative z-10 space-y-2">
            <span className="inline-block bg-white/20 backdrop-blur-md px-2.5 py-0.5 rounded-full text-[10px] font-black uppercase tracking-widest text-amber-300">
              ✨ Garantía de Fábrica
            </span>
            <h5 className="font-serif font-bold text-base leading-snug text-white">
              Colchones Ortopédicos & Pocket VIP
            </h5>
            <p className="text-[11px] text-purple-100 font-medium">
              Despacho inmediato en Barinas y envíos a toda Venezuela. Hasta 10 años de garantía.
            </p>
          </div>
          <Link
            href="/productos"
            onClick={onClose}
            className="mt-4 inline-flex items-center justify-center gap-2 bg-white text-[#8B09CD] hover:bg-purple-50 font-black text-xs px-4 py-2.5 rounded-xl shadow-md transition-all group-hover:scale-105"
          >
            <span>Ver Catálogo</span>
            <ArrowRight size={14} />
          </Link>
        </div>
      </div>
    </div>
  );
}
