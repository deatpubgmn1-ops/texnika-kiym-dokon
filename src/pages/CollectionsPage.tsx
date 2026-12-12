import { COLLECTIONS } from '../data/categories';
import { getProductById } from '../data/products';
import { useRouter } from '../context/RouterContext';
import { ProductCard } from '../components/ProductCard';
import { ProductImage } from '../components/ProductImage';

export function CollectionsPage() {
  const { navigate } = useRouter();

  return (
    <div className="max-w-[1360px] mx-auto px-4 sm:px-8 py-10 sm:py-14">
      <div className="pb-10 border-b border-[#E5E2DA] max-w-2xl">
        <p className="text-xs font-medium text-[#8C5A2B] mb-2">Mavsumiy jamlanmalar</p>
        <h1 className="font-editorial text-4xl sm:text-5xl font-semibold text-[#18181B]">
          Saralangan to'plamlar
        </h1>
        <p className="text-sm sm:text-[15px] text-[#57534E] mt-3 leading-relaxed">
          Kundalik hayotning turli vaziyatlari — ish stoli tartibi, tonggi qahva marosimi, kuz-qish garderobi va sayohatlar uchun bir-birini to'ldiruvchi buyumlar jamlanmasi.
        </p>
      </div>

      <div className="divide-y divide-[#E5E2DA]">
        {COLLECTIONS.map((col, idx) => {
          const items = col.productIds
            .map((id) => getProductById(id))
            .filter((p): p is NonNullable<typeof p> => Boolean(p));

          return (
            <section key={col.id} className="py-14 space-y-10">
              <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
                <div className="lg:col-span-5 space-y-3">
                  <p className="text-xs font-medium text-[#78716C] tabular-nums">
                    0{idx + 1}. {col.subtitle}
                  </p>
                  <h2 className="font-editorial text-3xl sm:text-4xl font-semibold text-[#18181B]">
                    {col.title}
                  </h2>
                  <p className="text-sm text-[#57534E] leading-relaxed">{col.description}</p>
                  <div className="pt-2">
                    <button
                      type="button"
                      onClick={() => navigate('/katalog')}
                      className="text-xs font-semibold text-[#18181B] border-b border-[#18181B] pb-0.5 hover:text-[#8C5A2B] hover:border-[#8C5A2B]"
                    >
                      Katalogda ko'proq ko'rish
                    </button>
                  </div>
                </div>

                <div className="lg:col-span-7">
                  <div className="aspect-[16/9] bg-[#F5F4F0] border border-[#E5E2DA] flex items-center justify-center p-8 overflow-hidden">
                    <ProductImage
                      src={col.coverImage}
                      alt={col.title}
                      className="h-full w-auto max-h-64 object-contain"
                    />
                  </div>
                </div>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
                {items.slice(0, 4).map((product) => (
                  <ProductCard key={product.id} product={product} />
                ))}
              </div>
            </section>
          );
        })}
      </div>
    </div>
  );
}
