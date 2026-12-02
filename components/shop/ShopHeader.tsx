"use client";

import Link from "next/link";
import { useState } from "react";
import { usePathname } from "next/navigation";
import { ShoppingCart, Menu, X } from "lucide-react";
import { useCart } from "@/components/shop/Cart/CartContext";
import { LanguageSwitcher } from "@/components/shop/LanguageSwitcher";
import { ThemeToggle } from "@/components/shop/ThemeToggle";
import { CustomerBiometricModal } from "@/components/auth/CustomerBiometricModal";
import { useTranslations } from "next-intl";

export const ShopHeader = () => {
  const pathname = usePathname();
  const isEnglish = pathname?.startsWith("/en");
  const isSpanish = !isEnglish;
  const langPrefix = isEnglish ? "/en" : "";

  const { cartItems } = useCart();
  const totalCount = cartItems.reduce((acc, item) => acc + item.quantity, 0);
  const [isBioModalOpen, setIsBioModalOpen] = useState(false);
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
  const t = useTranslations("nav");

  const navLinks = [
    { href: isEnglish ? "/en" : "/", label: t("home") },
    { href: `${langPrefix}/productos`, label: isSpanish ? "Catálogo" : "Catalog" },
    { href: `${langPrefix}/rastreo`, label: t("tracking") },
    { href: `${langPrefix}/contacto`, label: t("contact") },
  ];

  return (
    <>
      {/* Top Editorial Announcement Bar */}
      <div className="bg-dark-surface-container-lowest border-b border-dark-outline-variant">
        <div className="max-w-[1280px] mx-auto px-gutter-md lg:px-page-margin py-2 flex flex-wrap items-center justify-between gap-gutter-sm">
          <div className="flex items-center gap-gutter-sm">
            <span className="inline-block w-2 h-2 rounded-full bg-success" role="status" aria-label="Ofertas activas"></span>
            <p className="font-price text-label-sm text-dark-on-surface-variant">
              SEMANA DE MEGA OFERTAS — HASTA 30% OFF + ALMOHADAS EN MODELOS SELECCIONADOS
            </p>
          </div>
          <div className="hidden sm:flex items-center gap-gutter-md">
            <span className="font-price text-label-sm text-dark-on-surface-variant">AV. SUCRE, BARINAS</span>
            <a href="#catalogo" className="font-price text-label-sm text-dark-primary hover:underline">VER OFERTAS</a>
          </div>
        </div>
      </div>

      {/* Sticky Editorial Header */}
      <header className="sticky top-0 z-40 bg-dark-surface/95 backdrop-blur-md border-b border-dark-outline-variant">
        <div className="max-w-[1280px] mx-auto px-gutter-md lg:px-page-margin h-20 flex items-center justify-between gap-gutter-lg">
          <Link href={isEnglish ? "/en" : "/"} className="flex items-center gap-gutter-md shrink-0" aria-label="La Mega Tienda del Colchón">
            <img
              src="/images/logo-mega.jpg"
              alt="Logo La Mega Tienda del Colchón"
              className="h-11 w-auto rounded-sm border border-dark-outline-variant object-contain"
            />
          </Link>

          <nav aria-label="Navegación principal" className="hidden lg:flex items-center gap-gutter-xl">
            {navLinks.map((link) => {
              const isActive = pathname === link.href || (link.href === "/" && pathname === "/");
              return (
                <Link
                  key={link.href}
                  href={link.href}
                  className={`font-label text-label-lg transition-colors duration-state-change ${
                    isActive
                      ? "text-dark-on-surface border-b-2 border-dark-primary pb-0.5"
                      : "text-dark-on-surface-variant hover:text-dark-primary"
                  }`}
                >
                  {link.label}
                </Link>
              );
            })}
          </nav>

          <div className="flex items-center gap-gutter-sm">
            <a
              href="https://wa.me/584141584360"
              target="_blank"
              rel="noopener"
              className="hidden sm:inline-flex items-center justify-center gap-gutter-sm px-gutter-lg py-3 rounded bg-dark-secondary-container text-dark-on-secondary-container border border-dark-outline-variant font-label text-label-lg transition-colors duration-state-change hover:bg-dark-surface-container-highest"
            >
              <span className="material-symbols-outlined text-title-md" aria-hidden="true">chat</span>
              <span className="font-label text-label-lg">0414-1584360</span>
            </a>

            <button
              id="open-cart-btn"
              type="button"
              aria-label="Abrir carrito de compras"
              className="relative inline-flex items-center justify-center w-11 h-11 rounded bg-dark-surface-container text-dark-on-surface border border-dark-outline-variant transition-colors duration-state-change hover:bg-dark-surface-container-high"
            >
              <span className="material-symbols-outlined text-title-lg" aria-hidden="true">shopping_bag</span>
              <span
                id="cart-count-badge"
                className="absolute -top-1.5 -right-1.5 inline-flex items-center justify-center min-w-[20px] h-5 px-1.5 rounded-full bg-dark-primary text-dark-on-primary font-price text-label-sm tabular-nums"
              >
                {totalCount}
              </span>
            </button>
          </div>
        </div>
      </header>
    </>
  );
};
