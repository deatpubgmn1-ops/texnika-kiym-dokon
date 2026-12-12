import { useMemo, useState } from 'react';
import { ArrowRight, ShieldCheck, Sparkles, Truck, Undo2 } from 'lucide-react';
import { CATEGORIES } from '../data/categories';
import { PRODUCTS } from '../data/products';
import { CategoryId } from '../types/store';
import { useRouter } from '../context/RouterContext';
import { ProductCard } from '../components/ProductCard';
import { ProductImage } from '../components/ProductImage';

export function HomePage() {
  const { navigate } = useRouter();
  const [activeTab, setActiveTab] = useState<'all' | CategoryId>('all');

  const showcasedProducts = useMemo(() => {
    const pool =
      activeTab === 'all'
        ? PRODUCTS.filter((p) => p.isFeatured)
        : PRODUCTS.filter((p) => p.category === activeTab);
    return pool.slice(0, 9);
  }, [activeTab]);

  return (
    <div>
      {/* Section 1: Storefront Hero */}
      <section className="border-b border-[#E5E2DA] bg-[#FAF9F6]">
        <div className="max-w-[1360px] mx-auto px-4 sm:px-8 py-10 lg:py-16">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-stretch">
            <div className="lg:col-span-5 flex flex-col justify-between py-2">
              <div className="space-y-6">
                <p className="text-xs font-semibold tracking-wider text-[#8C5A2B]">
                  2026 Kuz–Qish Mavsumi · Toshkent Shourumi
                </p>
                <h1
                  className="font-editorial text-[clamp(2.5rem,4.5vw,4rem)] font-semibold leading-[1.06] tracking-tight text-[#18181B]"
                  style={{ textWrap: 'balance' }}
                >
                  Zamonaviy turmush uchun tanlangan buyumlar
                </h1>
                <p className="text-[15px] sm:text-base text-[#57534E] leading-relaxed max-w-md">
                  Elektronika, tabiiy jun va charm kiyimlar, uy interyeri hamda kundalik aksessuarlardan iborat 100 ta asl mahsulot. Har bir buyum studiya sifatida tekshirilgan.
                </p>
              </div>

              <div className="pt-8 flex flex-wrap items-center gap-4">
                <button
                  type="button"
                  onClick={() => navigate('/katalog')}
                  className="px-7 py-3.5 bg-[#18181B] text-[#FAF9F6] text-sm font-medium inline-flex items-center gap-2.5 hover:bg-[#27272A] transition-colors whitespace-nowrap"
                >
                  <span>Katalogni ko'rish (100)</span>
                  <ArrowRight className="w-4 h-4" />
                </button>
                <button
                  type="button"
                  onClick={() => navigate('/toplamlar')}
                  className="px-6 py-3.5 border border-[#D6D3CD] text-[#18181B] text-sm font-medium hover:border-[#18181B] transition-colors whitespace-nowrap"
                >
                  To'plamlarni ko'rish
                </button>
              </div>
            </div>

            <div className="lg:col-span-7">
              <div className="relative h-full min-h-[300px] sm:min-h-[420px] lg:min-h-[500px] overflow-hidden bg-[#EFECE6] border border-[#E5E2DA]">
                <img
                  src="/images/hero-atelier.jpg"
                  alt="SARBON Toshkent shourumi — zamonaviy uy va elektronika buyumlari"
                  referrerPolicy="no-referrer"
                  className="w-full h-full object-cover lg:h-full"
                />
                <div className="absolute inset-x-0 bottom-0 bg-gradient-to-t from-black/75 via-black/30 to-transparent p-6 sm:p-8 flex items-end justify-between gap-4">
                  <div className="text-[#FAF9F6]">
                    <p className="text-xs text-[#E7E4DC] mb-1">
                      Sarbon Atelier · Tanlangan tarkib
                    </p>
                    <p className="font-editorial text-xl sm:text-2xl font-medium">
                      Uzoq xizmat qiladigan shakl va tabiiy xomashyo
                    </p>
                  </div>
                  <button
                    type="button"
                    onClick={() => navigate('/mahsulot/mat-qora-espresso-mashinasi')}
                    className="hidden sm:inline-flex px-4 py-2 bg-[#FAF9F6] text-[#18181B] text-xs font-medium hover:bg-[#EFECE6] transition-colors whitespace-nowrap shrink-0"
                  >
                    Batafsil
                  </button>
                </div>
              </div>
            </div>
          </div>

          {/* 4-column store trust strip below Hero */}
          <div className="mt-10 pt-8 border-t border-[#E5E2DA] grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
            <div className="flex items-start gap-3">
              <Sparkles className="w-5 h-5 text-[#8C5A2B] shrink-0 mt-0.5" />
              <div>
                <p className="text-sm font-semibold text-[#18181B] tabular-nums">100 ta asl mahsulot</p>
                <p className="text-xs text-[#78716C] mt-0.5">5 asosiy yo'nalishda saralangan</p>
              </div>
            </div>
            <div className="flex items-start gap-3">
              <Truck className="w-5 h-5 text-[#8C5A2B] shrink-0 mt-0.5" />
              <div>
                <p className="text-sm font-semibold text-[#18181B]">Tezkor yetkazib berish</p>
                <p className="text-xs text-[#78716C] mt-0.5">1 mln so'mdan yuqori — bepul</p>
              </div>
            </div>
            <div className="flex items-start gap-3">
              <ShieldCheck className="w-5 h-5 text-[#8C5A2B] shrink-0 mt-0.5" />
              <div>
                <p className="text-sm font-semibold text-[#18181B]">Qulay to'lov usullari</p>
                <p className="text-xs text-[#78716C] mt-0.5">Qabulda naqd yoki Uzcard / Humo</p>
              </div>
            </div>
            <div className="flex items-start gap-3">
              <Undo2 className="w-5 h-5 text-[#8C5A2B] shrink-0 mt-0.5" />
              <div>
                <p className="text-sm font-semibold text-[#18181B]">14 kunlik kafolat</p>
                <p className="text-xs text-[#78716C] mt-0.5">Muammosiz almashtirish va qaytarish</p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Section 2: 5 Main Categories */}
      <section className="max-w-[1360px] mx-auto px-4 sm:px-8 py-14 sm:py-16 border-b border-[#E5E2DA]">
        <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 mb-10">
          <div>
            <p className="text-xs font-medium text-[#78716C] mb-1.5">Do'kon yo'nalishlari</p>
            <h2 className="font-editorial text-3xl sm:text-4xl font-semibold text-[#18181B]">
              Asosiy bo'limlar
            </h2>
          </div>
          <button
            type="button"
            onClick={() => navigate('/katalog')}
            className="text-sm font-medium text-[#18181B] hover:text-[#8C5A2B] inline-flex items-center gap-1.5 whitespace-nowrap"
          >
            <span>Barcha bo'limlarni ko'rish</span>
            <ArrowRight className="w-4 h-4" />
          </button>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-5 gap-6">
          {CATEGORIES.map((cat) => {
            const count = PRODUCTS.filter((p) => p.category === cat.id).length;
            return (
              <button
                key={cat.id}
                type="button"
                onClick={() => navigate(`/katalog?category=${cat.id}`)}
                className="group text-left flex flex-col border border-[#E5E2DA] bg-[#FAF9F6] hover:border-[#18181B] transition-colors"
              >
                <div className="aspect-square w-full bg-[#F5F4F0] overflow-hidden border-b border-[#E5E2DA]">
                  <ProductImage
                    src={cat.coverImage}
                    alt={cat.name}
                    className="w-full h-full object-contain p-4 transition-transform duration-300 group-hover:scale-105"
                  />
                </div>
                <div className="p-4 flex-1 flex flex-col justify-between">
                  <div>
                    <h3 className="text-sm font-semibold text-[#18181B] group-hover:text-[#8C5A2B] transition-colors">
                      {cat.name}
                    </h3>
                    <p className="text-xs text-[#78716C] mt-1 line-clamp-2 leading-relaxed">
                      {cat.description}
                    </p>
                  </div>
                  <p className="text-xs font-medium text-[#57534E] pt-3 tabular-nums">
                    {count} ta mahsulot
                  </p>
                </div>
              </button>
            );
          })}
        </div>
      </section>

      {/* Section 3: Featured Product Grid (3 columns desktop) */}
      <section className="max-w-[1360px] mx-auto px-4 sm:px-8 py-14 sm:py-16 border-b border-[#E5E2DA]">
        <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6 mb-10">
          <div>
            <p className="text-xs font-medium text-[#78716C] mb-1.5">Xaridorlar tanlovi</p>
            <h2 className="font-editorial text-3xl sm:text-4xl font-semibold text-[#18181B]">
              Saralangan mahsulotlar
            </h2>
          </div>

          <div className="flex flex-wrap items-center gap-1 p-1 bg-[#F5F4F0] border border-[#E5E2DA]">
            <button
              type="button"
              onClick={() => setActiveTab('all')}
              className={`px-3.5 py-2 text-xs font-medium transition-colors whitespace-nowrap ${
                activeTab === 'all'
                  ? 'bg-[#18181B] text-[#FAF9F6]'
                  : 'text-[#57534E] hover:text-[#18181B]'
              }`}
            >
              Saralanganlar
            </button>
            {CATEGORIES.map((cat) => (
              <button
                key={cat.id}
                type="button"
                onClick={() => setActiveTab(cat.id)}
                className={`px-3.5 py-2 text-xs font-medium transition-colors whitespace-nowrap ${
                  activeTab === cat.id
                    ? 'bg-[#18181B] text-[#FAF9F6]'
                    : 'text-[#57534E] hover:text-[#18181B]'
                }`}
              >
                {cat.shortName}
              </button>
            ))}
          </div>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-x-8 gap-y-10">
          {showcasedProducts.map((product) => (
            <ProductCard key={product.id} product={product} />
          ))}
        </div>

        <div className="mt-12 text-center">
          <button
            type="button"
            onClick={() =>
              navigate(activeTab === 'all' ? '/katalog' : `/katalog?category=${activeTab}`)
            }
            className="px-8 py-3.5 border border-[#18181B] text-[#18181B] text-sm font-medium hover:bg-[#18181B] hover:text-[#FAF9F6] transition-colors inline-flex items-center gap-2"
          >
            <span>To'liq katalogga o'tish (100 ta mahsulot)</span>
            <ArrowRight className="w-4 h-4" />
          </button>
        </div>
      </section>

      {/* Section 4: Craftsmanship & Brand Philosophy */}
      <section className="max-w-[1360px] mx-auto px-4 sm:px-8 py-14 sm:py-20">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-center bg-[#F5F4F0] border border-[#E5E2DA] p-6 sm:p-10 lg:p-14">
          <div className="lg:col-span-6 space-y-5">
            <p className="text-xs font-semibold tracking-wider text-[#8C5A2B]">
              Sarbon Sifat Mezoni
            </p>
            <h2
              className="font-editorial text-3xl sm:text-4xl font-semibold text-[#18181B] leading-tight"
              style={{ textWrap: 'balance' }}
            >
              Kamroq, ammo uzoqroq xizmat qiladigan buyumlar
            </h2>
            <p className="text-[15px] text-[#57534E] leading-relaxed">
              Bizning katalog tasodifiy tovarlardan iborat emas. Har bir elektronika qurilmasi, charm sumka, sopol idish va jun kiyim materiallarning chidamliligi hamda estetik muvozanati bo'yicha sinovdan o'tgan.
            </p>
            <div className="grid grid-cols-3 gap-6 pt-4 border-t border-[#E5E2DA] tabular-nums">
              <div>
                <p className="font-editorial text-3xl font-semibold text-[#18181B]">100</p>
                <p className="text-xs text-[#78716C] mt-1">Noyob mahsulot</p>
              </div>
              <div>
                <p className="font-editorial text-3xl font-semibold text-[#18181B]">14 viloyat</p>
                <p className="text-xs text-[#78716C] mt-1">Yetkazib berish</p>
              </div>
              <div>
                <p className="font-editorial text-3xl font-semibold text-[#18181B]">12 oy</p>
                <p className="text-xs text-[#78716C] mt-1">Texnik kafolat</p>
              </div>
            </div>
            <div className="pt-2">
              <button
                type="button"
                onClick={() => navigate('/biz-haqimizda')}
                className="text-sm font-semibold text-[#18181B] border-b border-[#18181B] pb-0.5 hover:text-[#8C5A2B] hover:border-[#8C5A2B] transition-colors"
              >
                Tariximiz va shourum haqida batafsil
              </button>
            </div>
          </div>

          <div className="lg:col-span-6 grid grid-cols-2 gap-4">
            <div className="aspect-square bg-[#FAF9F6] border border-[#E5E2DA] p-3">
              <ProductImage
                src="/images/products/p042.jpg"
                alt="Travertin stol chirog'i"
                className="w-full h-full object-contain"
              />
            </div>
            <div className="aspect-square bg-[#FAF9F6] border border-[#E5E2DA] p-3">
              <ProductImage
                src="/images/products/p061.jpg"
                alt="Po'lat xronograf qo'l soati"
                className="w-full h-full object-contain"
              />
            </div>
            <div className="aspect-square bg-[#FAF9F6] border border-[#E5E2DA] p-3">
              <ProductImage
                src="/images/products/p023.jpg"
                alt="Tuyajun klassik paltosi"
                className="w-full h-full object-contain"
              />
            </div>
            <div className="aspect-square bg-[#FAF9F6] border border-[#E5E2DA] p-3">
              <ProductImage
                src="/images/products/p082.jpg"
                alt="Buxoro Qahrabosi selektiv atir"
                className="w-full h-full object-contain"
              />
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
