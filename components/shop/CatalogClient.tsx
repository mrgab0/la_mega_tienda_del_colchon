"use client";

import { useState, useMemo, useEffect } from "react";
import { useSearchParams, usePathname } from "next/navigation";
import { ProductCard } from "@/components/shop/ProductCard/ProductCard";
import { ShopHeader } from "@/components/shop/ShopHeader";
import { Footer } from "@/components/shop/Footer";
import { Search, ArrowUpDown, Sparkles, Package, Check } from "lucide-react";
import { useCart } from "@/components/shop/Cart/CartContext";
import { useTranslations } from "next-intl";
import { WhatsAppButton } from "@/components/shop/WhatsAppButton";

interface CatalogClientProps {
  initialProducts: any[];
  initialAddons?: any[];
  initialTab?: "all" | "products" | "addons";
  initialCategory?: string;
}

export function CatalogClient({
  initialProducts,
  initialAddons = [],
  initialTab = "all",
  initialCategory = "all",
}: CatalogClientProps) {
  const t = useTranslations("Catalog");
  const searchParams = useSearchParams();
  const pathname = usePathname();
  const isEnglish = pathname?.startsWith("/en");
  const isSpanish = !isEnglish;
  const [searchTerm, setSearchTerm] = useState("");
  const [activeTab, setActiveTab] = useState<"all" | "products" | "addons">(initialTab);
  const [selectedCategory, setSelectedCategory] = useState(initialCategory);
  const [sortBy, setSortBy] = useState<"featured" | "price-asc" | "price-desc">("featured");
  const { addToCart } = useCart();
  const [addedAddonId, setAddedAddonId] = useState<string | null>(null);

  useEffect(() => {
    if (!searchParams) return;
    const searchVal = searchParams.get("search");
    const catVal = searchParams.get("cat") || searchParams.get("category");
    const tabVal = searchParams.get("tab");

    if (searchVal) {
      setSearchTerm(searchVal);
    }

    if (tabVal === "addons" || tabVal === "adicionales") {
      setActiveTab("addons");
    }

    if (catVal) {
      const c = catVal.toLowerCase();
      if (c.includes("adicional") || c === "addons") {
        setActiveTab("addons");
        setSelectedCategory("all");
      } else {
        setSelectedCategory(catVal);
      }
    }
  }, [searchParams]);

  const combinedItems = useMemo(() => {
    const productsFormatted = (initialProducts || []).map((p) => ({
      ...p,
      itemType: "product",
      displayCategory: p.category || "Colchones",
    }));

    const addonsFormatted = (initialAddons || []).map((a) => ({
      ...a,
      itemType: "addon",
      images: [a.image || "https://images.unsplash.com/photo-1584100936595-c0654b55a2e2?auto=format&fit=crop&q=80&w=600"],
      displayCategory: a.category ? `Accesorio: ${a.category}` : "Accesorios de Descanso",
    }));

    return [...productsFormatted, ...addonsFormatted];
  }, [initialProducts, initialAddons]);

  const categories = useMemo(() => {
    const set = new Set<string>();
    combinedItems.forEach((item) => {
      if (item.displayCategory) set.add(item.displayCategory);
    });
    return Array.from(set);
  }, [combinedItems]);

  const filteredItems = useMemo(() => {
    return combinedItems
      .filter((item) => {
        if (activeTab === "products" && item.itemType !== "product") return false;
        if (activeTab === "addons" && item.itemType !== "addon") return false;

        const q = searchTerm.toLowerCase();
        const matchSearch =
          searchTerm === "" ||
          item.name?.toLowerCase().includes(q) ||
          item.displayCategory?.toLowerCase().includes(q) ||
          item.mattressSize?.toLowerCase().includes(q) ||
          item.firmness?.toLowerCase().includes(q) ||
          item.structureType?.toLowerCase().includes(q) ||
          item.description?.toLowerCase().includes(q);

        const selLower = selectedCategory.toLowerCase();
        let matchCategory = selectedCategory === "all";

        if (!matchCategory) {
          if (selLower.includes("adicional") && item.itemType === "addon") {
            matchCategory = true;
          } else if (item.displayCategory?.toLowerCase().includes(selLower)) {
            matchCategory = true;
          }
        }

        return matchSearch && matchCategory;
      })
      .sort((a, b) => {
        if (sortBy === "price-asc") return a.price - b.price;
        if (sortBy === "price-desc") return b.price - a.price;
        return 0;
      });
  }, [combinedItems, activeTab, searchTerm, selectedCategory, sortBy]);

  const handleAddAddonToCart = (addon: any) => {
    addToCart({
      id: addon._id,
      name: addon.name,
      price: addon.price,
      image: addon.images[0],
    });
    setAddedAddonId(addon._id);
    setTimeout(() => setAddedAddonId(null), 2000);
  };

  return (
    <div className="min-h-screen bg-dark-surface text-dark-on-surface font-body antialiased flex flex-col">
      <ShopHeader />

      <main className="flex-1 py-gutter-xl md:py-section">
        <div className="max-w-[1280px] mx-auto px-gutter-md lg:px-page-margin space-y-section">
          {/* Cabecera Principal del Catálogo */}
          <div className="text-center max-w-[640px] mx-auto space-y-gutter-md">
            <span className="inline-flex items-center gap-gutter-sm px-gutter-lg py-1.5 rounded-full bg-dark-surface-container border border-dark-outline-variant font-price text-label-sm text-dark-primary">
              {t('headerBadge')}
            </span>
            <h1 className="font-headline text-dark-on-surface text-balance" style={{ fontSize: "56px", lineHeight: "62px", letterSpacing: "-0.5px" }}>
              {t('headerTitle')}
            </h1>
            <p className="font-body text-body-lg text-dark-on-surface-variant max-w-prose text-pretty">
              {t('headerDesc')}
            </p>
          </div>

          {/* TAB SWITCHER (píldoras moradas estilo Editorial Violet) */}
          <div className="inline-flex flex-wrap items-center gap-gutter-xs p-gutter-xs rounded-full bg-dark-surface-container-low border border-dark-outline-variant">
            <button
              onClick={() => { setActiveTab("all"); setSelectedCategory("all"); }}
              className={`px-gutter-md py-2 rounded-full font-label text-label-lg transition-colors ${
                activeTab === "all"
                  ? "bg-dark-primary text-dark-on-primary"
                  : "text-dark-on-surface-variant hover:text-dark-on-surface hover:bg-dark-surface-container"
              }`}
            >
              {t('allTab')} ({combinedItems.length})
            </button>
            <button
              onClick={() => { setActiveTab("products"); setSelectedCategory("all"); }}
              className={`px-gutter-md py-2 rounded-full font-label text-label-lg transition-colors ${
                activeTab === "products"
                  ? "bg-dark-primary text-dark-on-primary"
                  : "text-dark-on-surface-variant hover:text-dark-on-surface hover:bg-dark-surface-container"
              }`}
            >
              {isSpanish ? "🛏️ Colchones" : "🛏️ Mattresses"} ({initialProducts.length})
            </button>
            <button
              onClick={() => { setActiveTab("addons"); setSelectedCategory("all"); }}
              className={`px-gutter-md py-2 rounded-full font-label text-label-lg transition-colors ${
                activeTab === "addons"
                  ? "bg-dark-primary text-dark-on-primary"
                  : "text-dark-on-surface-variant hover:text-dark-on-surface hover:bg-dark-surface-container"
              }`}
            >
              {t('addonsTab')} ({initialAddons.length})
            </button>
          </div>

          {/* PANEL DE BÚSQUEDA Y FILTROS */}
          <div className="bg-dark-surface-container border border-dark-outline-variant p-gutter-lg md:p-gutter-xl rounded-md space-y-gutter-lg">
            <div className="flex flex-col md:flex-row gap-gutter-md justify-between items-center">
              <div className="relative w-full md:w-96">
                <span className="material-symbols-outlined absolute left-3 top-1/2 -translate-y-1/2 text-dark-on-surface-variant label-lg" aria-hidden="true">search</span>
                <input
                  type="text"
                  value={searchTerm}
                  onChange={(e) => setSearchTerm(e.target.value)}
                  placeholder={isSpanish ? "Buscar ortopédico, queen, king, pocket, almohada..." : "Search orthopedic, queen, king, pocket, pillow..."}
                  className="w-full pl-10 pr-gutter-md py-3 rounded bg-dark-surface-container-low border border-dark-outline-variant text-dark-on-surface placeholder-dark-outline focus:outline-none focus:border-dark-primary focus:ring-1 focus:ring-dark-primary font-body text-body-md"
                />
                {searchTerm && (
                  <button
                    onClick={() => setSearchTerm("")}
                    className="absolute right-3 top-1/2 -translate-y-1/2 text-xs font-bold text-dark-primary bg-dark-surface-container-low rounded-full w-6 h-6 flex items-center justify-center cursor-pointer"
                  >
                    ✕
                  </button>
                )}
              </div>

              <div className="flex items-center gap-gutter-sm w-full md:w-auto justify-end">
                <span className="font-price text-label-sm text-dark-on-surface-variant flex items-center gap-gutter-sm">
                  <span className="material-symbols-outlined label-lg text-dark-primary" aria-hidden="true">arrow_upward</span>
                  {t('sortBy')}
                </span>
                <select
                  value={sortBy}
                  onChange={(e) => setSortBy(e.target.value as any)}
                  className="p-3 border border-dark-outline-variant rounded bg-dark-surface-container-low text-dark-on-surface font-body text-body-md focus:outline-none focus:border-dark-primary focus:ring-1 focus:ring-dark-primary"
                >
                  <option value="featured">{t('featured')}</option>
                  <option value="price-asc">{t('priceLowHigh')}</option>
                  <option value="price-desc">{t('priceHighLow')}</option>
                </select>
              </div>
            </div>

            <div className="flex items-center gap-gutter-xs overflow-x-auto pb-1 pt-2 border-t border-dark-outline-variant scrollbar-none">
              <button
                onClick={() => setSelectedCategory("all")}
                className={`px-gutter-md py-2 rounded-full font-label text-label-lg transition-colors whitespace-nowrap cursor-pointer ${
                  selectedCategory === "all"
                    ? "bg-dark-primary text-dark-on-primary"
                    : "text-dark-on-surface-variant hover:text-dark-on-surface hover:bg-dark-surface-container"
                }`}
              >
                {t('allCategories')}
              </button>

              {categories.map((cat) => {
                const count = combinedItems.filter((i) => i.displayCategory === cat).length;
                const isSelected = selectedCategory === cat;

                return (
                  <button
                    key={cat}
                    onClick={() => setSelectedCategory(cat)}
                    className={`px-gutter-md py-2 rounded-full font-label text-label-lg transition-colors whitespace-nowrap cursor-pointer ${
                      isSelected
                        ? "bg-dark-primary text-dark-on-primary"
                        : "text-dark-on-surface-variant hover:text-dark-on-surface hover:bg-dark-surface-container"
                    }`}
                  >
                    {cat} ({count})
                  </button>
                );
              })}
            </div>
          </div>

          {/* RESULTADOS DEL CATÁLOGO */}
          <div>
            <div className="flex justify-between items-center mb-gutter-lg">
              <span className="font-price text-label-sm text-dark-on-surface-variant uppercase tracking-wider">
                {t('showingItems')} <strong className="text-dark-primary">{filteredItems.length}</strong> {t('itemsInCatalog')}
              </span>
              {(searchTerm || selectedCategory !== "all" || activeTab !== "all") && (
                <button
                  onClick={() => {
                    setSearchTerm("");
                    setSelectedCategory("all");
                    setActiveTab("all");
                  }}
                  className="font-price text-label-sm text-dark-primary hover:underline flex items-center gap-gutter-sm cursor-pointer"
                >
                  <span className="material-symbols-outlined text-label-sm" aria-hidden="true">refresh</span>
                  {t('clearFilters')}
                </button>
              )}
            </div>

            {filteredItems.length > 0 ? (
              <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-4 gap-gutter-lg items-stretch">
                {filteredItems.map((item) => {
                  if (item.itemType === "product") {
                    return (
                      <ProductCard
                        key={item._id}
                        id={item._id}
                        name={item.name}
                        slug={item.slug}
                        price={item.price}
                        category={item.category}
                        badge={item.badge}
                        mattressSize={item.mattressSize}
                        firmness={item.firmness}
                        image={item.images[0] || "https://images.unsplash.com/photo-1631049307264-da0ec9d70304?auto=format&fit=crop&q=80&w=800"}
                      />
                    );
                  }

                  const isAdded = addedAddonId === item._id;

                  return (
                    <div
                      key={item._id}
                      className="flex flex-col justify-between gap-gutter-md p-gutter-lg rounded-md bg-dark-surface-container border border-dark-outline-variant hover:bg-dark-surface-container-high transition-colors"
                    >
                      <div className="space-y-gutter-md">
                        <div className="relative aspect-square w-full rounded-lg overflow-hidden bg-dark-surface-container-low">
                          <img
                            src={item.images[0]}
                            alt={item.name}
                            className="w-full h-full object-cover"
                          />
                          <span className="absolute top-3 left-3 bg-dark-primary text-dark-on-primary text-[10px] font-extrabold px-3 py-1 rounded-full uppercase tracking-wider shadow-md flex items-center gap-gutter-xs">
                            <span className="material-symbols-outlined text-label-sm" aria-hidden="true">sparkles</span>
                            {t('addonBadge')}
                          </span>
                        </div>

                        <div>
                          <span className="font-price text-label-sm text-dark-primary uppercase tracking-wider block">
                            {item.category || t('addonBadge')}
                          </span>
                          <h3 className="font-headline text-headline-md text-dark-on-surface line-clamp-1 group-hover:text-dark-primary transition-colors">
                            {item.name}
                          </h3>
                          {item.description && (
                            <p className="font-body text-body-md text-dark-on-surface-variant line-clamp-2 mt-gutter-sm font-medium">
                              {item.description}
                            </p>
                          )}
                        </div>
                      </div>

                      <div className="pt-gutter-md border-t border-dark-outline-variant flex items-center justify-between">
                        <div>
                          <span className="block font-price text-label-sm text-dark-on-surface-variant uppercase tabular-nums">{isSpanish ? "Precio" : "Price"}</span>
                          <span className="font-price text-price-lg text-dark-primary tabular-nums">${item.price.toFixed(2)} <span className="text-label-sm text-dark-on-surface-variant">USD</span></span>
                        </div>

                        <button
                          onClick={() => handleAddAddonToCart(item)}
                          className={`px-gutter-md py-2.5 rounded font-label text-label-lg transition-colors shadow-sm cursor-pointer ${
                            isAdded
                              ? "bg-success text-dark-on-success"
                              : "bg-dark-primary hover:bg-dark-on-primary-container text-dark-on-primary"
                          }`}
                        >
                          {isAdded ? (
                            <>
                              <span className="material-symbols-outlined label-lg" aria-hidden="true">check</span> {t('added')}
                            </>
                          ) : (
                            <>
                              <span className="material-symbols-outlined label-lg" aria-hidden="true">package</span> {t('addToCart')}
                            </>
                          )}
                        </button>
                      </div>
                    </div>
                  );
                })}
              </div>
            ) : (
              <div className="p-gutter-xl rounded-md border border-dark-outline-variant text-center space-y-gutter-lg max-w-lg mx-auto shadow-sm">
                <span className="material-symbols-outlined text-dark-on-surface-variant text-display-lg" aria-hidden="true">beddouble</span>
                <h3 className="font-headline text-headline-lg text-dark-on-surface">{t('noResultsTitle')}</h3>
                <p className="font-body text-body-md text-dark-on-surface-variant">
                  {t('noResultsDesc')}
                </p>
                <button
                  onClick={() => {
                    setSearchTerm("");
                    setSelectedCategory("all");
                    setActiveTab("all");
                  }}
                  className="inline-flex items-center justify-center gap-gutter-sm px-gutter-lg py-3 rounded bg-dark-primary text-dark-on-primary font-label text-label-lg hover:bg-dark-on-primary-container transition-colors"
                >
                  {t('viewAllBtn')}
                </button>
              </div>
            )}
          </div>
        </div>
      </main>

      <WhatsAppButton phoneNumber="584141584360" />
      <Footer />
    </div>
  );
}
