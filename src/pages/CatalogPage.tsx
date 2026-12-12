import { useEffect, useMemo, useState } from 'react';
import { ChevronLeft, ChevronRight, Search, SlidersHorizontal, X } from 'lucide-react';
import { BRANDS, PRODUCTS } from '../data/products';
import { CATEGORIES } from '../data/categories';
import { CategoryId } from '../types/store';
import { useRouter } from '../context/RouterContext';
import { ProductCard } from '../components/ProductCard';
import { formatPrice } from '../utils/format';

type SortOption = 'popular' | 'price-asc' | 'price-desc' | 'rating' | 'newest';

const PRICE_RANGES = [
  { id: 'all', label: 'Barcha narxlar', min: 0, max: Infinity },
  { id: 'under-500k', label: "500 000 so'mgacha", min: 0, max: 500000 },
  { id: '500k-1.5m', label: "500 000 – 1 500 000 so'm", min: 500000, max: 1500000 },
  { id: '1.5m-3.5m', label: "1 500 000 – 3 500 000 so'm", min: 1500000, max: 3500000 },
  { id: 'over-3.5m', label: "3 500 000 so'mdan yuqori", min: 3500000, max: Infinity },
];

const ITEMS_PER_PAGE = 24;

export function CatalogPage() {
  const { searchParams, navigate } = useRouter();
  const urlCategory = searchParams.get('category') as CategoryId | null;
  const urlQuery = searchParams.get('q') || '';

  const [searchQuery, setSearchQuery] = useState(urlQuery);
  const [selectedCategory, setSelectedCategory] = useState<'all' | CategoryId>(
    urlCategory && CATEGORIES.some((c) => c.id === urlCategory) ? urlCategory : 'all'
  );
  const [selectedSubcategory, setSelectedSubcategory] = useState<string>('all');
  const [selectedBrand, setSelectedBrand] = useState<string>('all');
  const [priceTier, setPriceTier] = useState<string>('all');
  const [onlyDiscount, setOnlyDiscount] = useState(false);
  const [sortBy, setSortBy] = useState<SortOption>('popular');
  const [page, setPage] = useState(1);
  const [showAll, setShowAll] = useState(false);
  const [mobileFiltersOpen, setMobileFiltersOpen] = useState(false);

  useEffect(() => {
    setSelectedCategory(
      urlCategory && CATEGORIES.some((c) => c.id === urlCategory) ? urlCategory : 'all'
    );
    setSelectedSubcategory('all');
    setPage(1);
  }, [urlCategory]);

  useEffect(() => {
    setSearchQuery(urlQuery);
    setPage(1);
  }, [urlQuery]);

  const subcategoriesForActive = useMemo(() => {
    if (selectedCategory === 'all') return [];
    return CATEGORIES.find((c) => c.id === selectedCategory)?.subcategories || [];
  }, [selectedCategory]);

  const filteredProducts = useMemo(() => {
    const q = searchQuery.trim().toLowerCase();
    const tier = PRICE_RANGES.find((r) => r.id === priceTier) || PRICE_RANGES[0];

    const list = PRODUCTS.filter((p) => {
      if (selectedCategory !== 'all' && p.category !== selectedCategory) return false;
      if (selectedSubcategory !== 'all' && p.subcategory !== selectedSubcategory) return false;
      if (selectedBrand !== 'all' && p.brand !== selectedBrand) return false;
      if (onlyDiscount && !p.compareAtPrice) return false;
      if (p.price < tier.min || p.price > tier.max) return false;
      if (q) {
        const hit =
          p.name.toLowerCase().includes(q) ||
          p.brand.toLowerCase().includes(q) ||
          p.categoryName.toLowerCase().includes(q) ||
          p.subcategory.toLowerCase().includes(q) ||
          p.shortDescription.toLowerCase().includes(q) ||
          p.tags.some((t) => t.toLowerCase().includes(q));
        if (!hit) return false;
      }
      return true;
    });

    const sorted = [...list];
    if (sortBy === 'price-asc') sorted.sort((a, b) => a.price - b.price);
    else if (sortBy === 'price-desc') sorted.sort((a, b) => b.price - a.price);
    else if (sortBy === 'rating') sorted.sort((a, b) => b.rating - a.rating || b.reviewCount - a.reviewCount);
    else if (sortBy === 'newest') sorted.sort((a, b) => Number(Boolean(b.isNew)) - Number(Boolean(a.isNew)));
    else sorted.sort((a, b) => Number(Boolean(b.isFeatured)) - Number(Boolean(a.isFeatured)) || b.reviewCount - a.reviewCount);

    return sorted;
  }, [searchQuery, selectedCategory, selectedSubcategory, selectedBrand, priceTier, onlyDiscount, sortBy]);

  const totalPages = Math.max(1, Math.ceil(filteredProducts.length / ITEMS_PER_PAGE));
  const safePage = Math.min(page, totalPages);
  const visibleProducts = showAll
    ? filteredProducts
    : filteredProducts.slice((safePage - 1) * ITEMS_PER_PAGE, safePage * ITEMS_PER_PAGE);

  const hasActiveFilters =
    selectedCategory !== 'all' ||
    selectedSubcategory !== 'all' ||
    selectedBrand !== 'all' ||
    priceTier !== 'all' ||
    onlyDiscount ||
    searchQuery.trim() !== '';

  const resetFilters = () => {
    setSearchQuery('');
    setSelectedCategory('all');
    setSelectedSubcategory('all');
    setSelectedBrand('all');
    setPriceTier('all');
    setOnlyDiscount(false);
    setSortBy('popular');
    setPage(1);
    navigate('/katalog');
  };

  const handleCategoryChange = (cat: 'all' | CategoryId) => {
    setSelectedCategory(cat);
    setSelectedSubcategory('all');
    setPage(1);
    navigate(cat === 'all' ? '/katalog' : `/katalog?category=${cat}`);
  };

  return (
    <div className="max-w-[1360px] mx-auto px-4 sm:px-8 py-10 sm:py-12">
      {/* Page Header */}
      <div className="pb-8 border-b border-[#E5E2DA] flex flex-col md:flex-row md:items-end justify-between gap-6">
        <div>
          <p className="text-xs text-[#78716C] mb-1.5">
            Bosh sahifa / Katalog
            {selectedCategory !== 'all' &&
              ` / ${CATEGORIES.find((c) => c.id === selectedCategory)?.name}`}
          </p>
          <h1 className="font-editorial text-3xl sm:text-5xl font-semibold text-[#18181B]">
            {selectedCategory === 'all'
              ? 'Barcha mahsulotlar katalogi'
              : CATEGORIES.find((c) => c.id === selectedCategory)?.name}
          </h1>
          <p className="text-sm text-[#57534E] mt-2 max-w-2xl">
            {selectedCategory === 'all'
              ? 'SARBON do\'konidagi 100 ta saralangan mahsulot. Bo\'lim, brend, narx oralig\'i va kalit so\'zlar bo\'yicha qulay saralang.'
              : CATEGORIES.find((c) => c.id === selectedCategory)?.description}
          </p>
        </div>

        <div className="text-sm text-[#57534E] tabular-nums shrink-0">
          Jami: <strong className="text-[#18181B]">{filteredProducts.length}</strong> ta mahsulot
        </div>
      </div>

      {/* Search & Controls Bar */}
      <div className="py-6 border-b border-[#E5E2DA] flex flex-col lg:flex-row gap-4 items-stretch lg:items-center justify-between">
        <div className="relative flex-1 max-w-md">
          <Search className="w-4 h-4 text-[#78716C] absolute left-3.5 top-1/2 -translate-y-1/2" />
          <input
            type="text"
            value={searchQuery}
            onChange={(e) => {
              setSearchQuery(e.target.value);
              setPage(1);
            }}
            placeholder="Mahsulot, brend yoki xususiyat bo'yicha qidirish..."
            className="w-full pl-10 pr-9 py-2.5 bg-white border border-[#E5E2DA] text-sm text-[#18181B] placeholder:text-[#A8A29E] focus:outline-none focus:border-[#18181B]"
          />
          {searchQuery && (
            <button
              type="button"
              onClick={() => setSearchQuery('')}
              aria-label="Qidiruvni tozalash"
              className="absolute right-2.5 top-1/2 -translate-y-1/2 text-[#78716C] hover:text-[#18181B] p-1"
            >
              <X className="w-4 h-4" />
            </button>
          )}
        </div>

        <div className="flex flex-wrap items-center gap-3">
          <button
            type="button"
            onClick={() => setMobileFiltersOpen((v) => !v)}
            className="lg:hidden px-4 py-2.5 border border-[#E5E2DA] bg-white text-xs font-medium text-[#18181B] inline-flex items-center gap-2"
          >
            <SlidersHorizontal className="w-4 h-4" />
            <span>Filtrlar</span>
          </button>

          <label className="flex items-center gap-2 text-xs text-[#57534E]">
            <span className="whitespace-nowrap">Saralash:</span>
            <select
              value={sortBy}
              onChange={(e) => setSortBy(e.target.value as SortOption)}
              className="py-2.5 px-3 bg-white border border-[#E5E2DA] text-xs font-medium text-[#18181B] focus:outline-none focus:border-[#18181B]"
            >
              <option value="popular">Ommabopligi bo'yicha</option>
              <option value="price-asc">Narx: arzondan qimmatga</option>
              <option value="price-desc">Narx: qimmatdan arzonga</option>
              <option value="rating">Yuqori reyting</option>
              <option value="newest">Yangi qo'shilganlar</option>
            </select>
          </label>

          <button
            type="button"
            onClick={() => setShowAll((v) => !v)}
            className="px-3.5 py-2.5 border border-[#E5E2DA] bg-white text-xs font-medium text-[#18181B] hover:border-[#18181B] transition-colors whitespace-nowrap tabular-nums"
          >
            {showAll ? 'Sahifalab ko\'rish' : `Hammasini ko'rish (${filteredProducts.length})`}
          </button>
        </div>
      </div>

      {/* Main Content Split: Sidebar Filters + Grid */}
      <div className="pt-8 grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-10">
        {/* Sidebar Filters */}
        <aside
          className={`lg:col-span-3 space-y-8 ${
            mobileFiltersOpen ? 'block' : 'hidden lg:block'
          }`}
        >
          {/* Categories */}
          <div>
            <h2 className="text-xs font-semibold tracking-wider text-[#78716C] mb-3">
              Bo'limlar
            </h2>
            <div className="space-y-1">
              <button
                type="button"
                onClick={() => handleCategoryChange('all')}
                className={`w-full flex items-center justify-between py-2 px-3 text-sm transition-colors ${
                  selectedCategory === 'all'
                    ? 'bg-[#18181B] text-[#FAF9F6] font-medium'
                    : 'text-[#57534E] hover:bg-[#F5F4F0] hover:text-[#18181B]'
                }`}
              >
                <span>Barcha bo'limlar</span>
                <span className="text-xs tabular-nums opacity-80">{PRODUCTS.length}</span>
              </button>
              {CATEGORIES.map((cat) => {
                const count = PRODUCTS.filter((p) => p.category === cat.id).length;
                const active = selectedCategory === cat.id;
                return (
                  <button
                    key={cat.id}
                    type="button"
                    onClick={() => handleCategoryChange(cat.id)}
                    className={`w-full flex items-center justify-between py-2 px-3 text-sm transition-colors ${
                      active
                        ? 'bg-[#18181B] text-[#FAF9F6] font-medium'
                        : 'text-[#57534E] hover:bg-[#F5F4F0] hover:text-[#18181B]'
                    }`}
                  >
                    <span className="truncate">{cat.name}</span>
                    <span className="text-xs tabular-nums opacity-80">{count}</span>
                  </button>
                );
              })}
            </div>
          </div>

          {/* Subcategories if a category is selected */}
          {subcategoriesForActive.length > 0 && (
            <div className="pt-6 border-t border-[#E5E2DA]">
              <h2 className="text-xs font-semibold tracking-wider text-[#78716C] mb-3">
                Ichki turkumlar
              </h2>
              <div className="space-y-1">
                <button
                  type="button"
                  onClick={() => {
                    setSelectedSubcategory('all');
                    setPage(1);
                  }}
                  className={`w-full text-left py-1.5 px-3 text-xs ${
                    selectedSubcategory === 'all'
                      ? 'font-semibold text-[#18181B] bg-[#F5F4F0]'
                      : 'text-[#57534E] hover:text-[#18181B]'
                  }`}
                >
                  Barchasi
                </button>
                {subcategoriesForActive.map((sub) => (
                  <button
                    key={sub}
                    type="button"
                    onClick={() => {
                      setSelectedSubcategory(sub);
                      setPage(1);
                    }}
                    className={`w-full text-left py-1.5 px-3 text-xs ${
                      selectedSubcategory === sub
                        ? 'font-semibold text-[#18181B] bg-[#F5F4F0]'
                        : 'text-[#57534E] hover:text-[#18181B]'
                    }`}
                  >
                    {sub}
                  </button>
                ))}
              </div>
            </div>
          )}

          {/* Price Ranges */}
          <div className="pt-6 border-t border-[#E5E2DA]">
            <h2 className="text-xs font-semibold tracking-wider text-[#78716C] mb-3">
              Narx oralig'i
            </h2>
            <div className="space-y-1.5">
              {PRICE_RANGES.map((range) => (
                <button
                  key={range.id}
                  type="button"
                  onClick={() => {
                    setPriceTier(range.id);
                    setPage(1);
                  }}
                  className={`w-full text-left py-1.5 px-3 text-xs tabular-nums transition-colors ${
                    priceTier === range.id
                      ? 'bg-[#EFECE6] text-[#18181B] font-semibold'
                      : 'text-[#57534E] hover:text-[#18181B]'
                  }`}
                >
                  {range.label}
                </button>
              ))}
            </div>
          </div>

          {/* Brand */}
          <div className="pt-6 border-t border-[#E5E2DA]">
            <h2 className="text-xs font-semibold tracking-wider text-[#78716C] mb-3">
              Brend bo'yicha
            </h2>
            <select
              value={selectedBrand}
              onChange={(e) => {
                setSelectedBrand(e.target.value);
                setPage(1);
              }}
              className="w-full py-2.5 px-3 bg-white border border-[#E5E2DA] text-xs font-medium text-[#18181B] focus:outline-none focus:border-[#18181B]"
            >
              <option value="all">Barcha brendlar ({BRANDS.length})</option>
              {BRANDS.map((brand) => (
                <option key={brand} value={brand}>
                  {brand}
                </option>
              ))}
            </select>
          </div>

          {/* Discount Toggle */}
          <div className="pt-6 border-t border-[#E5E2DA]">
            <label className="flex items-center gap-2.5 cursor-pointer text-sm text-[#18181B]">
              <input
                type="checkbox"
                checked={onlyDiscount}
                onChange={(e) => {
                  setOnlyDiscount(e.target.checked);
                  setPage(1);
                }}
                className="w-4 h-4 accent-[#18181B]"
              />
              <span>Faqat chegirmadagi mahsulotlar</span>
            </label>
          </div>

          {hasActiveFilters && (
            <button
              type="button"
              onClick={resetFilters}
              className="w-full py-2.5 px-4 border border-[#18181B] text-xs font-medium text-[#18181B] hover:bg-[#18181B] hover:text-[#FAF9F6] transition-colors"
            >
              Barcha filtrlarni tozalash
            </button>
          )}
        </aside>

        {/* Product Grid */}
        <div className="lg:col-span-9">
          {visibleProducts.length === 0 ? (
            <div className="py-20 text-center border border-[#E5E2DA] bg-[#F5F4F0] px-6">
              <p className="font-editorial text-2xl font-semibold text-[#18181B] mb-2">
                Mos mahsulotlar topilmadi
              </p>
              <p className="text-sm text-[#57534E] mb-6 max-w-md mx-auto">
                Tanlangan filtrlar yoki qidiruv so'ziga mos mahsulot hozircha mavjud emas. Filtrlarni yumshatib ko'ring.
              </p>
              <button
                type="button"
                onClick={resetFilters}
                className="px-6 py-3 bg-[#18181B] text-[#FAF9F6] text-xs font-medium hover:bg-[#27272A]"
              >
                Filtrlarni tozalash
              </button>
            </div>
          ) : (
            <>
              <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-x-6 gap-y-10">
                {visibleProducts.map((product) => (
                  <ProductCard key={product.id} product={product} />
                ))}
              </div>

              {/* Pagination */}
              {!showAll && totalPages > 1 && (
                <div className="mt-14 pt-8 border-t border-[#E5E2DA] flex flex-col sm:flex-row items-center justify-between gap-4">
                  <p className="text-xs text-[#78716C] tabular-nums">
                    Sahifa {safePage} / {totalPages} · {filteredProducts.length} ta mahsulotdan{' '}
                    {(safePage - 1) * ITEMS_PER_PAGE + 1}–
                    {Math.min(safePage * ITEMS_PER_PAGE, filteredProducts.length)} ko'rsatilmoqda
                  </p>

                  <div className="flex items-center gap-1.5">
                    <button
                      type="button"
                      disabled={safePage === 1}
                      onClick={() => {
                        setPage((p) => Math.max(1, p - 1));
                        window.scrollTo({ top: 0, behavior: 'smooth' });
                      }}
                      className="h-10 px-3 border border-[#E5E2DA] bg-white text-xs font-medium text-[#18181B] disabled:opacity-40 inline-flex items-center gap-1 hover:border-[#18181B]"
                    >
                      <ChevronLeft className="w-4 h-4" />
                      <span>Oldingi</span>
                    </button>

                    {Array.from({ length: totalPages }, (_, i) => i + 1).map((pNum) => (
                      <button
                        key={pNum}
                        type="button"
                        onClick={() => {
                          setPage(pNum);
                          window.scrollTo({ top: 0, behavior: 'smooth' });
                        }}
                        className={`h-10 w-10 text-xs font-medium tabular-nums border transition-colors ${
                          pNum === safePage
                            ? 'bg-[#18181B] text-[#FAF9F6] border-[#18181B]'
                            : 'bg-white text-[#57534E] border-[#E5E2DA] hover:border-[#18181B]'
                        }`}
                      >
                        {pNum}
                      </button>
                    ))}

                    <button
                      type="button"
                      disabled={safePage === totalPages}
                      onClick={() => {
                        setPage((p) => Math.min(totalPages, p + 1));
                        window.scrollTo({ top: 0, behavior: 'smooth' });
                      }}
                      className="h-10 px-3 border border-[#E5E2DA] bg-white text-xs font-medium text-[#18181B] disabled:opacity-40 inline-flex items-center gap-1 hover:border-[#18181B]"
                    >
                      <span>Keyingi</span>
                      <ChevronRight className="w-4 h-4" />
                    </button>
                  </div>
                </div>
              )}
            </>
          )}
        </div>
      </div>

      {/* Price info note */}
      <p className="sr-only">
        Narxlar {formatPrice(195000)} dan boshlanadi.
      </p>
    </div>
  );
}
