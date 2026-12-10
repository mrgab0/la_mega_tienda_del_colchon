import { getPosts } from "@/lib/actions/post";
import { NosotrosClient } from "@/components/shop/NosotrosClient";
import { Metadata } from "next";

export const revalidate = 60;

export const metadata: Metadata = {
  title: "Nosotros & Blog Floral | La Mega Tienda del Colchón",
  description: "Conoce la historia de La Mega Tienda del Colchón en Barinas, Venezuela. Arreglos florales de lujo, colchones ortopédicos y guías de cuidado de colchones.",
  openGraph: {
    title: "Nosotros & Blog Floral | La Mega Tienda del Colchón",
    description: "Boutique floral de lujo en Barinas, Venezuela. Descubre nuestra historia y blog floral.",
    images: ["https://images.unsplash.com/photo-1563241527-3004b7be0ffd?w=1200"]
  }
};

export default async function NosotrosPage() {
  const { data: posts } = await getPosts({ publishedOnly: true, language: "es" });

  return <NosotrosClient initialPosts={posts || []} locale="es" />;
}
