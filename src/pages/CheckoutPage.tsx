import React, { useState } from 'react';
import { CheckCircle2, CreditCard, MapPin, Truck } from 'lucide-react';
import { FREE_DELIVERY_THRESHOLD, STANDARD_DELIVERY_FEE, useStore } from '../context/StoreContext';
import { useRouter } from '../context/RouterContext';
import { getProductById } from '../data/products';
import { formatPrice } from '../utils/format';
import { DeliveryMethod, Order, PaymentMethod } from '../types/store';
import { ProductImage } from '../components/ProductImage';

const UZBEK_REGIONS = [
  'Toshkent shahri',
  'Toshkent viloyati',
  'Samarqand viloyati',
  'Buxoro viloyati',
  "Farg'ona viloyati",
  'Andijon viloyati',
  'Namangan viloyati',
  'Xorazm viloyati',
  'Qashqadaryo viloyati',
  'Surxondaryo viloyati',
  'Navoiy viloyati',
  'Jizzax viloyati',
  'Sirdaryo viloyati',
  "Qoraqalpog'iston Respublikasi",
];

export function CheckoutPage() {
  const { cart, cartSubtotal, discountAmount, placeOrder } = useStore();
  const { navigate } = useRouter();

  const [customerName, setCustomerName] = useState('');
  const [phone, setPhone] = useState('+998 ');
  const [region, setRegion] = useState('Toshkent shahri');
  const [address, setAddress] = useState('');
  const [deliveryMethod, setDeliveryMethod] = useState<DeliveryMethod>('courier');
  const [paymentMethod, setPaymentMethod] = useState<PaymentMethod>('cod');
  const [note, setNote] = useState('');
  const [errorMsg, setErrorMsg] = useState('');
  const [confirmedOrder, setConfirmedOrder] = useState<Order | null>(null);

  const discountedSubtotal = Math.max(0, cartSubtotal - discountAmount);
  const effectiveDeliveryFee =
    deliveryMethod === 'pickup' || discountedSubtotal >= FREE_DELIVERY_THRESHOLD
      ? 0
      : STANDARD_DELIVERY_FEE;
  const finalTotal = discountedSubtotal + effectiveDeliveryFee;

  if (confirmedOrder) {
    return (
      <div className="max-w-[780px] mx-auto px-4 sm:px-8 py-16">
        <div className="border border-[#E5E2DA] bg-[#F5F4F0] p-8 sm:p-12 space-y-6">
          <div className="flex items-center gap-3 text-[#8C5A2B]">
            <CheckCircle2 className="w-7 h-7" />
            <span className="text-xs font-semibold tracking-wider">Buyurtma tasdiqlandi</span>
          </div>

          <h1 className="font-editorial text-3xl sm:text-4xl font-semibold text-[#18181B]">
            Rahmat, {confirmedOrder.customerName}! Buyurtma #{confirmedOrder.id} qabul qilindi.
          </h1>

          <p className="text-sm text-[#57534E] leading-relaxed">
            Operatorimiz tez orada{' '}
            <span className="font-semibold text-[#18181B] tabular-nums">{confirmedOrder.phone}</span>{' '}
            raqamiga qo'ng'iroq qilib yetkazib berish vaqtini tasdiqlaydi.
          </p>

          <div className="border-t border-b border-[#E5E2DA] py-5 space-y-3 text-sm tabular-nums">
            <div className="flex justify-between">
              <span className="text-[#78716C]">Yetkazib berish manzili</span>
              <span className="font-medium text-[#18181B] text-right">
                {confirmedOrder.region}, {confirmedOrder.address}
              </span>
            </div>
            <div className="flex justify-between">
              <span className="text-[#78716C]">To'lov usuli</span>
              <span className="font-medium text-[#18181B]">
                {confirmedOrder.paymentMethod === 'cod'
                  ? 'Qabul qilganda naqd pul'
                  : 'Karta orqali onlayn (Uzcard / Humo)'}
              </span>
            </div>
            <div className="flex justify-between">
              <span className="text-[#78716C]">Jami to'lov summasi</span>
              <span className="font-semibold text-[#18181B]">{formatPrice(confirmedOrder.total)}</span>
            </div>
          </div>

          <div className="flex flex-wrap gap-3 pt-2">
            <button
              type="button"
              onClick={() => navigate('/buyurtmalar')}
              className="px-6 py-3 bg-[#18181B] text-[#FAF9F6] text-xs font-medium hover:bg-[#27272A]"
            >
              Buyurtma holatini kuzatish
            </button>
            <button
              type="button"
              onClick={() => navigate('/katalog')}
              className="px-6 py-3 border border-[#18181B] text-[#18181B] text-xs font-medium hover:bg-[#EFECE6]"
            >
              Xaridni davom ettirish
            </button>
          </div>
        </div>
      </div>
    );
  }

  if (cart.length === 0) {
    return (
      <div className="max-w-[780px] mx-auto px-4 sm:px-8 py-20 text-center">
        <h1 className="font-editorial text-3xl font-semibold text-[#18181B] mb-2">
          Rasmiylashtirish uchun savatchangizda mahsulot yo'q
        </h1>
        <p className="text-sm text-[#57534E] mb-6">
          Avval katalogdan kerakli mahsulotlarni savatchaga qo'shing.
        </p>
        <button
          type="button"
          onClick={() => navigate('/katalog')}
          className="px-6 py-3 bg-[#18181B] text-[#FAF9F6] text-xs font-medium"
        >
          Katalogga o'tish
        </button>
      </div>
    );
  }

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setErrorMsg('');

    if (customerName.trim().length < 2) {
      setErrorMsg("Iltimos, to'liq ism va familiyangizni kiriting.");
      return;
    }
    const digits = phone.replace(/\D/g, '');
    if (digits.length < 9) {
      setErrorMsg("Iltimos, amaldagi telefon raqamingizni kiriting.");
      return;
    }
    if (deliveryMethod === 'courier' && address.trim().length < 5) {
      setErrorMsg("Iltimos, ko'cha va uy manzilingizni to'liq kiriting.");
      return;
    }

    const order = placeOrder({
      customerName: customerName.trim(),
      phone: phone.trim(),
      region,
      address:
        deliveryMethod === 'pickup'
          ? "Toshkent shourumi (Amir Temur shoh ko'chasi, 42)"
          : address.trim(),
      deliveryMethod,
      paymentMethod,
      note: note.trim() || undefined,
    });
    setConfirmedOrder(order);
  };

  return (
    <div className="max-w-[1360px] mx-auto px-4 sm:px-8 py-10 sm:py-14">
      <div className="pb-8 border-b border-[#E5E2DA]">
        <p className="text-xs text-[#78716C] mb-1.5">Bosh sahifa / Savatcha / Rasmiylashtirish</p>
        <h1 className="font-editorial text-4xl sm:text-5xl font-semibold text-[#18181B]">
          Buyurtmani rasmiylashtirish
        </h1>
      </div>

      <form onSubmit={handleSubmit} className="pt-8 grid grid-cols-1 lg:grid-cols-12 gap-10 items-start">
        <div className="lg:col-span-7 space-y-8">
          {errorMsg && (
            <div className="p-4 border border-[#991B1B]/30 bg-[#FEF2F2] text-xs font-medium text-[#991B1B]">
              {errorMsg}
            </div>
          )}

          {/* 1. Customer Information */}
          <section className="space-y-4">
            <h2 className="font-editorial text-2xl font-semibold text-[#18181B]">
              1. Xaridor ma'lumotlari
            </h2>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <div>
                <label className="block text-xs font-medium text-[#57534E] mb-1.5">
                  Ism va familiya *
                </label>
                <input
                  type="text"
                  required
                  value={customerName}
                  onChange={(e) => setCustomerName(e.target.value)}
                  placeholder="Masalan: Jasur Toshmatov"
                  className="w-full px-3.5 py-3 bg-white border border-[#E5E2DA] text-sm focus:outline-none focus:border-[#18181B]"
                />
              </div>
              <div>
                <label className="block text-xs font-medium text-[#57534E] mb-1.5">
                  Telefon raqami *
                </label>
                <input
                  type="tel"
                  required
                  value={phone}
                  onChange={(e) => setPhone(e.target.value)}
                  placeholder="+998 90 123 45 67"
                  className="w-full px-3.5 py-3 bg-white border border-[#E5E2DA] text-sm tabular-nums focus:outline-none focus:border-[#18181B]"
                />
              </div>
            </div>
          </section>

          {/* 2. Delivery Method */}
          <section className="space-y-4 pt-6 border-t border-[#E5E2DA]">
            <h2 className="font-editorial text-2xl font-semibold text-[#18181B]">
              2. Yetkazib berish usuli
            </h2>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
              <button
                type="button"
                onClick={() => setDeliveryMethod('courier')}
                className={`p-4 border text-left transition-colors ${
                  deliveryMethod === 'courier'
                    ? 'border-[#18181B] bg-[#F5F4F0]'
                    : 'border-[#E5E2DA] bg-white hover:border-[#A8A29E]'
                }`}
              >
                <div className="flex items-center gap-2 text-sm font-semibold text-[#18181B]">
                  <Truck className="w-4 h-4 text-[#8C5A2B]" />
                  <span>Kuryer orqali yetkazish</span>
                </div>
                <p className="text-xs text-[#78716C] mt-1">
                  Toshkent 24 soat, viloyatlar 2–3 kun
                </p>
              </button>

              <button
                type="button"
                onClick={() => setDeliveryMethod('pickup')}
                className={`p-4 border text-left transition-colors ${
                  deliveryMethod === 'pickup'
                    ? 'border-[#18181B] bg-[#F5F4F0]'
                    : 'border-[#E5E2DA] bg-white hover:border-[#A8A29E]'
                }`}
              >
                <div className="flex items-center gap-2 text-sm font-semibold text-[#18181B]">
                  <MapPin className="w-4 h-4 text-[#8C5A2B]" />
                  <span>Shourumdan olib ketish</span>
                </div>
                <p className="text-xs text-[#78716C] mt-1">
                  Amir Temur shoh ko'chasi, 42 · Bepul
                </p>
              </button>
            </div>

            {deliveryMethod === 'courier' && (
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 pt-2">
                <div>
                  <label className="block text-xs font-medium text-[#57534E] mb-1.5">
                    Hudud / Viloyat *
                  </label>
                  <select
                    value={region}
                    onChange={(e) => setRegion(e.target.value)}
                    className="w-full px-3.5 py-3 bg-white border border-[#E5E2DA] text-sm focus:outline-none focus:border-[#18181B]"
                  >
                    {UZBEK_REGIONS.map((r) => (
                      <option key={r} value={r}>
                        {r}
                      </option>
                    ))}
                  </select>
                </div>
                <div>
                  <label className="block text-xs font-medium text-[#57534E] mb-1.5">
                    To'liq manzil *
                  </label>
                  <input
                    type="text"
                    required
                    value={address}
                    onChange={(e) => setAddress(e.target.value)}
                    placeholder="Tuman, ko'cha, uy va xonadon"
                    className="w-full px-3.5 py-3 bg-white border border-[#E5E2DA] text-sm focus:outline-none focus:border-[#18181B]"
                  />
                </div>
              </div>
            )}
          </section>

          {/* 3. Payment Method */}
          <section className="space-y-4 pt-6 border-t border-[#E5E2DA]">
            <h2 className="font-editorial text-2xl font-semibold text-[#18181B]">
              3. To'lov usuli
            </h2>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
              <button
                type="button"
                onClick={() => setPaymentMethod('cod')}
                className={`p-4 border text-left transition-colors ${
                  paymentMethod === 'cod'
                    ? 'border-[#18181B] bg-[#F5F4F0]'
                    : 'border-[#E5E2DA] bg-white hover:border-[#A8A29E]'
                }`}
              >
                <p className="text-sm font-semibold text-[#18181B]">
                  Qabul qilganda to'lash (Naqd / Terminal)
                </p>
                <p className="text-xs text-[#78716C] mt-1">
                  Buyurtmani tekshirib ko'rgandan so'ng to'lov qiling
                </p>
              </button>

              <button
                type="button"
                onClick={() => setPaymentMethod('card')}
                className={`p-4 border text-left transition-colors ${
                  paymentMethod === 'card'
                    ? 'border-[#18181B] bg-[#F5F4F0]'
                    : 'border-[#E5E2DA] bg-white hover:border-[#A8A29E]'
                }`}
              >
                <div className="flex items-center gap-2 text-sm font-semibold text-[#18181B]">
                  <CreditCard className="w-4 h-4 text-[#8C5A2B]" />
                  <span>Uzcard / Humo / Visa</span>
                </div>
                <p className="text-xs text-[#78716C] mt-1">
                  Buyurtma tasdiqlangach to'lov havolasi yuboriladi
                </p>
              </button>
            </div>

            <div>
              <label className="block text-xs font-medium text-[#57534E] mb-1.5">
                Kuryer uchun qo'shimcha izoh (ixtiyoriy)
              </label>
              <textarea
                rows={2}
                value={note}
                onChange={(e) => setNote(e.target.value)}
                placeholder="Masalan: Domofon kodi yoki qulay yetkazish soati..."
                className="w-full px-3.5 py-2.5 bg-white border border-[#E5E2DA] text-sm focus:outline-none focus:border-[#18181B]"
              />
            </div>
          </section>
        </div>

        {/* Summary */}
        <aside className="lg:col-span-5 bg-[#F5F4F0] border border-[#E5E2DA] p-6 space-y-6">
          <h2 className="font-editorial text-2xl font-semibold text-[#18181B]">
            Buyurtma tarkibi
          </h2>

          <div className="divide-y divide-[#E5E2DA] max-h-80 overflow-y-auto">
            {cart.map((item) => {
              const p = getProductById(item.productId);
              if (!p) return null;
              return (
                <div key={`${item.productId}-${item.variant}`} className="py-3 flex items-center gap-3">
                  <div className="w-14 h-14 bg-[#FAF9F6] border border-[#E5E2DA] p-1 shrink-0">
                    <ProductImage
                      src={p.image}
                      alt={p.name}
                      className="w-full h-full object-contain"
                    />
                  </div>
                  <div className="flex-1 min-w-0">
                    <p className="text-xs font-semibold text-[#18181B] truncate">{p.name}</p>
                    <p className="text-xs text-[#78716C] tabular-nums">
                      {item.variant} · {item.quantity} dona
                    </p>
                  </div>
                  <span className="text-xs font-semibold text-[#18181B] tabular-nums shrink-0">
                    {formatPrice(p.price * item.quantity)}
                  </span>
                </div>
              );
            })}
          </div>

          <dl className="space-y-2.5 text-sm pt-4 border-t border-[#E5E2DA] tabular-nums">
            <div className="flex justify-between">
              <dt className="text-[#57534E]">Mahsulotlar</dt>
              <dd className="font-medium text-[#18181B]">{formatPrice(cartSubtotal)}</dd>
            </div>
            {discountAmount > 0 && (
              <div className="flex justify-between text-[#8C5A2B]">
                <dt>Chegirma</dt>
                <dd className="font-medium">-{formatPrice(discountAmount)}</dd>
              </div>
            )}
            <div className="flex justify-between">
              <dt className="text-[#57534E]">Yetkazib berish</dt>
              <dd className="font-medium text-[#18181B]">
                {effectiveDeliveryFee === 0 ? 'Bepul' : formatPrice(effectiveDeliveryFee)}
              </dd>
            </div>
            <div className="flex justify-between pt-3 border-t border-[#E5E2DA] text-base font-semibold text-[#18181B]">
              <dt>Jami summa</dt>
              <dd>{formatPrice(finalTotal)}</dd>
            </div>
          </dl>

          <button
            type="submit"
            className="w-full py-3.5 px-6 bg-[#18181B] text-[#FAF9F6] text-sm font-medium hover:bg-[#27272A] transition-colors"
          >
            Buyurtmani tasdiqlash
          </button>
        </aside>
      </form>
    </div>
  );
}
