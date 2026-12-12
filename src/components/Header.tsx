import React, { useState } from 'react';
import { Heart, Menu, Search, ShoppingBag, X } from 'lucide-react';
import { useRouter } from '../context/RouterContext';
import { useStore } from '../context/StoreContext';

const NAV_LINKS = [
  { label: 'Bosh sahifa', path: '/' },
  { label: 'Katalog', path: '/katalog' },
  { label: "To'plamlar", path: '/toplamlar' },
  { label: 'Biz haqimizda', path: '/biz-haqimizda' },
  { label: 'Aloqa', path: '/aloqa' },
];

export function Header() {
  const { pathname, navigate } = useRouter();
  const { cartCount, wishlist, setIsCartOpen, setIsSearchOpen } = useStore();
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  const handleNav = (e: React.MouseEvent, path: string) => {
    e.preventDefault();
    setMobileMenuOpen(false);
    navigate(path);
  };

  return (
    <header className="sticky top-0 z-40 bg-[#FAF9F6]/95 backdrop-blur-sm border-b border-[#E5E2DA]">
      <div className="max-w-[1360px] mx-auto px-4 sm:px-8 h-16 flex items-center justify-between gap-8">
        {/* Zone 1: Single-line Brand Wordmark */}
        <a
          href="/"
          onClick={(e) => handleNav(e, '/')}
          className="font-editorial text-2xl font-semibold tracking-tight text-[#18181B] whitespace-nowrap shrink-0 focus-visible:outline-2 focus-visible:outline-[#8C5A2B]"
        >
          SARBON
        </a>

        {/* Zone 2: 5 concise single-line navigation links */}
        <nav
          aria-label="Asosiy navigatsiya"
          className="hidden lg:flex items-center gap-7 text-[14px] font-medium text-[#57534E]"
        >
          {NAV_LINKS.map((link) => {
            const active =
              link.path === '/'
                ? pathname === '/'
                : pathname.startsWith(link.path);
            return (
              <a
                key={link.path}
                href={link.path}
                onClick={(e) => handleNav(e, link.path)}
                className={`whitespace-nowrap shrink-0 py-1 transition-colors border-b ${
                  active
                    ? 'text-[#18181B] border-[#18181B]'
                    : 'border-transparent hover:text-[#18181B] hover:border-[#A8A29E]'
                }`}
              >
                {link.label}
              </a>
            );
          })}
        </nav>

        {/* Zone 3: Action cluster */}
        <div className="flex items-center gap-2 sm:gap-3 shrink-0">
          <button
            type="button"
            onClick={() => setIsSearchOpen(true)}
            aria-label="Mahsulot qidirish"
            className="h-10 w-10 flex items-center justify-center text-[#18181B] hover:text-[#8C5A2B] transition-colors shrink-0"
          >
            <Search className="w-[18px] h-[18px]" />
          </button>

          <a
            href="/sevimlilar"
            onClick={(e) => handleNav(e, '/sevimlilar')}
            aria-label="Sevimli mahsulotlar"
            className="h-10 px-2 flex items-center gap-1.5 text-[13px] font-medium text-[#18181B] hover:text-[#8C5A2B] transition-colors whitespace-nowrap shrink-0 tabular-nums"
          >
            <Heart className="w-[18px] h-[18px]" />
            <span className="hidden sm:inline">{wishlist.length}</span>
          </a>

          <button
            type="button"
            onClick={() => setIsCartOpen(true)}
            className="h-10 px-4 bg-[#18181B] text-[#FAF9F6] text-[13px] font-medium flex items-center gap-2 hover:bg-[#27272A] transition-colors whitespace-nowrap shrink-0 tabular-nums"
          >
            <ShoppingBag className="w-4 h-4" />
            <span>Savatcha ({cartCount})</span>
          </button>

          <button
            type="button"
            onClick={() => setMobileMenuOpen((v) => !v)}
            aria-label={mobileMenuOpen ? 'Menyuni yopish' : 'Menyuni ochish'}
            className="lg:hidden h-10 w-10 flex items-center justify-center text-[#18181B] shrink-0"
          >
            {mobileMenuOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
          </button>
        </div>
      </div>

      {/* Mobile Navigation Drawer */}
      {mobileMenuOpen && (
        <div className="lg:hidden border-t border-[#E5E2DA] bg-[#FAF9F6] px-4 py-4 space-y-1">
          {NAV_LINKS.map((link) => {
            const active =
              link.path === '/'
                ? pathname === '/'
                : pathname.startsWith(link.path);
            return (
              <a
                key={link.path}
                href={link.path}
                onClick={(e) => handleNav(e, link.path)}
                className={`block py-2.5 px-2 text-sm font-medium ${
                  active ? 'text-[#18181B] bg-[#EFECE6]' : 'text-[#57534E]'
                }`}
              >
                {link.label}
              </a>
            );
          })}
          <div className="pt-2 border-t border-[#E5E2DA] flex items-center justify-between text-sm">
            <a
              href="/buyurtmalar"
              onClick={(e) => handleNav(e, '/buyurtmalar')}
              className="py-2 px-2 text-[#57534E] hover:text-[#18181B]"
            >
              Buyurtmalarim
            </a>
            <a
              href="/sevimlilar"
              onClick={(e) => handleNav(e, '/sevimlilar')}
              className="py-2 px-2 text-[#57534E] hover:text-[#18181B]"
            >
              Sevimlilar ({wishlist.length})
            </a>
          </div>
        </div>
      )}
    </header>
  );
}
