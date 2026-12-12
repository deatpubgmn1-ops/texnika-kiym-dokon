import React, { useEffect, useMemo, useRef, useState } from 'react';
import { ArrowRight, Search, X } from 'lucide-react';
import { useStore } from '../context/StoreContext';
import { useRouter } from '../context/RouterContext';
import { PRODUCTS } from '../data/products';
import { formatPrice } from '../utils/format';
import { ProductImage } from './ProductImage';

const QUICK_QUERIES = ['Quloqchin', 'Krossovka', 'Espresso', 'Soat', 'Kashmir', 'Atir'];

export function SearchModal() {
  const { isSearchOpen, setIsSearchOpen } = useStore();
  const { navigate } = useRouter();
  const [query, setQuery] = useState('');
  const inputRef = useRef<HTMLInputElement>(null);

  useEffect(() => {
    if (isSearchOpen) {
      setTimeout(() => inputRef.current?.focus(), 40);
    } else {
      setQuery('');
    }
  }, [isSearchOpen]);

  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape' && isSearchOpen) setIsSearchOpen(false);
    };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [isSearchOpen, setIsSearchOpen]);

  const matches = useMemo(() => {
    const q = query.trim().toLowerCase();
    if (!q) return [];
    return PRODUCTS.filter(
      (p) =>
        p.name.toLowerCase().includes(q) ||
        p.brand.toLowerCase().includes(q) ||
        p.categoryName.toLowerCase().includes(q) ||
        p.subcategory.toLowerCase().includes(q) ||
        p.tags.some((t) => t.toLowerCase().includes(q))
    ).slice(0, 6);
  }, [query]);

  if (!isSearchOpen) return null;

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const q = query.trim();
    setIsSearchOpen(false);
    navigate(q ? `/katalog?q=${encodeURIComponent(q)}` : '/katalog');
  };

  return (
    <div
      className="fixed inset-0 z-50 flex items-start justify-center pt-16 sm:pt-24 px-4"
      role="dialog"
      aria-modal="true"
      aria-label="Mahsulot qidiruvi"
    >
      <div
        className="fixed inset-0 bg-[#18181B]/50 backdrop-blur-[1px]"
        onClick={() => setIsSearchOpen(false)}
      />

      <div className="relative z-10 w-full max-w-2xl bg-[#FAF9F6] border border-[#E5E2DA] shadow-xl">
        <form onSubmit={handleSubmit} className="flex items-center border-b border-[#E5E2DA] px-4">
          <Search className="w-5 h-5 text-[#78716C] shrink-0" />
          <input
            ref={inputRef}
            type="text"
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder="Mahsulot nomi, brend yoki toifa bo'yicha qidiring..."
            className="w-full px-3.5 py-4 bg-transparent text-sm text-[#18181B] placeholder:text-[#A8A29E] focus:outline-none"
          />
          <button
            type="button"
            onClick={() => setIsSearchOpen(false)}
            aria-label="Qidiruvni yopish"
            className="h-10 w-10 flex items-center justify-center text-[#57534E] hover:text-[#18181B]"
          >
            <X className="w-5 h-5" />
          </button>
        </form>

        <div className="p-5">
          {!query.trim() ? (
            <div>
              <p className="text-xs font-medium text-[#78716C] mb-3">Ommabop so'rovlar</p>
              <div className="flex flex-wrap gap-2">
                {QUICK_QUERIES.map((term) => (
                  <button
                    key={term}
                    type="button"
                    onClick={() => setQuery(term)}
                    className="px-3.5 py-2 text-xs font-medium bg-[#F5F4F0] text-[#18181B] border border-[#E5E2DA] hover:border-[#18181B] transition-colors"
                  >
                    {term}
                  </button>
                ))}
              </div>
            </div>
          ) : matches.length === 0 ? (
            <p className="text-sm text-[#57534E] py-4 text-center">
              "{query}" bo'yicha mahsulot topilmadi. Boshqa so'z bilan urinib ko'ring.
            </p>
          ) : (
            <div className="space-y-3">
              <div className="divide-y divide-[#E5E2DA]">
                {matches.map((p) => (
                  <button
                    key={p.id}
                    type="button"
                    onClick={() => {
                      setIsSearchOpen(false);
                      navigate(`/mahsulot/${p.slug}`);
                    }}
                    className="w-full py-2.5 flex items-center gap-4 text-left hover:bg-[#F5F4F0] px-2 transition-colors"
                  >
                    <div className="w-12 h-12 bg-[#F5F4F0] border border-[#E5E2DA] shrink-0">
                      <ProductImage
                        src={p.image}
                        alt={p.name}
                        className="w-full h-full object-contain p-1"
                      />
                    </div>
                    <div className="flex-1 min-w-0">
                      <p className="text-sm font-medium text-[#18181B] truncate">{p.name}</p>
                      <p className="text-xs text-[#78716C]">
                        {p.categoryName} · {p.brand}
                      </p>
                    </div>
                    <span className="text-sm font-semibold text-[#18181B] tabular-nums shrink-0">
                      {formatPrice(p.price)}
                    </span>
                  </button>
                ))}
              </div>
              <button
                type="button"
                onClick={handleSubmit}
                className="w-full py-2.5 px-4 bg-[#18181B] text-[#FAF9F6] text-xs font-medium flex items-center justify-center gap-2 hover:bg-[#27272A]"
              >
                <span>Barcha natijalarni katalogda ko'rish</span>
                <ArrowRight className="w-3.5 h-3.5" />
              </button>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
