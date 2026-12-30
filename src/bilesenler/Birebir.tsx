import { bilgi, birebirFotosu, metin } from '../content/site.ts'
import { Baglanti } from './Baglanti.tsx'
import s from './Birebir.module.css'
import { Resim } from './Resim.tsx'

export function Birebir() {
  const { baslik, metin: yazi, dugme } = metin.birebir
  return (
    <section id="birebir" className={s.bolum}>
      <figure className={s.foto}>
        <Resim foto={birebirFotosu} sizes="(min-width: 900px) 42vw, 92vw" />
      </figure>
      <div className={s.yazi}>
        <h2>{baslik}</h2>
        <p>{yazi}</p>
        <Baglanti href={bilgi.instagram.mesaj}>{dugme}</Baglanti>
      </div>
    </section>
  )
}
