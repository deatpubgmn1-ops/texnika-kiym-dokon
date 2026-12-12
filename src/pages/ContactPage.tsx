import React, { useState } from 'react';
import { CheckCircle2, ChevronDown, Mail, MapPin, Phone } from 'lucide-react';

const FAQS = [
  {
    q: "Buyurtma O'zbekiston bo'ylab qancha vaqtda yetib boradi?",
    a: "Toshkent shahri ichida buyurtmalar 24 soat ichida kuryer orqali yetkaziladi. Barcha viloyat markazlariga esa 2–3 ish kunida ishonchli pochta xizmati orqali yetkazib beriladi.",
  },
  {
    q: "Yetkazib berish narxi qancha?",
    a: "1 000 000 so'mdan yuqori barcha buyurtmalar O'zbekiston bo'ylab mutlaqo bepul yetkaziladi. Ushbu miqdordan kichik buyurtmalar uchun standart yetkazish haqi 35 000 so'mni tashkil etadi. Shourumdan olib ketish esa doimo bepul.",
  },
  {
    q: "Qanday to'lov usullari mavjud?",
    a: "Siz buyurtmani qo'lingizga olganingizda naqd pul yoki terminal orqali, shuningdek Uzcard, Humo va Visa kartalari yordamida to'lashingiz mumkin.",
  },
  {
    q: "Mahsulot yoqmasa yoki o'lchami to'g'ri kelmasa almashtirish mumkinmi?",
    a: "Albatta. Mahsulot qadog'i va asl holati saqlangan taqdirda 14 kun ichida boshqa o'lchamga almashtirib beramiz yoki mablag'ingizni to'liq qaytaramiz.",
  },
];

