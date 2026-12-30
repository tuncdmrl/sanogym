import type { CSSProperties } from 'react'
import type { Cubuk } from './duzenler.ts'
import s from './Isiklar.module.css'

interface Props {
  cubuklar: Cubuk[]
  /** Açılışta tek tek yansın mı */
  yanarak?: boolean
  className?: string
}

/** Neon çubuklar. Dizi değişince çubuklar yeni yerlerine kayar. Süs olduğu için ekran okuyucudan gizlidir. */
export function Isiklar({ cubuklar, yanarak = false, className = '' }: Props) {
  return (
    <div className={`${s.alan} ${yanarak ? s.yanarak : ''} ${className}`} aria-hidden="true">
      {cubuklar.map(({ uclar: [x1, y1, x2, y2], renk, onde }, i) => {
        const stil = {
          left: `${(x1 + x2) / 2}%`,
          top: `${(y1 + y2) / 2}%`,
          width: `${Math.hypot(x2 - x1, y2 - y1)}%`,
          rotate: `${(Math.atan2(y2 - y1, x2 - x1) * 180) / Math.PI}deg`,
          zIndex: onde ? 3 : 1,
          '--sira': i,
          ...(renk && { '--isik': `var(--${renk})` }),
        } as CSSProperties
        return <span key={i} className={s.cubuk} style={stil} />
      })}
    </div>
  )
}
