"use client";

import React, { useState } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { Instagram, Facebook, CheckCircle2, Radio } from "lucide-react";

interface FooterProps {
  siteConfig?: any;
}

export function Footer({ siteConfig }: FooterProps) {
  const pathname = usePathname();
  const isEnglish = pathname?.startsWith("/en");
  const isSpanish = !isEnglish;
  const prefix = isEnglish ? "/en" : "";

  const [emailSubscribed, setEmailSubscribed] = useState(false);
  const [emailInput, setEmailInput] = useState("");

  const handleSubscribe = (e: React.FormEvent) => {
    e.preventDefault();
    if (emailInput.trim()) {
      setEmailSubscribed(true);
    }
  };

  const instagramUrl = siteConfig?.instagramUrl || "https://www.instagram.com/lamegatiendadelcolchon/reels/";
  const facebookUrl = siteConfig?.facebookUrl || "https://www.facebook.com";

  return (
    <footer
      className="pt-14 pb-8 border-t border-purple-200 dark:border-purple-900/50 text-xs transition-colors duration-300 select-none"
      style={{
        backgroundColor: "var(--theme-footer-bg, #ffffff)",
        color: "var(--theme-footer-text, #12021E)",
      }}
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 md:grid-cols-2 gap-10 pb-12 border-b border-purple-100 dark:border-purple-900/40">
          {/* Horarios de Operación */}
          <div>
            <div className="flex items-center gap-3 mb-3">
              <img
                src={siteConfig?.logoUrl || "/images/logo-mega.jpg"}
                alt="La Mega Tienda del Colchón Logo"
                className="w-9 h-9 rounded-xl object-cover border border-[#8B09CD]"
              />
              <h3
                className="font-black text-xs uppercase tracking-wider font-serif"
                style={{ color: "var(--theme-footer-accent, var(--theme-heading, #8B09CD))" }}
              >
                {isSpanish ? "Horario de Tienda" : "Hours of operation"}
              </h3>
            </div>
            <p className="opacity-85 leading-relaxed text-xs font-medium">
              {isSpanish ? (
                <>
                  Lunes a Viernes: 8:30 AM - 6:00 PM<br />
                  Sábado: 9:00 AM - 5:00 PM<br />
                  Domingo: Atención por WhatsApp y entregas programadas
                </>
              ) : (
                <>
                  Monday to Friday: 8:30 AM - 6:00 PM<br />
                  Saturday: 9:00 AM - 5:00 PM<br />
                  Sunday: WhatsApp orders &amp; scheduled deliveries
                </>
              )}
            </p>
            <p
              className="mt-3 text-[11px] font-bold tracking-wide"
              style={{ color: "var(--theme-footer-accent, var(--theme-accent, #8B09CD))" }}
            >
              Avenida Sucre, Barinas • Envíos a toda Venezuela • 0414-1584360
            </p>
          </div>

          {/* Formulario de Suscripción */}
          <div>
            <h3
              className="font-black text-xs uppercase tracking-wider mb-3 font-serif"
              style={{ color: "var(--theme-footer-accent, var(--theme-heading, #8B09CD))" }}
            >
              {isSpanish ? "Recibe Ofertas de Colchones" : "Subscribe to our emails"}
            </h3>
            <p className="text-stone-600 dark:text-purple-200/80 text-xs mb-3 font-medium">
              {isSpanish
                ? "Entérate primero de promociones, combos descanso y nuevos modelos en Barinas."
                : "Be the first to know about new mattress models, sleep combos and exclusive offers."}
            </p>

            {emailSubscribed ? (
              <div className="flex items-center gap-2 text-emerald-700 dark:text-emerald-300 bg-emerald-50 dark:bg-emerald-950/40 p-3 rounded-lg text-xs font-bold border border-emerald-200 dark:border-emerald-800/60">
                <CheckCircle2 size={16} />
                <span>
                  {isSpanish
                    ? "¡Gracias por suscribirte a La Mega Tienda del Colchón!"
                    : "Thank you for subscribing to La Mega Tienda del Colchón!"}
                </span>
              </div>
            ) : (
              <form onSubmit={handleSubscribe} className="flex flex-col sm:flex-row gap-2 max-w-md">
                <label className="sr-only" htmlFor="footer-email">
                  Email address
                </label>
                <input
                  type="email"
                  id="footer-email"
                  value={emailInput}
                  onChange={(e) => setEmailInput(e.target.value)}
                  placeholder={isSpanish ? "Ingresa tu correo" : "Enter your email"}
                  required
                  className="w-full px-3.5 py-2.5 bg-white dark:bg-[#1A032A] border border-purple-200 dark:border-purple-800 text-xs text-stone-900 dark:text-white placeholder-stone-400 focus:outline-none focus:border-[#8B09CD] rounded-lg font-medium"
                />
                <button
                  type="submit"
                  className="bg-[#8B09CD] hover:bg-[#7405AD] text-white px-5 py-2.5 text-xs font-bold uppercase tracking-wider transition-colors shrink-0 rounded-lg"
                >
                  {isSpanish ? "Suscribirme" : "Subscribe"}
                </button>
              </form>
            )}

            {/* Redes Sociales Oficiales */}
            <div className="flex items-center space-x-4 mt-6 text-stone-600 dark:text-purple-200">
              <a
                href={facebookUrl}
                target="_blank"
                rel="noopener noreferrer"
                aria-label="Facebook La Mega Tienda del Colchón"
                className="hover:text-[#8B09CD] dark:hover:text-[#D8B4FE] transition-colors p-1"
              >
                <Facebook size={18} />
              </a>
              <a
                href={instagramUrl}
                target="_blank"
                rel="noopener noreferrer"
                aria-label="Instagram La Mega Tienda del Colchón"
                className="hover:text-[#8B09CD] dark:hover:text-[#D8B4FE] transition-colors p-1"
              >
                <Instagram size={18} />
              </a>
              <a
                href="https://radiocolchon.com"
                target="_blank"
                rel="noopener noreferrer"
                aria-label="Radio Colchón En Vivo"
                className="inline-flex items-center gap-1.5 text-xs font-bold text-[#8B09CD] dark:text-[#D8B4FE] hover:underline"
              >
                <Radio size={15} />
                <span>Radio Colchón</span>
              </a>
            </div>
          </div>
        </div>

        {/* Métodos de Pago */}
        <div className="py-6 flex flex-wrap justify-center items-center gap-2">
          <span className="inline-flex items-center justify-center px-3 py-1 bg-[#FAF2FF] dark:bg-[#1A032A] border border-purple-200 dark:border-purple-800 rounded text-[10px] font-black text-[#8B09CD] dark:text-[#D8B4FE] shadow-xs">
            Pago Móvil
          </span>
          <span className="inline-flex items-center justify-center px-3 py-1 bg-white dark:bg-[#1A032A] border border-purple-200 dark:border-purple-800 rounded text-[10px] font-black text-[#7414CA] dark:text-purple-300 shadow-xs">
            Zelle
          </span>
          <span className="inline-flex items-center justify-center px-3 py-1 bg-white dark:bg-[#1A032A] border border-purple-200 dark:border-purple-800 rounded text-[10px] font-black text-emerald-700 dark:text-emerald-400 shadow-xs">
            Efectivo USD
          </span>
          <span className="inline-flex items-center justify-center px-3 py-1 bg-white dark:bg-[#1A032A] border border-purple-200 dark:border-purple-800 rounded text-[10px] font-black text-[#1A1F71] dark:text-blue-300 italic shadow-xs">
            VISA
          </span>
          <span className="inline-flex items-center justify-center px-3 py-1 bg-white dark:bg-[#1A032A] border border-purple-200 dark:border-purple-800 rounded text-[10px] font-black text-[#EB001B] shadow-xs">
            Mastercard
          </span>
          <span className="inline-flex items-center justify-center px-3 py-1 bg-white dark:bg-[#1A032A] border border-purple-200 dark:border-purple-800 rounded text-[10px] font-black text-[#003087] dark:text-sky-300 shadow-xs">
            Binance / PayPal
          </span>
        </div>

        {/* Copyright y Enlaces */}
        <div className="flex flex-col sm:flex-row items-center justify-center gap-y-2 text-[11px] text-stone-600 dark:text-purple-300/80 text-center font-medium">
          <span>
            © {new Date().getFullYear()}, La Mega Tienda del Colchón. {isSpanish ? "Todos los derechos reservados." : "All rights reserved."}
          </span>
          <span className="hidden sm:inline mx-2 text-purple-300">·</span>
          <div className="flex flex-wrap justify-center gap-x-2 text-stone-800 dark:text-purple-200">
            <Link className="hover:text-[#8B09CD] dark:hover:text-[#D8B4FE] font-semibold hover:underline" href={`${prefix}/contacto`}>
              {isSpanish ? "Contacto" : "Contact"}
            </Link>
            <span className="text-purple-300">·</span>
            <Link className="hover:text-[#8B09CD] dark:hover:text-[#D8B4FE] font-semibold hover:underline" href={`${prefix}/nosotros`}>
              {isSpanish ? "Nosotros" : "About Us"}
            </Link>
            <span className="text-purple-300">·</span>
            <Link className="hover:text-[#8B09CD] dark:hover:text-[#D8B4FE] font-semibold hover:underline" href={`${prefix}/productos`}>
              {isSpanish ? "Colchones" : "All Mattresses"}
            </Link>
            <span className="text-purple-300">·</span>
            <Link className="hover:text-[#8B09CD] dark:hover:text-[#D8B4FE] font-semibold hover:underline" href={`${prefix}/rastreo`}>
              {isSpanish ? "Rastreo" : "Order Tracking"}
            </Link>
          </div>
        </div>
      </div>
    </footer>
  );
}
