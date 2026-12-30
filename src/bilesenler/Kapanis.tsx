import { bilgi, metin } from '../content/site.ts'
import { Baglanti } from './Baglanti.tsx'
import { Karalama } from './Karalama.tsx'
import s from './Kapanis.module.css'

const m = metin.kapanis

/** Henüz bilinmeyen bilgileri tek cümlede toplar; hepsi biliniyorsa null. */
function eksikler(): string | null {
  const eksik = [
    !bilgi.saatler && m.konular.saatler,
    !bilgi.telefon && !bilgi.whatsapp && m.konular.telefon,
  ].filter((x) => x !== false)
  if (eksik.length === 0) return null
  const liste = new Intl.ListFormat(metin.dil, { type: 'conjunction' }).format(eksik)
  const cumle = m.eksikCumlesi.replace('{konular}', liste)
  return cumle.charAt(0).toLocaleUpperCase(metin.dil) + cumle.slice(1)
}

export function Kapanis() {
  const eksik = eksikler()
  return (
    <section id="iletisim" className={s.bolum}>
      {/* Logodaki turuncu karalama, başlığın tam arkasında */}
      <div className={s.baslikKutu}>
        <Karalama className={s.karalama} />
        <h2 className={s.baslik}>{m.baslik}</h2>
      </div>
      <p className={s.fiyat}>{m.fiyat}</p>
      {eksik && <p className={s.eksik}>{eksik}</p>}
      <div className={s.dugmeler}>
        {bilgi.whatsapp && <Baglanti href={`https://wa.me/${bilgi.whatsapp}`} whatsapp>{m.whatsappDugme}</Baglanti>}
        <Baglanti href={bilgi.instagram.mesaj}>{m.dugme}</Baglanti>
      </div>
    </section>
  )
}
