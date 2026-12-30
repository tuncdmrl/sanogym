import { useCallback, useRef, useState, type KeyboardEvent } from 'react'

/** Yana kaydırmalı şerit: kaçıncı fotoğrafta olduğumuzu izler, istenen fotoğrafa gider. */
export function useSerit(adet: number) {
  const ref = useRef<HTMLUListElement>(null)
  const [sira, setSira] = useState(0)

  const konum = (serit: HTMLElement, i: number) =>
    (serit.children[i] as HTMLElement).offsetLeft - (serit.children[0] as HTMLElement).offsetLeft

  const kaydi = useCallback(() => {
    const serit = ref.current
    if (!serit) return
    let yakin = 0
    for (let i = 1; i < adet; i++) {
      const fark = (n: number) => Math.abs(konum(serit, n) - serit.scrollLeft)
      if (fark(i) < fark(yakin)) yakin = i
    }
    setSira(yakin)
  }, [adet])

  const git = useCallback(
    (i: number, aninda = false) => {
      const serit = ref.current
      if (!serit) return
      const hedef = Math.max(0, Math.min(adet - 1, i))
      const sakin = matchMedia('(prefers-reduced-motion: reduce)').matches
      serit.scrollTo({ left: konum(serit, hedef), behavior: aninda || sakin ? 'instant' : 'smooth' })
    },
    [adet],
  )

  const tusla = (e: KeyboardEvent) => {
    const hedef = { ArrowRight: sira + 1, ArrowLeft: sira - 1, Home: 0, End: adet - 1 }[e.key]
    if (hedef === undefined) return
    e.preventDefault()
    git(hedef)
  }

  return { ref, sira, kaydi, git, tusla }
}
