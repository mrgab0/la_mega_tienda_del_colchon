import StitchProducto from "@/components/stitch/StitchProducto";

export const metadata = {
  title: "Pocket VIP Hybrid — La Mega Tienda del Colchón",
  description:
    "Colchón híbrido de resortes independientes Pocket + Memory Foam. Medidas Individual a King, 10 años de garantía y entrega inmediata en Barinas.",
};

export default function PocketVipHybridPage() {
  return (
    <main className="min-h-[1024px] bg-dark-surface text-dark-on-surface font-body antialiased selection:bg-dark-primary selection:text-dark-on-primary">
      <StitchProducto />
    </main>
  );
}
