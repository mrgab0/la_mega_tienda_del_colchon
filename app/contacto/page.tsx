import { ContactFormClient } from "@/components/shop/ContactFormClient";

export const metadata = {
  title: "Contacto | La Mega Tienda del Colchón",
  description: "Ponte en contacto con nuestro equipo de tienda de colchones para consultas o asesoría personalizada en Barinas, Venezuela.",
};

export default function ContactoPage() {
  return (
    <main className="min-h-screen bg-dark-surface text-dark-on-surface font-body antialiased">
      <ContactFormClient />
    </main>
  );
}
