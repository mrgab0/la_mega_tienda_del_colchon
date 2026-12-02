import type { Metadata, Viewport } from "next";
import "./globals.css";
import { CartProvider } from "@/components/shop/Cart/CartContext";
import { NextIntlClientProvider } from 'next-intl';
import esMessages from '@/messages/es.json';
import { ThemeProvider } from "@/components/ThemeProvider";
import { InstallPrompt } from "@/components/pwa/InstallPrompt";
import { AnalyticsTracker } from "@/components/analytics/AnalyticsTracker";
import Script from "next/script";
import dynamic from "next/dynamic";
import { getThemeConfigAction } from "@/lib/actions/theme";
import { getDoorDashConfigAction } from "@/lib/actions/doordash";

const CookieConsent = dynamic(() => import("@/components/CookieConsent").then((m) => m.CookieConsent));
const PedidoFlotante = dynamic(() => import("@/components/shop/PedidoFlotante").then((m) => m.PedidoFlotante));
const ShoppingCartComponent = dynamic(() => import("@/components/shop/Cart/ShoppingCart").then((m) => m.ShoppingCartComponent));
const ChatbotModal = dynamic(() => import("@/components/shop/Chatbot/ChatbotModal").then((m) => m.ChatbotModal));
const LeadCaptureFloatingWidget = dynamic(() => import("@/components/shop/LeadCaptureFloatingWidget").then((m) => m.LeadCaptureFloatingWidget));
const WebsiteLaunchCelebration = dynamic(() => import("@/components/shop/WebsiteLaunchCelebration").then((m) => m.WebsiteLaunchCelebration));
const RadioColchonPlayer = dynamic(() => import("@/components/shop/RadioColchonPlayer").then((m) => m.RadioColchonPlayer));

import { Playfair_Display, Montserrat, Plus_Jakarta_Sans, Manrope, Great_Vibes, Raleway, Spline_Sans_Mono } from "next/font/google";

const greatVibes = Great_Vibes({
  subsets: ["latin"],
  weight: ["400"],
  variable: "--font-great-vibes",
  display: "swap",
});

const playfair = Playfair_Display({
  subsets: ["latin"],
  variable: "--font-playfair",
  display: "swap",
});

const montserrat = Montserrat({
  subsets: ["latin"],
  variable: "--font-montserrat",
  display: "swap",
});

const plusJakarta = Plus_Jakarta_Sans({
  subsets: ["latin"],
  variable: "--font-plus-jakarta",
  display: "swap",
});

const manrope = Manrope({
  subsets: ["latin"],
  variable: "--font-manrope",
  display: "swap",
});

const raleway = Raleway({
  subsets: ["latin"],
  weight: ["400", "500", "600", "700"],
  variable: "--font-raleway",
  display: "swap",
});

const splineSansMono = Spline_Sans_Mono({
  subsets: ["latin"],
  weight: ["500", "600", "700"],
  variable: "--font-spline-sans-mono",
  display: "swap",
});

export const metadata: Metadata = {
  title: "La Mega Tienda del Colchón | Barinas, Venezuela",
  description: "Colchones ortopédicos, pillow top, memory foam, almohadas y bases de lujo en Avenida Sucre, Barinas. Envíos a toda Venezuela y Radio Colchón en vivo.",
  manifest: "/manifest.json",
  icons: {
    icon: "/logo.png",
    apple: "/logo.png",
  },
};

export const viewport: Viewport = {
  themeColor: "#8B09CD",
};

