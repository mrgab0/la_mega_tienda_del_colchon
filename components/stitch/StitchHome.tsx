'use client';

import { useEffect, useRef, useState } from 'react';
import StitchAnnouncement from './StitchAnnouncement';
import StitchHeader from './StitchHeader';
import StitchCartDrawer, { StitchCartDrawerProps } from './StitchCartDrawer';
import StitchRadio from './StitchRadio';

interface Product {
  category: string;
  img: string;
  alt: string;
  badge: string;
  badgeAccent?: boolean;
  tag: string;
  rating: string;
  name: string;
  desc: string;
  oldPrice: string;
  price: number;
}

const PRODUCTS: Product[] = [
  {
    category: 'ortopedico',
    img: 'https://lh3.googleusercontent.com/aida/ALJJyrDigK_fyYgTgpqj0gTjWBMmfK5bQyDCkkLjihz1P3nIxcXr_GpSQR2y8lGD9fdzvh3pdI7POb0pGxQt8j2xjSCbalpAXw8DuCKM7KOxDRME7wN7DINb12Uk0TqsvWXV6lg2bUb9MkXOrP5oCv2ejtkCWKyg1f0mo0GvkcpZ4G8UDexI1oecwMWBRuZ8fxcBO6swJNGAstkDmp30a014tQZ-8wr194x9ZhtPsID58NxVGQ0xy4HH5d2g7Q',
    alt: 'Colchón Ortopédico Luxury',
    badge: 'AHORRA $80',
    tag: 'CONFORT CLÁSICO',
    rating: '★ 4.8 (128)',
    name: 'Ortopédico Luxury',
    desc: 'Soporte lumbar firme con resortes reforzados de alto calibre.',
    oldPrice: '$260.00',
    price: 180,
  },
  {
    category: 'pocket',
    img: 'https://lh3.googleusercontent.com/aida/ALJJyrAgflRZf2AZlNryDJIcRu-nKZwGndIBqYEdLhbrv3uLJGeSEezBewl6xBmiYLiHUN2vgRQhvXVlDVYfMx9AZboHidXSFNFF0C_Uobe3mCXJL7bYDbs2C-8n1E4Na_ceZDo5M8MLYasdMGrFqqzfRkgkgEk8wboZUf3p-cjBk3xShr6myX3EfTqN7zLlngjn-uDBHmuMxXDhdV8BRlCpFubqgkL0TOwqu0l9xBZx8sg9hyjdaKRQWVrm_dZ8Sw',
    alt: 'Colchón Pocket VIP Hybrid',
    badge: 'MÁS POPULAR • -$100',
    tag: 'POCKET + MEMORY',
    rating: '★ 4.9 (240)',
    name: 'Pocket VIP Hybrid',
    desc: 'Resortes independientes + Memory Foam para cero transferencia.',
    oldPrice: '$360.00',
    price: 260,
  },
  {
    category: 'pocket',
    img: 'https://lh3.googleusercontent.com/aida/ALJJyrCLeBUJePEKmzZaASoHD09mxM2zB52EmA3wHtq4k-JEpp0Un6Jk5QCdgCZrZFfFl1bFPcgZHejBL3Vdhvt4aQekps4c3J4HOJj4kll8nbR7iLW-PDjLslY8lOwhRBJ9ozrF66FKKCW0fsHZnGMd2122D-16h_oOTM-RYx7SqT59YlkEIGw0uT6pkrxBnPxgMsi0r9sthmZvdTKtdthUZYvNq604BzsfDjJPixzSngtcpelBfeHb4_zJG6vF2v7fW3o',
    alt: 'Colchón King Imperial Elite',
    badge: 'ELITE VIP • -$120',
    badgeAccent: true,
    tag: 'DOBLE PILLOW TOP',
    rating: '★ 5.0 (304)',
    name: 'King Imperial Elite',
    desc: 'Gel refrescante, doble Pillow Top e incluye 2 almohadas.',
    oldPrice: '$460.00',
    price: 340,
  },
  {
    category: 'combos',
    img: 'https://lh3.googleusercontent.com/aida/ALJJyrD84Rs4fsgVDtJntFH6j7cXXatPrORMSe4kxP57BGWmKfBD9YASgMopIBygrPE_1PVpgi4IrMbpSDSgjht70j4hjHqx03tEe8agf0WIux-akk1RTHBk0rfUV8m36N30B3YsXVAZAOCNulc56-GlsgqqKnsAWJ9Oi_Z3c9QUZOBjwmNMVkE-f1mf-6mfhYehYYtfmK1We5IJeS0XIQzZWcOLgA-l2dlK8TWhfnjbKfyJ1wBlzLvMZlQzQYNVjievyi7T',
    alt: 'Combo Sueño Real con Almohadas Viscoelásticas',
    badge: 'COMBO BARINAS',
    tag: 'QUEEN + ALMOHADAS',
    rating: '★ 4.9 (96)',
    name: 'Combo Sueño Real',
    desc: 'Colchón Queen + 2 almohadas viscoelásticas y protector.',
    oldPrice: '$375.00',
    price: 295,
  },
];

