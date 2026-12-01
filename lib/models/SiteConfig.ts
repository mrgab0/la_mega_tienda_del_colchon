import mongoose, { Schema, Document } from "mongoose";

export interface ICorporateAccount {
  id: string;
  email: string;
  name: string;
  role: string;
  color?: string;
  isDefault?: boolean;
  signature?: string;
}

export interface IThemeConfig {
  announcementBg?: string;
  announcementText?: string;
  headerBg?: string;
  headerText?: string;
  buttonPrimaryBg?: string;
  buttonPrimaryText?: string;
  buttonPrimaryHoverBg?: string;
  buttonSecondaryBg?: string;
  buttonSecondaryText?: string;
  accentColor?: string;
  headingColor?: string;
  bodyTextColor?: string;
  scriptTextColor?: string;
  footerBg?: string;
  footerText?: string;
  footerAccent?: string;
  pageBg?: string;
  cardBg?: string;
  cardBorder?: string;
  priceColor?: string;
  badgeBg?: string;
  badgeText?: string;
}

export interface IDoorDashConfig {
  verificationFileName?: string;
  verificationFileContent?: string;
  scriptHtml?: string;
  scriptEnabled?: boolean;
  developerId?: string;
  keyId?: string;
  signingSecret?: string;
  storeId?: string;
  pickupInstructions?: string;
  leadTimeMinutes?: number;
  environment?: "sandbox" | "production";
  autoDispatchEnabled?: boolean;
}

export interface ISiteConfig extends Document {
  key: string; // "global"
  heroTitle: string;
  heroSlogan: string;
  heroButtonText: string;
  footerTitle: string;
  footerSlogan: string;
  footerCopyright: string;

  // Personalización del Home & Cuadrícula de Productos
  productColumnsDesktop?: number; // 3, 4, o 5 columnas
  productColumnsMobile?: number;  // 1 o 2 columnas

  // Configuración del Producto Destacado en Hero (Showcase)
  heroProductMode?: "popular" | "single" | "custom_list";
  heroProductId?: string;
  heroPopularCount?: number;
  heroCustomProductIds?: string[];

  // Identidad de Marca y Menú de Navegación
  logoUrl?: string;
  brandSlogan?: string;
  menuHomeLabel?: string;
  menuCatalogLabel?: string;
  menuTrackingLabel?: string;
  menuAboutLabel?: string;
  menuContactLabel?: string;
  primaryColor?: string;

  // Redes Sociales en Cabecera
  enableHeaderSocials?: boolean;
  facebookUrl?: string;
  instagramUrl?: string;
  tiktokUrl?: string;
  whatsappUrl?: string;

  // Módulo Social de Instagram / TikTok (Pre-Footer)
  enableSocialFeed?: boolean;
  socialFeedTitle?: string;
  socialEmbedHtml?: string;

  // Módulo de Reseñas / Opiniones & Trustpilot (Pre-Footer)
  enableReviewsSection?: boolean;
  reviewsTitle?: string;
  reviewsRatingScore?: string;
  reviewsCountText?: string;
  trustpilotWidgetHtml?: string;

  // Módulo de iFrames / Widgets Personalizados
  enableCustomIframe?: boolean;
  customIframeTitle?: string;
  customIframeHtml?: string;

  // Módulo de Chatbot Inteligente Dialogflow CX & Google Gemini
  enableChatbot?: boolean;
  chatbotMiniMode?: boolean;
  chatbotInitialPosition?: "bottom-right" | "bottom-left";
  geminiApiKey?: string;
  dialogflowAgentId?: string;
  dialogflowProjectId?: string;
  dialogflowLocation?: string;
  dialogflowLanguageCode?: string;
  dialogflowChatTitle?: string;

  // Campos de 2FA (Seguridad de Dos Factores)
  twoFactorMode?: "none" | "pin" | "totp";
  twoFactorPin?: string;
  twoFactorSecret?: string;

  // Código OTP de rescate por email de emergencia
  rescueOtpCode?: string;
  rescueOtpExpiresAt?: Date;

  // Campos de Optimización SEO y Google Maps
  seoTitle?: string;
  seoDescription?: string;
  seoKeywords?: string;
  ogImage?: string;
  googleSiteVerification?: string;
  bingSiteVerification?: string;
  googleAnalyticsId?: string;
  businessName?: string;
  businessPhone?: string;
  businessAddress?: string;
  businessCity?: string;
  mapboxToken?: string;

  // Configuración de Correo Corporativo & Resend
  corporateSenderEmail?: string;
  corporateSenderName?: string;
  corporateReplyToEmail?: string;
  resendApiKey?: string;
  adminNotifyEmails?: string[];
  corporateAccounts?: ICorporateAccount[];

  // Widget Flotante de Captación de Leads (Pop-up Newsletter)
  leadCaptureActive?: boolean;
  leadCaptureTemplate?: "champagne_pill" | "velvet_modal" | "corner_toast";
  leadCaptureTitle?: string;
  leadCaptureSubtitle?: string;
  leadCaptureCouponCode?: string;
  leadCaptureDelaySeconds?: number;

