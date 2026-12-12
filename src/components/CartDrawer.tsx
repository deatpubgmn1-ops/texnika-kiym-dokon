import { Minus, Plus, ShoppingBag, Trash2, X } from 'lucide-react';
import { FREE_DELIVERY_THRESHOLD, useStore } from '../context/StoreContext';
import { useRouter } from '../context/RouterContext';
import { getProductById } from '../data/products';
import { formatPrice } from '../utils/format';
import { ProductImage } from './ProductImage';

export function CartDrawer() {
  const {
    cart,
    isCartOpen,
    setIsCartOpen,
    updateCartQuantity,
    removeFromCart,
    cartSubtotal,
    cartCount,
  } = useStore();
  const { navigate } = useRouter();

  if (!isCartOpen) return null;

  const remainingForFree = Math.max(0, FREE_DELIVERY_THRESHOLD - cartSubtotal);
  const progressPct = Math.min(100, Math.round((cartSubtotal / FREE_DELIVERY_THRESHOLD) * 100));

  const goTo = (path: string) => {
    setIsCartOpen(false);
    navigate(path);
  };

  return (
    <div className="fixed inset-0 z-50 flex justify-end" role="dialog" aria-modal="true" aria-label="Savatcha">
      <div
        className="fixed inset-0 bg-[#18181B]/45 backdrop-blur-[1px] transition-opacity"
        onClick={() => setIsCartOpen(false)}
      />

      <aside className="relative z-10 w-full max-w-md bg-[#FAF9F6] h-full flex flex-col border-l border-[#E5E2DA]">
        <div className="px-6 py-5 border-b border-[#E5E2DA] flex items-center justify-between">
          <div>
            <h2 className="font-editorial text-2xl font-semibold text-[#18181B]">
              Savatcha
            </h2>
            <p className="text-xs text-[#78716C] tabular-nums">
              {cartCount} ta mahsulot tanlangan
            </p>
          </div>
          <button
            type="button"
            onClick={() => setIsCartOpen(false)}
            aria-label="Savatchani yopish"
            className="h-10 w-10 flex items-center justify-center text-[#57534E] hover:text-[#18181B] transition-colors"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {cart.length > 0 && (
          <div className="px-6 py-3.5 bg-[#F5F4F0] border-b border-[#E5E2DA]">
            <p className="text-xs text-[#57534E] mb-2 tabular-nums">
              {remainingForFree === 0
                ? "Siz uchun O'zbekiston bo'ylab bepul yetkazib berish faollashdi."
                : `Bepul yetkazib berish uchun yana ${formatPrice(remainingForFree)} qo'shing.`}
            </p>
            <div className="h-1.5 w-full bg-[#E5E2DA] overflow-hidden">
              <div
                className="h-full bg-[#8C5A2B] transition-all duration-300"
                style={{ width: `${progressPct}%` }}
              />
            </div>
          </div>
        )}

        <div className="flex-1 overflow-y-auto px-6 py-4 divide-y divide-[#E5E2DA]">
          {cart.length === 0 ? (
            <div className="h-full flex flex-col items-center justify-center text-center py-16">
              <ShoppingBag className="w-10 h-10 text-[#A8A29E] stroke-[1.25] mb-4" />
              <p className="text-base font-medium text-[#18181B] mb-1">
                Savatchangiz hozircha bo'sh
              </p>
              <p className="text-sm text-[#78716C] max-w-xs mb-6">
                Katalogdagi 100 ta saralangan mahsulot orasidan o'zingizga yoqqanini tanlang.
              </p>
              <button
                type="button"
                onClick={() => goTo('/katalog')}
                className="px-6 py-3 bg-[#18181B] text-[#FAF9F6] text-xs font-medium hover:bg-[#27272A] transition-colors"
              >
                Katalogni ko'rish
              </button>
            </div>
          ) : (
            cart.map((item) => {
              const product = getProductById(item.productId);
              if (!product) return null;
              return (
                <div key={`${item.productId}-${item.variant}`} className="py-4 flex gap-4">
                  <button
                    type="button"
                    onClick={() => goTo(`/mahsulot/${product.slug}`)}
                    className="w-20 h-20 bg-[#F5F4F0] border border-[#E5E2DA] shrink-0 overflow-hidden"
                  >
                    <ProductImage
                      src={product.image}
                      alt={product.name}
                      className="w-full h-full object-contain p-1.5"
                    />
                  </button>

                  <div className="flex-1 min-w-0 flex flex-col justify-between">
                    <div className="flex items-start justify-between gap-2">
                      <div>
                        <button
                          type="button"
                          onClick={() => goTo(`/mahsulot/${product.slug}`)}
                          className="text-sm font-medium text-[#18181B] text-left hover:text-[#8C5A2B] line-clamp-1"
                        >
                          {product.name}
                        </button>
                        <p className="text-xs text-[#78716C] mt-0.5">{item.variant}</p>
                      </div>
                      <button
                        type="button"
                        onClick={() => removeFromCart(item.productId, item.variant)}
                        aria-label="Mahsulotni o'chirish"
                        className="text-[#A8A29E] hover:text-[#18181B] p-1"
                      >
                        <Trash2 className="w-4 h-4" />
                      </button>
                    </div>

                    <div className="flex items-center justify-between pt-2">
                      <div className="inline-flex items-center border border-[#E5E2DA] bg-white">
                        <button
                          type="button"
                          onClick={() =>
                            updateCartQuantity(item.productId, item.variant, item.quantity - 1)
                          }
                          aria-label="Sonini kamaytirish"
                          className="w-8 h-8 flex items-center justify-center text-[#57534E] hover:text-[#18181B]"
                        >
                          <Minus className="w-3.5 h-3.5" />
                        </button>
                        <span className="w-8 text-center text-xs font-medium tabular-nums">
                          {item.quantity}
                        </span>
                        <button
                          type="button"
                          onClick={() =>
                            updateCartQuantity(item.productId, item.variant, item.quantity + 1)
                          }
                          aria-label="Sonini oshirish"
                          className="w-8 h-8 flex items-center justify-center text-[#57534E] hover:text-[#18181B]"
                        >
                          <Plus className="w-3.5 h-3.5" />
                        </button>
                      </div>

                      <span className="text-sm font-semibold text-[#18181B] tabular-nums">
                        {formatPrice(product.price * item.quantity)}
                      </span>
                    </div>
                  </div>
                </div>
              );
            })
          )}
        </div>

        {cart.length > 0 && (
          <div className="p-6 border-t border-[#E5E2DA] bg-[#F5F4F0] space-y-4">
            <div className="flex items-center justify-between text-sm">
              <span className="text-[#57534E]">Oraliq jami</span>
              <span className="text-base font-semibold text-[#18181B] tabular-nums">
                {formatPrice(cartSubtotal)}
              </span>
            </div>
            <div className="grid grid-cols-2 gap-3">
              <button
                type="button"
                onClick={() => goTo('/savatcha')}
                className="py-3 px-4 border border-[#18181B] text-[#18181B] text-xs font-medium hover:bg-[#EFECE6] transition-colors whitespace-nowrap"
              >
                Savatchani ochish
              </button>
              <button
                type="button"
                onClick={() => goTo('/rasmiylashtirish')}
                className="py-3 px-4 bg-[#18181B] text-[#FAF9F6] text-xs font-medium hover:bg-[#27272A] transition-colors whitespace-nowrap"
              >
                Rasmiylashtirish
              </button>
            </div>
          </div>
        )}
      </aside>
    </div>
  );
}
