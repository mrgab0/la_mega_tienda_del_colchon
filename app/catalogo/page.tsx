import StitchCatalogo from "@/components/stitch/StitchCatalogo";

export const metadata = {
  title: "Catálogo — La Mega Tienda del Colchón",
  description:
    "Catálogo completo de colchones ortopédicos, Pocket VIP, bases y almohadas con entrega inmediata en Barinas, Venezuela.",
};

export default function CatalogoPage() {
  return (
    <main className="min-h-[1024px] bg-dark-surface text-dark-on-surface font-body antialiased selection:bg-dark-primary selection:text-dark-on-primary">
      <StitchCatalogo />
    </main>
  );
}
