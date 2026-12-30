import type { CSSProperties } from 'react'
import { metin, tavanFotosu } from '../content/site.ts'
import { Galeri } from './Galeri.tsx'
import { Resim } from './Resim.tsx'
import s from './Salon.module.css'

export function Salon() {
  return (
    <section id="salon" className={s.bolum}>
      <div className={s.giris}>
        <div className={s.yazi}>
          <h2>{metin.salon.baslik}</h2>
          <p>{metin.salon.metin}</p>
        </div>
        <figure className={s.tavan}>
          {tavanFotosu.isiklar.map((i) => (
            <span
              key={`${i.x}-${i.y}`}
              className={s.isik}
              style={
                {
                  left: `${i.x}%`,
                  top: `${i.y}%`,
                  rotate: `${i.aci}deg`,
                  '--kalinlik': i.kalinlik,
                  '--uzunluk': i.uzunluk,
                  '--isik': `var(--${i.renk})`,
                } as CSSProperties
              }
            />
          ))}
          <Resim foto={tavanFotosu} sizes="(min-width: 900px) 40vw, 80vw" />
        </figure>
      </div>
      <Galeri />
    </section>
  )
}
