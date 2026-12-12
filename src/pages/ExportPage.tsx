import { Check, Download, Globe, Terminal } from 'lucide-react';

export function ExportPage() {
  return (
    <div className="max-w-[1000px] mx-auto px-4 sm:px-8 py-10 sm:py-16 space-y-12">
      <div className="pb-8 border-b border-[#E5E2DA] space-y-3">
        <p className="text-xs font-semibold tracking-wider text-[#8C5A2B]">
          Mustaqil eksport va Netlify nashri
        </p>
        <h1 className="font-editorial text-4xl sm:text-5xl font-semibold text-[#18181B]">
          Loyihani ZIP yuklab olish va Netlifyga joylash
        </h1>
        <p className="text-sm sm:text-[15px] text-[#57534E] leading-relaxed max-w-2xl">
          Ushbu loyiha hech qanday maxfiy kalitlarsiz (API keysiz), to'liq mustaqil React + TypeScript + Vite SPA ilovasi sifatida tayyorlangan. Arxiv ichida barcha kodlar, 100 ta mahsulot rasmi va Netlify konfiguratsiyasi mavjud.
        </p>
      </div>

      <div className="p-8 bg-[#F5F4F0] border border-[#E5E2DA] flex flex-col sm:flex-row sm:items-center justify-between gap-6">
        <div className="space-y-1.5">
          <h2 className="font-editorial text-2xl font-semibold text-[#18181B]">
            To'liq loyiha arxivi (sarbon-market-netlify.zip)
          </h2>
          <p className="text-xs text-[#57534E]">
            Tarkibi: src/*, public/images/products/p001–p100.jpg, hero-atelier.jpg, netlify.toml, _redirects, package.json
          </p>
        </div>

        <a
          href="/sarbon-market-netlify.zip"
          download="sarbon-market-netlify.zip"
          className="px-6 py-3.5 bg-[#18181B] text-[#FAF9F6] text-xs font-medium inline-flex items-center justify-center gap-2 hover:bg-[#27272A] transition-colors whitespace-nowrap shrink-0"
        >
          <Download className="w-4 h-4" />
          <span>ZIP arxivni yuklab olish</span>
        </a>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
        <div className="p-6 border border-[#E5E2DA] bg-[#FAF9F6] space-y-4">
          <div className="flex items-center gap-2 text-[#8C5A2B]">
            <Terminal className="w-4 h-4" />
            <h3 className="text-sm font-semibold text-[#18181B]">1. Mahalliy kompyuterda ishga tushirish</h3>
          </div>
          <ol className="space-y-2 text-xs text-[#57534E] list-decimal list-inside leading-relaxed">
            <li>Yuklab olingan ZIP arxivini istalgan papkaga oching.</li>
            <li>Terminalda loyiha papkasiga kiring va paketlarni o'rnating: <code className="bg-[#EFECE6] px-1.5 py-0.5 text-[#18181B]">npm install</code></li>
            <li>Lokal serverni ishga tushiring: <code className="bg-[#EFECE6] px-1.5 py-0.5 text-[#18181B]">npm run dev</code></li>
            <li>Ishlab chiqarish (production) yig'masini olish uchun: <code className="bg-[#EFECE6] px-1.5 py-0.5 text-[#18181B]">npm run build</code></li>
          </ol>
        </div>

        <div className="p-6 border border-[#E5E2DA] bg-[#FAF9F6] space-y-4">
          <div className="flex items-center gap-2 text-[#8C5A2B]">
            <Globe className="w-4 h-4" />
            <h3 className="text-sm font-semibold text-[#18181B]">2. Netlifyga joylash (Deploy)</h3>
          </div>
          <ul className="space-y-2.5 text-xs text-[#57534E] leading-relaxed">
            <li className="flex items-start gap-2">
              <Check className="w-3.5 h-3.5 text-[#8C5A2B] shrink-0 mt-0.5" />
              <span><strong>Git orqali:</strong> Loyihani GitHub/GitLabga yuklang va Netlifyda "Import an existing project" tugmasini bosing. <code className="bg-[#EFECE6] px-1">netlify.toml</code> barcha sozlamalarni avtomatik o'qiydi.</span>
            </li>
            <li className="flex items-start gap-2">
              <Check className="w-3.5 h-3.5 text-[#8C5A2B] shrink-0 mt-0.5" />
              <span><strong>Qo'lda (Drag & Drop):</strong> <code className="bg-[#EFECE6] px-1">npm run build</code> bajargandan so'ng hosil bo'lgan <code className="bg-[#EFECE6] px-1">dist</code> papkasini Netlify Drop sahifasiga tashlang.</span>
            </li>
            <li className="flex items-start gap-2">
              <Check className="w-3.5 h-3.5 text-[#8C5A2B] shrink-0 mt-0.5" />
              <span><strong>Build sozlamalari:</strong> Build command: <code className="bg-[#EFECE6] px-1">npm run build</code> · Publish directory: <code className="bg-[#EFECE6] px-1">dist</code> · Node: 20.</span>
            </li>
          </ul>
        </div>
      </div>
    </div>
  );
}
