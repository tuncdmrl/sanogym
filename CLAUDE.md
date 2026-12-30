# CLAUDE.md: Sano Fit Nişantaşı

Tek sayfalık statik tanıtım sitesi (React + TypeScript + Vite, düz CSS modülleri). Dil Türkçe.

## Kurallar

- **Uydurma bilgi yok.** Adres, telefon, fiyat, eğitmen, ders programı, yorum, "x yıllık deneyim" gibi hiçbir şey tahmin
  edilmez. Bilinmeyen alan `src/content/site.ts` içinde `null` kalır, site onu çizmez.
- **İçerik tek dosyada:** `src/content/site.ts`. Bileşenlere metin yazma. `vite.config.ts` SEO etiketlerini ve JSON-LD'yi
  buradan üretir; bu yüzden bu dosyaya görsel / CSS `import` etme.
- Stok fotoğraf ve yapay zekâ görseli eklenmez. Yalnız müşterinin fotoğrafları kullanılır.
- Logo 150 px'ten büyük gösterilmez, yeniden çizilmez. Başlıktaki "SANO" düz yazıdır.
- Yeni kütüphane eklemeden önce sor.

## Marka dili

- Karanlık, endüstriyel salon; çapraz neon çubuklar (mor, elektrik mavisi, turkuaz). Son bölüm logonun dünyası: krem zemin,
  siyah yazı, kırmızı karalama. Renkler `src/stil.css` içindeki değişkenlerden gelir; bileşene sabit renk yazma.
- Ana fikir ışık çubuklarıdır (`src/bilesenler/Isiklar.tsx`, yerleşimler `duzenler.ts`). Yanına ikinci bir süs ekleme.
  Branş düzenlerinin çubuk sayısı eşit kalmalı (7).
- Tek yazı ailesi: Mona Sans. Vurgu genişlik ekseniyle yapılır (75–125). Font değişirse ı/i, İ, ş, ğ gözle kontrol edilir.
- "Sen" dili, kısa cümle, abartısız.
- Mobil öncelikli; dokunma alanı en az 44 px; `prefers-reduced-motion` desteklenir.

## Komutlar

`npm run dev` · `npm run lint` · `npm run typecheck` · `npm run build` · `npm run preview`

Görünümü değiştiren işte 360, 390, 820 ve 1440 px genişlikte ekran görüntüsüne bak.

## Nerede kaldık / eksik bilgiler

İlk sürüm hazır (2026-12-30). Müşteriden beklenenler:

- [x] Açık adres (Meşrutiyet Mah., Kodaman Sok. No: 9B, Şişli — müşteri teyit etti)
- [x] Telefon ve WhatsApp (2026-12-30)
- [ ] E-posta; Google Haritalar'daki işletme bağlantısı (varsa)
- [x] Çalışma saatleri (hafta içi 07.00–22.00, cumartesi 09.00–19.00, pazar kapalı)
- [ ] Üyelik / fiyat bilgisi (yayınlanmak isteniyorsa)
- [x] Yüksek çözünürlüklü fotoğraflar (Instagram gönderisinden alındı)
- [ ] Logonun orijinal dosyası (SVG / PDF)
- [x] Yayın adresi: https://sanofitnisantasi.vercel.app (özel alan adı alınırsa `siteAdresi` değişecek)
- [ ] Branş metinlerinin salon tarafından onayı
- [ ] İstenirse yeni bölümler: eğitmenler, ders programı, İngilizce

Tasarım gerekçeleri: `docs/tasarim-notlari.md`
