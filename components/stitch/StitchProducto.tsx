'use client';

import { useState } from 'react';
import StitchAnnouncement from './StitchAnnouncement';
import StitchHeader from './StitchHeader';
import StitchFooter from './StitchFooter';
import StitchCartDrawer, { StitchCartDrawerProps } from './StitchCartDrawer';
import StitchRadio from './StitchRadio';

const IMG_MAIN =
  'https://lh3.googleusercontent.com/aida/ALJJyrAgflRZf2AZlNryDJIcRu-nKZwGndIBqYEdLhbrv3uLJGeSEezBewl6xBmiYLiHUN2vgRQhvXVlDVYfMx9AZboHidXSFNFF0C_Uobe3mCXJL7bYDbs2C-8n1E4Na_ceZDo5M8MLYasdMGrFqqzfRkgkgEk8wboZUf3p-cjBk3xShr6myX3EfTqN7zLlngjn-uDBHmuMxXDhdV8BRlCpFubqgkL0TOwqu0l9xBZx8sg9hyjdaKRQWVrm_dZ8Sw';
const IMG_CRAFT =
  'https://lh3.googleusercontent.com/aida/ALJJyrClGShLqzuhNP_Xz76h-9XOgsrxakdloPEo4mRMgspTZSczM99JebOugQ_nUUrgz5bwb283a4P9F3ix5VFls77ey58-rAzcpOjvXWDksFKKsOLDXzkhShrOyXQz5wnyRu0nF4YQT8myU78zMcxkkfInjToKIZFC5uaDAd6pP5KuLoDPHG1bTMKlXuZGAAgeXdt-Hcwse0ROrd9MZt6PG851NCDQPK73_aSrOIHwXNFKSJkmuGhfd-VdC9EL';
const IMG_ROOM =
  'https://lh3.googleusercontent.com/aida/ALJJyrAeEfhZLdCEJJM2eA929W7-Dja7lARVAOs3YM5pHJRmsxm6rfVV-QlM7iDqHV55-PAyUTSOEuMN_JbKPiDIYbTDyDkByO1RuZd6nHWC1DPRMgpOgZd64DYpY4F4DCFiF_5R6jIo08bSzyeFY03cPR71Jkxk67tz0_6wjidw4H5-7DYHju2OKl3XAPVp-XxFIXqjGiasE7BQ8M7ftl0_hykmemikEurNqBL2AH4NrK_YB2wOMVW_DGWn';

interface SizeOption {
  size: string;
  dims: string;
  price: number;
  old: number;
}

const SIZES: SizeOption[] = [
  { size: 'Individual', dims: '100 x 190 cm', price: 195, old: 275 },
  { size: 'Matrimonial', dims: '135 x 190 cm', price: 235, old: 325 },
  { size: 'Queen', dims: '150 x 190 cm', price: 260, old: 360 },
  { size: 'King', dims: '200 x 200 cm', price: 320, old: 430 },
];

const LAYERS = [
  {
    layer: 'CAPA 1',
    title: 'Tejido Jacquard',
    desc: 'Fibra hipoalergénica que disipa el calor en el clima de Barinas.',
  },
  {
    layer: 'CAPA 2',
    title: 'Memory Foam',
    desc: 'Se adapta a hombros y cadera eliminando puntos de presión.',
  },
  {
    layer: 'CAPA 3',
    title: 'Resortes Pocket',
    desc: 'Cada resorte trabaja aislado para que no sientas a tu pareja.',
  },
  {
    layer: 'CAPA 4',
    title: 'Marco Perimetral',
    desc: 'Evita hundimientos en los bordes y alarga la vida útil.',
  },
];

const THUMBS = [
  { img: IMG_MAIN, alt: 'Vista principal' },
  { img: IMG_CRAFT, alt: 'Detalle acolchado' },
  { img: IMG_ROOM, alt: 'En dormitorio' },
];

