'use client';

export default function StitchFooter() {
  return (
    <footer className="bg-dark-surface-container-lowest border-t border-dark-outline-variant pb-16">
      <div className="max-w-[1280px] mx-auto px-gutter-md lg:px-page-margin py-12 lg:py-16 grid grid-cols-1 md:grid-cols-12 gap-gutter-xl">
        <div className="md:col-span-4 flex flex-col gap-gutter-md">
          <img
            src="https://lh3.googleusercontent.com/aida/ALJJyrCFvc7oAXBDuk4vgCTYQf4qKXuBVSd21diwUa195nPdfpO3p9uKHZAIGuvn1yHqwLmUONkCn4ebEdO2k8ibnwSHr-jbpr2eBJiXJIBlSE7Wc0mTmH-SxiRcY6VeNrd6FW9fqMJNtl877MENfM1VanB5WdE8mw1rCal0JdN9_PRWFtw9WSWBwCoqL9RRvDpjUFy3V64qJFGyxhPpqd6DeUPfU4MJimKC5HyJIpfRbXxoy3powAyfvyAPQ0zM"
            alt="Logo La Mega Tienda del Colchón"
            className="h-12 w-auto self-start rounded-sm border border-dark-outline-variant object-contain"
          />
          <p data-design-text-token="body-md" className="font-body text-body-md text-dark-on-surface-variant">
            Avenida Sucre, Barinas 5201, Venezuela • Envíos a toda Venezuela • 0414-1584360
          </p>
        </div>
        <div className="md:col-span-4 flex flex-col gap-gutter-sm">
          <h3 data-design-text-token="label-sm" className="font-price text-label-sm text-dark-primary">
            HORARIO DE TIENDA
          </h3>
          <p data-design-text-token="body-md" className="font-body text-body-md text-dark-on-surface-variant">
            Lunes a Viernes: 8:30 AM – 6:00 PM
          </p>
          <p data-design-text-token="body-md" className="font-body text-body-md text-dark-on-surface-variant">
            Sábado: 9:00 AM – 5:00 PM
          </p>
          <p data-design-text-token="body-md" className="font-body text-body-md text-dark-on-surface-variant">
            Domingo: Atención por WhatsApp y entregas
          </p>
        </div>
        <div className="md:col-span-4 flex flex-col gap-gutter-md">
          <h3 data-design-text-token="label-sm" className="font-price text-label-sm text-dark-primary">
            MÉTODOS DE PAGO
          </h3>
          <p data-design-text-token="body-md" className="font-body text-body-md text-dark-on-surface-variant">
            Pago Móvil • Zelle • Efectivo USD • VISA • Mastercard • Binance / PayPal
          </p>
        </div>
      </div>
      <div className="border-t border-dark-outline-variant">
        <div className="max-w-[1280px] mx-auto px-gutter-md lg:px-page-margin py-gutter-lg flex flex-wrap items-center justify-between gap-gutter-md">
          <p data-design-text-token="label-sm" className="font-price text-label-sm text-dark-on-surface-variant">
            © 2026 LA MEGA TIENDA DEL COLCHÓN
          </p>
          <div className="flex items-center gap-gutter-md">
            <a
              href="/"
              data-design-text-token="label-sm"
              className="font-price text-label-sm text-dark-on-surface-variant hover:text-dark-primary"
            >
              INICIO
            </a>
            <a
              href="/productos/catalogo"
              data-design-text-token="label-sm"
              className="font-price text-label-sm text-dark-on-surface-variant hover:text-dark-primary"
            >
              CATÁLOGO
            </a>
            <a
              href="/producto/pocket-vip-hybrid"
              data-design-text-token="label-sm"
              className="font-price text-label-sm text-dark-on-surface-variant hover:text-dark-primary"
            >
              PRODUCTO
            </a>
            <a
              href="/contacto"
              data-design-text-token="label-sm"
              className="font-price text-label-sm text-dark-on-surface-variant hover:text-dark-primary"
            >
              CONTACTO
            </a>
          </div>
        </div>
      </div>
    </footer>
  );
}
