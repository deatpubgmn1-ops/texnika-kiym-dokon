import React, { useEffect, useMemo, useState } from 'react';
import { Check, Heart, Minus, Plus, ShieldCheck, ShoppingBag, Star, Truck } from 'lucide-react';
import { PRODUCTS, getProductBySlug } from '../data/products';
import { useRouter } from '../context/RouterContext';
import { useStore } from '../context/StoreContext';
import { formatPrice, formatShortDate } from '../utils/format';
import { ProductImage } from '../components/ProductImage';
import { ProductCard } from '../components/ProductCard';

export function ProductDetailPage({ slug }: { slug: string }) {
  const product = getProductBySlug(slug);
  const { navigate } = useRouter();
  const { addToCart, toggleWishlist, isWishlisted, reviews, addReview } = useStore();

  const [selectedVariant, setSelectedVariant] = useState(product?.variants[0] || 'Standart');
  const [quantity, setQuantity] = useState(1);

  const [revAuthor, setRevAuthor] = useState('');
  const [revCity, setRevCity] = useState('Toshkent');
  const [revRating, setRevRating] = useState(5);
  const [revComment, setRevComment] = useState('');

  useEffect(() => {
    if (product) {
      setSelectedVariant(product.variants[0] || 'Standart');
      setQuantity(1);
    }
  }, [product]);

  const productReviews = useMemo(() => {
    if (!product) return [];
    return reviews.filter((r) => r.productId === product.id);
  }, [reviews, product]);

  const relatedProducts = useMemo(() => {
    if (!product) return [];
    return PRODUCTS.filter((p) => p.category === product.category && p.id !== product.id).slice(0, 3);
  }, [product]);

  if (!product) {
    return (
      <div className="max-w-[1360px] mx-auto px-4 sm:px-8 py-24 text-center">
        <h1 className="font-editorial text-4xl font-semibold text-[#18181B] mb-3">
          Mahsulot topilmadi
        </h1>
        <p className="text-sm text-[#57534E] mb-8">
          Ushbu mahsulot sahifasi mavjud emas yoki katalogdan ko'chirilgan.
        </p>
        <button
          type="button"
          onClick={() => navigate('/katalog')}
          className="px-6 py-3 bg-[#18181B] text-[#FAF9F6] text-sm font-medium"
        >
          Katalogga qaytish
        </button>
      </div>
    );
  }

  const wished = isWishlisted(product.id);
  const discountPercent = product.compareAtPrice
    ? Math.round(((product.compareAtPrice - product.price) / product.compareAtPrice) * 100)
    : null;

  const handleBuyNow = () => {
    addToCart(product.id, selectedVariant, quantity, false);
    navigate('/rasmiylashtirish');
  };

  const handleReviewSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!revAuthor.trim() || !revComment.trim()) return;
    addReview({
      productId: product.id,
      author: revAuthor.trim(),
      city: revCity.trim() || 'Toshkent',
      rating: revRating,
      comment: revComment.trim(),
    });
    setRevAuthor('');
    setRevComment('');
    setRevRating(5);
  };

  return (
    <div className="max-w-[1360px] mx-auto px-4 sm:px-8 py-8 sm:py-12">
      {/* Breadcrumb */}
      <nav aria-label="Sahifa yo'li" className="text-xs text-[#78716C] mb-8 flex flex-wrap items-center gap-2">
        <button type="button" onClick={() => navigate('/')} className="hover:text-[#18181B]">
          Bosh sahifa
        </button>
        <span aria-hidden="true">/</span>
        <button
          type="button"
          onClick={() => navigate(`/katalog?category=${product.category}`)}
          className="hover:text-[#18181B]"
        >
          {product.categoryName}
        </button>
        <span aria-hidden="true">/</span>
        <span className="text-[#18181B] font-medium">{product.name}</span>
      </nav>

      {/* Main Split: Sticky Gallery Left + Contiguous Purchase Module Right */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-14 items-start pb-16 border-b border-[#E5E2DA]">
        {/* Left: Studio Product Showcase */}
        <div className="lg:col-span-7 lg:sticky lg:top-24">
          <div className="aspect-square w-full bg-[#F5F4F0] border border-[#E5E2DA] flex items-center justify-center p-6 sm:p-12">
            <ProductImage
              src={product.image}
              alt={product.name}
              className="w-full h-full object-contain"
            />
          </div>
        </div>

        {/* Right: Contiguous Purchase Module */}
        <div className="lg:col-span-5 space-y-6">
          <div className="space-y-3 pb-6 border-b border-[#E5E2DA]">
            <div className="flex flex-wrap items-center gap-2 text-xs text-[#78716C]">
              <span className="font-semibold text-[#8C5A2B]">{product.brand}</span>
              <span aria-hidden="true">·</span>
              <span>{product.subcategory}</span>
              <span aria-hidden="true">·</span>
              <span className="tabular-nums">Artikul: {product.sku}</span>
            </div>

            <h1 className="font-editorial text-3xl sm:text-4xl font-semibold text-[#18181B] leading-tight">
              {product.name}
            </h1>

            <div className="flex items-center gap-4 text-xs text-[#57534E] tabular-nums">
              <div className="flex items-center gap-1">
                <Star className="w-3.5 h-3.5 fill-[#8C5A2B] text-[#8C5A2B]" />
                <span className="font-semibold text-[#18181B]">{product.rating.toFixed(1)}</span>
                <span>({product.reviewCount + productReviews.length} ta baho)</span>
              </div>
              <span aria-hidden="true">·</span>
              <span className="text-[#18181B] font-medium inline-flex items-center gap-1">
                <Check className="w-3.5 h-3.5 text-[#8C5A2B]" />
                Omborda mavjud ({product.stockCount} dona)
              </span>
            </div>

            <div className="pt-2 flex items-baseline gap-3 tabular-nums">
              <span className="text-2xl sm:text-3xl font-semibold text-[#18181B]">
                {formatPrice(product.price)}
              </span>
              {product.compareAtPrice && (
                <>
                  <span className="text-base text-[#A8A29E] line-through">
                    {formatPrice(product.compareAtPrice)}
                  </span>
                  <span className="text-xs font-semibold text-[#8C5A2B]">
                    -{discountPercent}% chegirma
                  </span>
                </>
              )}
            </div>
          </div>

          <p className="text-sm sm:text-[15px] text-[#57534E] leading-relaxed">
            {product.description}
          </p>

          {/* Variant Selector */}
          <div className="space-y-2.5">
            <div className="flex items-center justify-between text-xs">
              <span className="font-semibold text-[#18181B]">{product.variantLabel}:</span>
              <span className="text-[#78716C]">{selectedVariant}</span>
            </div>
            <div className="flex flex-wrap gap-2">
              {product.variants.map((variant) => {
                const active = selectedVariant === variant;
                return (
                  <button
                    key={variant}
                    type="button"
                    onClick={() => setSelectedVariant(variant)}
                    className={`px-4 py-2.5 text-xs font-medium border transition-colors ${
                      active
                        ? 'bg-[#18181B] text-[#FAF9F6] border-[#18181B]'
                        : 'bg-white text-[#18181B] border-[#E5E2DA] hover:border-[#18181B]'
                    }`}
                  >
                    {variant}
                  </button>
                );
              })}
            </div>
          </div>

          {/* Quantity & Primary Actions */}
          <div className="space-y-3 pt-2">
            <div className="flex items-center gap-3">
              <div className="inline-flex items-center border border-[#E5E2DA] bg-white h-12">
                <button
                  type="button"
                  onClick={() => setQuantity((q) => Math.max(1, q - 1))}
                  aria-label="Sonini kamaytirish"
                  className="w-11 h-full flex items-center justify-center text-[#57534E] hover:text-[#18181B]"
                >
                  <Minus className="w-4 h-4" />
                </button>
                <span className="w-10 text-center text-sm font-semibold tabular-nums">
                  {quantity}
                </span>
                <button
                  type="button"
                  onClick={() => setQuantity((q) => Math.min(20, q + 1))}
                  aria-label="Sonini oshirish"
                  className="w-11 h-full flex items-center justify-center text-[#57534E] hover:text-[#18181B]"
                >
                  <Plus className="w-4 h-4" />
                </button>
              </div>

              <button
                type="button"
                onClick={() => addToCart(product.id, selectedVariant, quantity, true)}
                className="flex-1 h-12 px-6 bg-[#18181B] text-[#FAF9F6] text-sm font-medium inline-flex items-center justify-center gap-2 hover:bg-[#27272A] transition-colors whitespace-nowrap"
              >
                <ShoppingBag className="w-4 h-4" />
                <span>Savatga qo'shish</span>
              </button>

              <button
                type="button"
                onClick={() => toggleWishlist(product.id)}
                aria-label={wished ? 'Sevimlilardan olib tashlash' : 'Sevimlilarga qo\'shish'}
                className={`h-12 w-12 border flex items-center justify-center transition-colors shrink-0 ${
                  wished
                    ? 'border-[#8C5A2B] bg-[#F5F4F0] text-[#8C5A2B]'
                    : 'border-[#E5E2DA] bg-white text-[#57534E] hover:border-[#18181B]'
                }`}
              >
                <Heart className={`w-4 h-4 ${wished ? 'fill-[#8C5A2B]' : ''}`} />
              </button>
            </div>

            <button
              type="button"
              onClick={handleBuyNow}
              className="w-full h-12 border border-[#18181B] text-[#18181B] text-sm font-medium hover:bg-[#F5F4F0] transition-colors"
            >
              Hoziroq xarid qilish
            </button>
          </div>

          {/* Delivery & Warranty */}
          <div className="pt-4 border-t border-[#E5E2DA] space-y-2.5 text-xs text-[#57534E]">
            <div className="flex items-center gap-2.5">
              <Truck className="w-4 h-4 text-[#8C5A2B] shrink-0" />
              <span>Toshkent bo'ylab 24 soatda, viloyatlarga 2–3 ish kunida yetkaziladi</span>
            </div>
            <div className="flex items-center gap-2.5">
              <ShieldCheck className="w-4 h-4 text-[#8C5A2B] shrink-0" />
              <span>100% asl mahsulot kafolati va 14 kun ichida qaytarish imkoniyati</span>
            </div>
          </div>

          {/* Technical Specifications Table */}
          <div className="pt-4 border-t border-[#E5E2DA]">
            <h2 className="text-xs font-semibold tracking-wider text-[#78716C] mb-3">
              Texnik xususiyatlari
            </h2>
            <dl className="divide-y divide-[#E5E2DA] border-y border-[#E5E2DA]">
              {product.specs.map((spec) => (
                <div key={spec.label} className="py-2.5 flex items-center justify-between gap-4 text-xs">
                  <dt className="text-[#78716C]">{spec.label}</dt>
                  <dd className="text-[#18181B] font-medium text-right">{spec.value}</dd>
                </div>
              ))}
            </dl>
          </div>
        </div>
      </div>

      {/* Customer Reviews Section */}
      <section className="py-14 border-b border-[#E5E2DA]">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10">
          <div className="lg:col-span-5 space-y-4">
            <h2 className="font-editorial text-3xl font-semibold text-[#18181B]">
              Xaridorlar fikrlari
            </h2>
            <p className="text-sm text-[#57534E]">
              Ushbu mahsulotdan foydalangan xaridorlarning taassurotlari bilan tanishing yoki o'z fikringizni qoldiring.
            </p>

            <form onSubmit={handleReviewSubmit} className="pt-4 space-y-3 border-t border-[#E5E2DA]">
              <h3 className="text-sm font-semibold text-[#18181B]">Fikr qoldirish</h3>
              <div className="grid grid-cols-2 gap-3">
                <input
                  type="text"
                  required
                  value={revAuthor}
                  onChange={(e) => setRevAuthor(e.target.value)}
                  placeholder="Ismingiz"
                  className="px-3 py-2.5 bg-white border border-[#E5E2DA] text-xs focus:outline-none focus:border-[#18181B]"
                />
                <input
                  type="text"
                  value={revCity}
                  onChange={(e) => setRevCity(e.target.value)}
                  placeholder="Shahar (masalan, Toshkent)"
                  className="px-3 py-2.5 bg-white border border-[#E5E2DA] text-xs focus:outline-none focus:border-[#18181B]"
                />
              </div>
              <div className="flex items-center gap-2 text-xs text-[#57534E]">
                <span>Baho:</span>
                {[1, 2, 3, 4, 5].map((star) => (
                  <button
                    key={star}
                    type="button"
                    onClick={() => setRevRating(star)}
                    className="p-1"
                    aria-label={`${star} yulduz`}
                  >
                    <Star
                      className={`w-4 h-4 ${
                        star <= revRating
                          ? 'fill-[#8C5A2B] text-[#8C5A2B]'
                          : 'text-[#D6D3CD]'
                      }`}
                    />
                  </button>
                ))}
              </div>
              <textarea
                required
                rows={3}
                value={revComment}
                onChange={(e) => setRevComment(e.target.value)}
                placeholder="Mahsulot sifati va yetkazib berish haqida fikringiz..."
                className="w-full px-3 py-2.5 bg-white border border-[#E5E2DA] text-xs focus:outline-none focus:border-[#18181B]"
              />
              <button
                type="submit"
                className="px-5 py-2.5 bg-[#18181B] text-[#FAF9F6] text-xs font-medium hover:bg-[#27272A]"
              >
                Fikrni joylash
              </button>
            </form>
          </div>

          <div className="lg:col-span-7 space-y-4">
            {productReviews.length === 0 ? (
              <div className="p-8 bg-[#F5F4F0] border border-[#E5E2DA] text-sm text-[#57534E]">
                Hozircha bu mahsulot uchun yozma sharhlar yo'q. Birinchi bo'lib fikringizni qoldiring.
              </div>
            ) : (
              productReviews.map((rev) => (
                <article
                  key={rev.id}
                  className="p-6 bg-[#F5F4F0] border border-[#E5E2DA] space-y-2"
                >
                  <div className="flex items-center justify-between gap-4">
                    <div>
                      <p className="text-sm font-semibold text-[#18181B]">{rev.author}</p>
                      <p className="text-xs text-[#78716C]">
                        {rev.city} · {formatShortDate(rev.date)}
                      </p>
                    </div>
                    <div className="flex items-center gap-0.5">
                      {Array.from({ length: rev.rating }).map((_, idx) => (
                        <Star
                          key={idx}
                          className="w-3.5 h-3.5 fill-[#8C5A2B] text-[#8C5A2B]"
                        />
                      ))}
                    </div>
                  </div>
                  <p className="text-sm text-[#57534E] leading-relaxed">{rev.comment}</p>
                </article>
              ))
            )}
          </div>
        </div>
      </section>

      {/* Related Products */}
      <section className="pt-14 pb-6">
        <h2 className="font-editorial text-3xl font-semibold text-[#18181B] mb-8">
          O'xshash mahsulotlar
        </h2>
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-8">
          {relatedProducts.map((rel) => (
            <ProductCard key={rel.id} product={rel} />
          ))}
        </div>
      </section>
    </div>
  );
}
