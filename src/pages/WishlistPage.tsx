import { Heart, ShoppingBag, Trash2 } from 'lucide-react';
import { useStore } from '../context/StoreContext';
import { useRouter } from '../context/RouterContext';
import { getProductById } from '../data/products';
import { formatPrice } from '../utils/format';
import { ProductImage } from '../components/ProductImage';

export function WishlistPage() {
  const { wishlist, toggleWishlist, addToCart } = useStore();
  const { navigate } = useRouter();

  const items = wishlist
    .map((id) => getProductById(id))
    .filter((p): p is NonNullable<typeof p> => Boolean(p));

  const handleAddAll = () => {
    items.forEach((item) => addToCart(item.id, item.variants[0], 1, false));
    navigate('/savatcha');
  };

  return (
    <div className="max-w-[1360px] mx-auto px-4 sm:px-8 py-10 sm:py-14">
      <div className="pb-8 border-b border-[#E5E2DA] flex flex-col sm:flex-row sm:items-end justify-between gap-4">
        <div>
          <p className="text-xs text-[#78716C] mb-1.5">Bosh sahifa / Sevimlilar</p>
          <h1 className="font-editorial text-4xl sm:text-5xl font-semibold text-[#18181B]">
            Sevimli mahsulotlar
          </h1>
        </div>

        {items.length > 0 && (
          <button
            type="button"
            onClick={handleAddAll}
            className="px-6 py-3 bg-[#18181B] text-[#FAF9F6] text-xs font-medium hover:bg-[#27272A] transition-colors whitespace-nowrap"
          >
            Barchasini savatga qo'shish ({items.length})
          </button>
        )}
      </div>

      {items.length === 0 ? (
        <div className="py-24 text-center border border-[#E5E2DA] bg-[#F5F4F0] mt-8 px-6">
          <Heart className="w-10 h-10 text-[#A8A29E] stroke-[1.25] mx-auto mb-4" />
          <h2 className="font-editorial text-2xl font-semibold text-[#18181B] mb-2">
            Sevimlilar ro'yxati bo'sh
          </h2>
          <p className="text-sm text-[#57534E] max-w-md mx-auto mb-6">
            Yoqtirgan mahsulotlaringizni keyinroq ko'rish yoki solishtirish uchun yurakcha tugmasini bosing.
          </p>
          <button
            type="button"
            onClick={() => navigate('/katalog')}
            className="px-6 py-3 bg-[#18181B] text-[#FAF9F6] text-xs font-medium hover:bg-[#27272A]"
          >
            Katalogni ko'rish
          </button>
        </div>
      ) : (
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6 mt-8">
          {items.map((product) => (
            <div key={product.id} className="border border-[#E5E2DA] bg-[#FAF9F6] flex flex-col">
              <button
                type="button"
                onClick={() => navigate(`/mahsulot/${product.slug}`)}
                className="aspect-square bg-[#F5F4F0] border-b border-[#E5E2DA] p-4 block w-full"
              >
                <ProductImage
                  src={product.image}
                  alt={product.name}
                  className="w-full h-full object-contain"
                />
              </button>
              <div className="p-4 flex-1 flex flex-col justify-between gap-4">
                <div>
                  <p className="text-xs text-[#78716C]">{product.brand}</p>
                  <button
                    type="button"
                    onClick={() => navigate(`/mahsulot/${product.slug}`)}
                    className="text-sm font-semibold text-[#18181B] text-left hover:text-[#8C5A2B] mt-0.5 line-clamp-1"
                  >
                    {product.name}
                  </button>
                  <p className="text-sm font-semibold text-[#18181B] tabular-nums mt-1.5">
                    {formatPrice(product.price)}
                  </p>
                </div>

                <div className="flex items-center gap-2">
                  <button
                    type="button"
                    onClick={() => addToCart(product.id, product.variants[0], 1, true)}
                    className="flex-1 py-2.5 px-3 bg-[#18181B] text-[#FAF9F6] text-xs font-medium inline-flex items-center justify-center gap-1.5 hover:bg-[#27272A]"
                  >
                    <ShoppingBag className="w-3.5 h-3.5" />
                    <span>Savatga</span>
                  </button>
                  <button
                    type="button"
                    onClick={() => toggleWishlist(product.id)}
                    aria-label="Ro'yxatdan o'chirish"
                    className="h-9 w-9 border border-[#E5E2DA] flex items-center justify-center text-[#57534E] hover:border-[#18181B] hover:text-[#18181B]"
                  >
                    <Trash2 className="w-4 h-4" />
                  </button>
                </div>
              </div>
            </div>
          ))}
        </div>
      )}
    </div>
  );
}
