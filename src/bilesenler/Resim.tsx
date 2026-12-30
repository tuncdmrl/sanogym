import type { Foto } from '../content/site.ts'

interface Props {
  foto: Foto
  /** Ekranda kapladığı genişlik (srcset seçimi için) */
  sizes: string
  /** Yanındaki yazı aynı şeyi söylüyorsa boş verilir */
  alt?: string
}

/** public/foto içindeki boylardan uygun olanı yükleyen fotoğraf. */
export function Resim({ foto, sizes, alt = foto.alt }: Props) {
  return (
    <picture>
      <source
        type="image/webp"
        srcSet={foto.boylar.map((b) => `/foto/${foto.dosya}-${b}.webp ${b}w`).join(', ')}
        sizes={sizes}
      />
      <img
        src={`/foto/${foto.dosya}.jpg`}
        width={1080}
        height={Math.round(1080 * foto.oran)}
        alt={alt}
        loading="lazy"
        decoding="async"
        draggable={false}
      />
    </picture>
  )
}
