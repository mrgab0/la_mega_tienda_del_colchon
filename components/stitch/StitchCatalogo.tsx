'use client';

import { useState } from 'react';
import StitchAnnouncement from './StitchAnnouncement';
import StitchHeader from './StitchHeader';
import StitchFooter from './StitchFooter';
import StitchCartDrawer, { StitchCartDrawerProps } from './StitchCartDrawer';
import StitchRadio from './StitchRadio';

interface CatalogItem {
  category: string;
  img: string;
  alt: string;
  badge: string;
  tag: string;
  rating: string;
  name: string;
  desc: string;
  oldPrice: string;
  price: number;
}

const ITEMS: CatalogItem[] = [
  {
    category: 'ortopedico',
    img: 'https://lh3.googleusercontent.com/aida/ALJJyrDigK_fyYgTgpqj0gTjWBMmfK5bQyDCkkLjihz1P3nIxcXr_GpSQR2y8lGD9fdzvh3pdI7POb0pGxQt8j2xjSCbalpAXw8DuCKM7KOxDRME7wN7DINb12Uk0TqsvWXV6lg2bUb9MkXOrP5oCv2ejtkCWKyg1f0mo0GvkcpZ4G8UDexI1oecwMWBRuZ8fxcBO6swJNGAstkDmp30a014tQZ-8wr194x9ZhtPsID58NxVGQ0xy4HH5d2g7Q',
    alt: 'Ortopédico Luxury',
    badge: 'AHORRA $80',
    tag: 'ORTOPÉDICO FIRME',
    rating: '★ 4.8 (128)',
    name: 'Ortopédico Luxury',
    desc: 'Soporte lumbar reforzado con tejido jacquard transpirable. Medidas: Individual a King.',
    oldPrice: '$260.00',
    price: 180,
  },
  {
    category: 'pocket',
    img: 'https://lh3.googleusercontent.com/aida/ALJJyrAgflRZf2AZlNryDJIcRu-nKZwGndIBqYEdLhbrv3uLJGeSEezBewl6xBmiYLiHUN2vgRQhvXVlDVYfMx9AZboHidXSFNFF0C_Uobe3mCXJL7bYDbs2C-8n1E4Na_ceZDo5M8MLYasdMGrFqqzfRkgkgEk8wboZUf3p-cjBk3xShr6myX3EfTqN7zLlngjn-uDBHmuMxXDhdV8BRlCpFubqgkL0TOwqu0l9xBZx8sg9hyjdaKRQWVrm_dZ8Sw',
    alt: 'Pocket VIP Hybrid',
    badge: 'MÁS POPULAR • -$100',
    tag: 'POCKET + MEMORY',
    rating: '★ 4.9 (240)',
    name: 'Pocket VIP Hybrid',
    desc: 'Resortes independientes Pocket + Memory Foam para cero transferencia de movimiento.',
    oldPrice: '$360.00',
    price: 260,
  },
  {
    category: 'pocket',
    img: 'https://lh3.googleusercontent.com/aida/ALJJyrCLeBUJePEKmzZaASoHD09mxM2zB52EmA3wHtq4k-JEpp0Un6Jk5QCdgCZrZFfFl1bFPcgZHejBL3Vdhvt4aQekps4c3J4HOJj4kll8nbR7iLW-PDjLslY8lOwhRBJ9ozrF66FKKCW0fsHZnGMd2122D-16h_oOTM-RYx7SqT59YlkEIGw0uT6pkrxBnPxgMsi0r9sthmZvdTKtdthUZYvNq604BzsfDjJPixzSngtcpelBfeHb4_zJG6vF2v7fW3o',
    alt: 'King Imperial Elite',
    badge: 'ELITE VIP • -$120',
    tag: 'DOBLE PILLOW TOP',
    rating: '★ 5.0 (304)',
    name: 'King Imperial Elite',
    desc: 'Gel refrescante, doble Pillow Top e incluye 2 almohadas ergonómicas de regalo.',
    oldPrice: '$460.00',
    price: 340,
  },
  {
    category: 'ortopedico',
    img: 'https://lh3.googleusercontent.com/aida/ALJJyrClGShLqzuhNP_Xz76h-9XOgsrxakdloPEo4mRMgspTZSczM99JebOugQ_nUUrgz5bwb283a4P9F3ix5VFls77ey58-rAzcpOjvXWDksFKKsOLDXzkhShrOyXQz5wnyRu0nF4YQT8myU78zMcxkkfInjToKIZFC5uaDAd6pP5KuLoDPHG1bTMKlXuZGAAgeXdt-Hcwse0ROrd9MZt6PG851NCDQPK73_aSrOIHwXNFKSJkmuGhfd-VdC9EL',
    alt: 'Ortopédico Anatómico Plus',
    badge: 'EXTRA FIRME',
    tag: 'SOPORTE LUMBAR',
    rating: '★ 4.8 (84)',
    name: 'Anatómico Plus',
    desc: 'Espuma de alta densidad certificada para postura terapéutica nocturna.',
    oldPrice: '$290.00',
    price: 215,
  },
  {
    category: 'bases',
    img: 'https://lh3.googleusercontent.com/aida/ALJJyrAeEfhZLdCEJJM2eA929W7-Dja7lARVAOs3YM5pHJRmsxm6rfVV-QlM7iDqHV55-PAyUTSOEuMN_JbKPiDIYbTDyDkByO1RuZd6nHWC1DPRMgpOgZd64DYpY4F4DCFiF_5R6jIo08bSzyeFY03cPR71Jkxk67tz0_6wjidw4H5-7DYHju2OKl3XAPVp-XxFIXqjGiasE7BQ8M7ftl0_hykmemikEurNqBL2AH4NrK_YB2wOMVW_DGWn',
    alt: 'Base Somier Tapizada Barinas',
    badge: 'BASE + PATAS',
    tag: 'SOMIER REFORZADO',
    rating: '★ 4.9 (62)',
    name: 'Somier Tapizado',
    desc: 'Estructura en madera curada y tela antideslizante para cualquier medida.',
    oldPrice: '$170.00',
    price: 130,
  },
  {
    category: 'bases',
    img: 'https://lh3.googleusercontent.com/aida/ALJJyrD84Rs4fsgVDtJntFH6j7cXXatPrORMSe4kxP57BGWmKfBD9YASgMopIBygrPE_1PVpgi4IrMbpSDSgjht70j4hjHqx03tEe8agf0WIux-akk1RTHBk0rfUV8m36N30B3YsXVAZAOCNulc56-GlsgqqKnsAWJ9Oi_Z3c9QUZOBjwmNMVkE-f1mf-6mfhYehYYtfmK1We5IJeS0XIQzZWcOLgA-l2dlK8TWhfnjbKfyJ1wBlzLvMZlQzQYNVjievyi7T',
    alt: 'Combo Sueño Real Almohadas',
    badge: 'PACK X2',
    tag: 'MEMORY FOAM',
    rating: '★ 4.9 (96)',
    name: 'Almohadas Viscoelásticas',
    desc: 'Par de almohadas cervicales con funda lavable hipoalergénica.',
    oldPrice: '$65.00',
    price: 45,
  },
];

