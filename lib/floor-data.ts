export type Zone = {
  label: string
  x: number
  y: number
  w: number
  h: number
  size?: 'sm' | 'md' | 'lg'
}

export type Table = {
  id: number
  seats: number | null
  x: number
  y: number
  w: number
  h: number
  round?: boolean
}

export type Floor = {
  id: string
  name: string
  width: number
  height: number
  summary: string
  zones: Zone[]
  tables: Table[]
}

export const floors: Floor[] = [
  {
    id: 'etaj-1',
    name: '1-etaj',
    width: 960,
    height: 704,
    summary: '13 ta stol · 66 o‘rin',
    zones: [
      { label: 'Zina', x: 0, y: 0, w: 100, h: 130 },
      { label: '3-etaj yo‘li', x: 100, y: 0, w: 110, h: 110, size: 'sm' },
      { label: 'WC', x: 210, y: 0, w: 90, h: 90 },
      { label: '2-etaj yo‘li', x: 300, y: 0, w: 90, h: 110, size: 'sm' },
      { label: 'WC', x: 390, y: 0, w: 90, h: 90 },
      { label: 'Bar', x: 540, y: 0, w: 420, h: 120, size: 'lg' },
      { label: '555 stol', x: 0, y: 165, w: 240, h: 120 },
      { label: 'Foto zona', x: 0, y: 295, w: 240, h: 120 },
      { label: '777 stol', x: 0, y: 425, w: 240, h: 120 },
      { label: 'Kassa', x: 0, y: 584, w: 250, h: 120 },
      { label: 'Kirish', x: 250, y: 584, w: 150, h: 120 },
      { label: 'Reception', x: 400, y: 584, w: 170, h: 120 },
      { label: 'Pirojniy va konditer', x: 400, y: 270, w: 170, h: 220, size: 'sm' },
      { label: 'Sahna', x: 715, y: 624, w: 132, h: 72 },
    ],
    tables: [
      { id: 20, seats: 6, x: 594, y: 265, w: 58, h: 100 },
      { id: 21, seats: 6, x: 594, y: 420, w: 58, h: 105 },
      { id: 28, seats: 4, x: 675, y: 260, w: 85, h: 55 },
      { id: 27, seats: 4, x: 778, y: 260, w: 85, h: 55 },
      { id: 30, seats: 4, x: 685, y: 345, w: 70, h: 70, round: true },
      { id: 29, seats: 4, x: 778, y: 345, w: 70, h: 70, round: true },
      { id: 32, seats: 4, x: 685, y: 440, w: 70, h: 70, round: true },
      { id: 31, seats: 4, x: 778, y: 440, w: 70, h: 70, round: true },
      { id: 26, seats: 6, x: 866, y: 335, w: 82, h: 60 },
      { id: 25, seats: 6, x: 866, y: 425, w: 82, h: 55 },
      { id: 24, seats: 6, x: 866, y: 510, w: 82, h: 55 },
      { id: 23, seats: 6, x: 866, y: 630, w: 82, h: 60 },
      { id: 22, seats: 6, x: 590, y: 630, w: 105, h: 60 },
    ],
  },
  {
    id: 'etaj-2',
    name: '2-etaj',
    width: 960,
    height: 640,
    summary: '16 ta stol · 60+ o‘rin',
    zones: [
      { label: 'Kirish', x: 830, y: 0, w: 130, h: 85 },
      { label: 'Ochiq maydon', x: 240, y: 215, w: 480, h: 165 },
    ],
    tables: [
      { id: 51, seats: 2, x: 20, y: 60, w: 72, h: 72 },
      { id: 50, seats: 2, x: 20, y: 165, w: 72, h: 72 },
      { id: 49, seats: 2, x: 20, y: 320, w: 72, h: 85 },
      { id: 48, seats: 2, x: 20, y: 500, w: 72, h: 85 },
      { id: 52, seats: 2, x: 240, y: 40, w: 72, h: 72 },
      { id: 53, seats: 6, x: 345, y: 32, w: 105, h: 88 },
      { id: 54, seats: 6, x: 485, y: 32, w: 105, h: 88 },
      { id: 55, seats: 6, x: 625, y: 28, w: 120, h: 96 },
      { id: 43, seats: null, x: 735, y: 275, w: 68, h: 68 },
      { id: 40, seats: 4, x: 860, y: 140, w: 80, h: 65 },
      { id: 41, seats: 4, x: 860, y: 270, w: 80, h: 65 },
      { id: 42, seats: 4, x: 860, y: 430, w: 80, h: 65 },
      { id: 47, seats: 2, x: 240, y: 505, w: 72, h: 80 },
      { id: 46, seats: 6, x: 345, y: 502, w: 105, h: 86 },
      { id: 45, seats: 6, x: 485, y: 502, w: 105, h: 86 },
      { id: 44, seats: 6, x: 630, y: 498, w: 130, h: 92 },
    ],
  },
]

export const demoBookedTables = new Set([21, 29, 24, 49, 54, 41])

export function findTable(id: number) {
  for (const floor of floors) {
    const table = floor.tables.find((t) => t.id === id)
    if (table) return { floor, table }
  }
  return null
}
