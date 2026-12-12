import React, { useState } from 'react';
import { ArrowRight, Minus, Plus, ShoppingBag, Tag, Trash2 } from 'lucide-react';
import { FREE_DELIVERY_THRESHOLD, useStore } from '../context/StoreContext';
import { useRouter } from '../context/RouterContext';
import { getProductById } from '../data/products';
import { formatPrice } from '../utils/format';
import { ProductImage } from '../components/ProductImage';

export function CartPage() {
  const {
    cart,
    updateCartQuantity,
    removeFromCart,
    cartSubtotal,
    discountAmount,
    deliveryFee,
    cartTotal,
    promoCode,
    setPromoCode,
    showToast,
  } = useStore();
  const { navigate } = useRouter();
  const [promoInput, setPromoInput] = useState(promoCode);

  const handleApplyPromo = (e: React.FormEvent) => {
    e.preventDefault();
    const cleaned = promoInput.trim().toUpperCase();
    setPromoCode(cleaned);
    if (cleaned === 'SARBON10' || cleaned === 'YANGI5') {
      showToast(`${cleaned} promokodi muvaffaqiyatli qo'llandi!`);
    } else if (cleaned === '') {
      showToast('Promokod olib tashlandi');
    } else {
      showToast("Noto'g'ri promokod. Masalan: SARBON10");
    }
  };

  return (
    <div className="max-w-[1360px] mx-auto px-4 sm:px-8 py-10 sm:py-14">
      <div className="pb-8 border-b border-[#E5E2DA]">
        <p className="text-xs text-[#78716C] mb-1.5">Bosh sahifa / Savatcha</p>
        <h1 className="font-editorial text-4xl sm:text-5xl font-semibold text-[#18181B]">
          Savatcha
        </h1>
      </div>

      {cart.length === 0 ? (
        <div className="py-24 text-center border border-[#E5E2DA] bg-[#F5F4F0] mt-8 px-6">
          <ShoppingBag className="w-10 h-10 text-[#A8A29E] stroke-[1.25] mx-auto mb-4" />
          <h2 className="font-editorial text-2xl font-semibold text-[#18181B] mb-2">
            Savatchangiz bo'sh
          </h2>
          <p className="text-sm text-[#57534E] max-w-md mx-auto mb-6">
            Xaridni boshlash uchun katalogimizdagi mahsulotlarni ko'rib chiqing.
          </p>
          <button
            type="button"
            onClick={() => navigate('/katalog')}
            className="px-6 py-3 bg-[#18181B] text-[#FAF9F6] text-xs font-medium hover:bg-[#27272A]"
          >
            Katalogga o'tish
          </button>
        </div>
      ) : (
        <div className="pt-8 grid grid-cols-1 lg:grid-cols-12 gap-10 items-start">
          {/* Item List */}
          <div className="lg:col-span-8 divide-y divide-[#E5E2DA] border-t border-b border-[#E5E2DA]">
            {cart.map((item) => {
              const product = getProductById(item.productId);
              if (!product) return null;
              return (
                <div
                  key={`${item.productId}-${item.variant}`}
                  className="py-6 flex flex-col sm:flex-row sm:items-center gap-6"
                >
                  <button
                    type="button"
                    onClick={() => navigate(`/mahsulot/${product.slug}`)}
                    className="w-24 h-24 sm:w-28 sm:h-28 bg-[#F5F4F0] border border-[#E5E2DA] shrink-0 p-2"
                  >
                    <ProductImage
                      src={product.image}
                      alt={product.name}
                      className="w-full h-full object-contain"
                    />
                  </button>

                  <div className="flex-1 min-w-0 space-y-1">
                    <p className="text-xs text-[#78716C]">
                      {product.brand} · {product.categoryName}
                    </p>
                    <button
                      type="button"
                      onClick={() => navigate(`/mahsulot/${product.slug}`)}
                      className="text-base font-semibold text-[#18181B] hover:text-[#8C5A2B] text-left"
                    >
                      {product.name}
                    </button>
                    <p className="text-xs text-[#57534E]">
                      Tanlov: {item.variant} · Narxi: {formatPrice(product.price)}
                    </p>
                  </div>

                  <div className="flex items-center justify-between sm:justify-end gap-6">
                    <div className="inline-flex items-center border border-[#E5E2DA] bg-white">
                      <button
                        type="button"
                        onClick={() =>
                          updateCartQuantity(item.productId, item.variant, item.quantity - 1)
                        }
                        aria-label="Kamaytirish"
                        className="w-9 h-9 flex items-center justify-center text-[#57534E] hover:text-[#18181B]"
                      >
                        <Minus className="w-3.5 h-3.5" />
                      </button>
                      <span className="w-9 text-center text-xs font-semibold tabular-nums">
                        {item.quantity}
                      </span>
                      <button
                        type="button"
                        onClick={() =>
                          updateCartQuantity(item.productId, item.variant, item.quantity + 1)
                        }
                        aria-label="Oshirish"
                        className="w-9 h-9 flex items-center justify-center text-[#57534E] hover:text-[#18181B]"
                      >
                        <Plus className="w-3.5 h-3.5" />
                      </button>
                    </div>

                    <div className="text-right min-w-[130px] tabular-nums">
                      <p className="text-sm font-semibold text-[#18181B]">
                        {formatPrice(product.price * item.quantity)}
                      </p>
                    </div>

                    <button
                      type="button"
                      onClick={() => removeFromCart(item.productId, item.variant)}
                      aria-label="O'chirish"
                      className="text-[#A8A29E] hover:text-[#18181B] p-1"
                    >
                      <Trash2 className="w-4 h-4" />
                    </button>
                  </div>
                </div>
              );
            })}
          </div>

          {/* Order Summary */}
          <aside className="lg:col-span-4 bg-[#F5F4F0] border border-[#E5E2DA] p-6 space-y-6">
            <h2 className="font-editorial text-2xl font-semibold text-[#18181B]">
              Buyurtma xulosasi
            </h2>

            <form onSubmit={handleApplyPromo} className="space-y-2">
              <label className="text-xs font-medium text-[#57534E] block">
                Promokod (masalan: SARBON10)
              </label>
              <div className="flex gap-2">
                <div className="relative flex-1">
                  <Tag className="w-3.5 h-3.5 text-[#78716C] absolute left-3 top-1/2 -translate-y-1/2" />
                  <input
                    type="text"
                    value={promoInput}
                    onChange={(e) => setPromoInput(e.target.value)}
                    placeholder="SARBON10"
                    className="w-full pl-8 pr-3 py-2.5 bg-white border border-[#E5E2DA] text-xs uppercase focus:outline-none focus:border-[#18181B]"
                  />
                </div>
                <button
                  type="submit"
                  className="px-4 py-2.5 border border-[#18181B] text-xs font-medium text-[#18181B] hover:bg-[#18181B] hover:text-[#FAF9F6] transition-colors"
                >
                  Qo'llash
                </button>
              </div>
            </form>

            <dl className="space-y-3 text-sm pt-2 border-t border-[#E5E2DA] tabular-nums">
              <div className="flex justify-between">
                <dt className="text-[#57534E]">Mahsulotlar qiymati</dt>
                <dd className="font-medium text-[#18181B]">{formatPrice(cartSubtotal)}</dd>
              </div>
              {discountAmount > 0 && (
                <div className="flex justify-between text-[#8C5A2B]">
                  <dt>Promokod chegirmasi ({promoCode})</dt>
                  <dd className="font-medium">-{formatPrice(discountAmount)}</dd>
                </div>
              )}
              <div className="flex justify-between">
                <dt className="text-[#57534E]">Yetkazib berish</dt>
                <dd className="font-medium text-[#18181B]">
                  {deliveryFee === 0 ? 'Bepul' : formatPrice(deliveryFee)}
                </dd>
              </div>
              {cartSubtotal < FREE_DELIVERY_THRESHOLD && (
                <p className="text-xs text-[#78716C]">
                  {formatPrice(FREE_DELIVERY_THRESHOLD)} dan yuqori buyurtmalarga yetkazib berish bepul.
                </p>
              )}
              <div className="flex justify-between pt-3 border-t border-[#E5E2DA] text-base font-semibold text-[#18181B]">
                <dt>Jami to'lov</dt>
                <dd>{formatPrice(cartTotal)}</dd>
              </div>
            </dl>

            <button
              type="button"
              onClick={() => navigate('/rasmiylashtirish')}
              className="w-full py-3.5 px-6 bg-[#18181B] text-[#FAF9F6] text-sm font-medium inline-flex items-center justify-center gap-2 hover:bg-[#27272A] transition-colors"
            >
              <span>Rasmiylashtirishga o'tish</span>
              <ArrowRight className="w-4 h-4" />
            </button>
          </aside>
        </div>
      )}
    </div>
  );
}