export default async function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  const [themeRes, doorDashRes] = await Promise.all([
    getThemeConfigAction(),
    getDoorDashConfigAction(),
  ]);
  const theme = themeRes.theme;
  const doordashConfig = doorDashRes.config;

  return (
    <html lang="es" className={`dark ${playfair.variable} ${montserrat.variable} ${plusJakarta.variable} ${manrope.variable} ${greatVibes.variable} ${raleway.variable} ${splineSansMono.variable}`} suppressHydrationWarning>
      <head>
        <link rel="icon" href="/logo.png" />
        <link rel="preconnect" href="https://images.unsplash.com" crossOrigin="anonymous" />
        <link rel="dns-prefetch" href="https://images.unsplash.com" />
        <meta name="apple-mobile-web-app-capable" content="yes" />
        <meta name="apple-mobile-web-app-status-bar-style" content="black-translucent" />

        {/* Anti-FOUC Theme Initializer */}
        <script
          id="theme-initializer"
          dangerouslySetInnerHTML={{
            __html: `(function(){try{var s=localStorage.getItem('theme');if(s==='dark'||(!s&&window.matchMedia('(prefers-color-scheme: dark)').matches)){document.documentElement.classList.add('dark')}else{document.documentElement.classList.remove('dark')}}catch(e){}})();`,
          }}
        />

        {/* Script Oficial e Integración DoorDash Drive / Storefront */}
        {doordashConfig?.scriptEnabled && doordashConfig?.scriptHtml && (
          <div
            id="doordash-injected-script"
            dangerouslySetInnerHTML={{ __html: doordashConfig.scriptHtml }}
          />
        )}

        {/* Variables dinámicas del Editor de Tema para la Home y Componentes */}
        <style
          id="dynamic-theme-vars"
          dangerouslySetInnerHTML={{
            __html: `
              :root, html:not(.dark) {
                --theme-announcement-bg: ${theme.announcementBg || "#8B09CD"};
                --theme-announcement-text: ${theme.announcementText || "#ffffff"};
                --theme-header-bg: ${theme.headerBg || "#ffffff"};
                --theme-header-text: ${theme.headerText || "#12021E"};
                --theme-btn-primary-bg: ${theme.buttonPrimaryBg || "#8B09CD"};
                --theme-btn-primary-text: ${theme.buttonPrimaryText || "#ffffff"};
                --theme-btn-primary-hover: ${theme.buttonPrimaryHoverBg || "#7405AD"};
                --theme-btn-secondary-bg: ${theme.buttonSecondaryBg || "#A507FA"};
                --theme-btn-secondary-text: ${theme.buttonSecondaryText || "#ffffff"};
                --theme-accent: ${theme.accentColor || "#F59E0B"};
                --theme-heading: ${theme.headingColor || "#12021E"};
                --theme-body: ${theme.bodyTextColor || "#4A4453"};
                --theme-script: ${theme.scriptTextColor || "#8B09CD"};
                --theme-footer-bg: ${theme.footerBg || "#ffffff"};
                --theme-footer-text: ${theme.footerText || "#12021E"};
                --theme-footer-accent: ${theme.footerAccent || "#8B09CD"};
                --theme-page-bg: ${theme.pageBg || "#FAF2FF"};
                --theme-card-bg: ${theme.cardBg || "#ffffff"};
                --theme-card-border: ${theme.cardBorder || "#E9D5FF"};
                --theme-price-color: ${theme.priceColor || "#8B09CD"};
                --theme-badge-bg: ${theme.badgeBg || "#A507FA"};
                --theme-badge-text: ${theme.badgeText || "#ffffff"};
              }

              /* MODO OSCURO: Paleta Nocturna Morado Eléctrico & Contraste WCAG AAA */
              html.dark {
                --theme-announcement-bg: #5B21B6;
                --theme-announcement-text: #FFFFFF;
                --theme-header-bg: rgba(18, 2, 30, 0.95);
                --theme-header-text: #FFFFFF;
                --theme-btn-primary-bg: #8B09CD;
                --theme-btn-primary-text: #FFFFFF;
                --theme-btn-primary-hover: #A507FA;
                --theme-btn-secondary-bg: #A507FA;
                --theme-btn-secondary-text: #FFFFFF;
                --theme-accent: #F59E0B;
                --theme-heading: #FFFFFF;
                --theme-body: #E2E8F0;
                --theme-script: #D8B4FE;
                --theme-footer-bg: #0D0115;
                --theme-footer-text: #F3E0FF;
                --theme-footer-accent: #D8B4FE;
                --theme-page-bg: #0D0115;
                --theme-card-bg: #1A032A;
                --theme-card-border: rgba(165, 7, 250, 0.25);
                --theme-price-color: #E9D5FF;
                --theme-badge-bg: #A507FA;
                --theme-badge-text: #FFFFFF;
              }

              /* Tipografía Cursiva en Home y Hero */
              html:not(.dark) .font-script-custom:not(.preserve-color) {
                color: var(--theme-script, #8B09CD) !important;
              }
              html.dark .font-script-custom:not(.preserve-color) {
                color: #D8B4FE !important;
                text-shadow: 0 0 20px rgba(165, 7, 250, 0.45);
              }

              /* Botones Primarios de Conversión en modo claro */
              html:not(.dark) .theme-btn-primary,
              html:not(.dark) button.bg-\\[\\#8B09CD\\],
              html:not(.dark) a.bg-\\[\\#8B09CD\\] {
                background-color: var(--theme-btn-primary-bg, #8B09CD) !important;
                color: var(--theme-btn-primary-text, #ffffff) !important;
              }
              html:not(.dark) button.bg-\\[\\#8B09CD\\]:hover,
              html:not(.dark) a.bg-\\[\\#8B09CD\\]:hover {
                background-color: var(--theme-btn-primary-hover, #7405AD) !important;
              }

              /* Botones Primarios en modo oscuro */
              html.dark .theme-btn-primary {
                background-color: #8B09CD !important;
                color: #FFFFFF !important;
                border: 1px solid rgba(216, 180, 254, 0.35) !important;
              }

              /* Botones e Insignias Secundarias */
              html:not(.dark) .theme-btn-secondary,
              html:not(.dark) button.bg-\\[\\#A507FA\\],
              html:not(.dark) a.bg-\\[\\#A507FA\\],
              html:not(.dark) span.bg-\\[\\#A507FA\\] {
                background-color: var(--theme-btn-secondary-bg, #A507FA) !important;
                color: var(--theme-btn-secondary-text, #ffffff) !important;
              }
            `,
          }}
        />
        
        {/* Script Oficial Permanente de Integración e Invitaciones de Trustpilot */}
        <Script
          id="trustpilot-invite-script"
          strategy="lazyOnload"
          dangerouslySetInnerHTML={{
            __html: `
              (function(w,d,s,r,n){w.TrustpilotObject=n;w[n]=w[n]||function(){(w[n].q=w[n].q||[]).push(arguments)};
              a=d.createElement(s);a.async=1;a.src=r;a.type='text/java'+s;f=d.getElementsByTagName(s)[0];
              f.parentNode.insertBefore(a,f)})(window,document,'script', 'https://invitejs.trustpilot.com/tp.min.js', 'tp');
              tp('register', 'Mj2BoVbFWujG5sRE');
            `,
          }}
        />
      </head>
      <body className={`font-body antialiased bg-dark-surface text-dark-on-surface`}>
        <ThemeProvider attribute="class" defaultTheme="system" enableSystem>
          <NextIntlClientProvider locale="es" messages={esMessages}>
            <CartProvider>
              <WebsiteLaunchCelebration />
              <PedidoFlotante />
              <ShoppingCartComponent />
              <LeadCaptureFloatingWidget />
              {children}
              <RadioColchonPlayer />
              <ChatbotModal />
              <CookieConsent />
              <AnalyticsTracker />
              <InstallPrompt />
            </CartProvider>
          </NextIntlClientProvider>
        </ThemeProvider>
      </body>
    </html>
  );
}
