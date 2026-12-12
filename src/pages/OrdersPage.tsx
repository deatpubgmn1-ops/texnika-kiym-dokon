import { PackageCheck } from 'lucide-react';
import { useStore } from '../context/StoreContext';
import { useRouter } from '../context/RouterContext';
import { formatPrice, formatShortDate } from '../utils/format';
import { ProductImage } from '../components/ProductImage';

const STAGES = ['Tasdiqlandi', 'Tayyorlanmoqda', "Yo'lda", 'Yetkazildi'] as const;

export function OrdersPage() {
  const { orders } = useStore();
  const { navigate } = useRouter();

  return (
    <div className="max-w-[1360px] mx-auto px-4 sm:px-8 py-10 sm:py-14">
      <div className="pb-8 border-b border-[#E5E2DA]">
        <p className="text-xs text-[#78716C] mb-1.5">Bosh sahifa / Buyurtmalar</p>
        <h1 className="font-editorial text-4xl sm:text-5xl font-semibold text-[#18181B]">
          Buyurtmalar tarixi
        </h1>
      </div>

      {orders.length === 0 ? (
        <div className="py-24 text-center border border-[#E5E2DA] bg-[#F5F4F0] mt-8 px-6">
          <PackageCheck className="w-10 h-10 text-[#A8A29E] stroke-[1.25] mx-auto mb-4" />
          <h2 className="font-editorial text-2xl font-semibold text-[#18181B] mb-2">
            Hozircha buyurtmalar mavjud emas
          </h2>
          <p className="text-sm text-[#57534E] max-w-md mx-auto mb-6">
            Birinchi buyurtmangizni rasmiylashtirganingizdan so'ng uning cheki va yetkazib berish holati shu yerda ko'rinadi.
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
        <div className="space-y-8 mt-8">
          {orders.map((order) => {
            const activeIdx = Math.max(0, STAGES.indexOf(order.status));
            return (
              <article
                key={order.id}
                className="border border-[#E5E2DA] bg-[#FAF9F6] p-6 sm:p-8 space-y-6"
              >
                <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 pb-5 border-b border-[#E5E2DA]">
                  <div>
                    <p className="text-xs text-[#78716C] tabular-nums">
                      {formatShortDate(order.createdAt)} · {order.customerName}
                    </p>
                    <h2 className="font-editorial text-2xl font-semibold text-[#18181B] tabular-nums mt-0.5">
                      Buyurtma #{order.id}
                    </h2>
                  </div>
                  <div className="text-left sm:text-right tabular-nums">
                    <p className="text-xs font-semibold text-[#8C5A2B]">
                      Holat: {order.status}
                    </p>
                    <p className="text-lg font-semibold text-[#18181B]">
                      {formatPrice(order.total)}
                    </p>
                  </div>
                </div>

                {/* Progress Timeline */}
                <div className="grid grid-cols-2 sm:grid-cols-4 gap-3">
                  {STAGES.map((stage, idx) => {
                    const done = idx <= activeIdx;
                    return (
                      <div
                        key={stage}
                        className={`py-2.5 px-3 border text-xs font-medium ${
                          done
                            ? 'border-[#18181B] bg-[#F5F4F0] text-[#18181B]'
                            : 'border-[#E5E2DA] text-[#A8A29E]'
                        }`}
                      >
                        <span className="tabular-nums mr-1.5">0{idx + 1}.</span>
                        <span>{stage}</span>
                      </div>
                    );
                  })}
                </div>

                {/* Items */}
                <div className="divide-y divide-[#E5E2DA] border-t border-b border-[#E5E2DA]">
                  {order.items.map((item, idx) => (
                    <div key={`${item.productId}-${idx}`} className="py-3 flex items-center gap-4">
                      <div className="w-14 h-14 bg-[#F5F4F0] border border-[#E5E2DA] p-1 shrink-0">
                        <ProductImage
                          src={item.image}
                          alt={item.name}
                          className="w-full h-full object-contain"
                        />
                      </div>
                      <div className="flex-1 min-w-0">
                        <p className="text-sm font-medium text-[#18181B] truncate">{item.name}</p>
                        <p className="text-xs text-[#78716C] tabular-nums">
                          {item.variant} · {item.quantity} dona
                        </p>
                      </div>
                      <span className="text-sm font-semibold text-[#18181B] tabular-nums shrink-0">
                        {formatPrice(item.price * item.quantity)}
                      </span>
                    </div>
                  ))}
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 text-xs text-[#57534E]">
                  <div>
                    <span className="text-[#78716C]">Manzil: </span>
                    <span className="text-[#18181B] font-medium">
                      {order.region}, {order.address}
                    </span>
                  </div>
                  <div className="sm:text-right">
                    <span className="text-[#78716C]">To'lov: </span>
                    <span className="text-[#18181B] font-medium">
                      {order.paymentMethod === 'cod'
                        ? 'Qabul qilganda naqd/terminal'
                        : 'Uzcard / Humo / Visa'}
                    </span>
                  </div>
                </div>
              </article>
            );
          })}
        </div>
      )}
    </div>
  );
}
