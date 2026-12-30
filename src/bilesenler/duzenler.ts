import type { BransKodu } from '../content/site.ts'

export type Renk = 'mor' | 'elektrik' | 'turkuaz'

/** Bir ışık çubuğu: iki uç noktası, 100×100'lük alanda. */
export interface Cubuk {
  uclar: [x1: number, y1: number, x2: number, y2: number]
  renk?: Renk
  /** Yazının önünden mi geçer (yalnız hero) */
  onde?: boolean
}

/** Tavandaki gibi: önde büyük turkuaz kesişme, arkada mavi ve mor çaprazlar. */
export const tavan: Cubuk[] = [
  { uclar: [2, 26, 92, 66], renk: 'turkuaz', onde: true },
  { uclar: [20, 82, 84, 8], renk: 'turkuaz' },
  { uclar: [36, 0, 62, 78], renk: 'turkuaz' },
  { uclar: [66, 32, 98, 14], renk: 'elektrik' },
  { uclar: [72, 12, 96, 36], renk: 'elektrik' },
  { uclar: [0, 62, 26, 50], renk: 'mor' },
  { uclar: [4, 48, 22, 66], renk: 'mor' },
]

/** Aynı yedi çubuk, üç branş. Hepsinin çubuk sayısı eşit olmalı ki biri diğerine dönüşebilsin. */
export const bransDuzeni: Record<BransKodu, Cubuk[]> = {
  // Halter: bar ve her yanda üç plaka
  fitness: [
    { uclar: [2, 62, 98, 38] },
    { uclar: [24.5, 31, 35.5, 76] },
    { uclar: [18, 38, 27, 73] },
    { uclar: [12.5, 45, 19.5, 71] },
    { uclar: [64.5, 24, 75.5, 69] },
    { uclar: [73, 27, 82, 62] },
    { uclar: [80.5, 29, 87.5, 55] },
  ],
  // Ring köşesi: direk ve iki yana uzaklaşan üçer halat
  boks: [
    { uclar: [50, 90, 50, 12] },
    { uclar: [2, 34, 50, 24] },
    { uclar: [2, 46, 50, 43] },
    { uclar: [2, 58, 50, 62] },
    { uclar: [50, 24, 98, 34] },
    { uclar: [50, 43, 98, 46] },
    { uclar: [50, 62, 98, 58] },
  ],
  // Pilates "teaser" duruşu: mat, gövde, baş, kol ve havadaki bacaklar
  pilates: [
    { uclar: [4, 84, 96, 84] },
    { uclar: [24, 39, 42, 77] },
    { uclar: [17, 23, 21.5, 32.5] },
    { uclar: [29, 44, 66, 37] },
    { uclar: [45, 77, 88, 25] },
    { uclar: [50, 78, 95, 36] },
    { uclar: [4, 91, 96, 91] },
  ],
}
