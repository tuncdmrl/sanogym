/**
 * Logodaki kırmızı karalamadan esinlenen özgün süs (logonun kopyası değildir).
 * Dönerek ilerleyen elipslerden oluşan tek bir çizgi.
 */
const yol = Array.from({ length: 421 }, (_, i) => {
  const t = (i / 420) * Math.PI * 2 * 6.4
  const egim = 0.95 + 0.5 * Math.sin(t * 0.21) + t * 0.018
  const a = 92 + 24 * Math.sin(t * 0.37 + 1)
  const b = 25 + 13 * Math.cos(t * 0.29)
  const x = a * Math.cos(t)
  const y = b * Math.sin(t)
  const px = 120 + x * Math.cos(egim) - y * Math.sin(egim) + 12 * Math.sin(t * 0.16)
  const py = 120 + x * Math.sin(egim) + y * Math.cos(egim)
  return `${i ? 'L' : 'M'}${px.toFixed(1)} ${py.toFixed(1)}`
}).join('')

export function Karalama({ className }: { className: string }) {
  return (
    <svg className={className} viewBox="0 0 240 240" aria-hidden="true">
      <path d={yol} fill="none" stroke="var(--karalama)" strokeWidth="2.6" strokeLinejoin="round" />
    </svg>
  )
}
