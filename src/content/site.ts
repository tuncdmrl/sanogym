/**
 * SİTENİN BÜTÜN İÇERİĞİ BU DOSYADADIR.
 *
 * - `bilgi`: salonun gerçek bilgileri. Bilinmeyen alan `null` kalır; site o satırı çizmez ve
 *   ziyaretçiyi Instagram'a yönlendirir. Tahmini / örnek değer YAZMA.
 * - `tavanFotosu`, `bransFotolari`, `birebirFotosu`, `galeri`: fotoğraflar (dosyalar `public/foto/` içinde).
 * - `metinler`: dile göre metinler. İngilizce eklenecekse `Metinler` tipinde ikinci bir nesne yazılır.
 */

export interface Adres {
  /** Cadde, sokak, kapı no */
  satir: string
  ilce: string
  postaKodu?: string
}

export interface CalismaSaati {
  /** Ekranda görünen gün adı, ör. "Pazartesi – Cuma" */
  gunler: string
  /** Google için gün kodları: Mo Tu We Th Fr Sa Su */
  kodlar: string[]
  /** "07:00" biçiminde; o gün kapalıysa ikisi de null */
  acilis: string | null
  kapanis: string | null
}

export interface Bilgi {
  ad: string
  semt: string
  sehir: string
  instagram: { kullanici: string; profil: string; mesaj: string }
  /** Yayındaki adres, ör. "https://ornek.com". null iken Vercel'in verdiği adres kullanılır. */
  siteAdresi: string | null
  adres: Adres | null
  /** Salonun tam yeri. Girilince harita bu noktaya iğneyle odaklanır. */
  koordinat: { enlem: number; boylam: number } | null
  /** Google Haritalar bağlantısı. "Yol tarifi al" düğmesi bunu açar; uzun bağlantıysa konum da buradan okunur. */
  haritaBaglantisi: string | null
  /** Uluslararası biçim, ör. "+90 212 000 00 00" */
  telefon: string | null
  /** Yalnızca rakam, ülke koduyla, ör. "905000000000" */
  whatsapp: string | null
  eposta: string | null
  saatler: CalismaSaati[] | null
  /** Üyelik / fiyat açıklaması; tek kısa cümle */
  uyelik: string | null
}

export const bilgi: Bilgi = {
  ad: 'Sano Fit',
  semt: 'Nişantaşı',
  sehir: 'İstanbul',
  instagram: {
    kullanici: 'sanofitnisantasi',
    profil: 'https://www.instagram.com/sanofitnisantasi/',
    mesaj: 'https://ig.me/m/sanofitnisantasi',
  },
  siteAdresi: 'https://sanofitnisantasi.vercel.app',
  adres: { satir: 'Meşrutiyet Mahallesi, Kodaman Sokak No: 9B', ilce: 'Şişli', postaKodu: '34363' },
  koordinat: null,
  haritaBaglantisi: null,
  telefon: '+90 554 897 44 44',
  whatsapp: '905548974444',
  eposta: null,
  saatler: [
    { gunler: 'Hafta içi', kodlar: ['Mo', 'Tu', 'We', 'Th', 'Fr'], acilis: '07:00', kapanis: '22:00' },
    { gunler: 'Cumartesi', kodlar: ['Sa'], acilis: '09:00', kapanis: '19:00' },
    { gunler: 'Pazar', kodlar: ['Su'], acilis: null, kapanis: null },
  ],
  uyelik: null,
}

/** Fotoğraftaki neon çizginin çerçeveden taşan devamı. Değerler fotoğrafın yüzdesidir. */
export interface TasanIsik {
  x: number
  y: number
  /** Derece; 0 sağa, 90 aşağı */
  aci: number
  kalinlik: number
  /** Çerçevenin dışındaki boyu */
  uzunluk: number
  renk: 'mor' | 'elektrik' | 'turkuaz'
}

export interface Foto {
  /** `public/foto/` içindeki ad: `<dosya>-640.webp`, `<dosya>-1080.webp` … ve `<dosya>.jpg` */
  dosya: string
  /** Üretilmiş WebP genişlikleri */
  boylar: number[]
  /** Yükseklik / genişlik */
  oran: number
  alt: string
}

const dikey = { boylar: [640, 1080, 1600], oran: 4 / 3 }

export const tavanFotosu: Foto & { isiklar: TasanIsik[] } = {
  dosya: 'tavan',
  boylar: [640, 1080, 1600],
  oran: 1,
  alt: 'Salonun tavanı: birbirini kesen turkuaz neon ışıklar ve siyah havalandırma boruları',
  // Fotoğraf değişirse bu listeyi boşalt: çizgiler yalnız bu kareye göre ayarlıdır.
  isiklar: [
    { x: 0, y: 21, aci: 206.4, kalinlik: 2.1, uzunluk: 96, renk: 'turkuaz' },
    { x: 16, y: 0, aci: 249, kalinlik: 2.6, uzunluk: 34, renk: 'turkuaz' },
  ],
}

