'use client';

export interface StitchCartDrawerProps {
  cart: { name: string; price: number }[];
  open: boolean;
  onClose: () => void;
}

export default function StitchCartDrawer({
  cart,
  open,
  onClose,
}: StitchCartDrawerProps) {
  const total = cart.reduce((sum, item) => sum + item.price, 0);

  return (
    <div
      id="cart-drawer"
      className={`fixed inset-0 z-50 ${open ? '' : 'hidden'}`}
      role="dialog"
      aria-modal="true"
      aria-labelledby="cart-title"
    >
      <div id="cart-backdrop" className="fixed inset-0 bg-dark-surface-container-lowest/80" onClick={onClose} />
      <div className="fixed inset-y-0 right-0 w-full max-w-md bg-dark-surface-container border-l border-dark-outline-variant p-gutter-lg flex flex-col justify-between">
        <div className="flex flex-col gap-gutter-lg">
          <div className="flex items-center justify-between border-b border-dark-outline-variant pb-gutter-md">
            <h2 id="cart-title" data-design-text-token="headline-md" className="font-headline text-headline-md text-dark-on-surface">
              Tu Pedido
            </h2>
            <button
              id="close-cart-btn"
              type="button"
              aria-label="Cerrar carrito"
              onClick={onClose}
              className="w-10 h-10 rounded bg-dark-surface-container-low border border-dark-outline-variant flex items-center justify-center text-dark-on-surface"
            >
              <span className="material-symbols-outlined" aria-hidden="true">
                close
              </span>
            </button>
          </div>
          <div id="cart-items" className="flex flex-col gap-gutter-sm">
            {cart.length === 0 ? (
              <p data-design-text-token="body-md" className="font-body text-body-md text-dark-on-surface-variant">
                Aún no has agregado colchones a tu pedido.
              </p>
            ) : (
              cart.map((item) => (
                <div
                  key={item.name}
                  className="flex items-center justify-between p-gutter-md rounded bg-dark-surface-container-low border border-dark-outline-variant"
                >
                  <span className="font-title text-title-md text-dark-on-surface">
                    {item.name}
                  </span>
                  <span className="font-price text-label-lg text-dark-primary tabular-nums">
                    ${item.price}.00
                  </span>
                </div>
              ))
            )}
          </div>
        </div>
        <div className="border-t border-dark-outline-variant pt-gutter-md flex flex-col gap-gutter-md">
          <div className="flex items-center justify-between">
            <span data-design-text-token="title-md" className="font-title text-title-md text-dark-on-surface-variant">
              Total estimado
            </span>
            <span id="cart-total" data-design-text-token="price-lg" className="font-price text-price-lg text-dark-primary tabular-nums">
              ${total}.00
            </span>
          </div>
          <a
            href="https://wa.me/584141584360"
            target="_blank"
            rel="noopener"
            className="w-full inline-flex items-center justify-center gap-gutter-sm px-gutter-lg py-3 rounded bg-dark-primary text-dark-on-primary font-label text-label-lg hover:bg-dark-on-primary-container transition-colors duration-state-change"
          >
            <span className="material-symbols-outlined text-title-md" aria-hidden="true">
              chat
            </span>
            <span data-design-text-token="label-lg">Coordinar por WhatsApp</span>
          </a>
        </div>
      </div>
    </div>
  );
}
