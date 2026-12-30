import { metin } from '../content/site.ts'
import s from './Baglanti.module.css'
import { WhatsappIkon } from './WhatsappIkon.tsx'

interface Props {
  href: string
  children: string
  tur?: 'dolu' | 'cizgi'
  kucuk?: boolean
  /** WhatsApp düğmesi: yeşil zemin ve WhatsApp işareti */
  whatsapp?: boolean
}

/** Dış bağlantı düğmesi (Instagram, harita). */
export function Baglanti({ href, children, tur = 'dolu', kucuk = false, whatsapp = false }: Props) {
  return (
    <a
      className={[s.baglanti, s[tur], kucuk ? s.kucuk : '', whatsapp ? s.whatsapp : ''].join(' ')}
      href={href}
      target="_blank"
      rel="noopener noreferrer"
    >
      {whatsapp && <WhatsappIkon />}
      {children}
      <span className="gizli"> {metin.yeniSekme}</span>
    </a>
  )
}