/** Yana kaydırmalı galeri; sıra ekrandaki sıradır. `baslik` fotoğrafın altında görünür. */
export const galeri: (Foto & { baslik: string })[] = [
  { ...dikey, dosya: 'salon-01', baslik: 'Giriş', alt: 'Girişten salona bakış: tavanda turkuaz neonlar, solda bar, arkada ağırlık alanı' },
  { ...dikey, dosya: 'salon-03', baslik: 'Ağırlık alanı', alt: 'Bordo minderli göğüs makinesi, arkasında dolu dambıl rafı ve mor ışıklı ayna' },
  { ...dikey, dosya: 'salon-07', baslik: 'Smith makinesi', alt: 'Yeşil çerçeveli Smith makinesi, altında bordo sehpa' },
  { ...dikey, dosya: 'salon-05', baslik: 'Makineler', alt: 'Mor ışık altında ayarlı sehpalı göğüs makinesi ve arkada lat makinesi' },
  { ...dikey, dosya: 'salon-06', baslik: 'Bacak çalışması', alt: 'Bordo silindir minderli bacak makinesi, arkada mor ışıklı ayna' },
  { ...dikey, dosya: 'salon-04', baslik: 'Serbest çalışma', alt: 'Merdiven yanında ayarlı sehpa, sağlık topları, direnç bantları ve rulo matlar' },
  { ...dikey, dosya: 'salon-13', boylar: [640, 1080], baslik: 'Koşu bantları', alt: 'Mavi neon ışığın altında yan yana iki koşu bandı' },
  { ...dikey, dosya: 'salon-10', baslik: 'Boks torbaları', alt: 'Tuğla duvar önünde asılı uzun kum torbası ve armut torba' },
  { ...dikey, dosya: 'salon-11', baslik: 'Reformer', alt: 'Mor ışıklı aynanın önünde ahşap pilates reformer' },
  { ...dikey, dosya: 'salon-02', baslik: 'Bar', alt: 'Bordo bar tezgâhı ve siyah tabureler, üstte turkuaz neon' },
  { ...dikey, dosya: 'salon-12', baslik: 'Duş', alt: 'Rafta Sano logolu siyah havlular, arkada duş bölümü' },
  { ...dikey, dosya: 'salon-14', baslik: 'Lavabo', alt: 'Petrol yeşili karolu lavabo, oval ayna ve saç kurutma makinesi' },
]

const galeriden = (dosya: string): Foto => galeri.find((f) => f.dosya === dosya)!

export const birebirFotosu: Foto = galeriden('salon-04')

export type BransKodu = 'fitness' | 'boks' | 'pilates'

export const bransFotolari: Record<BransKodu, Foto> = {
  fitness: galeriden('salon-07'),
  boks: galeriden('salon-10'),
  pilates: galeriden('salon-11'),
}

export interface Brans {
  kod: BransKodu
  ad: string
  aciklama: string
  calistirir: string
  ilkGun: string
}

export interface Metinler {
  dil: string
  seo: { baslik: string; aciklama: string }
  icerigeGec: string
  menu: {
    ac: string
    kapat: string
    branslar: string
    salon: string
    birebir: string
    konum: string
  }
  mesajKisa: string
  mesajUzun: string
  profil: string
  yeniSekme: string
  hero: { cumle: string }
  branslar: {
    baslik: string
    calistirirEtiketi: string
    ilkGunEtiketi: string
    liste: Brans[]
  }
  /** "Daha" sözcüğü bir kez, büyük yazılır; yanına `liste` gelir */
  faydalar: {
    baslik: string
    ortakSozcuk: string
    liste: { sozcuk: string; cumle: string; renk: 'mor' | 'elektrik' | 'turkuaz' | 'krem' }[]
  }
  salon: { baslik: string; metin: string }
  galeri: {
    ad: string
    onceki: string
    sonraki: string
    buyut: string
    kapat: string
    /** Kendi kendine kaymayı durduran / başlatan düğme */
    durdur: string
    oynat: string
    /** Şeridin sonunda, son fotoğraftan sonra gelen çağrı */
    son: string
  }
  birebir: { baslik: string; metin: string; dugme: string }
  konum: {
    baslik: string
    adresYok: string
    adresSor: string
    yolTarifi: string
    /** Kapalı olan günün yanında yazar */
    kapali: string
    whatsappYaz: string
    haritaBasligi: string
    haritayiAc: string
    etiketler: {
      adres: string
      telefon: string
      whatsapp: string
      eposta: string
      saatler: string
      uyelik: string
    }
  }
  kapanis: {
    baslik: string
    fiyat: string
    /** {konular} yerine henüz bilinmeyen bilgiler gelir */
    eksikCumlesi: string
    konular: { saatler: string; telefon: string }
    /** WhatsApp numarası girilmişse çıkan düğme */
    whatsappDugme: string
    dugme: string
  }
  altBilgi: { imza: string; imzaAdi: string; imzaBaglantisi: string }
  logoAlt: string
}

