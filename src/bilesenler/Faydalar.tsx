import { metin } from '../content/site.ts'
import s from './Faydalar.module.css'

const { baslik, ortakSozcuk, liste } = metin.faydalar

export function Faydalar() {
  return (
    <section className={s.bolum}>
      <h2 className={s.baslik}>{baslik}</h2>
      <div className={s.govde}>
        <p className={s.ortak} aria-hidden="true">
          {ortakSozcuk}
        </p>
        <ul className={s.liste}>
          {liste.map((f) => (
            <li key={f.sozcuk}>
              <h3 className={`${s.sozcuk} ${s[f.renk]}`}>
                <span className="gizli">{ortakSozcuk} </span>
                {f.sozcuk}
              </h3>
              <p>{f.cumle}</p>
            </li>
          ))}
        </ul>
      </div>
    </section>
  )
}
