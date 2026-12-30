import { bilgi, metin } from '../content/site.ts'
import s from './AltBilgi.module.css'

export function AltBilgi() {
  const { imza, imzaAdi, imzaBaglantisi } = metin.altBilgi
  return (
    <footer className={s.alt}>
      <div className={s.satir}>
        <img src="/foto/logo.jpg" width="112" height="112" alt={metin.logoAlt} loading="lazy" />
        <a className={s.hesap} href={bilgi.instagram.profil} target="_blank" rel="noopener noreferrer">
          @{bilgi.instagram.kullanici}
          <span className="gizli"> {metin.yeniSekme}</span>
        </a>
      </div>
      <div className={`${s.satir} ${s.imza}`}>
        <p>
          © {new Date().getFullYear()} {bilgi.ad}
        </p>
      </div>
      <p className={s.yapan}>
        <span lang="en">{imza}</span>{' '}
        <a href={imzaBaglantisi} target="_blank" rel="noopener noreferrer">
          {imzaAdi}
          <span className="gizli"> {metin.yeniSekme}</span>
        </a>
      </p>
    </footer>
  )
}
