'use client';

export default function StitchAnnouncement() {
  return (
    <div className="bg-dark-surface-container-lowest border-b border-dark-outline-variant">
      <div className="max-w-[1280px] mx-auto px-gutter-md lg:px-page-margin py-2 flex flex-wrap items-center justify-between gap-gutter-sm">
        <div className="flex items-center gap-gutter-sm">
          <span
            data-component-id="badge-dot"
            data-component-type="badge"
            data-component-variant="dot"
            role="status"
            aria-label="Ofertas activas"
            className="inline-block w-2 h-2 rounded-full bg-success"
          />
          <p data-design-text-token="label-sm" className="font-price text-label-sm text-dark-on-surface-variant">
            SEMANA DE MEGA OFERTAS — HASTA 30% OFF + ALMOHADAS EN MODELOS SELECCIONADAS
          </p>
        </div>
        <div className="hidden sm:flex items-center gap-gutter-md">
          <span data-design-text-token="label-sm" className="font-price text-label-sm text-dark-on-surface-variant">
            AV. SUCRE, BARINAS
          </span>
          <a
            href="/productos/catalogo"
            data-design-text-token="label-sm"
            className="font-price text-label-sm text-dark-primary hover:underline"
          >
            VER OFERTAS
          </a>
        </div>
      </div>
    </div>
  );
}
