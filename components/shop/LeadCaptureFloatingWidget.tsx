"use client";

import React, { useState, useEffect } from "react";
import { Gift, X, Sparkles, Check, ArrowRight, Loader2 } from "lucide-react";
import { captureLeadAction, getLeadCaptureConfigAction } from "@/lib/actions/leadCapture";
import { usePathname } from "next/navigation";

export function LeadCaptureFloatingWidget() {
  const pathname = usePathname();
  const isSpanish = pathname?.startsWith("/es");
  const [config, setConfig] = useState<any>(null);
  const [isOpen, setIsOpen] = useState(false);
  const [isExpanded, setIsExpanded] = useState(false);
  const [email, setEmail] = useState("");
  const [loading, setLoading] = useState(false);
  const [successCoupon, setSuccessCoupon] = useState<string | null>(null);
  const [copied, setCopied] = useState(false);

  useEffect(() => {
    // No mostrar en rutas administrativas
    if (pathname?.startsWith("/admin")) return;

    // Verificar si el usuario ya interactuó o se suscribió
    const alreadyCaptured = localStorage.getItem("megacolchon_lead_captured");
    if (alreadyCaptured) return;

    let timer: NodeJS.Timeout;

    getLeadCaptureConfigAction().then((res) => {
      if (res.success && res.data && res.data.leadCaptureActive) {
        setConfig(res.data);
        const delayMs = (res.data.leadCaptureDelaySeconds || 7) * 1000;

        timer = setTimeout(() => {
          setIsOpen(true);
        }, delayMs);
      }
    });

    return () => clearTimeout(timer);
  }, [pathname]);

  if (!isOpen || !config || !config.leadCaptureActive || pathname?.startsWith("/admin")) {
    return null;
  }

  const handleClose = () => {
    setIsOpen(false);
    // Guardar para no molestar por 7 días
    localStorage.setItem("megacolchon_lead_captured", "dismissed");
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!email.trim() || !email.includes("@")) return;

    setLoading(true);
    const res = await captureLeadAction({
      email: email.trim(),
      source: "floating_popup",
      templateId: config.leadCaptureTemplate,
    });
    setLoading(false);

    if (res.success && res.couponCode) {
      setSuccessCoupon(res.couponCode);
      localStorage.setItem("megacolchon_lead_captured", "subscribed");
    }
  };

  const handleCopyCoupon = () => {
    if (successCoupon) {
      navigator.clipboard.writeText(successCoupon);
      setCopied(true);
      setTimeout(() => setCopied(false), 2500);
    }
  };

  // ---------------------------------------------------------------------------
  // TEMPLATE 1: CHAMPAGNE LUXURY PILL (Discreta en Esquina Inferior Izquierda)
  // ---------------------------------------------------------------------------
  if (config.leadCaptureTemplate === "champagne_pill") {
    return (
      <div className="fixed bottom-6 left-5 sm:left-6 z-40 max-w-sm animate-in slide-in-from-bottom-6 duration-500">
        {!isExpanded && !successCoupon ? (
          <button
            onClick={() => setIsExpanded(true)}
            className="flex items-center gap-gutter-sm bg-dark-primary text-dark-on-primary px-gutter-lg py-gutter-md rounded-full shadow-2xl border border-dark-outline-variant hover:scale-105 active:scale-95 transition-all group"
          >
            <span className="w-8 h-8 rounded-full bg-dark-secondary-container text-dark-on-secondary-container flex items-center justify-center font-bold shadow-xs">
              <span className="material-symbols-outlined text-title-md" aria-hidden="true">card_giftcard</span>
            </span>
            <div className="text-left pr-1">
              <span className="block font-price text-label-sm text-dark-primary uppercase tracking-wider">
                {isSpanish ? "Regalo de Bienvenida" : "Welcome Gift"}
              </span>
              <span className="block font-label text-label-sm text-dark-on-surface">
                {isSpanish ? "10% OFF en tu primer pedido" : "10% OFF your first order"}
              </span>
            </div>
            <button
              onClick={(e) => {
                e.stopPropagation();
                handleClose();
              }}
              className="text-dark-on-surface-variant hover:text-dark-primary p-1 ml-1"
            >
              <span className="material-symbols-outlined text-label-sm" aria-hidden="true">close</span>
            </button>
          </button>
        ) : (
          <div className="bg-dark-primary text-dark-on-primary p-gutter-lg rounded-sm shadow-2xl border border-dark-outline-variant relative space-y-gutter-md">
            <button
              onClick={handleClose}
              className="absolute top-gutter-sm right-gutter-sm text-dark-on-surface-variant hover:text-dark-primary p-1 rounded-sm"
            >
              <span className="material-symbols-outlined text-title-md" aria-hidden="true">close</span>
            </button>

            <div className="flex items-center gap-gutter-sm">
              <div className="w-9 h-9 rounded-full bg-dark-secondary-container text-dark-on-secondary-container flex items-center justify-center font-bold">
                <span className="material-symbols-outlined text-label-lg" aria-hidden="true">sparkles</span>
              </div>
              <div>
                <h4 className="font-headline text-headline-md text-dark-on-surface">
                  {config.leadCaptureTitle}
                </h4>
                <p className="font-body text-body-md text-dark-on-surface-variant mt-gutter-xs">
                  {config.leadCaptureSubtitle}
                </p>
              </div>
            </div>

            {successCoupon ? (
              <div className="p-gutter-md bg-dark-surface-container-low rounded-sm border border-dark-outline-variant text-center space-y-gutter-sm">
                <span className="font-price text-label-sm text-dark-primary uppercase tracking-wider block">
                  {isSpanish ? "¡Cupón Activado!" : "Coupon Activated!"}
                </span>
                <strong className="font-price text-price-lg text-dark-primary tracking-widest block">
                  {successCoupon}
                </strong>
                <button
                  onClick={handleCopyCoupon}
                  className="w-full py-gutter-md bg-dark-secondary-container text-dark-on-secondary-container rounded-sm font-label text-label-sm flex items-center justify-center gap-gutter-xs active:scale-95 transition-all"
                >
                  {copied ? <span className="material-symbols-outlined text-title-md" aria-hidden="true">check</span> : null}
                  <span>{copied ? (isSpanish ? "¡Copiado!" : "Copied!") : (isSpanish ? "Copiar Cupón" : "Copy Coupon")}</span>
                </button>
              </div>
            ) : (
              <form onSubmit={handleSubmit} className="space-y-gutter-sm">
                <div className="flex gap-gutter-xs">
                  <input
                    type="email"
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    placeholder={isSpanish ? "Escribe tu correo..." : "Enter your email..."}
                    required
                    className="flex-1 pr-gutter-md py-gutter-md rounded bg-dark-surface-container-low border border-dark-outline-variant text-dark-on-surface placeholder-dark-outline focus:outline-none focus:border-dark-primary focus:ring-1 focus:ring-dark-primary font-body text-body-md"
                  />
                  <button
                    type="submit"
                    disabled={loading}
                    className="px-gutter-md py-gutter-md bg-dark-secondary-container text-dark-on-secondary-container font-label text-label-sm rounded-sm transition-all disabled:opacity-50"
                  >
                    {loading ? <span className="material-symbols-outlined text-title-md animate-spin" aria-hidden="true">refresh</span> : (isSpanish ? "Reclamar" : "Claim")}
                  </button>
                </div>
                <span className="font-price text-label-sm text-dark-on-surface-variant block text-center">
                  {isSpanish ? "Sin spam. Puedes desuscribirte en cualquier momento." : "No spam. Unsubscribe anytime."}
                </span>
              </form>
            )}
          </div>
        )}
      </div>
    );
  }

  // ---------------------------------------------------------------------------
  // TEMPLATE 2: COUTURE VELVET MODAL (Ventana Emergente Centrada)
  // ---------------------------------------------------------------------------
  if (config.leadCaptureTemplate === "velvet_modal") {
    return (
      <div className="fixed inset-0 z-50 flex items-center justify-center p-gutter-md bg-dark-surface-container-lowest/60 backdrop-blur-xs animate-in fade-in duration-300">
        <div className="relative w-full max-w-md bg-dark-surface-container border border-dark-outline-variant p-gutter-lg rounded-sm shadow-2xl text-center space-y-gutter-md">
          <button
            onClick={handleClose}
            className="absolute top-gutter-sm right-gutter-sm text-dark-on-surface-variant hover:text-dark-primary p-1 rounded-sm"
          >
            <span className="material-symbols-outlined text-label-lg" aria-hidden="true">close</span>
          </button>

          <img
            src="/images/logo-mega.jpg"
            alt="La Mega Tienda del Colchón"
            className="w-16 h-16 rounded-sm mx-auto border border-dark-outline-variant shadow-md object-cover"
          />

          <div>
            <span className="font-price text-label-sm text-dark-primary uppercase tracking-wider block mb-gutter-xs">
              {isSpanish ? "Club Exclusivo • Barinas" : "Exclusive Club • Barinas"}
            </span>
            <h3 className="font-headline text-headline-md text-dark-on-surface">
              {config.leadCaptureTitle}
            </h3>
            <p className="font-body text-body-md text-dark-on-surface-variant mt-gutter-xs max-w-xs mx-auto">
              {config.leadCaptureSubtitle}
            </p>
          </div>

          {successCoupon ? (
            <div className="p-gutter-md bg-dark-surface-container-low rounded-sm border border-dark-outline-variant space-y-gutter-md">
              <span className="font-price text-label-sm text-dark-primary block">
                {isSpanish ? "Tu cupón exclusivo está listo:" : "Your exclusive coupon is ready:"}
              </span>
              <strong className="font-price text-price-lg text-dark-primary tracking-widest block">
                {successCoupon}
              </strong>
              <button
                onClick={handleCopyCoupon}
                className="w-full py-gutter-md bg-dark-primary text-dark-on-primary border border-dark-outline-variant rounded-sm font-label text-label-sm uppercase tracking-wider"
              >
                {copied ? (isSpanish ? "✓ Copiado al portapapeles" : "✓ Copied to clipboard") : (isSpanish ? "Copiar Cupón y Comprar" : "Copy Coupon & Shop")}
              </button>
            </div>
          ) : (
            <form onSubmit={handleSubmit} className="space-y-gutter-md">
              <input
                type="email"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                placeholder={isSpanish ? "Ingresa tu correo electrónico..." : "Enter your email address..."}
                required
                className="w-full p-gutter-md rounded bg-dark-surface-container-low border border-dark-outline-variant text-dark-on-surface placeholder-dark-outline focus:outline-none focus:border-dark-primary focus:ring-1 focus:ring-dark-primary font-body text-body-md"
              />
              <button
                type="submit"
                disabled={loading}
                className="w-full py-gutter-lg bg-dark-primary text-dark-on-primary border border-dark-outline-variant rounded-sm font-label text-label-sm uppercase tracking-wider shadow-lg transition-all"
              >
                {loading ? (isSpanish ? "Generando Cupón..." : "Generating Coupon...") : (isSpanish ? "Obtener 10% de Regalo Ahora" : "Get 10% Gift Now")}
              </button>
            </form>
          )}
        </div>
      </div>
    );
  }

  // ---------------------------------------------------------------------------
  // TEMPLATE 3: CORNER TOAST CARD (Tarjeta Flotante Inferior Derecha)
  // ---------------------------------------------------------------------------
  return (
    <div className="fixed bottom-24 sm:bottom-6 right-4 sm:right-6 z-40 max-w-xs bg-dark-surface-container border border-dark-outline-variant p-gutter-lg rounded-sm shadow-2xl space-y-gutter-md animate-in slide-in-from-bottom-6">
      <div className="flex justify-between items-start">
        <span className="font-price text-label-sm text-dark-primary uppercase tracking-wider flex items-center gap-gutter-xs">
          <span className="material-symbols-outlined text-label-sm" aria-hidden="true">card_giftcard</span>
          {isSpanish ? "Regalo Especial" : "Special Gift"}
        </span>
        <button onClick={handleClose} className="text-dark-on-surface-variant hover:text-dark-primary">
          <span className="material-symbols-outlined text-label-sm" aria-hidden="true">close</span>
        </button>
      </div>

      <h5 className="font-headline text-title-md text-dark-on-surface">{config.leadCaptureTitle}</h5>
      <p className="font-body text-body-md text-dark-on-surface-variant">{config.leadCaptureSubtitle}</p>

      {successCoupon ? (
        <div className="p-gutter-md bg-dark-surface-container-low rounded-sm border border-dark-outline-variant text-center space-y-gutter-sm">
          <span className="font-price text-label-sm text-dark-primary block">{isSpanish ? "¡Cupón Activo!" : "Active Coupon!"}</span>
          <strong className="font-price text-price-lg text-dark-primary tracking-wider">{successCoupon}</strong>
          <button
            onClick={handleCopyCoupon}
            className="w-full py-gutter-md bg-dark-primary text-dark-on-primary rounded-sm font-label text-label-sm"
          >
            {copied ? (isSpanish ? "Copiado" : "Copied") : (isSpanish ? "Copiar" : "Copy")}
          </button>
        </div>
      ) : (
        <form onSubmit={handleSubmit} className="flex gap-gutter-xs">
          <input
            type="email"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            placeholder={isSpanish ? "Tu email..." : "Your email..."}
            required
            className="flex-1 p-gutter-md rounded bg-dark-surface-container-low border border-dark-outline-variant text-dark-on-surface placeholder-dark-outline focus:outline-none focus:border-dark-primary focus:ring-1 focus:ring-dark-primary font-body text-body-md"
          />
          <button
            type="submit"
            disabled={loading}
            className="px-gutter-md py-gutter-md bg-dark-primary text-dark-on-primary rounded-sm font-label text-label-sm whitespace-nowrap"
          >
            {loading ? "..." : (isSpanish ? "Obtener" : "Get")}
          </button>
        </form>
      )}
    </div>
  );
}