  // Editor de Tema Visual de la Tienda
  themeConfig?: IThemeConfig;

  // Integración y Verificación de DoorDash Drive
  doordashConfig?: IDoorDashConfig;

  updatedAt: Date;
}

const SiteConfigSchema: Schema = new Schema({
  key: { type: String, required: true, unique: true, default: "global" },
  heroTitle: { type: String, default: "La Mega Tienda del Colchón" },
  heroSlogan: { type: String, default: "Colchones ortopédicos, pillow top, memory foam y descanso real en Barinas y toda Venezuela." },
  heroButtonText: { type: String, default: "Explorar Colchones" },
  footerTitle: { type: String, default: "La Mega Tienda del Colchón" },
  footerSlogan: { type: String, default: "Avenida Sucre, Barinas • Confort & Descanso Garantizado" },
  footerCopyright: { type: String, default: "© 2026 La Mega Tienda del Colchón. Todos los derechos reservados." },

  // Personalización del Home & Cuadrícula
  productColumnsDesktop: { type: Number, default: 3 },
  productColumnsMobile: { type: Number, default: 2 },

  // Configuración del Producto Destacado en Hero (Showcase)
  heroProductMode: { type: String, default: "popular" },
  heroProductId: { type: String, default: "" },
  heroPopularCount: { type: Number, default: 10 },
  heroCustomProductIds: { type: [String], default: [] },

  // Identidad de Marca y Menú
  logoUrl: { type: String, default: "/images/logo-mega.jpg" },
  brandSlogan: { type: String, default: "Avenida Sucre • Barinas, Venezuela" },
  menuHomeLabel: { type: String, default: "Inicio" },
  menuCatalogLabel: { type: String, default: "Colchones" },
  menuTrackingLabel: { type: String, default: "📦 Rastreo" },
  menuAboutLabel: { type: String, default: "Nosotros" },
  menuContactLabel: { type: String, default: "Contacto" },
  primaryColor: { type: String, default: "#8B09CD" },

  // Redes Sociales en Cabecera
  enableHeaderSocials: { type: Boolean, default: true },
  facebookUrl: { type: String, default: "https://www.facebook.com" },
  instagramUrl: { type: String, default: "https://www.instagram.com/lamegatiendadelcolchon/reels/" },
  tiktokUrl: { type: String, default: "https://tiktok.com" },
  whatsappUrl: { type: String, default: "https://wa.me/584141584360" },

  // Módulo Social Pre-Footer (Incrustados Instagram/TikTok)
  enableSocialFeed: { type: Boolean, default: true },
  socialFeedTitle: { type: String, default: "Síguenos en Instagram @lamegatiendadelcolchon 📸" },
  socialEmbedHtml: { type: String, default: "" },

  // Módulo de Reseñas / Opiniones & Trustpilot (Pre-Footer)
  enableReviewsSection: { type: Boolean, default: true },
  reviewsTitle: { type: String, default: "Lo que dicen nuestros clientes en Barinas ⭐⭐⭐⭐⭐" },
  reviewsRatingScore: { type: String, default: "4.9 / 5.0" },
  reviewsCountText: { type: String, default: "+180 Opiniones Verificadas" },
  trustpilotWidgetHtml: { type: String, default: "" },

  // Módulo de iFrames Personalizados
  enableCustomIframe: { type: Boolean, default: false },
  customIframeTitle: { type: String, default: "Radio Colchón En Vivo & Ubicación" },
  customIframeHtml: { type: String, default: "" },

  // Módulo de Chatbot Inteligente Dialogflow CX & Google Gemini
  enableChatbot: { type: Boolean, default: true },
  chatbotMiniMode: { type: Boolean, default: true },
  chatbotInitialPosition: { type: String, default: "bottom-right" },
  geminiApiKey: { type: String, default: "" },
  dialogflowAgentId: { type: String, default: "" },
  dialogflowProjectId: { type: String, default: "" },
  dialogflowLocation: { type: String, default: "us-central1" },
  dialogflowLanguageCode: { type: String, default: "es" },
  dialogflowChatTitle: { type: String, default: "Sofía • La Mega Tienda del Colchón 🛏️" },

  twoFactorMode: { type: String, default: "none" },
  twoFactorPin: { type: String, default: "" },
  twoFactorSecret: { type: String, default: "" },

  rescueOtpCode: { type: String, default: "" },
  rescueOtpExpiresAt: { type: Date, default: null },

  // Campos SEO por defecto
  seoTitle: { type: String, default: "La Mega Tienda del Colchón | Barinas, Venezuela" },
  seoDescription: { type: String, default: "Tienda especializada en colchones ortopédicos, pillow top, memory foam, almohadas y bases en Avenida Sucre, Barinas." },
  seoKeywords: { type: String, default: "colchones barinas, colchon ortopedico, la mega tienda del colchon, colchones venezuela, almohadas, somieres" },
  ogImage: { type: String, default: "/logo.png" },
  googleSiteVerification: { type: String, default: "" },
  bingSiteVerification: { type: String, default: "" },
  googleAnalyticsId: { type: String, default: "" },
  businessName: { type: String, default: "La Mega Tienda del Colchón" },
  businessPhone: { type: String, default: "0414-1584360" },
  businessAddress: { type: String, default: "Avenida Sucre, Barinas 5201" },
  businessCity: { type: String, default: "Barinas, Venezuela" },
  mapboxToken: { type: String, default: "" },

  // Configuración de Correo Corporativo & Resend
  corporateSenderEmail: { type: String, default: "orders@lamegatiendadelcolchon.com" },
  corporateSenderName: { type: String, default: "La Mega Tienda del Colchón" },
  corporateReplyToEmail: { type: String, default: "contacto@lamegatiendadelcolchon.com" },
  resendApiKey: { type: String, default: "" },
  adminNotifyEmails: { type: [String], default: ["contacto@lamegatiendadelcolchon.com"] },
  corporateAccounts: {
    type: [
      {
        id: { type: String, required: true },
        email: { type: String, required: true },
        name: { type: String, required: true },
        role: { type: String, default: "General" },
        color: { type: String, default: "#8B09CD" },
        isDefault: { type: Boolean, default: false },
        signature: { type: String, default: "" },
      },
    ],
    default: [
      {
        id: "contacto",
        email: "contacto@lamegatiendadelcolchon.com",
        name: "La Mega Tienda del Colchón",
        role: "Atención al Cliente",
        color: "#8B09CD",
        isDefault: true,
        signature: "La Mega Tienda del Colchón • Avenida Sucre, Barinas",
      },
      {
        id: "sales",
        email: "ventas@lamegatiendadelcolchon.com",
        name: "Ventas & Pedidos",
        role: "Ventas y Cotizaciones",
        color: "#A507FA",
        isDefault: false,
        signature: "Equipo de Ventas • La Mega Tienda del Colchón",
      },
      {
        id: "ceo",
        email: "gerencia@lamegatiendadelcolchon.com",
        name: "Dirección Ejecutiva",
        role: "Gerencia General",
        color: "#12021E",
        isDefault: false,
        signature: "Dirección Ejecutiva • La Mega Tienda del Colchón",
      },
    ],
  },

  // Widget Flotante de Captación de Leads (Pop-up Newsletter)
  leadCaptureActive: { type: Boolean, default: true },
  leadCaptureTemplate: { type: String, default: "champagne_pill" },
  leadCaptureTitle: { type: String, default: "Recibe 10% de Descuento en tu Colchón" },
  leadCaptureSubtitle: { type: String, default: "Suscríbete y recibe un cupón especial para tu próximo colchón o combo descanso." },
  leadCaptureCouponCode: { type: String, default: "DESCANSO10" },
  leadCaptureDelaySeconds: { type: Number, default: 7 },

  // Editor de Tema Visual (Home, Header, Botones, Textos, Footer)
  themeConfig: {
    announcementBg: { type: String, default: "#8B09CD" },
    announcementText: { type: String, default: "#ffffff" },
    headerBg: { type: String, default: "#ffffff" },
    headerText: { type: String, default: "#12021E" },
    buttonPrimaryBg: { type: String, default: "#8B09CD" },
    buttonPrimaryText: { type: String, default: "#ffffff" },
    buttonPrimaryHoverBg: { type: String, default: "#7405AD" },
    buttonSecondaryBg: { type: String, default: "#A507FA" },
    buttonSecondaryText: { type: String, default: "#ffffff" },
    accentColor: { type: String, default: "#F59E0B" },
    headingColor: { type: String, default: "#12021E" },
    bodyTextColor: { type: String, default: "#4A4453" },
    scriptTextColor: { type: String, default: "#8B09CD" },
    footerBg: { type: String, default: "#ffffff" },
    footerText: { type: String, default: "#12021E" },
    footerAccent: { type: String, default: "#8B09CD" },
    pageBg: { type: String, default: "#FAF2FF" },
    cardBg: { type: String, default: "#ffffff" },
    cardBorder: { type: String, default: "#E9D5FF" },
    priceColor: { type: String, default: "#8B09CD" },
    badgeBg: { type: String, default: "#A507FA" },
    badgeText: { type: String, default: "#ffffff" },
  },

  // Integración y Verificación de Despacho
  doordashConfig: {
    verificationFileName: { type: String, default: "" },
    verificationFileContent: { type: String, default: "" },
    scriptHtml: { type: String, default: "" },
    scriptEnabled: { type: Boolean, default: false },
    developerId: { type: String, default: "" },
    keyId: { type: String, default: "" },
    signingSecret: { type: String, default: "" },
    storeId: { type: String, default: "" },
    pickupInstructions: { type: String, default: "Retirar pedido en el mostrador principal de La Mega Tienda del Colchón, Av. Sucre." },
    leadTimeMinutes: { type: Number, default: 30 },
    environment: { type: String, default: "production" },
    autoDispatchEnabled: { type: Boolean, default: false },
  },

  updatedAt: { type: Date, default: Date.now }
});

export const SiteConfig = mongoose.models.SiteConfig || mongoose.model<ISiteConfig>("SiteConfig", SiteConfigSchema);
