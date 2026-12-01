"use client";

import { useState, useMemo, useEffect } from "react";
import { useSearchParams, usePathname } from "next/navigation";
import { ProductCard } from "@/components/shop/ProductCard/ProductCard";
import { ShopHeader } from "@/components/shop/ShopHeader";
import { Footer } from "@/components/shop/Footer";
import { Search, ArrowUpDown, Sparkles, BedDouble, RefreshCw, Package, Check } from "lucide-react";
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
    <div className="min-h-screen bg-[#FAF2FF] dark:bg-[#0D0115] flex flex-col">
      <ShopHeader />

      <main className="flex-1 py-10 md:py-16">
        <div className="container mx-auto px-4 md:px-6 max-w-7xl space-y-8">
          {/* Cabecera Principal del Catálogo */}
          <div className="text-center max-w-3xl mx-auto space-y-3">
            <span className="text-[#8B09CD] dark:text-[#D8B4FE] text-xs font-black uppercase tracking-[0.25em] bg-white dark:bg-[#1A032A] px-4 py-1.5 rounded-full border border-purple-200 dark:border-purple-800 inline-block shadow-sm">
              {t('headerBadge')}
            </span>
            <h1 className="text-4xl md:text-5xl font-serif font-black text-[#12021E] dark:text-white tracking-tight">
              {t('headerTitle')}
            </h1>
            <p className="text-stone-600 dark:text-purple-200/80 text-sm md:text-base font-medium leading-relaxed">
              {t('headerDesc')}
            </p>
          </div>

          {/* TAB SWITCHER */}
          <div className="flex justify-center gap-2 max-w-md mx-auto p-1.5 bg-purple-100/80 dark:bg-[#1A032A] rounded-full border border-purple-200 dark:border-purple-800/50">
            <button
              onClick={() => { setActiveTab("all"); setSelectedCategory("all"); }}
              className={`flex-1 py-2.5 px-4 rounded-full text-xs font-extrabold transition-all text-center cursor-pointer ${
                activeTab === "all"
                  ? "bg-[#8B09CD] dark:bg-[#A507FA] text-white shadow-md"
                  : "text-stone-700 dark:text-purple-200 hover:text-[#8B09CD]"
              }`}
            >
              {t('allTab')} ({combinedItems.length})
            </button>
            <button
              onClick={() => { setActiveTab("products"); setSelectedCategory("all"); }}
              className={`flex-1 py-2.5 px-4 rounded-full text-xs font-extrabold transition-all text-center cursor-pointer ${
                activeTab === "products"
                  ? "bg-[#8B09CD] dark:bg-[#A507FA] text-white shadow-md"
                  : "text-stone-700 dark:text-purple-200 hover:text-[#8B09CD]"
              }`}
            >
              {isSpanish ? "🛏️ Colchones" : "🛏️ Mattresses"} ({initialProducts.length})
            </button>
            <button
              onClick={() => { setActiveTab("addons"); setSelectedCategory("all"); }}
              className={`flex-1 py-2.5 px-4 rounded-full text-xs font-extrabold transition-all text-center cursor-pointer ${
                activeTab === "addons"
                  ? "bg-[#8B09CD] dark:bg-[#A507FA] text-white shadow-md"
                  : "text-stone-700 dark:text-purple-200 hover:text-[#8B09CD]"
              }`}
            >
              {t('addonsTab')} ({initialAddons.length})
            </button>
          </div>

          {/* PANEL DE BÚSQUEDA Y FILTROS */}
          <div className="bg-white dark:bg-[#12021E] p-5 md:p-6 rounded-3xl border border-purple-100 dark:border-purple-900/50 shadow-sm space-y-5">
            <div className="flex flex-col md:flex-row gap-4 justify-between items-center">
              <div className="relative w-full md:w-96">
                <Search size={18} className="absolute left-4 top-1/2 -translate-y-1/2 text-purple-400" />
                <input
                  type="text"
                  value={searchTerm}
                  onChange={(e) => setSearchTerm(e.target.value)}
                  placeholder={isSpanish ? "Buscar ortopédico, queen, king, pocket, almohada..." : "Search orthopedic, queen, king, pocket, pillow..."}
                  className="w-full pl-11 pr-4 py-3 border border-purple-200 dark:border-purple-800 rounded-2xl text-sm font-medium focus:outline-none focus:ring-2 focus:ring-[#8B09CD] transition-all bg-[#FAF2FF]/50 dark:bg-[#1A032A] text-stone-900 dark:text-white"
                />
                {searchTerm && (
                  <button
                    onClick={() => setSearchTerm("")}
                    className="absolute right-3 top-1/2 -translate-y-1/2 text-xs font-bold text-purple-600 bg-purple-100 dark:bg-purple-900 rounded-full w-5 h-5 flex items-center justify-center cursor-pointer"
                  >
                    ✕
                  </button>
                )}
              </div>

              <div className="flex items-center gap-3 w-full md:w-auto justify-end">
                <span className="text-xs font-bold text-stone-500 dark:text-purple-300 flex items-center gap-1.5">
                  <ArrowUpDown size={14} className="text-[#8B09CD]" /> {t('sortBy')}
                </span>
                <select
                  value={sortBy}
                  onChange={(e) => setSortBy(e.target.value as any)}
                  className="p-3 border border-purple-200 dark:border-purple-800 rounded-2xl bg-white dark:bg-[#1A032A] text-xs font-bold text-stone-800 dark:text-white focus:outline-none focus:ring-2 focus:ring-[#8B09CD]"
                >
                  <option value="featured">{t('featured')}</option>
                  <option value="price-asc">{t('priceLowHigh')}</option>
                  <option value="price-desc">{t('priceHighLow')}</option>
                </select>
              </div>
            </div>

            <div className="flex items-center gap-2 overflow-x-auto pb-1 pt-2 border-t border-purple-100 dark:border-purple-900/40 scrollbar-none">
              <button
                onClick={() => setSelectedCategory("all")}
                className={`px-4 py-2 rounded-full text-xs font-bold transition-all whitespace-nowrap cursor-pointer ${
                  selectedCategory === "all"
                    ? "bg-[#8B09CD] text-white shadow-md"
                    : "bg-[#FAF2FF] text-stone-700 hover:bg-purple-100 dark:bg-[#1A032A] dark:text-purple-200"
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
                    className={`px-4 py-2 rounded-full text-xs font-bold transition-all whitespace-nowrap cursor-pointer ${
                      isSelected
                        ? "bg-[#8B09CD] text-white shadow-md"
                        : "bg-[#FAF2FF] text-stone-700 hover:bg-purple-100 dark:bg-[#1A032A] dark:text-purple-200"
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
            <div className="flex justify-between items-center mb-6">
              <span className="text-xs font-bold text-stone-500 dark:text-purple-300 uppercase tracking-wider">
                {t('showingItems')} <strong className="text-[#12021E] dark:text-white">{filteredItems.length}</strong> {t('itemsInCatalog')}
              </span>
              {(searchTerm || selectedCategory !== "all" || activeTab !== "all") && (
                <button
                  onClick={() => {
                    setSearchTerm("");
                    setSelectedCategory("all");
                    setActiveTab("all");
                  }}
                  className="text-xs font-bold text-[#8B09CD] dark:text-[#D8B4FE] hover:underline flex items-center gap-1 cursor-pointer"
                >
                  <RefreshCw size={12} /> {t('clearFilters')}
                </button>
              )}
            </div>

            {filteredItems.length > 0 ? (
              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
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
                      className="bg-white dark:bg-[#12021E] rounded-3xl p-5 border border-purple-100 dark:border-purple-900/50 shadow-sm hover:shadow-md transition-all flex flex-col justify-between group relative overflow-hidden"
                    >
                      <div className="space-y-3">
                        <div className="relative aspect-square w-full rounded-2xl overflow-hidden bg-[#FAF2FF] dark:bg-[#1A032A]">
                          <img
                            src={item.images[0]}
                            alt={item.name}
                            className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                          />
                          <span className="absolute top-3 left-3 bg-[#8B09CD] text-white text-[10px] font-extrabold px-3 py-1 rounded-full uppercase tracking-wider flex items-center gap-1 shadow-md">
                            <Sparkles size={11} /> {t('addonBadge')}
                          </span>
                        </div>

                        <div>
                          <span className="text-[11px] font-bold text-[#8B09CD] dark:text-[#D8B4FE] uppercase tracking-wider block">
                            {item.category || t('addonBadge')}
                          </span>
                          <h3 className="font-bold text-lg text-[#12021E] dark:text-white line-clamp-1 group-hover:text-[#8B09CD] transition-colors">
                            {item.name}
                          </h3>
                          {item.description && (
                            <p className="text-xs text-stone-500 dark:text-purple-200/70 line-clamp-2 mt-1 font-medium">
                              {item.description}
                            </p>
                          )}
                        </div>
                      </div>

                      <div className="pt-4 mt-3 border-t border-purple-100 dark:border-purple-900/40 flex items-center justify-between">
                        <div>
                          <span className="text-[10px] text-stone-400 font-bold block uppercase">{isSpanish ? "Precio" : "Price"}</span>
                          <span className="text-xl font-black text-[#8B09CD] dark:text-white">
                            ${item.price.toFixed(2)} <span className="text-xs font-bold text-stone-500">USD</span>
                          </span>
                        </div>

                        <button
                          onClick={() => handleAddAddonToCart(item)}
                          className={`px-4 py-2.5 rounded-full font-bold text-xs transition-all flex items-center gap-1.5 shadow-sm cursor-pointer ${
                            isAdded
                              ? "bg-emerald-600 text-white"
                              : "bg-[#8B09CD] hover:bg-[#7405AD] text-white"
                          }`}
                        >
                          {isAdded ? (
                            <>
                              <Check size={14} /> {t('added')}
                            </>
                          ) : (
                            <>
                              <Package size={14} /> {t('addToCart')}
                            </>
                          )}
                        </button>
                      </div>
                    </div>
                  );
                })}
              </div>
            ) : (
              <div className="bg-white dark:bg-[#12021E] p-12 rounded-3xl border border-purple-100 dark:border-purple-900/50 text-center space-y-4 max-w-lg mx-auto shadow-sm">
                <BedDouble size={48} className="mx-auto text-[#8B09CD]/40 dark:text-purple-400/50" />
                <h3 className="text-xl font-bold text-[#12021E] dark:text-white">{t('noResultsTitle')}</h3>
                <p className="text-xs text-stone-500 dark:text-purple-200/70">
                  {t('noResultsDesc')}
                </p>
                <button
                  onClick={() => {
                    setSearchTerm("");
                    setSelectedCategory("all");
                    setActiveTab("all");
                  }}
                  className="bg-[#8B09CD] text-white px-6 py-2.5 rounded-full font-bold text-xs hover:bg-[#7405AD] transition-colors cursor-pointer"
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
