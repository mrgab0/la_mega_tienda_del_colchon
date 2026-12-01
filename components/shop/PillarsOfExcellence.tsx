"use client";

import React from "react";
import { Truck, ShieldCheck, Layers, Headphones } from "lucide-react";
import { usePathname } from "next/navigation";

export function PillarsOfExcellence() {
  const pathname = usePathname();
  const isEnglish = pathname?.startsWith("/en");
  const isSpanish = !isEnglish;

  const pillars = [
    {
      id: "despacho-rapido",
      title: isSpanish ? "Despacho Rápido" : "Fast Dispatch",
      description: isSpanish
        ? "Entregas el mismo día en Barinas y envíos a nivel nacional."
        : "Same-day delivery in Barinas and nationwide shipping.",
      icon: Truck,
      badge: "BARINAS & VE",
    },
    {
      id: "garantia-fabrica",
      title: isSpanish ? "Garantía Directa" : "Factory Warranty",
      description: isSpanish
        ? "Respaldo certificado de 5 a 10 años en todos nuestros colchones."
        : "Certified 5 to 10 year factory warranty on all mattresses.",
      icon: ShieldCheck,
      badge: isSpanish ? "CERTIFICADA" : "CERTIFIED",
    },
    {
      id: "tecnologia-ortopedica",
      title: isSpanish ? "Tecnología Ortopédica" : "Orthopedic Tech",
      description: isSpanish
        ? "Resortes Pocket, espuma HD y Memory Foam antiácaros."
        : "Pocket springs, HD foam and hypoallergenic memory foam.",
      icon: Layers,
      badge: isSpanish ? "CONFORT VIP" : "VIP COMFORT",
    },
    {
      id: "asesoria-experta",
      title: isSpanish ? "Asesoría Personalizada" : "Sleep Specialists",
      description: isSpanish
        ? "Te ayudamos a elegir medida y firmeza ideal vía WhatsApp."
        : "We help you choose the ideal mattress size and firmness.",
      icon: Headphones,
      badge: isSpanish ? "ATENCIÓN 1:1" : "1:1 SUPPORT",
    },
  ];

  return (
    <section className="w-full bg-[#FAF2FF]/60 dark:bg-[#12021E] py-8 sm:py-10 border-b border-purple-100 dark:border-purple-900/50 transition-colors select-none">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 sm:gap-6">
          {pillars.map((pillar) => {
            const Icon = pillar.icon;
            return (
              <div
                key={pillar.id}
                className="group p-5 rounded-2xl bg-white dark:bg-[#1A032A] border border-purple-100 dark:border-purple-800/60 shadow-sm hover:shadow-md hover:border-[#8B09CD]/40 transition-all duration-300 flex items-start gap-4 hover:-translate-y-0.5"
              >
                <div className="w-12 h-12 rounded-xl bg-[#FAF2FF] dark:bg-purple-950/80 border border-purple-200 dark:border-purple-700/50 flex items-center justify-center text-[#8B09CD] dark:text-[#D8B4FE] shrink-0 group-hover:scale-110 transition-transform">
                  <Icon size={22} strokeWidth={1.8} />
                </div>
                <div className="space-y-1 min-w-0">
                  <h3 className="font-bold text-xs sm:text-sm text-[#12021E] dark:text-white uppercase tracking-wider truncate">
                    {pillar.title}
                  </h3>
                  <p className="text-xs text-stone-600 dark:text-purple-200/80 leading-relaxed line-clamp-2">
                    {pillar.description}
                  </p>
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
