import StitchHome from "@/components/stitch/StitchHome";

export const metadata = {
  title: "La Mega Tienda del Colchón — Descanso Ortopédico en Barinas",
  description:
    "Colchones ortopédicos, resortes independientes Pocket y Memory Foam en Avenida Sucre, Barinas. Despacho el mismo día y envíos a toda Venezuela.",
};

export default function Home() {
  return (
    <main className="min-h-[1024px] bg-dark-surface text-dark-on-surface font-body antialiased selection:bg-dark-primary selection:text-dark-on-primary">
      <StitchHome />
    </main>
  );
}
