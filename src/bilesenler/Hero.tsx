import { bilgi, metin } from '../content/site.ts'
import { Baglanti } from './Baglanti.tsx'
import { tavan } from './duzenler.ts'
import s from './Hero.module.css'
import { Isiklar } from './Isiklar.tsx'

export function Hero() {
  return (
    <section className={s.hero}>
      <Isiklar cubuklar={tavan} yanarak className={s.isiklar} />
      <h1 className={s.ad}>
        <span className="gizli">
          {bilgi.ad} {bilgi.semt}
        </span>
        <span className={s.sonuk} aria-hidden="true">
          SANO
        </span>
        <span className={s.yanik} aria-hidden="true">
          SANO
        </span>
      </h1>
      <div className={s.alt}>
        <p className={s.cumle}>{metin.hero.cumle}</p>
        <div className={s.eylemler}>
          <Baglanti href={bilgi.instagram.mesaj}>{metin.mesajUzun}</Baglanti>
          <Baglanti href={bilgi.instagram.profil} tur="cizgi">
            {metin.profil}
          </Baglanti>
        </div>
      </div>
    </section>
  )
}
