'use client';

import { useState } from 'react';
import StitchAnnouncement from './StitchAnnouncement';
import StitchHeader from './StitchHeader';
import StitchFooter from './StitchFooter';
import StitchCartDrawer, { StitchCartDrawerProps } from './StitchCartDrawer';
import StitchRadio from './StitchRadio';

export default function StitchContacto() {
  const [cart] = useState<StitchCartDrawerProps['cart']>([]);
  const [cartOpen, setCartOpen] = useState(false);
  const [contactSent, setContactSent] = useState(false);
  const [trackSent, setTrackSent] = useState(false);

  return (
    <>
      <StitchAnnouncement />
      <StitchHeader itemCount={cart.length} onOpenCart={() => setCartOpen(true)} active="contacto" />

      <main>
        <section className="bg-dark-surface py-12 lg:py-20">
          <div className="max-w-[1280px] mx-auto px-gutter-md lg:px-page-margin flex flex-col gap-gutter-xl">
            <div className="flex flex-col gap-gutter-sm">
              <span data-design-text-token="label-sm" className="font-price text-label-sm text-dark-primary">
                SHOWROOM AV. SUCRE • BARINAS 5201
              </span>
              <h1
                data-design-text-token="display-lg"
                className="font-headline text-display-lg-mobile lg:text-headline-lg text-dark-on-surface"
              >
                Visítanos o Cotiza tu Colchón
              </h1>
              <p data-design-text-token="body-lg" className="font-body text-body-lg text-dark-on-surface-variant max-w-prose">
                Asesoría directa en nuestra tienda física de Avenida Sucre, entregas el mismo día en Barinas y rastreo de envíos nacionales.
              </p>
            </div>

            <div className="grid grid-cols-1 lg:grid-cols-12 gap-gutter-xl items-start">
              {/* Left: Contact Form */}
              <form
                id="contact-form"
                className="lg:col-span-6 p-gutter-lg lg:p-gutter-xl rounded-lg bg-dark-surface-container border border-dark-outline-variant flex flex-col gap-gutter-md"
                onSubmit={(e) => {
                  e.preventDefault();
                  setContactSent(true);
                }}
              >
                <h2 data-design-text-token="headline-md" className="font-headline text-headline-md text-dark-on-surface">
                  Envíanos tu Consulta
                </h2>

                <label
                  data-component-id="input-field-text"
                  data-component-type="input-field"
                  data-component-variant="text"
                  className="flex flex-col gap-gutter-xs"
                >
                  <span data-design-text-token="label-lg" className="font-label text-label-lg text-dark-on-surface">
                    Nombre completo
                  </span>
                  <input
                    type="text"
                    required
                    placeholder="Ej. Carlos Mendoza"
                    className="w-full px-gutter-md py-3 rounded bg-dark-surface-container-lowest text-dark-on-surface placeholder-dark-outline border border-dark-outline-variant focus:border-dark-primary focus:ring-1 focus:ring-dark-primary font-body text-body-md"
                  />
                </label>

                <label
                  data-component-id="input-field-text"
                  data-component-type="input-field"
                  data-component-variant="text"
                  className="flex flex-col gap-gutter-xs"
                >
                  <span data-design-text-token="label-lg" className="font-label text-label-lg text-dark-on-surface">
                    Teléfono / WhatsApp
                  </span>
                  <input
                    type="tel"
                    required
                    inputMode="numeric"
                    placeholder="0414-0000000"
                    className="w-full px-gutter-md py-3 rounded bg-dark-surface-container-lowest text-dark-on-surface placeholder-dark-outline border border-dark-outline-variant focus:border-dark-primary focus:ring-1 focus:ring-dark-primary font-body text-body-md"
                  />
                </label>

                <label className="flex flex-col gap-gutter-xs">
                  <span data-design-text-token="label-lg" className="font-label text-label-lg text-dark-on-surface">
                    Zona de entrega o mensaje
                  </span>
                  <textarea
                    rows={3}
                    placeholder="Ej. Me interesa el Pocket VIP Queen con entrega en Alto Barinas"
                    className="w-full px-gutter-md py-3 rounded bg-dark-surface-container-lowest text-dark-on-surface placeholder-dark-outline border border-dark-outline-variant focus:border-dark-primary focus:ring-1 focus:ring-dark-primary font-body text-body-md"
                  />
                </label>

                <button
                  type="submit"
                  data-component-id="button-primary"
                  data-component-type="button"
                  data-component-variant="primary"
                  className="self-start inline-flex items-center justify-center gap-gutter-sm px-gutter-lg py-3 rounded bg-dark-primary text-dark-on-primary font-label text-label-lg hover:bg-dark-on-primary-container transition-colors duration-state-change"
                >
                  <span data-design-text-token="label-lg">Enviar Consulta</span>
                  <span className="material-symbols-outlined text-title-md" aria-hidden="true">
                    send
                  </span>
                </button>
                {contactSent && (
                  <p id="contact-feedback" className="font-body text-body-md text-success">
                    ¡Recibido! Un asesor de la Av. Sucre te responderá en minutos.
                  </p>
                )}
              </form>

              {/* Right: Showroom Card + Tracking */}
              <div className="lg:col-span-6 flex flex-col gap-gutter-lg">
                <div className="rounded-lg overflow-hidden bg-dark-surface-container border border-dark-outline-variant">
                  <img
                    src="https://lh3.googleusercontent.com/aida/ALJJyrCFEqzlmSDRUbnYN3g34q0NjenJ1IEwxMYNjY4SN1bZxNBnfYXQ7Vzz4Gd-4aV-b3h3YLvpuIZAWF-Xsd0dC94qtgEMNJ1L28ecQ9hUdL1-PFFcq7gi-0Y6dm4jrrplT_fU_YxOGVkiyVNQjEkjCPuj9UafoG81EMYbF9m5vGUfPGkEp5aq1tlvfUi6rms6-z33PjqzKK6JxVmmdXoE3CixqRUNo8GE8hv1zwrIow0a4dOTQJrH0g4Dnley"
                    alt="Showroom Avenida Sucre Barinas"
                    className="w-full h-56 object-cover border-b border-dark-outline-variant"
                  />
                  <div className="p-gutter-lg flex flex-col gap-gutter-md">
                    <h2 data-design-text-token="headline-md" className="font-headline text-headline-md text-dark-on-surface">
                      Showroom Av. Sucre
                    </h2>
                    <p data-design-text-token="body-md" className="font-body text-body-md text-dark-on-surface-variant">
                      Avenida Sucre, Barinas 5201, Venezuela • Teléfono / WhatsApp: 0414-1584360 • contacto@lamegatiendadelcolchon.com
                    </p>
                    <div className="flex flex-wrap gap-gutter-sm">
                      <a
                        href="https://maps.google.com/?q=Avenida+Sucre+Barinas+Venezuela"
                        target="_blank"
                        rel="noopener"
                        className="inline-flex items-center gap-gutter-xs px-gutter-md py-2.5 rounded bg-dark-primary text-dark-on-primary font-label text-label-lg hover:bg-dark-on-primary-container transition-colors duration-state-change"
                      >
                        <span className="material-symbols-outlined text-title-md" aria-hidden="true">
                          location_on
                        </span>
                        <span data-design-text-token="label-lg">Cómo llegar en Google Maps</span>
                      </a>
                    </div>
                  </div>
                </div>

                {/* Rastreo de Pedido */}
                <div className="p-gutter-lg rounded-lg bg-dark-surface-container border border-dark-outline-variant flex flex-col gap-gutter-sm">
                  <span data-design-text-token="label-sm" className="font-price text-label-sm text-dark-primary">
                    RASTREO DE DESPACHO
                  </span>
                  <h3 data-design-text-token="title-lg" className="font-title text-title-lg text-dark-on-surface">
                    Consulta el estado de tu envío
                  </h3>
                  <form
                    id="track-form"
                    className="flex flex-col sm:flex-row gap-gutter-sm pt-gutter-xs"
                    onSubmit={(e) => {
                      e.preventDefault();
                      setTrackSent(true);
                    }}
                  >
                    <input
                      type="text"
                      required
                      placeholder="Código ej. BAR-2048"
                      className="flex-1 px-gutter-md py-3 rounded bg-dark-surface-container-lowest text-dark-on-surface placeholder-dark-outline border border-dark-outline-variant font-price text-body-md"
                    />
                    <button
                      type="submit"
                      className="px-gutter-lg py-3 rounded bg-dark-secondary-container text-dark-on-secondary-container border border-dark-outline-variant font-label text-label-lg hover:bg-dark-surface-container-highest transition-colors duration-state-change"
                    >
                      <span data-design-text-token="label-lg">Rastrear</span>
                    </button>
                  </form>
                  {trackSent && (
                    <p id="track-result" className="font-body text-body-md text-success">
                      Tu pedido está programado para despacho hoy desde Av. Sucre, Barinas.
                    </p>
                  )}
                </div>
              </div>
            </div>
          </div>
        </section>
      </main>

      <StitchFooter />
      <StitchRadio />
      <StitchCartDrawer cart={cart} open={cartOpen} onClose={() => setCartOpen(false)} />
    </>
  );
}
