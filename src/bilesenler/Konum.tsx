import { useEffect, useRef, useState, type ReactNode } from 'react'
import { bilgi, metin } from '../content/site.ts'
import { haritaAdresi, yolTarifi } from '../harita.ts'
import { Baglanti } from './Baglanti.tsx'
import s from './Konum.module.css'
import { WhatsappIkon } from './WhatsappIkon.tsx'

const m = metin.konum

function Satir({ ad, children }: { ad: string; children: ReactNode }) {
  return (
    <div>
      <dt>{ad}</dt>
      <dd>{children}</dd>
    </div>
  )
}

/** Harita dokunulana kadar kilitlidir; yoksa telefonda sayfayı kaydıran parmak haritaya takılır. */
function Harita() {
  const [acik, setAcik] = useState(false)
  const kutu = useRef<HTMLDivElement>(null)
  const cerceve = useRef<HTMLIFrameElement>(null)

  useEffect(() => {
    if (!acik) return
    cerceve.current?.focus()
    // Haritanın dışına dokununca ya da harita ekrandan çıkınca yeniden kilitlenir
    const disari = (e: PointerEvent) => {
      if (!kutu.current?.contains(e.target as Node)) setAcik(false)
    }
    const izle = new IntersectionObserver(([g]) => !g.isIntersecting && setAcik(false))
    document.addEventListener('pointerdown', disari)
    izle.observe(kutu.current!)
    return () => {
      document.removeEventListener('pointerdown', disari)
      izle.disconnect()
    }
  }, [acik])

  return (
    <div ref={kutu} className={`${s.harita} ${acik ? s.acik : ''}`}>
      <iframe
        ref={cerceve}
        src={haritaAdresi(bilgi)}
        title={m.haritaBasligi}
        loading="lazy"
        tabIndex={acik ? 0 : -1}
      />
      {!acik && (
        <button type="button" onClick={() => setAcik(true)}>
          <span>{m.haritayiAc}</span>
        </button>
      )}
    </div>
  )
}

export function Konum() {
  const { adres, telefon, whatsapp, eposta, saatler, uyelik } = bilgi
  const { etiketler } = m
  const tarif = yolTarifi(bilgi)

  return (
    <section id="konum" className={s.bolum}>
      <div className={s.yazi}>
        <h2>{m.baslik}</h2>
        <p className={s.semt}>
          {bilgi.semt}, {bilgi.sehir}
        </p>
        {!adres && !tarif && <p>{m.adresYok}</p>}
        {(adres || telefon || whatsapp || eposta || saatler || uyelik) && (
          <dl>
            {adres && (
              <Satir ad={etiketler.adres}>
                {adres.satir}, {adres.postaKodu} {adres.ilce}
              </Satir>
            )}
            {saatler && (
              <Satir ad={etiketler.saatler}>
                {saatler.map((x) => (
                  <span key={x.gunler} className={s.saat}>
                    {x.gunler}: {x.acilis} – {x.kapanis}
                  </span>
                ))}
              </Satir>
            )}
            {telefon && (
              <Satir ad={etiketler.telefon}>
                <a href={`tel:${telefon.replace(/\s/g, '')}`}>{telefon}</a>
              </Satir>
            )}
            {whatsapp && (
              <Satir ad={etiketler.whatsapp}>
                <a className={s.whatsapp} href={`https://wa.me/${whatsapp}`} target="_blank" rel="noopener noreferrer">
                  <WhatsappIkon boy={20} />
                  {m.whatsappYaz}
                </a>
              </Satir>
            )}
            {eposta && (
              <Satir ad={etiketler.eposta}>
                <a href={`mailto:${eposta}`}>{eposta}</a>
              </Satir>
            )}
            {uyelik && <Satir ad={etiketler.uyelik}>{uyelik}</Satir>}
          </dl>
        )}
        {tarif ? (
          <Baglanti href={tarif}>{m.yolTarifi}</Baglanti>
        ) : (
          <Baglanti href={bilgi.instagram.mesaj}>{m.adresSor}</Baglanti>
        )}
      </div>
      <Harita />
    </section>
  )
}
