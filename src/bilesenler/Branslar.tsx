import { useRef, useState, type CSSProperties, type KeyboardEvent } from 'react'
import { bransFotolari, metin, type BransKodu } from '../content/site.ts'
import { bransDuzeni, type Renk } from './duzenler.ts'
import s from './Branslar.module.css'
import { Isiklar } from './Isiklar.tsx'
import { Resim } from './Resim.tsx'

const renkler: Record<BransKodu, Renk> = { fitness: 'mor', boks: 'elektrik', pilates: 'turkuaz' }
const { branslar } = metin
const { liste } = branslar

export function Branslar() {
  const [secili, setSecili] = useState<BransKodu>('fitness')
  const sekmeler = useRef<HTMLDivElement>(null)

  function tusla(e: KeyboardEvent) {
    const simdi = liste.findIndex((b) => b.kod === secili)
    const hedefler: Record<string, number> = {
      ArrowRight: simdi + 1,
      ArrowDown: simdi + 1,
      ArrowLeft: simdi - 1,
      ArrowUp: simdi - 1,
      Home: 0,
      End: liste.length - 1,
    }
    if (!(e.key in hedefler)) return
    e.preventDefault()
    const yeni = (hedefler[e.key] + liste.length) % liste.length
    setSecili(liste[yeni].kod)
    sekmeler.current?.querySelectorAll('button')[yeni].focus()
  }

  return (
    <section
      id="branslar"
      className={s.bolum}
      style={{ '--isik': `var(--${renkler[secili]})` } as CSSProperties}
    >
      <h2 id="branslar-baslik" className={s.baslik}>
        {branslar.baslik}
      </h2>
      <div
        ref={sekmeler}
        className={s.sekmeler}
        role="tablist"
        aria-labelledby="branslar-baslik"
        onKeyDown={tusla}
      >
        {liste.map((b) => (
          <button
            key={b.kod}
            type="button"
            role="tab"
            id={`sekme-${b.kod}`}
            aria-controls={`brans-${b.kod}`}
            aria-selected={b.kod === secili}
            tabIndex={b.kod === secili ? 0 : -1}
            className={s.sekme}
            onClick={() => setSecili(b.kod)}
          >
            {b.ad}
          </button>
        ))}
      </div>
      <Isiklar cubuklar={bransDuzeni[secili]} className={s.sahne} />
      <div className={s.paneller}>
        {liste.map((b) => (
          <div
            key={b.kod}
            id={`brans-${b.kod}`}
            role="tabpanel"
            aria-labelledby={`sekme-${b.kod}`}
            className={`${s.panel} ${b.kod === secili ? s.acik : ''}`}
          >
            <p>{b.aciklama}</p>
            <dl>
              <dt>{branslar.calistirirEtiketi}</dt>
              <dd>{b.calistirir}</dd>
              <dt>{branslar.ilkGunEtiketi}</dt>
              <dd>{b.ilkGun}</dd>
            </dl>
          </div>
        ))}
      </div>
      <div className={s.fotolar}>
        {liste.map((b) => (
          <figure key={b.kod} className={b.kod === secili ? s.acikFoto : ''} aria-hidden={b.kod !== secili}>
            <Resim foto={bransFotolari[b.kod]} sizes="(min-width: 1200px) 24vw, (min-width: 900px) 45vw, 92vw" />
          </figure>
        ))}
      </div>
    </section>
  )
}