export function ContactPage() {
  const [openFaq, setOpenFaq] = useState<number | null>(0);
  const [name, setName] = useState('');
  const [phone, setPhone] = useState('');
  const [message, setMessage] = useState('');
  const [sent, setSent] = useState(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!name.trim() || !phone.trim() || !message.trim()) return;
    setSent(true);
    setName('');
    setPhone('');
    setMessage('');
  };

  return (
    <div className="max-w-[1360px] mx-auto px-4 sm:px-8 py-10 sm:py-16 space-y-16">
      <div className="pb-8 border-b border-[#E5E2DA] max-w-2xl">
        <p className="text-xs font-medium text-[#8C5A2B] mb-2">Mijozlarni qo'llab-quvvatlash</p>
        <h1 className="font-editorial text-4xl sm:text-5xl font-semibold text-[#18181B]">
          Aloqa va Savol-Javob
        </h1>
        <p className="text-sm sm:text-[15px] text-[#57534E] mt-3 leading-relaxed">
          Mahsulotlar, buyurtma holati yoki hamkorlik bo'yicha savollaringiz bo'lsa, bizga xabar qoldiring yoki Toshkent shourumimizga tashrif buyuring.
        </p>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-start">
        {/* Contact Info & Form */}
        <div className="lg:col-span-6 space-y-8">
          <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 text-xs">
            <div className="p-4 bg-[#F5F4F0] border border-[#E5E2DA] space-y-1.5">
              <MapPin className="w-4 h-4 text-[#8C5A2B]" />
              <p className="font-semibold text-[#18181B]">Manzil</p>
              <p className="text-[#57534E]">Toshkent sh., Amir Temur shoh ko'chasi, 42</p>
            </div>
            <div className="p-4 bg-[#F5F4F0] border border-[#E5E2DA] space-y-1.5">
              <Phone className="w-4 h-4 text-[#8C5A2B]" />
              <p className="font-semibold text-[#18181B]">Telefon</p>
              <p className="text-[#57534E] tabular-nums">+998 71 200 42 42</p>
            </div>
            <div className="p-4 bg-[#F5F4F0] border border-[#E5E2DA] space-y-1.5">
              <Mail className="w-4 h-4 text-[#8C5A2B]" />
              <p className="font-semibold text-[#18181B]">Elektron pochta</p>
              <p className="text-[#57534E]">aloqa@sarbon.uz</p>
            </div>
          </div>

          {sent ? (
            <div className="p-8 bg-[#F5F4F0] border border-[#E5E2DA] space-y-3">
              <div className="flex items-center gap-2 text-[#8C5A2B]">
                <CheckCircle2 className="w-5 h-5" />
                <span className="text-xs font-semibold">Xabaringiz yuborildi</span>
              </div>
              <p className="text-sm text-[#18181B]">
                Murojaatingiz qabul qilindi. Mutaxassislarimiz ish vaqti davomida 2 soat ichida siz bilan bog'lanishadi.
              </p>
              <button
                type="button"
                onClick={() => setSent(false)}
                className="text-xs font-semibold text-[#18181B] underline pt-1"
              >
                Yana xabar yuborish
              </button>
            </div>
          ) : (
            <form onSubmit={handleSubmit} className="p-6 sm:p-8 bg-[#F5F4F0] border border-[#E5E2DA] space-y-4">
              <h2 className="font-editorial text-2xl font-semibold text-[#18181B]">
                Bizga xabar yozing
              </h2>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div>
                  <label className="block text-xs font-medium text-[#57534E] mb-1">Ismingiz *</label>
                  <input
                    type="text"
                    required
                    value={name}
                    onChange={(e) => setName(e.target.value)}
                    placeholder="Ism va familiya"
                    className="w-full px-3.5 py-2.5 bg-white border border-[#E5E2DA] text-sm focus:outline-none focus:border-[#18181B]"
                  />
                </div>
                <div>
                  <label className="block text-xs font-medium text-[#57534E] mb-1">Telefon raqami *</label>
                  <input
                    type="tel"
                    required
                    value={phone}
                    onChange={(e) => setPhone(e.target.value)}
                    placeholder="+998 90 123 45 67"
                    className="w-full px-3.5 py-2.5 bg-white border border-[#E5E2DA] text-sm focus:outline-none focus:border-[#18181B]"
                  />
                </div>
              </div>
              <div>
                <label className="block text-xs font-medium text-[#57534E] mb-1">Xabar matni *</label>
                <textarea
                  required
                  rows={4}
                  value={message}
                  onChange={(e) => setMessage(e.target.value)}
                  placeholder="Savolingiz yoki taklifingizni yozing..."
                  className="w-full px-3.5 py-2.5 bg-white border border-[#E5E2DA] text-sm focus:outline-none focus:border-[#18181B]"
                />
              </div>
              <button
                type="submit"
                className="px-6 py-3 bg-[#18181B] text-[#FAF9F6] text-xs font-medium hover:bg-[#27272A] transition-colors"
              >
                Xabarni yuborish
              </button>
            </form>
          )}
        </div>

        {/* FAQ Accordion */}
        <div className="lg:col-span-6 space-y-4">
          <h2 className="font-editorial text-3xl font-semibold text-[#18181B] mb-4">
            Ko'p beriladigan savollar
          </h2>
          <div className="divide-y divide-[#E5E2DA] border-t border-b border-[#E5E2DA]">
            {FAQS.map((item, idx) => {
              const isOpen = openFaq === idx;
              return (
                <div key={item.q} className="py-4">
                  <button
                    type="button"
                    onClick={() => setOpenFaq(isOpen ? null : idx)}
                    className="w-full flex items-center justify-between gap-4 text-left text-sm font-semibold text-[#18181B] py-1"
                  >
                    <span>{item.q}</span>
                    <ChevronDown
                      className={`w-4 h-4 text-[#78716C] shrink-0 transition-transform duration-200 ${
                        isOpen ? 'rotate-180' : ''
                      }`}
                    />
                  </button>
                  {isOpen && (
                    <p className="pt-3 text-sm text-[#57534E] leading-relaxed">{item.a}</p>
                  )}
                </div>
              );
            })}
          </div>
        </div>
      </div>
    </div>
  );
}
