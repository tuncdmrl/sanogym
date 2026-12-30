import { useEffect, useRef, useState, type ReactNode, type RefObject } from 'react'
import { bilgi, galeri, metin } from '../content/site.ts'
import { Baglanti } from './Baglanti.tsx'
import s from './Galeri.module.css'
import { Resim } from './Resim.tsx'
import { useSerit } from './useSerit.ts'

const m = metin.galeri
const adet = galeri.length

/** Kendi kendine kayarken bir fotoğrafın ekranda kaldığı süre ve ziyaretçi dokunduktan sonraki bekleme (ms) */
const ARALIK = 3500
const DOKUNUS_MOLASI = 6000

/**
 * Şeridi kendi kendine kaydırır; sona gelince başa döner. Ziyaretçi üstüne gelince, odaklanınca, dokununca,
 * şerit ekranda değilken ve "hareketi azalt" ayarında durur.
 */
function useOtomatikKayma(
  ref: RefObject<HTMLUListElement | null>,
  sira: number,
  git: (i: number) => void,
  calissin: boolean,
) {
  const sonSira = useRef(sira)
  useEffect(() => {
    sonSira.current = sira
  }, [sira])

  useEffect(() => {
    const serit = ref.current
    const kutu = serit?.parentElement
    if (!serit || !kutu || !calissin || matchMedia('(prefers-reduced-motion: reduce)').matches) return

    let fare = false
    let odak = false
    let gorunur = false
    let sonDokunus = 0
    const dokundu = () => {
      sonDokunus = Date.now()
    }
    const girdi = () => {
      fare = true
    }
    const cikti = () => {
      fare = false
      dokundu()
    }
    const odaklandi = () => {
      odak = true
    }
    const odakGitti = () => {
      odak = false
      dokundu()
    }
    const dokunuslar = ['pointerdown', 'touchstart', 'wheel', 'keydown'] as const

    kutu.addEventListener('pointerenter', girdi)
    kutu.addEventListener('pointerleave', cikti)
    kutu.addEventListener('focusin', odaklandi)
    kutu.addEventListener('focusout', odakGitti)
    dokunuslar.forEach((o) => kutu.addEventListener(o, dokundu, { passive: true }))
    const gozcu = new IntersectionObserver(([g]) => (gorunur = g.isIntersecting), { threshold: 0.4 })
    gozcu.observe(serit)

    const sayac = setInterval(() => {
      if (!gorunur || fare || odak || document.hidden || Date.now() - sonDokunus < DOKUNUS_MOLASI) return
      const sonda = serit.scrollLeft + serit.clientWidth >= serit.scrollWidth - 4
      git(sonda || sonSira.current >= adet - 1 ? 0 : sonSira.current + 1)
    }, ARALIK)

    return () => {
      clearInterval(sayac)
      gozcu.disconnect()
      kutu.removeEventListener('pointerenter', girdi)
      kutu.removeEventListener('pointerleave', cikti)
      kutu.removeEventListener('focusin', odaklandi)
      kutu.removeEventListener('focusout', odakGitti)
      dokunuslar.forEach((o) => kutu.removeEventListener(o, dokundu))
    }
  }, [ref, git, calissin])
}

function Kumanda({
  sira,
  git,
  sessiz = false,
  children,
}: {
  sira: number
  git: (i: number) => void
  /** Şerit kendi kendine kayarken ekran okuyucu her fotoğrafta sayacı okumasın */
  sessiz?: boolean
  children?: ReactNode
}) {
  return (
    <div className={s.kumanda}>
      <p className={s.sayac} aria-live={sessiz ? 'off' : 'polite'}>
        {sira + 1} / {adet}
      </p>
      {children}
      {/* disabled yerine aria-disabled: son fotoğrafta klavye odağı kaybolmasın */}
      <button type="button" aria-label={m.onceki} aria-disabled={sira === 0} onClick={() => git(sira - 1)}>
        <Ok />
      </button>
      <button type="button" aria-label={m.sonraki} aria-disabled={sira === adet - 1} onClick={() => git(sira + 1)}>
        <Ok sag />
      </button>
    </div>
  )
}

function Ok({ sag = false }: { sag?: boolean }) {
  return (
    <svg viewBox="0 0 24 24" width="24" height="24" aria-hidden="true">
      <path d={sag ? 'M9 4l8 8-8 8' : 'M15 4l-8 8 8 8'} fill="none" stroke="currentColor" strokeWidth="2.5" />
    </svg>
  )
}

/** Tam ekran görüntüleyici. <dialog> Esc ile kapanmayı ve odağın içeride kalmasını kendisi sağlar. */
function Buyutec({ ilk, kapandi }: { ilk: number; kapandi: (sira: number) => void }) {
  const pencere = useRef<HTMLDialogElement>(null)
  const { ref, sira, kaydi, git, tusla } = useSerit(adet)

  useEffect(() => {
    const d = pencere.current!
    if (!d.open) d.showModal()
    git(ilk, true)
  }, [ilk, git])

  return (
    <dialog ref={pencere} className={s.buyutec} aria-label={m.ad} onClose={() => kapandi(sira)} onKeyDown={tusla}>
      <div className={s.ustSatir}>
        <p className={s.ad}>{galeri[sira].baslik}</p>
        <Kumanda sira={sira} git={git} />
        <button type="button" className={s.kapat} onClick={() => pencere.current?.close()}>
          {m.kapat}
        </button>
      </div>
      <ul ref={ref} className={s.buyukSerit} onScroll={kaydi} tabIndex={-1}>
        {galeri.map((f) => (
          <li key={f.dosya}>
            <Resim foto={f} sizes="(min-aspect-ratio: 3/4) 68vh, 100vw" />
          </li>
        ))}
      </ul>
    </dialog>
  )
}

export function Galeri() {
  const { ref, sira, kaydi, git, tusla } = useSerit(adet)
  const [acik, setAcik] = useState<number | null>(null)
  const [oynuyor, setOynuyor] = useState(true)
  useOtomatikKayma(ref, sira, git, oynuyor && acik === null)

  function kapandi(son: number) {
    setAcik(null)
    git(son, true)
    ref.current?.querySelectorAll('button')[son].focus({ preventScroll: true })
  }

  return (
    <div className={s.galeri} role="group" aria-label={m.ad}>
      <Kumanda sira={sira} git={git} sessiz={oynuyor}>
        <button type="button" aria-label={oynuyor ? m.durdur : m.oynat} onClick={() => setOynuyor(!oynuyor)}>
          <svg viewBox="0 0 24 24" width="24" height="24" aria-hidden="true">
            <path d={oynuyor ? 'M8 5v14M16 5v14' : 'M8 5l11 7-11 7z'} fill="none" stroke="currentColor" strokeWidth="2.5" />
          </svg>
        </button>
      </Kumanda>
      <ul ref={ref} className={s.serit} onScroll={kaydi} onKeyDown={tusla}>
        {galeri.map((f, i) => (
          <li key={f.dosya}>
            <button type="button" onClick={() => setAcik(i)}>
              <Resim foto={f} sizes="(min-width: 900px) 28rem, 78vw" />
              <span className={s.ad}>{f.baslik}</span>
              <span className="gizli"> {m.buyut}</span>
            </button>
          </li>
        ))}
        <li className={s.son}>
          <p>{m.son}</p>
          <Baglanti href={bilgi.instagram.mesaj}>{metin.mesajUzun}</Baglanti>
        </li>
      </ul>
      {acik !== null && <Buyutec ilk={acik} kapandi={kapandi} />}
    </div>
  )
}
