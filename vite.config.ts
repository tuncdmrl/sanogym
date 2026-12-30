import react from '@vitejs/plugin-react'
import { defineConfig, type Plugin } from 'vite'
import { bilgi, metin } from './src/content/site.ts'
import { salonKonumu } from './src/harita.ts'

/** Başlık, paylaşım kartı ve JSON-LD'yi içerik dosyasından üretir; yalnız bilinen alanlar yazılır. */
function seoEtiketleri(): Plugin {
  return {
    name: 'seo-etiketleri',
    transformIndexHtml() {
      const vercel = process.env.VERCEL_PROJECT_PRODUCTION_URL
      const kok = (bilgi.siteAdresi ?? (vercel ? `https://${vercel}` : '')).replace(/\/$/, '')
      const { baslik, aciklama } = metin.seo
      const konum = salonKonumu(bilgi)
      const gorsel = `${kok}/og.jpg`

      const jsonLd = {
        '@context': 'https://schema.org',
        '@type': 'ExerciseGym',
        name: bilgi.ad,
        description: aciklama,
        sameAs: [bilgi.instagram.profil],
        areaServed: `${bilgi.semt}, ${bilgi.sehir}`,
        address: {
          '@type': 'PostalAddress',
          addressCountry: 'TR',
          addressRegion: bilgi.sehir,
          addressLocality: bilgi.adres?.ilce ?? bilgi.semt,
          streetAddress: bilgi.adres?.satir,
          postalCode: bilgi.adres?.postaKodu,
        },
        url: kok || undefined,
        image: kok ? gorsel : undefined,
        geo: konum ? { '@type': 'GeoCoordinates', latitude: konum.enlem, longitude: konum.boylam } : undefined,
        hasMap: bilgi.haritaBaglantisi ?? undefined,
        telephone: bilgi.telefon ?? undefined,
        email: bilgi.eposta ?? undefined,
        // Kapalı günler listeye girmez
        openingHours: bilgi.saatler
          ?.filter((s) => s.acilis && s.kapanis)
          .map((s) => `${s.kodlar.join(',')} ${s.acilis}-${s.kapanis}`),
      }

      const meta = (attrs: Record<string, string>) => ({ tag: 'meta', attrs, injectTo: 'head' as const })
      return [
        { tag: 'title', children: baslik, injectTo: 'head' },
        meta({ name: 'description', content: aciklama }),
        meta({ property: 'og:type', content: 'website' }),
        meta({ property: 'og:locale', content: 'tr_TR' }),
        meta({ property: 'og:site_name', content: bilgi.ad }),
        meta({ property: 'og:title', content: baslik }),
        meta({ property: 'og:description', content: aciklama }),
        meta({ property: 'og:image', content: gorsel }),
        meta({ property: 'og:image:width', content: '1200' }),
        meta({ property: 'og:image:height', content: '630' }),
        meta({ name: 'twitter:card', content: 'summary_large_image' }),
        ...(kok
          ? [
              meta({ property: 'og:url', content: `${kok}/` }),
              { tag: 'link', attrs: { rel: 'canonical', href: `${kok}/` }, injectTo: 'head' as const },
            ]
          : []),
        {
          tag: 'script',
          attrs: { type: 'application/ld+json' },
          children: JSON.stringify(jsonLd).replace(/</g, '\\u003c'),
          injectTo: 'head',
        },
        {
          tag: 'noscript',
          children: `<p>${aciklama} <a href="${bilgi.instagram.profil}">@${bilgi.instagram.kullanici}</a></p>`,
          injectTo: 'body',
        },
      ]
    },
  }
}

export default defineConfig({ plugins: [react(), seoEtiketleri()] })
