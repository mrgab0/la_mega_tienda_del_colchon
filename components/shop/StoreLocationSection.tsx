"use client";

import React from "react";
import { usePathname } from "next/navigation";
import { MapPin, Phone, Mail, MessageCircle } from "lucide-react";

interface StoreLocationSectionProps {
  phone?: string;
  email?: string;
  whatsappUrl?: string;
}

export const StoreLocationSection: React.FC<StoreLocationSectionProps> = ({
  phone = "0414-1584360",
  email = "contacto@lamegatiendadelcolchon.com",
  whatsappUrl = "https://wa.me/584141584360?text=Hola!%20Quisiera%20informaci%C3%B3n%20sobre%20colchones%20en%20Barinas.",
}) => {
  const pathname = usePathname();
  const isEnglish = pathname?.startsWith("/en");
  const isSpanish = !isEnglish;
  const cleanPhone = phone.replace(/[^\d+]/g, "");

  return (
    <section className="relative w-full flex flex-col md:block md:min-h-[540px] border-t border-b border-purple-200 dark:border-purple-900/60 overflow-hidden select-none bg-[#FAF2FF]/50 dark:bg-[#0D0115]">
      {/* Mapa de Barinas - Avenida Sucre */}
      <div className="relative w-full h-[320px] sm:h-[380px] md:h-full md:absolute md:inset-0 overflow-hidden">
        <iframe
          title="Ubicación La Mega Tienda del Colchón - Avenida Sucre, Barinas"
          src="https://www.openstreetmap.org/export/embed.html?bbox=-70.220%2C8.615%2C-70.195%2C8.632&amp;layer=mapnik&amp;marker=8.6226%2C-70.2075"
          className="w-full h-full border-0 filter contrast-[1.05] brightness-[0.98] dark:invert dark:hue-rotate-180 dark:contrast-125"
          loading="lazy"
        />

        <div className="absolute inset-0 bg-gradient-to-r from-white/30 via-transparent to-white/20 dark:from-[#0D0115]/40 dark:via-transparent dark:to-[#0D0115]/30 pointer-events-none" />

        <div className="absolute left-[50%] md:left-[55%] top-[50%] -translate-x-1/2 -translate-y-1/2 z-10 flex flex-col items-center pointer-events-none">
          <div className="text-[#8B09CD] dark:text-[#A507FA] animate-bounce drop-shadow-lg">
            <MapPin size={38} fill="currentColor" className="text-white dark:text-[#12021E]" />
          </div>
          <span className="bg-white dark:bg-[#12021E] text-[#12021E] dark:text-white text-[10px] sm:text-[11px] font-black px-3 py-0.5 rounded-full shadow-md border-2 border-[#8B09CD] uppercase tracking-wider -mt-1 whitespace-nowrap">
            La Mega Tienda del Colchón
          </span>
        </div>

        <div className="absolute bottom-3 left-3 sm:left-6 z-10 text-[10px] sm:text-[11px] text-black dark:text-white bg-white/90 dark:bg-[#12021E]/90 backdrop-blur-xs px-2.5 py-1 rounded-md font-sans flex items-center gap-1.5 sm:gap-2 select-none shadow-xs">
          <span className="font-bold text-[#8B09CD] dark:text-[#D8B4FE] tracking-tight">Barinas, Venezuela</span>
          <span className="font-medium text-stone-700 dark:text-gray-300">• Avenida Sucre</span>
        </div>
      </div>

      {/* Tarjeta de Ubicación */}
      <div className="relative z-20 w-full p-5 sm:p-6 md:p-7 md:absolute md:top-8 md:left-12 md:max-w-sm md:w-full bg-white dark:bg-[#12021E] md:bg-white/95 md:dark:bg-[#12021E]/95 md:backdrop-blur-md md:rounded-2xl border-t md:border border-purple-200 dark:border-purple-800/60 md:shadow-2xl text-stone-900 dark:text-white">
        <div className="inline-flex items-center gap-1.5 bg-[#FAF2FF] dark:bg-[#1A032A] text-[#8B09CD] dark:text-[#D8B4FE] text-[10px] font-black px-2.5 py-1 rounded-full uppercase tracking-wider mb-3 border border-purple-200 dark:border-purple-700/50">
          <MapPin size={11} />
          <span>Showroom Barinas</span>
        </div>

        <h3 className="text-base font-black text-[#12021E] dark:text-white uppercase tracking-wider mb-1 font-serif">
          {isSpanish ? "Tienda Física y Despacho" : "Showroom & Dispatch Hub"}
        </h3>
        <p className="text-stone-800 dark:text-purple-100 text-xs sm:text-sm leading-relaxed mb-4 font-medium">
          <strong className="text-[#12021E] dark:text-white font-bold block text-sm">
            Avenida Sucre, Barinas 5201, Venezuela
          </strong>
          <span className="text-[11.5px] text-stone-600 dark:text-purple-200/80 font-semibold block mt-1">
            {isSpanish
              ? "Prueba nuestros colchones en tienda, retiro inmediato y envíos a domicilio."
              : "Test our mattresses in-store, instant pickup & home delivery."}
          </span>
        </p>

        <div className="space-y-3 pt-3 border-t border-purple-100 dark:border-purple-900/50">
          <div>
            <h4 className="text-[11px] font-black text-[#12021E] dark:text-white uppercase tracking-wider mb-0.5 flex items-center gap-1.5">
              <Phone size={12} className="text-[#8B09CD] dark:text-[#D8B4FE]" />
              <span>{isSpanish ? "Teléfono / WhatsApp" : "Phone / WhatsApp"}</span>
            </h4>
            <a
              href={`tel:${cleanPhone || "+584141584360"}`}
              className="text-xs sm:text-sm text-stone-800 dark:text-purple-100 hover:text-[#8B09CD] dark:hover:text-[#D8B4FE] transition-colors font-bold"
            >
              {phone}
            </a>
          </div>

          <div>
            <h4 className="text-[11px] font-black text-[#12021E] dark:text-white uppercase tracking-wider mb-0.5 flex items-center gap-1.5">
              <Mail size={12} className="text-[#8B09CD] dark:text-[#D8B4FE]" />
              <span>{isSpanish ? "Correo Electrónico" : "Email Address"}</span>
            </h4>
            <a
              href={`mailto:${email}`}
              className="text-xs sm:text-sm text-stone-800 dark:text-purple-100 hover:text-[#8B09CD] dark:hover:text-[#D8B4FE] transition-colors font-semibold break-all"
            >
              {email}
            </a>
          </div>
        </div>

        <div className="mt-5 pt-4 border-t border-purple-100 dark:border-purple-900/50 flex flex-col gap-2">
          <a
            href="https://www.google.com/maps/search/?api=1&query=Avenida+Sucre+Barinas+Venezuela"
            target="_blank"
            rel="noopener noreferrer"
            className="w-full bg-[#8B09CD] hover:bg-[#7405AD] text-white py-2.5 px-4 rounded-xl text-xs font-black tracking-wider uppercase flex items-center justify-center gap-2 shadow-sm hover:shadow-md transition-all active:scale-95"
          >
            <MapPin size={14} />
            <span>{isSpanish ? "Cómo Llegar en Google Maps" : "Get Directions on Google Maps"}</span>
          </a>

          <a
            href={whatsappUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="w-full bg-[#12021E] hover:bg-[#1A032A] dark:bg-[#A507FA] dark:hover:bg-[#8B09CD] text-white py-2.5 px-4 rounded-xl text-xs font-bold tracking-wider uppercase flex items-center justify-center gap-2 shadow-md transition-all active:scale-95"
          >
            <MessageCircle size={15} />
            <span>{isSpanish ? "Consultar por WhatsApp" : "Inquire on WhatsApp"}</span>
          </a>
        </div>
      </div>
    </section>
  );
};
