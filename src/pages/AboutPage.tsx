import { useRouter } from '../context/RouterContext';

export function AboutPage() {
  const { navigate } = useRouter();

  return (
    <div className="max-w-[1360px] mx-auto px-4 sm:px-8 py-10 sm:py-16 space-y-16">
      <section className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-center pb-14 border-b border-[#E5E2DA]">
        <div className="lg:col-span-6 space-y-5">
          <p className="text-xs font-semibold tracking-wider text-[#8C5A2B]">
            Biz haqimizda · Toshkent, O'zbekiston
          </p>
          <h1
            className="font-editorial text-4xl sm:text-5xl font-semibold text-[#18181B] leading-tight"
            style={{ textWrap: 'balance' }}
          >
            Sifat, me'moriy shakl va kundalik qulaylik falsafasi
          </h1>
          <p className="text-[15px] text-[#57534E] leading-relaxed">
            SARBON 2024-yilda Toshkentda tashkil etilgan bo'lib, zamonaviy inson hayotidagi asosiy besh yo'nalish — audio va elektronika, tabiiy materialli kiyim-kechak, uy interyeri, klassik soatlar hamda shaxsiy parvarish va sport buyumlarini yagona ishonchli do'konda jamlash maqsadida yaratilgan.
          </p>
          <p className="text-[15px] text-[#57534E] leading-relaxed">
            Katalogimizdagi barcha 100 ta mahsulot o'zining haqiqiy studiya suratlari, aniq texnik ko'rsatkichlari va shaffof kafolat shartlari bilan taqdim etiladi.
          </p>
        </div>

        <div className="lg:col-span-6">
          <div className="aspect-[16/10] bg-[#EFECE6] border border-[#E5E2DA] overflow-hidden">
            <img
              src="/images/hero-atelier.jpg"
              alt="SARBON Toshkent shourumi ichki ko'rinishi"
              referrerPolicy="no-referrer"
              className="w-full h-full object-cover"
            />
          </div>
        </div>
      </section>

      <section className="grid grid-cols-1 md:grid-cols-3 gap-8 pb-14 border-b border-[#E5E2DA]">
        <div className="p-6 bg-[#F5F4F0] border border-[#E5E2DA] space-y-2.5">
          <p className="text-xs font-semibold text-[#8C5A2B]">01. Saralangan sifat</p>
          <h2 className="font-editorial text-2xl font-semibold text-[#18181B]">
            Tekshirilgan materiallar
          </h2>
          <p className="text-sm text-[#57534E] leading-relaxed">
            Tabiiy buzoq charmi, merino juni, travertin toshi, 316L zanglamaydigan po'lat va anodlangan alyuminiy — har bir buyum uzoq muddat xizmat qilishi uchun tanlangan.
          </p>
        </div>

        <div className="p-6 bg-[#F5F4F0] border border-[#E5E2DA] space-y-2.5">
          <p className="text-xs font-semibold text-[#8C5A2B]">02. Tezkor logistika</p>
          <h2 className="font-editorial text-2xl font-semibold text-[#18181B]">
            14 hudud bo'ylab yetkazish
          </h2>
          <p className="text-sm text-[#57534E] leading-relaxed">
            Toshkent shahrida 24 soat ichida kuryer orqali, barcha viloyat markazlariga esa 2–3 ish kuni davomida ehtiyotkorlik bilan yetkazib beramiz.
          </p>
        </div>

        <div className="p-6 bg-[#F5F4F0] border border-[#E5E2DA] space-y-2.5">
          <p className="text-xs font-semibold text-[#8C5A2B]">03. Xaridor ishonchi</p>
          <h2 className="font-editorial text-2xl font-semibold text-[#18181B]">
            14 kunlik qaytarish
          </h2>
          <p className="text-sm text-[#57534E] leading-relaxed">
            O'lcham to'g'ri kelmasa yoki buyum kutganingizdek bo'lmasa, 14 kun ichida hech qanday ortiqcha savollarsiz almashtirish yoki pulni qaytarish mumkin.
          </p>
        </div>
      </section>

      <section className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-6 bg-[#F5F4F0] border border-[#E5E2DA] p-8 sm:p-10">
        <div>
          <h2 className="font-editorial text-3xl font-semibold text-[#18181B]">
            Shourumga tashrif buyuring yoki onlayn buyurtma bering
          </h2>
          <p className="text-sm text-[#57534E] mt-1">
            Toshkent sh., Amir Temur shoh ko'chasi, 42 · Har kuni 10:00 dan 21:00 gacha
          </p>
        </div>
        <button
          type="button"
          onClick={() => navigate('/katalog')}
          className="px-6 py-3 bg-[#18181B] text-[#FAF9F6] text-xs font-medium hover:bg-[#27272A] whitespace-nowrap shrink-0"
        >
          Katalogga o'tish
        </button>
      </section>
    </div>
  );
}