export const tr: Metinler = {
  dil: 'tr',
  seo: {
    baslik: 'Sano Fit Nişantaşı | Fitness, boks ve pilates',
    aciklama:
      "Nişantaşı'nda fitness, boks ve pilates. Profesyonel ekip ile birebir ders imkânı. Fiyat bilgisi için iletişime geç.",
  },
  icerigeGec: 'İçeriğe geç',
  menu: {
    ac: 'Menü',
    kapat: 'Kapat',
    branslar: 'Branşlar',
    salon: 'Salon',
    birebir: 'Birebir ders',
    konum: 'Konum',
  },
  mesajKisa: 'Mesaj yaz',
  mesajUzun: "Instagram'dan mesaj yaz",
  profil: 'Instagram profilini aç',
  yeniSekme: '(yeni sekmede açılır)',
  hero: { cumle: "Nişantaşı'nda fitness, boks ve pilates." },
  branslar: {
    baslik: 'Bugün hangisi?',
    calistirirEtiketi: 'Neyi çalıştırır',
    ilkGunEtiketi: 'İlk kez deneyeceksen',
    liste: [
      {
        kod: 'fitness',
        ad: 'Fitness',
        aciklama:
          'Ağırlığı al, sınırını kendin belirle. Uzun bir aradan sonra dönüyorsan da başlamak için doğru gün bugün.',
        calistirir: 'Kuvvet, dayanıklılık, kondisyon',
        ilkGun: 'Hafif başla, önce hareketi öğren. Ağırlık sonra gelir.',
      },
      {
        kod: 'boks',
        ad: 'Boks',
        aciklama: 'Gardını al, nabzını yükselt. Günün bütün yükünü torbada bırak.',
        calistirir: 'Refleks, koordinasyon, kondisyon',
        ilkGun: 'Dövüşmen gerekmez. Boks, temel duruş ve adımlarla başlar.',
      },
      {
        kod: 'pilates',
        ad: 'Pilates',
        aciklama:
          'Yavaşla, nefes al, kontrolü eline al. Küçük görünen hareketlerin ne kadar güç istediğine şaşıracaksın.',
        calistirir: 'Merkez kuvveti, esneklik, duruş',
        ilkGun: 'Esnek olman gerekmez. Esneklik çalıştıkça gelişir.',
      },
    ],
  },
  faydalar: {
    baslik: 'Seni neler bekliyor?',
    ortakSozcuk: 'Daha',
    liste: [
      { sozcuk: 'güçlü', cumle: 'Ağırlığı adım adım artır. Farkı kaldırırken hisset.', renk: 'mor' },
      { sozcuk: 'dayanıklı', cumle: 'Nefesin yetmediği yerde bir raunt daha dene.', renk: 'elektrik' },
      { sozcuk: 'esnek', cumle: 'Her derste biraz daha uzağa uzan.', renk: 'turkuaz' },
      { sozcuk: 'rahat', cumle: 'Telefonu bırak, kafanı boşalt.', renk: 'krem' },
    ],
  },
  salon: {
    baslik: 'Sıra sende.',
    metin: 'Işıklar yandı, ağırlıklar yerinde, kum torbası asılı. Geriye bir tek senin ilk adımın kaldı.',
  },
  galeri: {
    ad: 'Salondan fotoğraflar',
    onceki: 'Önceki fotoğraf',
    sonraki: 'Sonraki fotoğraf',
    buyut: 'Büyüt',
    kapat: 'Kapat',
    durdur: 'Kaymayı durdur',
    oynat: 'Kaymayı başlat',
    son: 'Şimdi bir de kendi gözünle gör.',
  },
  birebir: {
    baslik: 'Profesyonel ekip ile birebir ders imkânı',
    metin: 'Hedefini söyle, derse o hedefle başla. Birebir derste bütün dikkat sende, tempo senin.',
    dugme: 'Birebir ders için yaz',
  },
  konum: {
    baslik: "Nişantaşı'ndayız.",
    adresYok: "Açık adresi Instagram'dan gönderelim.",
    adresSor: 'Açık adres için yaz',
    yolTarifi: 'Yol tarifi al',
    kapali: 'Kapalı',
    whatsappYaz: "WhatsApp'tan yaz",
    haritaBasligi: 'Harita: Nişantaşı, İstanbul',
    haritayiAc: 'Haritayı gezmek için dokun',
    etiketler: {
      adres: 'Adres',
      telefon: 'Telefon',
      whatsapp: 'WhatsApp',
      eposta: 'E-posta',
      saatler: 'Çalışma saatleri',
      uyelik: 'Üyelik',
    },
  },
  kapanis: {
    baslik: 'Bugün başla.',
    fiyat: 'Fiyat bilgisi için iletişime geç.',
    eksikCumlesi: '{konular} için de yazabilirsin.',
    konular: { saatler: 'çalışma saatleri', telefon: 'telefon numarası' },
    dugme: 'Bize ulaşın',
    whatsappDugme: "WhatsApp'tan yaz",
  },
  altBilgi: {
    imza: 'Created by',
    imzaAdi: 'Tunç Demirel',
    imzaBaglantisi: 'https://tuncdemirel.vercel.app',
  },
  logoAlt: 'Sano logosu',
}

/** Sitede gösterilen dil */
export const metin = tr
