import { metin } from '../content/site.ts'
import s from './Baglanti.module.css'

interface Props {
  href: string
  children: string
  tur?: 'dolu' | 'cizgi'
  kucuk?: boolean
}

/** Dış bağlantı düğmesi (Instagram, harita). */
export function Baglanti({ href, children, tur = 'dolu', kucuk = false }: Props) {
  return (
    <a
      className={[s.baglanti, s[tur], kucuk ? s.kucuk : ''].join(' ')}
      href={href}
      target="_blank"
      rel="noopener noreferrer"
    >
      {children}
      <span className="gizli"> {metin.yeniSekme}</span>
    </a>
  )
}