export default function StitchProducto() {
  const [selected, setSelected] = useState<SizeOption>(SIZES[2]); // Queen por defecto
  const [mainImg, setMainImg] = useState(IMG_MAIN);
  const [cart, setCart] = useState<StitchCartDrawerProps['cart']>([]);
  const [cartOpen, setCartOpen] = useState(false);

  return (
    <>
      <StitchAnnouncement />
      <StitchHeader itemCount={cart.length} onOpenCart={() => setCartOpen(true)} active="producto" />

      <main>
        {/* Product Detail Split */}
        <section className="bg-dark-surface border-b border-dark-outline-variant py-12 lg:py-16">
          <div className="max-w-[1280px] mx-auto px-gutter-md lg:px-page-margin grid grid-cols-1 lg:grid-cols-12 gap-gutter-xl items-start">
            {/* Left Gallery */}
            <div className="lg:col-span-6 flex flex-col gap-gutter-md">
              <div className="rounded-lg overflow-hidden border border-dark-outline-variant bg-dark-surface-container-low">
                <img
                  id="main-product-img"
                  src={mainImg}
                  alt="Colchón Pocket VIP Hybrid"
                  className="w-full h-80 sm:h-[440px] object-cover"
                />
              </div>
              <div className="grid grid-cols-3 gap-gutter-md">
                {THUMBS.map((t) => (
                  <button
                    key={t.alt}
                    type="button"
                    onClick={() => setMainImg(t.img)}
                    className={`thumb-btn rounded overflow-hidden border-2 bg-dark-surface-container ${
                      mainImg === t.img ? 'border-dark-primary' : 'border-dark-outline-variant'
                    }`}
                  >
                    <img src={t.img} alt={t.alt} className="w-full h-24 object-cover" />
                  </button>
                ))}
              </div>
            </div>

            {/* Right Configuration */}
            <div className="lg:col-span-6 flex flex-col gap-gutter-lg p-gutter-lg lg:p-gutter-xl rounded-lg bg-dark-surface-container border border-dark-outline-variant">
              <div className="flex items-center justify-between gap-gutter-sm">
                <span data-design-text-token="label-sm" className="font-price text-label-sm text-dark-primary">
                  LÍNEA POCKET VIP • EN STOCK BARINAS
                </span>
                <span data-design-text-token="label-sm" className="font-price text-label-sm text-star-neon tabular-nums">
                  ★★★★★ 4.9 (240)
                </span>
              </div>

              <h1
                data-design-text-token="headline-lg"
                className="font-headline text-headline-lg-mobile lg:text-headline-lg text-dark-on-surface"
              >
                Pocket VIP Hybrid
              </h1>

              <p data-design-text-token="body-lg" className="font-body text-body-lg text-dark-on-surface-variant">
                Sistema híbrido de resortes independientes Pocket encapsulados + capa superior Memory Foam. Cero transferencia de movimiento y alineación lumbar constante.
              </p>

              {/* Dynamic Price */}
              <div className="flex items-baseline gap-gutter-md pb-gutter-md border-b border-dark-outline-variant">
                <span
                  id="product-price"
                  data-design-text-token="price-lg"
                  className="font-price text-price-lg text-dark-primary tabular-nums"
                >
                  ${selected.price}.00
                </span>
                <span
                  id="product-old-price"
                  data-design-text-token="body-lg"
                  className="font-price text-body-lg text-dark-on-surface-variant line-through tabular-nums"
                >
                  ${selected.old}.00
                </span>
                <span
                  data-design-text-token="label-sm"
                  className="px-2.5 py-1 rounded-full bg-dark-surface-container-lowest border border-dark-outline-variant font-price text-label-sm text-dark-primary"
                >
                  AHORRA ${selected.old - selected.price}
                </span>
              </div>

              {/* Size Selector */}
              <div className="flex flex-col gap-gutter-sm">
                <div className="flex items-center justify-between">
                  <span data-design-text-token="label-lg" className="font-label text-label-lg text-dark-on-surface">
                    Selecciona tu medida
                  </span>
                  <span
                    id="size-dims"
                    data-design-text-token="label-sm"
                    className="font-price text-label-sm text-dark-on-surface-variant tabular-nums"
                  >
                    {selected.dims}
                  </span>
                </div>
                <div className="grid grid-cols-2 sm:grid-cols-4 gap-gutter-sm">
                  {SIZES.map((s) => (
                    <button
                      key={s.size}
                      type="button"
                      onClick={() => setSelected(s)}
                      className={`size-btn px-3 py-2.5 rounded font-label text-label-lg transition-colors duration-state-change ${
                        selected.size === s.size
                          ? 'bg-dark-primary text-dark-on-primary border border-dark-primary'
                          : 'bg-dark-surface-container-low border border-dark-outline-variant text-dark-on-surface hover:bg-dark-surface-container-high'
                      }`}
                    >
                      <span data-design-text-token="label-lg">{s.size}</span>
                    </button>
                  ))}
                </div>
              </div>

              {/* Specs Summary */}
              <div className="grid grid-cols-3 gap-gutter-sm p-gutter-md rounded bg-dark-surface-container-low border border-dark-outline-variant">
                <div>
                  <span data-design-text-token="label-sm" className="block font-price text-label-sm text-dark-on-surface-variant">
                    FIRMEZA
                  </span>
                  <span data-design-text-token="title-md" className="font-title text-title-md text-dark-on-surface">
                    7 / 10 Media
                  </span>
                </div>
                <div>
                  <span data-design-text-token="label-sm" className="block font-price text-label-sm text-dark-on-surface-variant">
                    ALTURA
                  </span>
                  <span data-design-text-token="title-md" className="font-title text-title-md text-dark-on-surface">
                    30 cm
                  </span>
                </div>
                <div>
                  <span data-design-text-token="label-sm" className="block font-price text-label-sm text-dark-on-surface-variant">
                    GARANTÍA
                  </span>
                  <span data-design-text-token="title-md" className="font-title text-title-md text-dark-on-surface">
                    10 Años
                  </span>
                </div>
              </div>

              {/* Actions */}
              <div className="flex flex-col sm:flex-row gap-gutter-md">
                <button
                  id="add-detail-btn"
                  type="button"
                  data-component-id="button-primary"
                  data-component-type="button"
                  data-component-variant="primary"
                  onClick={() => {
                    setCart((c) => [...c, { name: `Pocket VIP Hybrid (${selected.size})`, price: selected.price }]);
                    setCartOpen(true);
                  }}
                  className="flex-1 inline-flex items-center justify-center gap-gutter-sm px-gutter-lg py-3 rounded bg-dark-primary text-dark-on-primary font-label text-label-lg hover:bg-dark-on-primary-container transition-colors duration-state-change"
                >
                  <span className="material-symbols-outlined text-title-md" aria-hidden="true">
                    shopping_bag
                  </span>
                  <span data-design-text-token="label-lg">Agregar al Carrito</span>
                </button>
                <a
                  href="https://wa.me/584141584360"
                  target="_blank"
                  rel="noopener"
                  data-component-id="button-secondary"
                  data-component-type="button"
                  data-component-variant="secondary"
                  className="inline-flex items-center justify-center gap-gutter-sm px-gutter-lg py-3 rounded bg-dark-secondary-container text-dark-on-secondary-container border border-dark-outline-variant font-label text-label-lg hover:bg-dark-surface-container-highest transition-colors duration-state-change"
                >
                  <span className="material-symbols-outlined text-title-md" aria-hidden="true">
                    chat
                  </span>
                  <span data-design-text-token="label-lg">Pedir por WhatsApp</span>
                </a>
              </div>
            </div>
          </div>
        </section>

        {/* Technical Layers */}
        <section className="bg-dark-surface-container-low py-12 lg:py-20">
          <div className="max-w-[1280px] mx-auto px-gutter-md lg:px-page-margin flex flex-col gap-gutter-lg">
            <h2 data-design-text-token="headline-md" className="font-headline text-headline-md text-dark-on-surface">
              Construcción en 4 Capas
            </h2>
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-gutter-md">
              {LAYERS.map((l) => (
                <div
                  key={l.layer}
                  className="p-gutter-lg rounded-md bg-dark-surface-container border border-dark-outline-variant flex flex-col gap-gutter-xs"
                >
                  <span data-design-text-token="label-sm" className="font-price text-label-sm text-dark-primary">
                    {l.layer}
                  </span>
                  <h3 data-design-text-token="title-md" className="font-title text-title-md text-dark-on-surface">
                    {l.title}
                  </h3>
                  <p data-design-text-token="body-md" className="font-body text-body-md text-dark-on-surface-variant">
                    {l.desc}
                  </p>
                </div>
              ))}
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
