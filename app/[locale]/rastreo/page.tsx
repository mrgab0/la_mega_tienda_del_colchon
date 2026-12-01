import RastreoPedidoPage from "@/app/rastreo/page";
import { Metadata } from "next";

export async function generateMetadata({
  params,
}: {
  params: Promise<{ locale: string }>;
}): Promise<Metadata> {
  const { locale } = await params;
  const isEn = locale === "en";

  return {
    title: isEn
      ? "Track My Order | La Mega Tienda del Colchón"
      : "Rastrear Mi Envío | La Mega Tienda del Colchón",
    description: isEn
      ? "Check the live preparation and delivery status of your luxury floral bouquet in Barinas, Venezuela."
      : "Consulta el estado en vivo de tu colchón con tu ID de orden o teléfono.",
  };
}

export default async function LocalizedRastreoPage({
  params,
}: {
  params: Promise<{ locale: string }>;
}) {
  const { locale } = await params;
  return <RastreoPedidoPage initialLocale={locale} />;
}
