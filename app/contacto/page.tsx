import StitchContacto from "@/components/stitch/StitchContacto";

export const metadata = {
  title: "Contacto y Showroom — La Mega Tienda del Colchón",
  description:
    "Visítanos en Avenida Sucre, Barinas 5201. Cotiza tu colchón, rastrea tu envío o coordina entrega el mismo día por WhatsApp.",
};

export default function ContactoPage() {
  return (
    <main className="min-h-[1024px] bg-dark-surface text-dark-on-surface font-body antialiased selection:bg-dark-primary selection:text-dark-on-primary">
      <StitchContacto />
    </main>
  );
}