const FILTERS = [
  { key: 'all', label: 'Todos (4)' },
  { key: 'ortopedico', label: 'Ortopédicos' },
  { key: 'pocket', label: 'Pocket VIP' },
  { key: 'combos', label: 'Combos & Almohadas' },
];

const ZONAS = [
  'Av. Sucre / Centro',
  'Alto Barinas',
  'La Cinqueña',
  'Ciudad Varyná',
  'Los Pozones',
  'Barinitas • Socopó',
  'Guanare • Nacional',
];

const REVIEWS = [
  {
    text: '“¡Excelente colchón ortopédico! Se terminaron mis dolores de espalda y la entrega en Alto Barinas fue el mismo día.”',
    name: 'Carlos M.',
    zone: 'ALTO BARINAS',
  },
  {
    text: '“Compré un combo Queen con almohadas viscoelásticas en la tienda de la Av. Sucre. Atención de primera y súper cómodo.”',
    name: 'Alejandro V.',
    zone: 'AV. SUCRE',
  },
  {
    text: '“La calidad de las telas y la garantía directa de fábrica me dieron total confianza. Recomendados 100% en Barinas.”',
    name: 'Mariana R.',
    zone: 'CIUDAD VARYNÁ',
  },
];

export default function StitchHome() {
  const [filter, setFilter] = useState('all');
  const [cart, setCart] = useState<StitchCartDrawerProps['cart']>([]);
  const [cartOpen, setCartOpen] = useState(false);
  const [newsletterSent, setNewsletterSent] = useState(false);
  const mainRef = useRef<HTMLElement>(null);

  // Scroll-triggered reveal transitions (igual que el zip)
  useEffect(() => {
    const reveals = mainRef.current?.querySelectorAll('.reveal-section');
    if (!reveals || !('IntersectionObserver' in window)) return;
    let startedScroll = false;
    const onScroll = () => {
      if (!startedScroll && window.scrollY > 10) {
        startedScroll = true;
        reveals.forEach((el) => {
          const rect = el.getBoundingClientRect();
          if (rect.top > window.innerHeight * 0.95) {
            el.classList.add('will-reveal');
          }
        });
      }
    };
    window.addEventListener('scroll', onScroll, { passive: true });
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.remove('will-reveal');
            entry.target.classList.add('is-visible');
          }
        });
      },
      { threshold: 0.1 }
    );
    reveals.forEach((el) => observer.observe(el));
    return () => {
      window.removeEventListener('scroll', onScroll);
      observer.disconnect();
    };
  }, []);

  const addToCart = (p: Product) => {
    setCart((c) => [...c, { name: p.name, price: p.price }]);
    setCartOpen(true);
  };

  return (
    <>
      <StitchAnnouncement />
      <StitchHeader itemCount={cart.length} onOpenCart={() => setCartOpen(true)} active="inicio" />

      <main ref={mainRef}>
        {/* Hero Section: Sober Editorial Purple Art Style */}
        <section id="inicio" className="relative overflow-hidden bg-dark-surface border-b border-dark-outline-variant">
          {/* Subtle Line-Art Architectural Background */}
          <div className="pointer-events-none absolute inset-0 opacity-10" aria-hidden="true">
            <svg className="w-full h-full text-dark-primary" xmlns="http://www.w3.org/2000/svg">
              <defs>
                <pattern id="sleep-motif" width="160" height="160" patternUnits="userSpaceOnUse">
                  <rect x="20" y="36" width="56" height="36" rx="4" fill="none" stroke="currentColor" strokeWidth="1" />
                  <path d="M24 36 V24 H72 V36" fill="none" stroke="currentColor" strokeWidth="1" />
                  <rect x="28" y="28" width="18" height="8" rx="2" fill="none" stroke="currentColor" strokeWidth="1" />
                  <rect x="50" y="28" width="18" height="8" rx="2" fill="none" stroke="currentColor" strokeWidth="1" />
                  <rect x="104" y="96" width="32" height="32" rx="3" fill="none" stroke="currentColor" strokeWidth="1" />
                  <line x1="104" y1="112" x2="136" y2="112" stroke="currentColor" strokeWidth="1" />
                </pattern>
              </defs>
              <rect width="100%" height="100%" fill="url(#sleep-motif)" />
            </svg>
          </div>

          <div className="relative max-w-[1280px] mx-auto px-gutter-md lg:px-page-margin py-12 lg:py-20 grid grid-cols-1 lg:grid-cols-12 gap-gutter-xl items-center">
            {/* Left Copy */}
            <div className="lg:col-span-6 flex flex-col gap-gutter-lg">
              <div className="inline-flex items-center gap-gutter-sm self-start px-3 py-1.5 rounded-full bg-dark-surface-container border border-dark-outline-variant">
                <span
                  className="material-symbols-outlined text-accent-gold text-title-md"
                  style={{ fontVariationSettings: "'FILL' 1" }}
                  aria-hidden="true"
                >
                  verified
                </span>
                <span data-design-text-token="label-sm" className="font-price text-label-sm text-dark-on-surface">
                  BARINAS • GARANTÍA DIRECTA DE FÁBRICA
                </span>
              </div>

              <h1
                data-design-text-token="display-lg"
                className="font-headline text-display-lg-mobile lg:text-display-lg text-dark-on-surface text-balance"
              >
                Descanso Ortopédico de Autor en Barinas
              </h1>

              <p data-design-text-token="body-lg" className="font-body text-body-lg text-dark-on-surface-variant max-w-prose text-pretty">
                Colchones ortopédicos, resortes independientes Pocket y Memory Foam diseñados para alinear tu columna. Despacho el mismo día en Barinas y envíos a toda Venezuela.
              </p>

              <div className="flex flex-wrap items-center gap-gutter-md pt-gutter-xs">
                <a
                  href="#catalogo"
                  data-component-id="button-primary"
                  data-component-type="button"
                  data-component-variant="primary"
                  className="inline-flex items-center justify-center gap-gutter-sm px-gutter-lg py-3 rounded bg-dark-primary text-dark-on-primary font-label text-label-lg transition-colors duration-state-change hover:bg-dark-on-primary-container"
                >
                  <span data-design-text-token="label-lg">Explorar Colchones</span>
                  <span className="material-symbols-outlined text-title-md" aria-hidden="true">
                    arrow_downward
                  </span>
                </a>
                <a
                  href="https://wa.me/584141584360"
                  target="_blank"
                  rel="noopener"
                  data-component-id="button-with-icon"
                  data-component-type="button"
                  data-component-variant="with-icon"
                  className="inline-flex items-center justify-center gap-gutter-sm px-gutter-lg py-3 rounded bg-dark-surface-container text-dark-on-surface border border-dark-outline-variant font-label text-label-lg transition-colors duration-state-change hover:bg-dark-surface-container-high"
                >
                  <span className="material-symbols-outlined text-title-md text-dark-primary" aria-hidden="true">
                    support_agent
                  </span>
                  <span data-design-text-token="label-lg">Asesoría Personalizada</span>
                </a>
              </div>
            </div>

            {/* Right Visual + Integrated Event Card */}
            <div className="lg:col-span-6 flex flex-col gap-gutter-md">
              <div className="relative rounded-lg overflow-hidden border border-dark-outline-variant bg-dark-surface-container-low">
                <img
                  src="https://lh3.googleusercontent.com/aida/ALJJyrAeEfhZLdCEJJM2eA929W7-Dja7lARVAOs3YM5pHJRmsxm6rfVV-QlM7iDqHV55-PAyUTSOEuMN_JbKPiDIYbTDyDkByO1RuZd6nHWC1DPRMgpOgZd64DYpY4F4DCFiF_5R6jIo08bSzyeFY03cPR71Jkxk67tz0_6wjidw4H5-7DYHju2OKl3XAPVp-XxFIXqjGiasE7BQ8M7ftl0_hykmemikEurNqBL2AH4NrK_YB2wOMVW_DGWn"
                  alt="Colchón ortopédico de lujo en dormitorio editorial morado"
                  className="w-full h-72 sm:h-96 object-cover"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-dark-surface-container-lowest via-dark-surface-container-lowest/40 to-transparent" />
                <div className="absolute bottom-0 inset-x-0 p-gutter-lg flex flex-col sm:flex-row sm:items-end justify-between gap-gutter-md">
                  <div className="flex flex-col gap-gutter-xs">
                    <span data-design-text-token="label-sm" className="font-price text-label-sm text-accent-gold">
                      EVENTO ESPECIAL DE DESCANSO
                    </span>
                    <p data-design-text-token="headline-md" className="font-headline text-headline-md text-dark-on-surface">
                      Ahorra hasta $120 USD
                    </p>
                    <p data-design-text-token="body-md" className="font-body text-body-md text-dark-on-surface-variant">
                      Línea Ortopédica &amp; Pocket VIP • Envío gratis en Barinas
                    </p>
                  </div>
                  <a
                    href="#catalogo"
                    className="shrink-0 inline-flex items-center gap-gutter-xs px-gutter-md py-2.5 rounded bg-dark-primary text-dark-on-primary font-label text-label-lg hover:bg-dark-on-primary-container transition-colors duration-state-change"
                  >
                    <span data-design-text-token="label-lg">Ver Modelos</span>
                  </a>
                </div>
              </div>
            </div>
          </div>

          {/* Integrated 4-Column Trust Bar */}
          <div className="border-t border-dark-outline-variant bg-dark-surface-container-lowest/60">
            <div className="max-w-[1280px] mx-auto px-gutter-md lg:px-page-margin grid grid-cols-2 lg:grid-cols-4 divide-y sm:divide-y-0 sm:divide-x divide-dark-outline-variant">
              <div className="py-gutter-lg sm:pr-gutter-lg flex items-center gap-gutter-md">
                <span className="material-symbols-outlined text-dark-primary text-headline-md" aria-hidden="true">
                  workspace_premium
                </span>
                <div>
                  <p data-design-text-token="title-md" className="font-title text-title-md text-dark-on-surface">#1 en Barinas</p>
                  <p data-design-text-token="body-md" className="font-body text-body-md text-dark-on-surface-variant">Calidad certificada</p>
                </div>
              </div>
              <div className="py-gutter-lg sm:px-gutter-lg flex items-center gap-gutter-md">
                <span className="material-symbols-outlined text-dark-primary text-headline-md" aria-hidden="true">
                  local_shipping
                </span>
                <div>
                  <p data-design-text-token="title-md" className="font-title text-title-md text-dark-on-surface">Despacho Rápido</p>
                  <p data-design-text-token="body-md" className="font-body text-body-md text-dark-on-surface-variant">Entrega hoy en Barinas</p>
                </div>
              </div>
              <div className="py-gutter-lg sm:px-gutter-lg flex items-center gap-gutter-md">
                <span className="material-symbols-outlined text-dark-primary text-headline-md" aria-hidden="true">
                  payments
                </span>
                <div>
                  <p data-design-text-token="title-md" className="font-title text-title-md text-dark-on-surface">Pagos Flexibles</p>
                  <p data-design-text-token="body-md" className="font-body text-body-md text-dark-on-surface-variant">Pago Móvil • Zelle • USD</p>
                </div>
              </div>
              <div className="py-gutter-lg sm:pl-gutter-lg flex items-center gap-gutter-md">
                <span className="material-symbols-outlined text-dark-primary text-headline-md" aria-hidden="true">
                  shield
                </span>
                <div>
                  <p data-design-text-token="title-md" className="font-title text-title-md text-dark-on-surface">10 Años Garantía</p>
                  <p data-design-text-token="body-md" className="font-body text-body-md text-dark-on-surface-variant">Respaldo directo de fábrica</p>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* Línea Ortopédica Editorial Split */}
        <section id="ortopedica" className="reveal-section bg-dark-surface-container-low border-b border-dark-outline-variant py-16 lg:py-24">
          <div className="max-w-[1280px] mx-auto px-gutter-md lg:px-page-margin grid grid-cols-1 lg:grid-cols-12 gap-gutter-xl items-center">
            <div className="lg:col-span-6">
              <div className="rounded-lg overflow-hidden border border-dark-outline-variant bg-dark-surface-container">
                <img
                  src="https://lh3.googleusercontent.com/aida/ALJJyrClGShLqzuhNP_Xz76h-9XOgsrxakdloPEo4mRMgspTZSczM99JebOugQ_nUUrgz5bwb283a4P9F3ix5VFls77ey58-rAzcpOjvXWDksFKKsOLDXzkhShrOyXQz5wnyRu0nF4YQT8myU78zMcxkkfInjToKIZFC5uaDAd6pP5KuLoDPHG1bTMKlXuZGAAgeXdt-Hcwse0ROrd9MZt6PG851NCDQPK73_aSrOIHwXNFKSJkmuGhfd-VdC9EL"
                  alt="Detalle acolchado de colchón ortopédico con iluminación morada"
                  className="w-full h-80 lg:h-[420px] object-cover"
                />
              </div>
            </div>

            <div className="lg:col-span-6 flex flex-col gap-gutter-lg">
              <span data-design-text-token="label-sm" className="font-price text-label-sm text-dark-primary">
                LÍNEA ORTOPÉDICA • AV. SUCRE
              </span>
              <h2 data-design-text-token="headline-lg" className="font-headline text-headline-lg-mobile lg:text-headline-lg text-dark-on-surface text-balance">
                Respaldamos tu espalda cada noche.
              </h2>
              <p data-design-text-token="body-lg" className="font-body text-body-lg text-dark-on-surface-variant text-pretty">
                ¿Amaneces con tensión lumbar? Nuestros sistemas ortopédicos y resortes independientes Pocket distribuyen el peso de forma uniforme para mantener tu columna alineada sin puntos de presión.
              </p>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-gutter-md pt-gutter-xs">
                <div className="p-gutter-md rounded bg-dark-surface-container border border-dark-outline-variant flex items-start gap-gutter-sm">
                  <span className="material-symbols-outlined text-dark-primary text-title-lg" aria-hidden="true">
                    architecture
                  </span>
                  <div>
                    <p data-design-text-token="title-md" className="font-title text-title-md text-dark-on-surface">Alineación Lumbar</p>
                    <p data-design-text-token="body-md" className="font-body text-body-md text-dark-on-surface-variant">Firmeza calibrada por zona</p>
                  </div>
                </div>
                <div className="p-gutter-md rounded bg-dark-surface-container border border-dark-outline-variant flex items-start gap-gutter-sm">
                  <span className="material-symbols-outlined text-dark-primary text-title-lg" aria-hidden="true">
                    ac_unit
                  </span>
                  <div>
                    <p data-design-text-token="title-md" className="font-title text-title-md text-dark-on-surface">Tejido Fresco</p>
                    <p data-design-text-token="body-md" className="font-body text-body-md text-dark-on-surface-variant">Jacquard transpirable</p>
                  </div>
                </div>
              </div>

              <div>
                <a
                  href="#catalogo"
                  data-component-id="button-secondary"
                  data-component-type="button"
                  data-component-variant="secondary"
                  className="inline-flex items-center justify-center gap-gutter-sm px-gutter-lg py-3 rounded bg-dark-secondary-container text-dark-on-secondary-container border border-dark-outline-variant font-label text-label-lg hover:bg-dark-surface-container-highest transition-colors duration-state-change"
                >
                  <span data-design-text-token="label-lg">Ver Línea Ortopédica</span>
                  <span className="material-symbols-outlined text-title-md" aria-hidden="true">
                    arrow_forward
                  </span>
                </a>
              </div>
            </div>
          </div>
        </section>

        {/* Unified Catálogo & Colecciones Activo */}
        <section id="catalogo" className="reveal-section bg-dark-surface border-b border-dark-outline-variant py-16 lg:py-24">
          <div className="max-w-[1280px] mx-auto px-gutter-md lg:px-page-margin flex flex-col gap-gutter-xl">
            <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-gutter-lg">
              <div className="flex flex-col gap-gutter-sm">
                <span data-design-text-token="label-sm" className="font-price text-label-sm text-dark-primary">
                  CATÁLOGO EN STOCK • DESPACHO INMEDIATO
                </span>
                <h2 data-design-text-token="headline-lg" className="font-headline text-headline-lg-mobile lg:text-headline-lg text-dark-on-surface">
                  Nuestras Colecciones Más Populares
                </h2>
              </div>

              {/* Filter Tabs */}
              <div data-component-id="tabs-horizontal" data-component-type="tabs" data-component-variant="horizontal">
                <div
                  role="tablist"
                  aria-label="Filtrar colecciones"
                  className="inline-flex flex-wrap items-center gap-gutter-xs p-gutter-xs rounded-full bg-dark-surface-container-low border border-dark-outline-variant"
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

            {/* 4-Card Product Grid */}
            <div id="product-grid" className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-4 gap-gutter-lg items-stretch">
              {PRODUCTS.map((p) => (
                <article
                  key={p.name}
                  data-category={p.category}
                  data-component-id="card-action"
                  data-component-type="card"
                  data-component-variant="action"
                  className={`product-card flex flex-col justify-between gap-gutter-md p-gutter-lg rounded-md bg-dark-surface-container border border-dark-outline-variant transition-colors duration-state-change hover:bg-dark-surface-container-high ${
                    filter === 'all' || filter === p.category ? '' : 'hidden'
                  }`}
                >
                  <div className="flex flex-col gap-gutter-md">
                    <div className="relative rounded overflow-hidden bg-dark-surface-container-low">
                      <img src={p.img} alt={p.alt} className="w-full h-48 object-cover" />
                      <span
                        data-component-id="badge-status"
                        data-component-type="badge"
                        data-component-variant="status"
                        className={`absolute top-3 left-3 px-2.5 py-1 rounded-full bg-dark-surface-container-lowest/90 border border-dark-outline-variant font-price text-label-sm ${
                          p.badgeAccent ? 'text-accent-gold' : 'text-dark-primary'
                        }`}
                      >
                        <span data-design-text-token="label-sm">{p.badge}</span>
                      </span>
                    </div>
                    <header className="flex flex-col gap-gutter-xs">
                      <div className="flex items-center justify-between gap-gutter-xs">
                        <span data-design-text-token="label-sm" className="font-price text-label-sm text-dark-on-surface-variant">
                          {p.tag}
                        </span>
                        <span data-design-text-token="label-sm" className="font-price text-label-sm text-star-neon tabular-nums">
                          {p.rating}
                        </span>
                      </div>
                      <h3 data-design-text-token="title-lg" className="font-headline text-headline-md text-dark-on-surface">
                        {p.name}
                      </h3>
                      <p data-design-text-token="body-md" className="font-body text-body-md text-dark-on-surface-variant">
                        {p.desc}
                      </p>
                    </header>
                  </div>
                  <footer className="flex items-center justify-between pt-gutter-md border-t border-dark-outline-variant">
                    <div>
                      <span data-design-text-token="label-sm" className="block font-price text-label-sm text-dark-on-surface-variant line-through tabular-nums">
                        {p.oldPrice}
                      </span>
                      <span data-design-text-token="price-lg" className="font-price text-price-lg text-dark-primary tabular-nums">
                        ${p.price}.00
                      </span>
                    </div>
                    <button
                      type="button"
                      onClick={() => addToCart(p)}
                      className="add-to-cart-btn px-gutter-md py-2.5 rounded bg-dark-primary text-dark-on-primary font-label text-label-lg hover:bg-dark-on-primary-container transition-colors duration-state-change"
                    >
                      <span data-design-text-token="label-lg">Agregar</span>
                    </button>
                  </footer>
                </article>
              ))}
            </div>
          </div>
        </section>

        {/* Integrated Despacho Barinas & Showroom Av. Sucre */}
        <section id="despacho" className="reveal-section bg-dark-surface-container-low border-b border-dark-outline-variant py-16 lg:py-24">
          <div className="max-w-[1280px] mx-auto px-gutter-md lg:px-page-margin">
            <div className="rounded-lg bg-dark-surface-container border border-dark-outline-variant overflow-hidden grid grid-cols-1 lg:grid-cols-12">
              {/* Left: Despacho & Cobertura */}
              <div className="lg:col-span-6 p-gutter-lg lg:p-gutter-xl flex flex-col justify-between gap-gutter-lg border-b lg:border-b-0 lg:border-r border-dark-outline-variant">
                <div className="flex flex-col gap-gutter-md">
                  <span data-design-text-token="label-sm" className="font-price text-label-sm text-dark-primary">
                    DESPACHO RÁPIDO EN BARINAS Y ENVÍOS NACIONALES
                  </span>
                  <h2 data-design-text-token="headline-md" className="font-headline text-headline-md text-dark-on-surface text-balance">
                    ¿Quieres recibir tu colchón nuevo hoy mismo en casa?
                  </h2>
                  <p data-design-text-token="body-lg" className="font-body text-body-lg text-dark-on-surface-variant text-pretty">
                    Entregamos colchones sellados de fábrica en toda Barinas y coordinamos envíos asegurados al resto del país con Pago Móvil, Zelle o efectivo.
                  </p>

                  <div className="flex flex-wrap gap-gutter-sm pt-gutter-xs">
                    {ZONAS.map((z) => (
                      <span
                        key={z}
                        data-design-text-token="label-sm"
                        className="px-3 py-1.5 rounded-full bg-dark-surface-container-high border border-dark-outline-variant font-price text-label-sm text-dark-on-surface"
                      >
                        {z}
                      </span>
                    ))}
                  </div>
                </div>

                <div className="flex flex-wrap items-center gap-gutter-md pt-gutter-md border-t border-dark-outline-variant">
                  <a
                    href="https://wa.me/584141584360"
                    target="_blank"
                    rel="noopener"
                    data-component-id="button-primary"
                    data-component-type="button"
                    data-component-variant="primary"
                    className="inline-flex items-center justify-center gap-gutter-sm px-gutter-lg py-3 rounded bg-dark-primary text-dark-on-primary font-label text-label-lg hover:bg-dark-on-primary-container transition-colors duration-state-change"
                  >
                    <span className="material-symbols-outlined text-title-md" aria-hidden="true">
                      chat
                    </span>
                    <span data-design-text-token="label-lg">Pedir por WhatsApp</span>
                  </a>
                  <span data-design-text-token="label-sm" className="font-price text-label-sm text-dark-on-surface-variant tabular-nums">
                    TEL: 0414-1584360
                  </span>
                </div>
              </div>

              {/* Right: Showroom Av. Sucre */}
              <div id="showroom" className="lg:col-span-6 flex flex-col">
                <img
                  src="https://lh3.googleusercontent.com/aida/ALJJyrCFEqzlmSDRUbnYN3g34q0NjenJ1IEwxMYNjY4SN1bZxNBnfYXQ7Vzz4Gd-4aV-b3h3YLvpuIZAWF-Xsd0dC94qtgEMNJ1L28ecQ9hUdL1-PFFcq7gi-0Y6dm4jrrplT_fU_YxOGVkiyVNQjEkjCPuj9UafoG81EMYbF9m5vGUfPGkEp5aq1tlvfUi6rms6-z33PjqzKK6JxVmmdXoE3CixqRUNo8GE8hv1zwrIow0a4dOTQJrH0g4Dnley"
                  alt="Showroom de La Mega Tienda del Colchón en Avenida Sucre, Barinas"
                  className="w-full h-60 object-cover border-b border-dark-outline-variant"
                />
                <div className="p-gutter-lg lg:p-gutter-xl flex flex-col gap-gutter-md flex-1 justify-between">
                  <div className="flex flex-col gap-gutter-xs">
                    <span data-design-text-token="label-sm" className="font-price text-label-sm text-dark-primary">
                      SHOWROOM BARINAS • TIENDA FÍSICA
                    </span>
                    <h3 data-design-text-token="headline-md" className="font-headline text-headline-md text-dark-on-surface">
                      Avenida Sucre, Barinas 5201
                    </h3>
                    <p data-design-text-token="body-md" className="font-body text-body-md text-dark-on-surface-variant">
                      Prueba cada colchón en tienda, retiro inmediato y asesoría personalizada sin compromiso.
                    </p>
                  </div>
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-gutter-md pt-gutter-sm border-t border-dark-outline-variant">
                    <div>
                      <span data-design-text-token="label-sm" className="block font-price text-label-sm text-dark-on-surface-variant">
                        CORREO
                      </span>
                      <span data-design-text-token="body-md" className="font-body text-body-md text-dark-on-surface">
                        contacto@lamegatiendadelcolchon.com
                      </span>
                    </div>
                    <div className="sm:text-right flex sm:justify-end items-center">
                      <a
                        href="https://maps.google.com/?q=Avenida+Sucre+Barinas+Venezuela"
                        target="_blank"
                        rel="noopener"
                        className="inline-flex items-center gap-gutter-xs font-label text-label-lg text-dark-primary hover:underline"
                      >
                        <span className="material-symbols-outlined text-title-md" aria-hidden="true">
                          location_on
                        </span>
                        <span data-design-text-token="label-lg">Abrir en Google Maps</span>
                      </a>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* Unified Reseñas Barinas & Comunidad @lamegatiendadelcolchon */}
        <section id="resenas" className="reveal-section bg-dark-surface border-b border-dark-outline-variant py-16 lg:py-24">
          <div className="max-w-[1280px] mx-auto px-gutter-md lg:px-page-margin flex flex-col gap-gutter-xl">
            <div className="flex flex-col md:flex-row md:items-end justify-between gap-gutter-md">
              <div className="flex flex-col gap-gutter-xs">
                <span data-design-text-token="label-sm" className="font-price text-label-sm text-accent-gold">
                  RESEÑAS VERIFICADAS EN BARINAS
                </span>
                <h2 data-design-text-token="headline-lg" className="font-headline text-headline-lg-mobile lg:text-headline-lg text-dark-on-surface">
                  Lo que dicen nuestros clientes
                </h2>
              </div>
              <div className="flex items-center gap-gutter-md px-gutter-md py-2.5 rounded bg-dark-surface-container border border-dark-outline-variant">
                <span
                  className="material-symbols-outlined text-star-neon text-title-lg"
                  style={{ fontVariationSettings: "'FILL' 1" }}
                  aria-hidden="true"
                >
                  star
                </span>
                <span data-design-text-token="price-lg" className="font-price text-price-lg text-dark-on-surface tabular-nums">
                  4.9 / 5.0
                </span>
                <span data-design-text-token="body-md" className="font-body text-body-md text-dark-on-surface-variant">
                  +180 opiniones en Barinas
                </span>
              </div>
            </div>

            <div className="grid grid-cols-1 lg:grid-cols-12 gap-gutter-lg items-stretch">
              {/* 3 Reviews (8 cols) */}
              <div className="lg:col-span-8 grid grid-cols-1 md:grid-cols-3 gap-gutter-md">
                {REVIEWS.map((r) => (
                  <article
                    key={r.name}
                    data-component-id="card-elevated"
                    data-component-type="card"
                    data-component-variant="elevated"
                    className="flex flex-col justify-between gap-gutter-md p-gutter-lg rounded-md bg-dark-surface-container border border-dark-outline-variant"
                  >
                    <div className="flex flex-col gap-gutter-sm">
                      <span data-design-text-token="label-sm" className="font-price text-label-sm text-star-neon">
                        ★★★★★
                      </span>
                      <p data-design-text-token="body-md" className="font-body text-body-md text-dark-on-surface text-pretty">
                        {r.text}
                      </p>
                    </div>
                    <footer className="pt-gutter-sm border-t border-dark-outline-variant">
                      <p data-design-text-token="title-md" className="font-title text-title-md text-dark-on-surface">
                        {r.name}
                      </p>
                      <p data-design-text-token="label-sm" className="font-price text-label-sm text-dark-on-surface-variant">
                        {r.zone}
                      </p>
                    </footer>
                  </article>
                ))}
              </div>

              {/* Integrated Instagram Community Card (4 cols) */}
              <aside className="lg:col-span-4 p-gutter-lg rounded-md bg-dark-surface-container-high border border-dark-outline-variant flex flex-col justify-between gap-gutter-md">
                <div className="flex items-center justify-between gap-gutter-sm">
                  <div>
                    <span data-design-text-token="label-sm" className="font-price text-label-sm text-dark-primary">
                      COMUNIDAD
                    </span>
                    <p data-design-text-token="title-md" className="font-title text-title-md text-dark-on-surface">
                      @lamegatiendadelcolchon
                    </p>
                  </div>
                  <a
                    href="https://instagram.com/lamegatiendadelcolchon"
                    target="_blank"
                    rel="noopener"
                    className="px-3 py-1.5 rounded bg-dark-primary text-dark-on-primary font-label text-label-lg"
                  >
                    <span data-design-text-token="label-lg">Seguir</span>
                  </a>
                </div>
                <img
                  src="https://lh3.googleusercontent.com/aida/ALJJyrCLeBUJePEKmzZaASoHD09mxM2zB52EmA3wHtq4k-JEpp0Un6Jk5QCdgCZrZFfFl1bFPcgZHejBL3Vdhvt4aQekps4c3J4HOJj4kll8nbR7iLW-PDjLslY8lOwhRBJ9ozrF66FKKCW0fsHZnGMd2122D-16h_oOTM-RYx7SqT59YlkEIGw0uT6pkrxBnPxgMsi0r9sthmZvdTKtdthUZYvNq604BzsfDjJPixzSngtcpelBfeHb4_zJG6vF2v7fW3o"
                  alt="Entrega de colchón King Imperial Elite en Barinas"
                  className="w-full h-36 object-cover rounded border border-dark-outline-variant"
                />
                <p data-design-text-token="body-md" className="font-body text-body-md text-dark-on-surface-variant">
                  Entregas diarias en toda Barinas, combos de descanso y asesoría en vivo desde nuestro showroom en Av. Sucre.
                </p>
              </aside>
            </div>
          </div>
        </section>
      </main>

      {/* Unified Footer (variante Home con newsletter, idéntica al zip) */}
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
              RECIBE OFERTAS DE COLCHONES
            </h3>
            <form
              id="newsletter-form"
              className="flex flex-col sm:flex-row gap-gutter-sm"
              onSubmit={(e) => {
                e.preventDefault();
                setNewsletterSent(true);
              }}
            >
              <label
                data-component-id="input-field-icon"
                data-component-type="input-field"
                data-component-variant="with-icon"
                className="relative flex-1 flex items-center"
              >
                <span className="sr-only">Correo electrónico</span>
                <span aria-hidden="true" className="material-symbols-outlined absolute left-3 text-dark-on-surface-variant text-title-md">
                  mail
                </span>
                <input
                  type="email"
                  required
                  placeholder="tu@correo.com"
                  inputMode="email"
                  className="w-full pl-10 pr-gutter-md py-3 rounded bg-dark-surface-container text-dark-on-surface placeholder-dark-outline border border-dark-outline-variant focus:border-dark-primary focus:ring-1 focus:ring-dark-primary font-body text-body-md"
                />
              </label>
              <button
                type="submit"
                data-component-id="button-primary"
                data-component-type="button"
                data-component-variant="primary"
                className="self-center inline-flex items-center justify-center gap-gutter-sm px-gutter-lg py-3 rounded bg-dark-primary text-dark-on-primary font-label text-label-lg hover:bg-dark-on-primary-container transition-colors duration-state-change"
              >
                <span data-design-text-token="label-lg">Suscribirme</span>
              </button>
            </form>
            {newsletterSent && (
              <p id="newsletter-feedback" className="font-body text-body-md text-success">
                ¡Listo! Te enviaremos nuestras próximas promociones en Barinas.
              </p>
            )}
          </div>
        </div>

        <div className="border-t border-dark-outline-variant">
          <div className="max-w-[1280px] mx-auto px-gutter-md lg:px-page-margin py-gutter-lg flex flex-wrap items-center justify-between gap-gutter-md">
            <p data-design-text-token="label-sm" className="font-price text-label-sm text-dark-on-surface-variant">
              © 2026 LA MEGA TIENDA DEL COLCHÓN • PAGO MÓVIL • ZELLE • EFECTIVO USD • VISA • MASTERCARD • BINANCE
            </p>
            <div className="flex items-center gap-gutter-md">
              <a href="/catalogo" data-design-text-token="label-sm" className="font-price text-label-sm text-dark-on-surface-variant hover:text-dark-primary">
                CATÁLOGO
              </a>
              <a href="/producto/pocket-vip-hybrid" data-design-text-token="label-sm" className="font-price text-label-sm text-dark-on-surface-variant hover:text-dark-primary">
                PRODUCTO
              </a>
              <a href="/contacto" data-design-text-token="label-sm" className="font-price text-label-sm text-dark-on-surface-variant hover:text-dark-primary">
                CONTACTO
              </a>
            </div>
          </div>
        </div>
      </footer>

      <StitchRadio />
      <StitchCartDrawer cart={cart} open={cartOpen} onClose={() => setCartOpen(false)} />
    </>
  );
}
