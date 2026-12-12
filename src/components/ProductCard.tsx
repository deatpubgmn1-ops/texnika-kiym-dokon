import React from 'react';
import { Heart, ShoppingBag } from 'lucide-react';
import { Product } from '../types/store';
import { formatPrice } from '../utils/format';
import { useStore } from '../context/StoreContext';
import { useRouter } from '../context/RouterContext';
import { ProductImage } from './ProductImage';

interface ProductCardProps {
  product: Product;
}

export function ProductCard({ product }: ProductCardProps) {
  const { addToCart, toggleWishlist, isWishlisted } = useStore();
  const { navigate } = useRouter();
  const wished = isWishlisted(product.id);

  const handleOpen = () => {
    navigate(`/mahsulot/${product.slug}`);
  };

  const handleWishlist = (e: React.MouseEvent) => {
    e.stopPropagation();
    toggleWishlist(product.id);
  };

  const handleQuickAdd = (e: React.MouseEvent) => {
    e.stopPropagation();
    addToCart(product.id, product.variants[0], 1, true);
  };

  const discountPercent = product.compareAtPrice
    ? Math.round(((product.compareAtPrice - product.price) / product.compareAtPrice) * 100)
    : null;

  return (
    <article
      onClick={handleOpen}
      className="group cursor-pointer flex flex-col transition-transform duration-200 hover:-translate-y-0.5"
    >
      <div className="relative aspect-square w-full overflow-hidden bg-[#F5F4F0] border border-[#E7E4DC]">
        <ProductImage
          src={product.image}
          alt={product.name}
          className="h-full w-full object-contain p-3 transition-transform duration-300 ease-out group-hover:scale-[1.03]"
        />

        {(discountPercent || product.isNew) && (
          <div className="absolute top-3 left-3 text-[11px] font-medium tracking-wide text-[#57534E]">
            {discountPercent ? `-${discountPercent}%` : 'Yangi'}
          </div>
        )}

        <button
          type="button"
          onClick={handleWishlist}
          aria-label={wished ? 'Sevimlilardan olib tashlash' : 'Sevimlilarga qo\'shish'}
          className="absolute top-2.5 right-2.5 h-10 w-10 flex items-center justify-center bg-[#FAF9F6]/90 text-[#18181B] border border-[#E5E2DA] transition-colors hover:border-[#18181B] focus-visible:outline-2 focus-visible:outline-[#8C5A2B]"
        >
          <Heart
            className={`w-4 h-4 transition-colors ${
              wished ? 'fill-[#8C5A2B] text-[#8C5A2B]' : 'text-[#57534E]'
            }`}
          />
        </button>

        <div className="absolute inset-x-3 bottom-3 opacity-0 translate-y-1 transition-all duration-200 group-hover:opacity-100 group-hover:translate-y-0 focus-within:opacity-100 focus-within:translate-y-0">
          <button
            type="button"
            onClick={handleQuickAdd}
            className="w-full py-2.5 px-4 bg-[#18181B] text-[#FAF9F6] text-xs font-medium flex items-center justify-center gap-2 hover:bg-[#27272A] transition-colors whitespace-nowrap"
          >
            <ShoppingBag className="w-3.5 h-3.5" />
            <span>Savatga qo'shish</span>
          </button>
        </div>
      </div>

      <div className="pt-3.5 flex flex-col gap-1">
        <div className="flex items-center gap-1.5 text-[12px] text-[#78716C] truncate">
          <span>{product.categoryName}</span>
          <span aria-hidden="true">·</span>
          <span>{product.brand}</span>
        </div>

        <h3 className="text-[15px] font-semibold text-[#18181B] leading-snug line-clamp-1 group-hover:text-[#8C5A2B] transition-colors">
          {product.name}
        </h3>

        <div className="flex items-baseline gap-2.5 pt-0.5 tabular-nums">
          <span className="text-[15px] font-medium text-[#18181B]">
            {formatPrice(product.price)}
          </span>
          {product.compareAtPrice && (
            <span className="text-[13px] text-[#A8A29E] line-through">
              {formatPrice(product.compareAtPrice)}
            </span>
          )}
        </div>
      </div>
    </article>
  );
}
