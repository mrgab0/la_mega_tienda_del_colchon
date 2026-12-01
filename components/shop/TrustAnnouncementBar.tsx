"use client";

import React from "react";
import { usePathname } from "next/navigation";
import { Truck, ShieldCheck, MapPin, Phone } from "lucide-react";

interface TrustAnnouncementBarProps {
  phone?: string;
}

export const TrustAnnouncementBar: React.FC<TrustAnnouncementBarProps> = ({
  phone = "0414-1584360",
}) => {
  const pathname = usePathname();
  const isEnglish = pathname?.startsWith("/en");
  const isSpanish = !isEnglish;
  const cleanPhone = phone.replace(/[^\d+]/g, "");

  return (
    <div className="w-full z-40 relative">
      <aside
        className="text-xs md:text-sm font-serif font-bold uppercase tracking-[0.18em] sm:tracking-[0.22em] py-2 px-4 text-center flex justify-center items-center shadow-xs border-b border-black/10 dark:border-white/10 transition-colors duration-200"
        style={{
          backgroundColor: "var(--theme-announcement-bg, #8B09CD)",
          color: "var(--theme-announcement-text, #FFFFFF)",
        }}
      >
        <a
          className="hover:underline flex items-center gap-2 transition-opacity hover:opacity-90"
          href={`tel:${cleanPhone || "04141584360"}`}
        >
          <Phone size={13} className="inline-block animate-pulse text-amber-300" />
          <span>
            {isSpanish
              ? `ENVÍOS EN BARINAS Y VENEZUELA • ${phone}`
              : `BARINAS & NATIONWIDE SHIPPING • ${phone}`}
          </span>
          <span className="inline-block font-bold">→</span>
        </a>
      </aside>

      <section
        className="py-2.5 px-4 text-xs font-serif font-bold tracking-[0.16em] sm:tracking-[0.2em] uppercase border-t border-white/10 shadow-inner transition-colors duration-200"
        style={{
          backgroundColor: "var(--theme-announcement-bg, #8B09CD)",
          color: "var(--theme-announcement-text, #FFFFFF)",
        }}
      >
        <div className="max-w-7xl mx-auto flex flex-wrap justify-center sm:justify-around items-center gap-y-2 gap-x-6 text-[10px] sm:text-xs">
          <div className="flex items-center space-x-2">
            <Truck className="w-4 h-4 shrink-0 text-amber-300" />
            <span>{isSpanish ? "DESPACHO EL MISMO DÍA EN BARINAS" : "SAME DAY DISPATCH IN BARINAS"}</span>
          </div>
          <div className="flex items-center space-x-2">
            <ShieldCheck className="w-4 h-4 shrink-0 text-amber-300" />
            <span className="font-script-custom preserve-color text-sm sm:text-base normal-case tracking-normal italic font-normal text-white">
              {isSpanish ? "Garantía de fábrica hasta 10 años" : "Factory warranty up to 10 years"}
            </span>
          </div>
          <div className="flex items-center space-x-2">
            <MapPin className="w-4 h-4 shrink-0 text-amber-300" />
            <span>{isSpanish ? "AVENIDA SUCRE, BARINAS" : "AVENIDA SUCRE, BARINAS"}</span>
          </div>
        </div>
      </section>
    </div>
  );
};
