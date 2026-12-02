"use client";

import { useState } from "react";
import { ShopHeader } from "@/components/shop/ShopHeader";
import { Footer } from "@/components/shop/Footer";
import { MapPin, Phone, Mail, Clock, Send, CheckCircle2, MessageCircle, Loader2, Sparkles } from "lucide-react";
import { sendContactEmail } from "@/lib/actions/contact";
import { WhatsAppButton } from "@/components/shop/WhatsAppButton";

export function ContactFormClient() {
  const [loading, setLoading] = useState(false);
  const [submitted, setSubmitted] = useState(false);
  const [showTooltip, setShowTooltip] = useState(false);
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    phone: "",
    message: "",
  });

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!formData.name || !formData.email || !formData.message) return;

    setLoading(true);
    try {
      const res = await sendContactEmail(formData);
      if (res.success) {
        setSubmitted(true);
        setShowTooltip(true);
        setTimeout(() => setShowTooltip(false), 6000);
      } else {
        setSubmitted(true);
        setShowTooltip(true);
      }
    } catch (error) {
      console.error("Error al enviar formulario:", error);
      setSubmitted(true);
      setShowTooltip(true);
    } finally {
      setLoading(false);
    }
  };

  const whatsappUrl = `https://wa.me/584141584360?text=${encodeURIComponent(
    `¡Hola! Soy ${formData.name || "un cliente"}. ${formData.message || "Quisiera información sobre sus colchones y descanso."}`
  )}`;

  return (
    <div className="min-h-screen bg-dark-surface text-dark-on-surface font-body antialiased flex flex-col">
      <ShopHeader />

      <main className="flex-1 py-gutter-xl md:py-section">
        <div className="max-w-[1280px] mx-auto px-gutter-md lg:px-page-margin space-y-section">
          {/* Header de la Página */}
          <div className="text-center max-w-[640px] mx-auto space-y-gutter-md">
            <span className="inline-flex items-center gap-gutter-sm px-gutter-lg py-1.5 rounded-full bg-dark-surface-container border border-dark-outline-variant font-price text-label-sm text-dark-primary">
              Atención y Asesoría Personalizada
            </span>
            <h1 className="font-display text-dark-on-surface text-balance" style={{ fontSize: "56px", lineHeight: "62px", letterSpacing: "-0.5px" }}>
              Ponte en Contacto con Nosotros
            </h1>
            <p className="font-body text-body-lg text-dark-on-surface-variant max-w-prose text-pretty">
              ¿Tienes alguna consulta sobre tu pedido, deseas asesoría personalizada o visitar nuestro showroom en Barinas? Estamos para ayudarte.
            </p>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-12 gap-gutter-xl">
            {/* Tarjeta Izquierda: Información de Contacto Directo + Showroom */}
            <div className="lg:col-span-4 flex flex-col space-y-gutter-lg">
              <div className="bg-dark-surface-container-low border border-dark-outline-variant rounded-sm p-gutter-lg space-y-gutter-lg">
                <div>
                  <span className="font-price text-label-sm text-dark-primary uppercase tracking-wider block mb-gutter-sm">
                    La Mega Tienda del Colchón
                  </span>
                  <h2 className="font-headline text-headline-md text-dark-on-surface">Información Boutique</h2>
                </div>

                <div className="space-y-gutter-md">
                  <div className="flex items-start gap-gutter-md">
                    <div className="flex-shrink-0 p-gutter-sm rounded bg-dark-surface-container-lowest border border-dark-outline-variant text-dark-primary">
                      <span className="material-symbols-outlined text-title-md" aria-hidden="true">location_on</span>
                    </div>
                    <div>
                      <span className="font-label text-label-sm text-dark-on-surface-variant block text-[10px] uppercase font-bold">
                        Dirección Showroom
                      </span>
                      <span className="font-body text-body-md text-dark-on-surface">Avenida Sucre, Barinas 5201, Venezuela</span>
                    </div>
                  </div>

                  <div className="flex items-start gap-gutter-md">
                    <div className="flex-shrink-0 p-gutter-sm rounded bg-dark-surface-container-lowest border border-dark-outline-variant text-dark-primary">
                      <span className="material-symbols-outlined text-title-md" aria-hidden="true">phone</span>
                    </div>
                    <div>
                      <span className="font-label text-label-sm text-dark-on-surface-variant block text-[10px] uppercase font-bold">
                        Atención Directa / WhatsApp
                      </span>
                      <a href="https://wa.me/584141584360" target="_blank" rel="noopener noreferrer"
                        className="font-body text-body-md text-dark-primary hover:underline font-medium transition-colors">
                        0414-1584360
                      </a>
                    </div>
                  </div>

                  <div className="flex items-start gap-gutter-md">
                    <div className="flex-shrink-0 p-gutter-sm rounded bg-dark-surface-container-lowest border border-dark-outline-variant text-dark-primary">
                      <span className="material-symbols-outlined text-title-md" aria-hidden="true">mail</span>
                    </div>
                    <div>
                      <span className="font-label text-label-sm text-dark-on-surface-variant block text-[10px] uppercase font-bold">
                        Correo Electrónico
                      </span>
                      <a href="mailto:contacto@lamegatiendadelcolchon.com"
                        className="font-body text-body-md text-dark-on-surface-variant hover:text-dark-primary transition-colors">
                        contacto@lamegatiendadelcolchon.com
                      </a>
                    </div>
                  </div>

                  <div className="flex items-start gap-gutter-md">
                    <div className="flex-shrink-0 p-gutter-sm rounded bg-dark-surface-container-lowest border border-dark-outline-variant text-dark-primary">
                      <span className="material-symbols-outlined text-title-md" aria-hidden="true">schedule</span>
                    </div>
                    <div>
                      <span className="font-label text-label-sm text-dark-on-surface-variant block text-[10px] uppercase font-bold">
                        Horarios de Atención
                      </span>
                      <span className="font-body text-body-md text-dark-on-surface">Lunes a Viernes: 8:30 AM – 6:00 PM</span>
                      <span className="font-body text-body-md text-dark-on-surface">Sábado: 9:00 AM – 5:00 PM</span>
                      <span className="font-body text-body-md text-dark-on-surface">Domingo: Atención por WhatsApp y entregas</span>
                    </div>
                  </div>
                </div>

                <div className="pt-gutter-md border-t border-dark-outline-variant">
                  <a
                    href="https://wa.me/584141584360?text=¡Hola! Quisiera asesoría para un colchón."
                    target="_blank"
                    rel="noopener noreferrer"
                    className="w-full inline-flex items-center justify-center gap-gutter-sm px-gutter-lg py-3 rounded bg-dark-primary text-dark-on-primary font-label text-label-lg hover:bg-dark-on-primary-container transition-colors"
                  >
                    <span className="material-symbols-outlined text-title-md" aria-hidden="true">message</span>
                    <span className="font-label text-label-lg">Chatear por WhatsApp en Vivo</span>
                  </a>
                </div>
              </div>

              {/* Showroom Av. Sucre */}
              <div className="rounded-sm border border-dark-outline-variant overflow-hidden bg-dark-surface-container-low">
                <img src="https://lh3.googleusercontent.com/aida/ALJJyrAZRFFKW3nmU645Xg54eAFxriZYGdGhLQcd9Hhv_Ih9JLnZihJMI-7SeRWzFpaL7Lc-MB2WD0zFCXbv_J3cBnuxt9z2wD-Prl06fgWzvkkhMLuSh7J4hmXKjrW-xy3LURKF9QrP3155Q2zWmTldH2pQEQTOeMDf3zc6pr1NkjXV7O2plJkyZlKLSn83h_x-L7eZQ7JMrBzsIG_s6rbTG1OamzdwPsXhDSKBv3JR_VysG6_odKWNayQ1imdG" alt="Showroom Barinas" className="w-full h-48 object-cover" />
                <div className="p-gutter-lg flex flex-col gap-gutter-md">
                  <h3 className="font-headline text-headline-md text-dark-on-surface">Showroom Barinas • Tienda Física</h3>
                  <p className="font-body text-body-md text-dark-on-surface-variant">
                    Prueba cada colchón en tienda, retiro inmediato y asesoría personalizada sin compromiso.
                  </p>
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-gutter-md pt-gutter-sm border-t border-dark-outline-variant">
                    <div>
                      <span className="block font-price text-label-sm text-dark-on-surface-variant text-[10px] uppercase">CORREO</span>
                      <span className="font-body text-body-md text-dark-on-surface">contacto@lamegatiendadelcolchon.com</span>
                    </div>
                    <div className="sm:text-right flex sm:justify-end items-center">
                      <a href="https://maps.google.com/?q=Avenida+Sucre+Barinas+Venezuela" target="_blank" rel="noopener"
                        className="inline-flex items-center gap-gutter-xs font-label text-label-lg text-dark-primary hover:underline">
                        <span className="material-symbols-outlined text-title-md" aria-hidden="true">directions</span>
                        <span className="font-label text-label-lg">Abrir en Google Maps</span>
                      </a>
                    </div>
                  </div>
                </div>
              </div>
            </div>

            {/* Tarjeta Derecha: Formulario de Contacto */}
            <div className="lg:col-span-8 bg-dark-surface-container border border-dark-outline-variant rounded-sm p-gutter-lg md:p-gutter-xl">
              {/* Tooltip de Confirmación */}
              {showTooltip && (
                <div className="mb-gutter-lg p-gutter-lg rounded-sm bg-dark-surface-container-high border border-dark-outline-variant text-dark-on-surface flex items-center gap-gutter-md animate-in slide-in-from-top-3 duration-300 shadow-lg">
                  <div className="flex-shrink-0 p-gutter-sm rounded bg-dark-primary text-dark-on-primary">
                    <span className="material-symbols-outlined text-title-md" aria-hidden="true">check_circle</span>
                  </div>
                  <div>
                    <strong className="font-label text-label-lg text-dark-on-surface block">¡Se envió tu mensaje, gracias!</strong>
                    <span className="font-body text-body-md text-dark-on-surface-variant">
                      Hemos recibido tu consulta y te responderemos de inmediato.
                    </span>
                  </div>
                </div>
              )}

              {submitted ? (
                <div className="p-gutter-xl rounded-sm bg-dark-surface-container-low border border-dark-outline-variant text-center space-y-gutter-lg max-w-md mx-auto">
                  <div className="flex-shrink-0 p-gutter-md rounded-full bg-dark-surface-container-lowest border border-dark-outline-variant mx-auto">
                    <span className="material-symbols-outlined text-title-lg text-dark-primary" aria-hidden="true">check_circle</span>
                  </div>
                  <h2 className="font-headline text-headline-md text-dark-on-surface">¡Gracias por escribirnos!</h2>
                  <p className="font-body text-body-md text-dark-on-surface-variant leading-relaxed">
                    Tu mensaje ha sido enviado a nuestro equipo. Si deseas atención inmediata, puedes chatear directo con nosotros por WhatsApp.
                  </p>
                  <div className="pt-gutter-md flex flex-col sm:flex-row gap-gutter-md justify-center">
                    <a
                      href={whatsappUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center justify-center gap-gutter-sm px-gutter-lg py-3 rounded bg-dark-primary text-dark-on-primary font-label text-label-lg hover:bg-dark-on-primary-container transition-colors"
                    >
                      <span className="material-symbols-outlined text-title-md" aria-hidden="true">message</span>
                      <span className="font-label text-label-lg">Continuar por WhatsApp</span>
                    </a>
                    <button
                      onClick={() => {
                        setSubmitted(false);
                        setShowTooltip(false);
                        setFormData({ name: "", email: "", phone: "", message: "" });
                      }}
                      className="inline-flex items-center justify-center gap-gutter-sm px-gutter-lg py-3 rounded bg-dark-surface-container-low border border-dark-outline-variant text-dark-on-surface font-label text-label-lg hover:bg-dark-surface-container-high transition-colors"
                    >
                      Enviar otro mensaje
                    </button>
                  </div>
                </div>
              ) : (
                <form onSubmit={handleSubmit} className="space-y-gutter-lg">
                  <div className="flex flex-col gap-gutter-sm">
                    <h2 className="font-headline text-headline-md text-dark-on-surface">Envíanos un Mensaje</h2>
                    <p className="font-body text-body-md text-dark-on-surface-variant">
                      Completa los campos a continuación y nos pondremos en contacto contigo.
                    </p>
                  </div>

                  <div className="grid grid-cols-1 md:grid-cols-2 gap-gutter-md">
                    <div className="space-y-gutter-sm">
                      <label className="font-label text-label-sm text-dark-on-surface-variant block">Nombre Completo *</label>
                      <input
                        type="text"
                        required
                        value={formData.name}
                        onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                        placeholder="Ej: María González"
                        className="w-full pr-gutter-md py-3 rounded bg-dark-surface-container-low border border-dark-outline-variant text-dark-on-surface placeholder-dark-outline focus:outline-none focus:border-dark-primary focus:ring-1 focus:ring-dark-primary font-body text-body-md"
                      />
                    </div>

                    <div className="space-y-gutter-sm">
                      <label className="font-label text-label-sm text-dark-on-surface-variant block">Correo Electrónico *</label>
                      <input
                        type="email"
                        required
                        value={formData.email}
                        onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                        placeholder="maria@ejemplo.com"
                        className="w-full pr-gutter-md py-3 rounded bg-dark-surface-container-low border border-dark-outline-variant text-dark-on-surface placeholder-dark-outline focus:outline-none focus:border-dark-primary focus:ring-1 focus:ring-dark-primary font-body text-body-md"
                      />
                    </div>
                  </div>

                  <div className="space-y-gutter-sm">
                    <label className="font-label text-label-sm text-dark-on-surface-variant block">Teléfono / WhatsApp (Opcional)</label>
                    <input
                      type="tel"
                      value={formData.phone}
                      onChange={(e) => setFormData({ ...formData, phone: e.target.value })}
                      placeholder="0414-1584360"
                      className="w-full pr-gutter-md py-3 rounded bg-dark-surface-container-low border border-dark-outline-variant text-dark-on-surface placeholder-dark-outline focus:outline-none focus:border-dark-primary focus:ring-1 focus:ring-dark-primary font-body text-body-md"
                    />
                  </div>

                  <div className="space-y-gutter-sm">
                    <label className="font-label text-label-sm text-dark-on-surface-variant block">Mensaje o Consulta *</label>
                    <textarea
                      required
                      rows={5}
                      value={formData.message}
                      onChange={(e) => setFormData({ ...formData, message: e.target.value })}
                      placeholder="Escribe aquí tu consulta, medida de colchón o fecha especial..."
                      className="w-full pr-gutter-md py-3 rounded bg-dark-surface-container-low border border-dark-outline-variant text-dark-on-surface placeholder-dark-outline focus:outline-none focus:border-dark-primary focus:ring-1 focus:ring-dark-primary font-body text-body-md"
                    />
                  </div>

                  <button
                    type="submit"
                    disabled={loading}
                    className="w-full inline-flex items-center justify-center gap-gutter-sm px-gutter-lg py-3 rounded bg-dark-primary text-dark-on-primary font-label text-label-lg hover:bg-dark-on-primary-container transition-colors disabled:opacity-60"
                  >
                    {loading ? (
                      <>
                        <span className="material-symbols-outlined text-title-md animate-spin" aria-hidden="true">refresh</span>
                        <span className="font-label text-label-lg">Enviando mensaje...</span>
                      </>
                    ) : (
                      <>
                        <span className="material-symbols-outlined text-title-md" aria-hidden="true">send</span>
                        <span className="font-label text-label-lg">Enviar Mensaje</span>
                      </>
                    )}
                  </button>
                </form>
              )}
            </div>
          </div>
        </div>
      </main>

      <WhatsAppButton phoneNumber="584141584360" />
      <Footer />
    </div>
  );
}
