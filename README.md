# Sano Fit Nişantaşı

Sano Fit'in (Instagram: [@sanofitnisantasi](https://www.instagram.com/sanofitnisantasi/)) tek sayfalık tanıtım sitesi.
React, TypeScript ve Vite ile yazıldı; sunucusu ve veritabanı yoktur, çıktısı statik dosyalardır.

## Kurulum ve komutlar

Node 22.12 veya üstü gerekir.

```bash
npm install        # bir kez: bağımlılıkları kurar
npm run dev        # geliştirme: http://localhost:5173
npm run lint       # kod denetimi
npm run typecheck  # tip denetimi
npm run build      # yayın çıktısını dist/ klasörüne üretir
npm run preview    # üretilen çıktıyı lokalde açar
```

## İçerik nasıl güncellenir

Bütün metinler ve salon bilgileri `src/content/site.ts` dosyasındadır.

- `bilgi`: adres, telefon, WhatsApp, e-posta, saatler, üyelik, harita. Bilinmeyen alan `null` durur ve sitede görünmez.
  Bir alan doldurulunca hem sayfada hem Google'ın okuduğu verilerde (JSON-LD) kendiliğinden çıkar; "… için Instagram'dan
  yazabilirsin" cümlesi de o konuyu saymayı bırakır.
- `metinler` (`tr`): başlıklar, açıklamalar, düğme yazıları, arama sonucu başlığı.

Örnek:

```ts
adres: { satir: 'Cadde, sokak ve kapı no', ilce: 'İlçe' },
saatler: [{ gunler: 'Pazartesi – Cuma', kodlar: ['Mo', 'Tu', 'We', 'Th', 'Fr'], acilis: '08:00', kapanis: '22:00' }],
```

## Fotoğraf nasıl değiştirilir

Fotoğraflar `public/foto/` içindedir: `tavan` (kare) ve `salon` (yaklaşık 5:4).

1. Yeni fotoğrafı aynı adla koy (`salon.jpg`). En az 1600 px genişlik önerilir.
2. WebP üret: `cwebp -q 82 -resize 1600 0 salon.jpg -o salon.webp`. WebP yoksa `site.ts` içinde `webp: null` yaz;
   yoksa tarayıcı eski WebP'yi göstermeye devam eder.
3. `site.ts` içindeki `fotolar` bölümünde `genislik`, `yukseklik` ve `alt` değerlerini güncelle.
4. `isiklar` listesini boşalt (`[]`). O çizgiler eski fotoğraftaki neonların devamıdır; yeni karede yerleri tutmaz.

Paylaşım görseli `public/og.jpg` (1200×630), simgeler `public/favicon.png` ve `public/apple-touch-icon.png`.

## Vercel'e yayınlama

Depo Vercel'e bağlanınca ek ayar gerekmez (`vercel.json` hazır). Paylaşım görselinin tam adresi Vercel'in verdiği alan
adından üretilir. Özel alan adı alınınca `site.ts` içinde `siteAdresi` alanına yazılmalıdır.

## Lisanslar

Yazı tipi Mona Sans, SIL Open Font License 1.1 (`src/assets/fonts/LISANS-mona-sans.txt`). React ve Vite MIT lisanslıdır.
