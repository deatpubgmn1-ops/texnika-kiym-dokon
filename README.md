# SARBON — Zamonaviy Turmush Do'koni

100 ta noyob mahsulot, haqiqiy studiya fotosuratlari va to'liq o'zbek tilidagi (lotin yozuvi) ko'p sahifali onlayn do'kon.

## Xususiyatlar
- **100 ta mahsulot** 5 asosiy bo'limda (Elektronika va Audio, Kiyim-kechak va Poyabzal, Uy va Interyer, Soatlar va Aksessuarlar, Go'zallik va Sport).
- **Ko'p sahifali tuzilma**: Bosh sahifa, Katalog (jonli qidiruv, bo'lim/brend/narx filtrlari, saralash va sahifalash), Mahsulot sahifasi, To'plamlar, Sevimlilar, Savatcha, Buyurtmani rasmiylashtirish, Buyurtmalar tarixi, Biz haqimizda, Aloqa va Loyiha eksporti.
- **Saqlash**: Savatcha, sevimlilar, sharhlar va buyurtmalar tarixi `localStorage` orqali saqlanadi.
- **Hech qanday maxfiy kalitlarsiz** mustaqil React + TypeScript + Vite SPA.

## Mahalliy ishga tushirish

```bash
npm install
npm run dev
```

Ishlab chiqarish (production) yig'masi:

```bash
npm run build
```

## Netlifyga joylash (Deploy)

Loyiha Netlify uchun to'liq tayyorlangan (`netlify.toml` va `public/_redirects` kiritilgan):
- **Build command**: `npm run build`
- **Publish directory**: `dist`
- **Node version**: `20`
