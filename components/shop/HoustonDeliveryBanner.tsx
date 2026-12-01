"use client";

import React from "react";
import { usePathname } from "next/navigation";
import { Phone, MessageCircle, MapPin } from "lucide-react";

interface HoustonDeliveryBannerProps {
  phone?: string;
  whatsappUrl?: string;
}

export function HoustonDeliveryBanner({
  phone = "0414-1584360",
  whatsappUrl = "https://wa.me/584141584360?text=Hola!%20Quisiera%20informaci%C3%B3n%20sobre%20colchones%20en%20Barinas.",
}: HoustonDeliveryBannerProps) {
  const pathname = usePathname();
  const isEnglish = pathname?.startsWith("/en");
  const isSpanish = !isEnglish;

  const zones = [
    "Av. Sucre / Centro",
    "Alto Barinas",
    "La Cinqueña",
    "Los Pozones",
    "Ciudad Varyná",
    "Dominga Ortiz",
    "Barinitas",
    "Socopó",
    "Guanare",
    "Envíos Nacionales",
  ];

  return (
    <section className="w-full max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8 sm:py-12 select-none">
      <div className="relative overflow-hidden rounded-3xl bg-gradient-to-br from-[#8B09CD] via-[#5B21B6] to-[#12021E] border-2 border-purple-400/40 text-white p-6 sm:p-10 shadow-2xl">
        <div className="absolute -right-20 -bottom-20 w-80 h-80 bg-[#A507FA]/30 rounded-full blur-3xl pointer-events-none" />
        <div className="absolute -left-20 -top-20 w-80 h-80 bg-white/10 rounded-full blur-3xl pointer-events-none" />

        <div className="relative z-10 flex flex-col lg:flex-row lg:items-center justify-between gap-8">
          <div className="space-y-4 max-w-2xl">
            <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-white/15 border border-white/30 text-amber-300 text-xs font-black uppercase tracking-wider shadow-sm">
              <span className="w-2.5 h-2.5 rounded-full bg-amber-300 animate-pulse" />
              <span>
                {isSpanish
                  ? "Despacho Rápido en Barinas y Envíos Nacionales"
                  : "Fast Delivery in Barinas & Nationwide Shipping"}
              </span>
            </div>

            <h3 className="text-2xl sm:text-3xl lg:text-4xl font-serif font-black tracking-tight text-white leading-tight drop-shadow-sm">
              {isSpanish
                ? "¿Quieres recibir tu colchón nuevo hoy mismo en casa?"
                : "Want your new mattress delivered straight to your home?"}
            </h3>

            <p className="text-sm sm:text-base text-purple-100 font-medium leading-relaxed">
              {isSpanish
                ? "Entregamos colchones sellados de fábrica en toda la ciudad de Barinas y coordinamos envíos seguros a todo el país con pago por Pago Móvil, Zelle o efectivo."
                : "We deliver factory-sealed mattresses across Barinas and coordinate safe nationwide shipping with flexible payment methods."}
            </p>

            <div className="flex flex-wrap gap-2 pt-2">
              {zones.map((zone) => (
                <span
                  key={zone}
                  className="px-3.5 py-1.5 rounded-full bg-white/15 hover:bg-white/25 border border-white/30 text-white text-xs font-bold flex items-center gap-1.5 shadow-xs transition-colors backdrop-blur-xs"
                >
                  <MapPin size={12} className="text-amber-300 shrink-0" />
                  <span>{zone}</span>
                </span>
              ))}
            </div>
          </div>

          <div className="flex flex-col sm:flex-row lg:flex-col gap-3 shrink-0">
            <a
              href={`tel:${phone.replace(/\D/g, "")}`}
              className="flex items-center justify-center gap-2.5 px-6 py-3.5 rounded-2xl bg-white hover:bg-purple-50 text-[#8B09CD] font-black text-xs uppercase tracking-wider transition-all duration-300 active:scale-95 shadow-md border border-white"
            >
              <Phone size={16} className="text-[#8B09CD]" />
              <span>{phone}</span>
            </a>

            <a
              href={whatsappUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="flex items-center justify-center gap-2.5 px-6 py-3.5 rounded-2xl bg-emerald-500 hover:bg-emerald-400 text-white font-black text-xs uppercase tracking-wider transition-all duration-300 active:scale-95 shadow-lg"
            >
              <MessageCircle size={16} />
              <span>{isSpanish ? "Pedir por WhatsApp" : "Order on WhatsApp"}</span>
            </a>
          </div>
        </div>
      </div>
    </section>
  );
}
