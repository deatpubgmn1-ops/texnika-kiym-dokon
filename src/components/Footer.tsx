import React from 'react';
import { Download } from 'lucide-react';
import { CATEGORIES } from '../data/categories';
import { useRouter } from '../context/RouterContext';

export function Footer() {
  const { navigate } = useRouter();

  const handleLink = (e: React.MouseEvent, to: string) => {
    e.preventDefault();
    navigate(to);
  };

  return (
    <footer className="border-t border-[#E5E2DA] bg-[#F5F4F0] text-[#18181B]">
      <div className="max-w-[1360px] mx-auto px-4 sm:px-8 py-14 sm:py-16">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-10 pb-12 border-b border-[#E5E2DA]">
          <div className="space-y-4">
            <a
              href="/"
              onClick={(e) => handleLink(e, '/')}
              className="font-editorial text-2xl font-semibold tracking-tight text-[#18181B] inline-block"
            >
              SARBON
            </a>
            <p className="text-sm text-[#57534E] leading-relaxed max-w-xs">
              Kundalik turmush, ish muhiti va safarlar uchun sifat, shakl va uzoq muddatli xizmat tamoyillari asosida saralangan 100 ta asl buyumlar do'koni.
            </p>
            <div className="text-xs text-[#78716C] space-y-1 pt-1">
              <p>Toshkent sh., Amir Temur shoh ko'chasi, 42</p>
              <p className="tabular-nums">Har kuni 10:00 – 21:00 · +998 71 200 42 42</p>
            </div>
          </div>

          <div>
            <h3 className="text-xs font-semibold tracking-wider text-[#78716C] mb-4">
              Katalog bo'limlari
            </h3>
            <ul className="space-y-2.5 text-sm text-[#57534E]">
              <li>
                <a
                  href="/katalog"
                  onClick={(e) => handleLink(e, '/katalog')}
                  className="hover:text-[#18181B] transition-colors"
                >
                  Barcha 100 ta mahsulot
                </a>
              </li>
              {CATEGORIES.map((cat) => (
                <li key={cat.id}>
                  <a
                    href={`/katalog?category=${cat.id}`}
                    onClick={(e) => handleLink(e, `/katalog?category=${cat.id}`)}
                    className="hover:text-[#18181B] transition-colors"
                  >
                    {cat.name}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <h3 className="text-xs font-semibold tracking-wider text-[#78716C] mb-4">
              Xaridorlar uchun
            </h3>
            <ul className="space-y-2.5 text-sm text-[#57534E]">
              <li>
                <a
                  href="/savatcha"
                  onClick={(e) => handleLink(e, '/savatcha')}
                  className="hover:text-[#18181B] transition-colors"
                >
                  Savatcha
                </a>
              </li>
              <li>
                <a
                  href="/sevimlilar"
                  onClick={(e) => handleLink(e, '/sevimlilar')}
                  className="hover:text-[#18181B] transition-colors"
                >
                  Sevimli mahsulotlar
                </a>
              </li>
              <li>
                <a
                  href="/buyurtmalar"
                  onClick={(e) => handleLink(e, '/buyurtmalar')}
                  className="hover:text-[#18181B] transition-colors"
                >
                  Buyurtmalar tarixi
                </a>
              </li>
              <li>
                <a
                  href="/biz-haqimizda"
                  onClick={(e) => handleLink(e, '/biz-haqimizda')}
                  className="hover:text-[#18181B] transition-colors"
                >
                  Biz haqimizda
                </a>
              </li>
              <li>
                <a
                  href="/aloqa"
                  onClick={(e) => handleLink(e, '/aloqa')}
                  className="hover:text-[#18181B] transition-colors"
                >
                  Aloqa va Savol-Javob
                </a>
              </li>
            </ul>
          </div>

          <div className="space-y-4">
            <h3 className="text-xs font-semibold tracking-wider text-[#78716C]">
              Loyiha va Netlify Eksport
            </h3>
            <p className="text-sm text-[#57534E] leading-relaxed">
              Ushbu React + TypeScript loyihasini to'liq manba kodi va barcha mahsulot rasmlari bilan ZIP arxivida yuklab olishingiz mumkin.
            </p>
            <div className="flex flex-col gap-2.5 items-start">
              <a
                href="/sarbon-market-netlify.zip"
                download="sarbon-market-netlify.zip"
                className="inline-flex items-center gap-2 px-4 py-2.5 bg-[#18181B] text-[#FAF9F6] text-xs font-medium hover:bg-[#27272A] transition-colors whitespace-nowrap"
              >
                <Download className="w-3.5 h-3.5" />
                <span>Loyihani ZIP yuklab olish</span>
              </a>
              <a
                href="/loyiha-eksport"
                onClick={(e) => handleLink(e, '/loyiha-eksport')}
                className="text-xs font-medium text-[#8C5A2B] hover:underline"
              >
                Netlify o'rnatish qo'llanmasi
              </a>
            </div>
          </div>
        </div>

        <div className="pt-8 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4 text-xs text-[#78716C]">
          <p>© 2026 SARBON. Barcha huquqlar himoyalangan.</p>
          <div className="flex flex-wrap items-center gap-4">
            <span>O'zbekiston bo'ylab yetkazib berish</span>
            <span aria-hidden="true">·</span>
            <span>Naqd va Uzcard / Humo to'lovi</span>
            <span aria-hidden="true">·</span>
            <span>14 kunlik qaytarish kafolati</span>
          </div>
        </div>
      </div>
    </footer>
  );
}
