'use client';

export interface StitchHeaderProps {
  itemCount: number;
  onOpenCart: () => void;
  active?: 'inicio' | 'catalogo' | 'producto' | 'contacto';
}

export default function StitchHeader({
  itemCount,
  onOpenCart,
  active = 'inicio',
}: StitchHeaderProps) {
  const isActive = (key: string) => active === key;

  const navLink = (href: string, key: string, label: string) => (
    <a
      href={href}
      data-design-text-token="label-lg"
      className={`font-label text-label-lg transition-colors duration-state-change ${
        isActive(key)
          ? 'text-dark-on-surface border-b-2 border-dark-primary pb-0.5'
          : 'text-dark-on-surface-variant hover:text-dark-primary'
      }`}
    >
      {label}
    </a>
  );

  return (
    <header className="sticky top-0 z-40 bg-dark-surface/95 backdrop-blur-md border-b border-dark-outline-variant">
      <div className="max-w-[1280px] mx-auto px-gutter-md lg:px-page-margin h-20 flex items-center justify-between gap-gutter-lg">
        <a
          href="/"
          className="flex items-center gap-gutter-md shrink-0"
          aria-label="La Mega Tienda del Colchón"
        >
          <img
            src="https://lh3.googleusercontent.com/aida/ALJJyrCFvc7oAXBDuk4vgCTYQf4qKXuBVSd21diwUa195nPdfpO3p9uKHZAIGuvn1yHqwLmUONkCn4ebEdO2k8ibnwSHr-jbpr2eBJiXJIBlSE7Wc0mTmH-SxiRcY6VeNrd6FW9fqMJNtl877MENfM1VanB5WdE8mw1rCal0JdN9_PRWFtw9WSWBwCoqL9RRvDpjUFy3V64qJFGyxhPpqd6DeUPfU4MJimKC5HyJIpfRbXxoy3powAyfvyAPQ0zM"
            alt="Logo La Mega Tienda del Colchón"
            className="h-11 w-auto rounded-sm border border-dark-outline-variant object-contain"
          />
        </a>

        <nav aria-label="Navegación principal" className="hidden lg:flex items-center gap-gutter-xl">
          {navLink('/', 'inicio', 'Inicio')}
          {navLink('/productos/catalogo', 'catalogo', 'Catálogo')}
          {navLink('/producto/pocket-vip-hybrid', 'producto', 'Pocket VIP')}
          {navLink('/contacto', 'contacto', 'Contacto')}
        </nav>

        <div className="flex items-center gap-gutter-sm">
          <a
            href="https://wa.me/584141584360"
            target="_blank"
            rel="noopener"
            data-component-id="button-secondary"
            data-component-type="button"
            data-component-variant="secondary"
            className="hidden sm:inline-flex items-center justify-center gap-gutter-sm px-gutter-lg py-3 rounded bg-dark-secondary-container text-dark-on-secondary-container border border-dark-outline-variant font-label text-label-lg transition-colors duration-state-change hover:bg-dark-surface-container-highest"
          >
            <span className="material-symbols-outlined text-title-md" aria-hidden="true">
              chat
            </span>
            <span data-design-text-token="label-lg">0414-1584360</span>
          </a>
          <button
            onClick={onOpenCart}
            id="open-cart-btn"
            data-component-id="button-icon"
            data-component-type="button"
            data-component-variant="icon"
            type="button"
            aria-label="Abrir carrito de compras"
            className="relative inline-flex items-center justify-center w-11 h-11 rounded bg-dark-surface-container text-dark-on-surface border border-dark-outline-variant transition-colors duration-state-change hover:bg-dark-surface-container-high"
          >
            <span className="material-symbols-outlined text-title-lg" aria-hidden="true">
              shopping_bag
            </span>
            <span
              id="cart-count-badge"
              data-component-id="badge-numeric"
              data-component-type="badge"
              data-component-variant="numeric"
              aria-hidden="true"
              className="absolute -top-1.5 -right-1.5 inline-flex items-center justify-center min-w-[20px] h-5 px-1.5 rounded-full bg-dark-primary text-dark-on-primary font-price text-label-sm tabular-nums"
            >
              {itemCount}
            </span>
          </button>
        </div>
      </div>
    </header>
  );
}
