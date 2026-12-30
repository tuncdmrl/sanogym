import { useEffect, useRef, useState } from 'react'
import { bilgi, metin } from '../content/site.ts'
import { Baglanti } from './Baglanti.tsx'
import s from './UstBar.module.css'

const { menu } = metin
const sayfalar = [
  { href: '#branslar', ad: menu.branslar },
  { href: '#salon', ad: menu.salon },
  { href: '#birebir', ad: menu.birebir },
  { href: '#konum', ad: menu.konum },
]

export function UstBar() {
  const [acik, setAcik] = useState(false)
  const dugme = useRef<HTMLButtonElement>(null)

  useEffect(() => {
    if (!acik) return
    const tus = (e: KeyboardEvent) => {
      if (e.key !== 'Escape') return
      setAcik(false)
      dugme.current?.focus()
    }
    window.addEventListener('keydown', tus)
    return () => window.removeEventListener('keydown', tus)
  }, [acik])

  return (
    <header className={s.bar}>
      <a className={s.ad} href="#icerik">
        {bilgi.ad}
      </a>
      <button
        ref={dugme}
        type="button"
        className={s.menuDugmesi}
        aria-expanded={acik}
        aria-controls="menu"
        onClick={() => setAcik(!acik)}
      >
        {acik ? menu.kapat : menu.ac}
      </button>
      <nav id="menu" className={`${s.menu} ${acik ? s.acik : ''}`} aria-label={menu.ac}>
        {sayfalar.map((x) => (
          <a key={x.href} href={x.href} onClick={() => setAcik(false)}>
            {x.ad}
          </a>
        ))}
      </nav>
      <Baglanti href={bilgi.instagram.mesaj} kucuk>
        {metin.mesajKisa}
      </Baglanti>
    </header>
  )
}
