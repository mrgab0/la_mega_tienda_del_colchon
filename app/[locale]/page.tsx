import { getTranslations } from 'next-intl/server';
import dynamic from 'next/dynamic';
import { StitchMobileHeaderAndHero } from "@/components/shop/StitchMobileHeaderAndHero";
import { SealyCollectionsShowcase } from "@/components/shop/SealyCollectionsShowcase";
import { PillarsOfExcellence } from "@/components/shop/PillarsOfExcellence";
import { HomeProductShowcase } from "@/components/shop/HomeProductShowcase";
import { HoustonDeliveryBanner } from "@/components/shop/HoustonDeliveryBanner";
import { StoreLocationSection } from "@/components/shop/StoreLocationSection";
import dbConnect from "@/lib/db";
import { Product } from "@/lib/models/Product";
import { getSiteConfig } from "@/lib/actions/siteConfig";
import { filterUniqueVariantProducts } from "@/lib/utils/variantFilter";

const SocialAndReviewsSection = dynamic(
  () => import("@/components/shop/SocialAndReviewsSection").then((m) => m.SocialAndReviewsSection),
  { ssr: true }
);

const CustomIframeSection = dynamic(
  () => import("@/components/shop/CustomIframeSection").then((m) => m.CustomIframeSection),
  { ssr: true }
);

const Footer = dynamic(
  () => import("@/components/shop/Footer").then((m) => m.Footer),
  { ssr: true }
);

export const revalidate = 60;

export default async function LocalizedHome({ params }: { params: Promise<{ locale: string }> }) {
  const { locale } = await params;
  await getTranslations({ locale });

  let products: any[] = [];
  let siteConfig: any = null;
  let heroProducts: any[] = [];

  try {
    await dbConnect();
    const [productsRaw, siteConfigRes] = await Promise.all([
      Product.find({ isActive: { $ne: false } })
        .sort({ isFeatured: -1, createdAt: -1 })
        .lean(),
      getSiteConfig(),
    ]);

    const plainProducts = JSON.parse(JSON.stringify(productsRaw || []));
    const uniqueProducts = filterUniqueVariantProducts(plainProducts);
    products = uniqueProducts.slice(0, 24);
    siteConfig = siteConfigRes?.data;

    const mode = siteConfig?.heroProductMode || "popular";
    if (mode === "single" && siteConfig?.heroProductId) {
      const match = plainProducts.find((p: any) => String(p._id) === String(siteConfig.heroProductId));
      if (match) heroProducts = [match];
    } else if (mode === "custom_list" && Array.isArray(siteConfig?.heroCustomProductIds) && siteConfig.heroCustomProductIds.length > 0) {
      const selectedSet = new Set(siteConfig.heroCustomProductIds.map(String));
      const matched = plainProducts.filter((p: any) => selectedSet.has(String(p._id)));
      if (matched.length > 0) heroProducts = matched;
    }

    if (heroProducts.length === 0) {
      const count = Number(siteConfig?.heroPopularCount) || 10;
      heroProducts = plainProducts.slice(0, count);
    }
  } catch (err) {
    console.warn("Aviso: No se pudo conectar a la base de datos durante el pre-renderizado estático de [locale]/page.", err);
  }

  return (
    <main className="min-h-screen bg-white dark:bg-[#0D0115] text-stone-800 dark:text-gray-100 transition-colors duration-300 relative overflow-x-hidden">
      <StitchMobileHeaderAndHero siteConfig={siteConfig} heroProducts={heroProducts} locale={locale} />

      <SealyCollectionsShowcase />

      <PillarsOfExcellence />

      {siteConfig?.enableCustomIframe && (
        <CustomIframeSection
          title={siteConfig.customIframeTitle}
          iframeHtml={siteConfig.customIframeHtml}
        />
      )}

      <HomeProductShowcase products={products} />

      <HoustonDeliveryBanner
        phone="0414-1584360"
        whatsappUrl="https://wa.me/584141584360?text=Hola!%20Quisiera%20informaci%C3%B3n%20sobre%20colchones%20en%20Barinas."
      />

      <StoreLocationSection
        phone="0414-1584360"
        email="contacto@lamegatiendadelcolchon.com"
        whatsappUrl="https://wa.me/584141584360?text=Hola!%20Quisiera%20informaci%C3%B3n%20sobre%20colchones%20en%20Barinas."
      />

      <SocialAndReviewsSection
        enableReviews={siteConfig?.enableReviewsSection !== false}
        reviewsTitle={siteConfig?.reviewsTitle}
        ratingScore={siteConfig?.reviewsRatingScore}
        countText={siteConfig?.reviewsCountText}
        trustpilotWidgetHtml={siteConfig?.trustpilotWidgetHtml}
        enableSocialFeed={siteConfig?.enableSocialFeed !== false}
        socialTitle={siteConfig?.socialFeedTitle || "Síguenos en Instagram @lamegatiendadelcolchon 📸"}
        embedHtml={siteConfig?.socialEmbedHtml}
        instagramUrl={siteConfig?.instagramUrl || "https://www.instagram.com/lamegatiendadelcolchon/reels/"}
      />

      <Footer siteConfig={siteConfig} />
    </main>
  );
}
