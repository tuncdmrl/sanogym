import { AltBilgi } from './bilesenler/AltBilgi.tsx'
import { Birebir } from './bilesenler/Birebir.tsx'
import { Branslar } from './bilesenler/Branslar.tsx'
import { Faydalar } from './bilesenler/Faydalar.tsx'
import { Hero } from './bilesenler/Hero.tsx'
import { Kapanis } from './bilesenler/Kapanis.tsx'
import { Konum } from './bilesenler/Konum.tsx'
import { Salon } from './bilesenler/Salon.tsx'
import { UstBar } from './bilesenler/UstBar.tsx'
import { metin } from './content/site.ts'

export function App() {
  return (
    <>
      <a className="icerige-gec" href="#icerik">
        {metin.icerigeGec}
      </a>
      <UstBar />
      <main id="icerik" tabIndex={-1}>
        <Hero />
        <Branslar />
        <Faydalar />
        <Salon />
        <Birebir />
        <Konum />
        <Kapanis />
      </main>
      <AltBilgi />
    </>
  )
}
