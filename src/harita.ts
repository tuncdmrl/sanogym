import type { Bilgi } from './content/site.ts'

type Nokta = { enlem: number; boylam: number }

/** Nişantaşı semt merkezi (OpenStreetMap). Salonun yeri DEĞİLDİR; üstüne iğne konmaz. */
const SEMT: Nokta = { enlem: 41.0508, boylam: 28.9925 }

/** Salonun kesin yeri: elle girilen koordinat ya da uzun Google Haritalar bağlantısındaki koordinat. */
export function salonKonumu({ koordinat, haritaBaglantisi }: Bilgi): Nokta | null {
  if (koordinat) return koordinat
  // Önce işletmenin iğnesi (!3d…!4d…), yoksa harita ortası (@…)
  const e =
    haritaBaglantisi?.match(/!3d(-?\d+\.\d+)!4d(-?\d+\.\d+)/) ??
    haritaBaglantisi?.match(/@(-?\d+\.\d+),(-?\d+\.\d+)/)
  return e ? { enlem: Number(e[1]), boylam: Number(e[2]) } : null
}

// Salonun adı sorguya girmez: Google'da işletme kaydı yokken adı aramak yanlış yere götürebilir
const adresMetni = ({ adres, sehir }: Bilgi) => adres && [adres.satir, adres.ilce, sehir].join(', ')

/**
 * Gömülecek harita (API anahtarı gerekmez):
 * kesin konum varsa OpenStreetMap + iğne; yalnız adres varsa adresi Google bulur; ikisi de yoksa iğnesiz semt haritası.
 */
export function haritaAdresi(bilgi: Bilgi): string {
  const konum = salonKonumu(bilgi)
  const adres = adresMetni(bilgi)
  if (!konum && adres) {
    return `https://www.google.com/maps?q=${encodeURIComponent(adres)}&hl=tr&z=17&output=embed`
  }
  const { enlem, boylam } = konum ?? SEMT
  const [dx, dy] = konum ? [0.003, 0.0016] : [0.008, 0.0042]
  const p = new URLSearchParams({
    bbox: [boylam - dx, enlem - dy, boylam + dx, enlem + dy].map((x) => x.toFixed(5)).join(','),
    layer: 'mapnik',
  })
  if (konum) p.set('marker', `${enlem},${boylam}`)
  return `https://www.openstreetmap.org/export/embed.html?${p}`
}

/** "Yol tarifi al" bağlantısı; salonun yeri bilinmiyorsa null. */
export function yolTarifi(bilgi: Bilgi): string | null {
  if (bilgi.haritaBaglantisi) return bilgi.haritaBaglantisi
  const konum = salonKonumu(bilgi)
  const hedef = konum ? `${konum.enlem},${konum.boylam}` : adresMetni(bilgi)
  return hedef && `https://www.google.com/maps/dir/?api=1&destination=${encodeURIComponent(hedef)}`
}