const FILTERS = [
  { key: 'all', label: 'Todos (6)' },
  { key: 'ortopedico', label: 'Ortopédicos' },
  { key: 'pocket', label: 'Pocket VIP' },
  { key: 'bases', label: 'Bases y Almohadas' },
];

export default function StitchCatalogo() {
  const [filter, setFilter] = useState('all');
  const [cart, setCart] = useState<StitchCartDrawerProps['cart']>([]);
  const [cartOpen, setCartOpen] = useState(false);

  return (
    <>
      <StitchAnnouncement />
      <StitchHeader itemCount={cart.length} onOpenCart={() => setCartOpen(true)} active="catalogo" />

      <main>
        {/* Catalog Page Header */}
        <section className="bg-dark-surface-container-low border-b border-dark-outline-variant py-12 lg:py-16">
          <div className="max-w-[1280px] mx-auto px-gutter-md lg:px-page-margin flex flex-col gap-gutter-lg">
            <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-gutter-lg">
              <div className="flex flex-col gap-gutter-sm">
                <span data-design-text-token="label-sm" className="font-price text-label-sm text-dark-primary">
                  INVENTARIO COMPLETO • BARINAS 5201
                </span>
                <h1
                  data-design-text-token="display-lg"
                  className="font-headline text-display-lg-mobile lg:text-headline-lg text-dark-on-surface"
                >
                  Catálogo de Descanso
                </h1>
                <p data-design-text-token="body-lg" className="font-body text-body-lg text-dark-on-surface-variant max-w-prose">
                  6 modelos disponibles con entrega inmediata en Barinas. Filtra por línea o selecciona un modelo para ver sus medidas.
                </p>
              </div>

              <div data-component-id="tabs-horizontal" data-component-type="tabs" data-component-variant="horizontal">
                <div
                  role="tablist"
                  aria-label="Categorías del catálogo"
                  className="inline-flex flex-wrap items-center gap-gutter-xs p-gutter-xs rounded-full bg-dark-surface-container-lowest border border-dark-outline-variant"
                >
                  {FILTERS.map((f) => (
                    <button
                      key={f.key}
                      role="tab"
                      aria-selected={filter === f.key}
                      onClick={() => setFilter(f.key)}
                      className={`filter-tab px-gutter-md py-2 rounded-full font-label text-label-lg transition-colors duration-state-change ${
                        filter === f.key
                          ? 'bg-dark-primary text-dark-on-primary'
                          : 'text-dark-on-surface-variant hover:text-dark-on-surface hover:bg-dark-surface-container'
                      }`}
                    >
                      <span data-design-text-token="label-lg">{f.label}</span>
                    </button>
                  ))}
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* 6-Card Catalog Grid */}
        <section className="bg-dark-surface py-12 lg:py-20">
          <div className="max-w-[1280px] mx-auto px-gutter-md lg:px-page-margin">
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-gutter-lg items-stretch">
              {ITEMS.map((item) => (
                <article
                  key={item.name}
                  data-category={item.category}
                  data-component-id="card-action"
                  data-component-type="card"
                  data-component-variant="action"
                  className={`catalog-card flex flex-col justify-between gap-gutter-md p-gutter-lg rounded-md bg-dark-surface-container border border-dark-outline-variant hover:bg-dark-surface-container-high transition-colors duration-state-change ${
                    filter === 'all' || filter === item.category ? '' : 'hidden'
                  }`}
                >
                  <div className="flex flex-col gap-gutter-md">
                    <div className="relative rounded overflow-hidden bg-dark-surface-container-low">
                      <img src={item.img} alt={item.alt} className="w-full h-52 object-cover" />
                      <span
                        data-component-id="badge-status"
                        data-component-type="badge"
                        data-component-variant="status"
                        className="absolute top-3 left-3 px-2.5 py-1 rounded-full bg-dark-surface-container-lowest/90 border border-dark-outline-variant font-price text-label-sm text-dark-primary"
                      >
                        <span data-design-text-token="label-sm">{item.badge}</span>
                      </span>
                    </div>
                    <header className="flex flex-col gap-gutter-xs">
                      <div className="flex items-center justify-between">
                        <span data-design-text-token="label-sm" className="font-price text-label-sm text-dark-on-surface-variant">
                          {item.tag}
                        </span>
                        <span data-design-text-token="label-sm" className="font-price text-label-sm text-star-neon tabular-nums">
                          {item.rating}
                        </span>
                      </div>
                      <h2 data-design-text-token="title-lg" className="font-headline text-headline-md text-dark-on-surface">
                        {item.name}
                      </h2>
                      <p data-design-text-token="body-md" className="font-body text-body-md text-dark-on-surface-variant">
                        {item.desc}
                      </p>
                    </header>
                  </div>
                  <footer className="flex items-center justify-between pt-gutter-md border-t border-dark-outline-variant">
                    <div>
                      <span data-design-text-token="label-sm" className="block font-price text-label-sm text-dark-on-surface-variant line-through tabular-nums">
                        {item.oldPrice}
                      </span>
                      <span data-design-text-token="price-lg" className="font-price text-price-lg text-dark-primary tabular-nums">
                        ${item.price}.00
                      </span>
                    </div>
                    <div className="flex items-center gap-gutter-xs">
                      <a
                        href="/producto/pocket-vip-hybrid"
                        className="px-3 py-2.5 rounded bg-dark-secondary-container text-dark-on-secondary-container border border-dark-outline-variant font-label text-label-lg hover:bg-dark-surface-container-highest transition-colors duration-state-change"
                      >
                        <span data-design-text-token="label-lg">Detalles</span>
                      </a>
                      <button
                        type="button"
                        onClick={() => {
                          setCart((c) => [...c, { name: item.name, price: item.price }]);
                          setCartOpen(true);
                        }}
                        className="add-to-cart-btn px-gutter-md py-2.5 rounded bg-dark-primary text-dark-on-primary font-label text-label-lg hover:bg-dark-on-primary-container transition-colors duration-state-change"
                      >
                        <span data-design-text-token="label-lg">Agregar</span>
                      </button>
                    </div>
                  </footer>
                </article>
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
