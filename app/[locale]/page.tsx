import { getTranslations } from 'next-intl/server';
import dynamic from 'next/dynamic';
import { SealyHomeReplica } from "@/components/shop/SealyHomeReplica";
import dbConnect from "@/lib/db";
import { Product } from "@/lib/models/Product";
import { getSiteConfig } from "@/lib/actions/siteConfig";
import { filterUniqueVariantProducts } from "@/lib/utils/variantFilter";

const CustomIframeSection = dynamic(
  () => import("@/components/shop/CustomIframeSection").then((m) => m.CustomIframeSection),
  { ssr: true }
);

export const revalidate = 60;

export default async function LocalizedHome({ params }: { params: Promise<{ locale: string }> }) {
  const { locale } = await params;
  await getTranslations({ locale });

  let products: any[] = [];
  let siteConfig: any = null;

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
  } catch (err) {
    console.warn("Aviso: No se pudo conectar a la base de datos durante el pre-renderizado estático de [locale]/page.", err);
  }

  return (
    <main className="min-h-screen bg-dark-surface text-dark-on-surface font-body antialiased relative overflow-x-hidden">
      <SealyHomeReplica siteConfig={siteConfig} products={products} locale={locale} />

      {siteConfig?.enableCustomIframe && (
        <CustomIframeSection
          title={siteConfig.customIframeTitle}
          iframeHtml={siteConfig.customIframeHtml}
        />
      )}
    </main>
  );
}
