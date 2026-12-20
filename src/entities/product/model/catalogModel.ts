export interface CatalogProduct {
  id: number
  name: string
  unit: string
}
export const categories = ['Все товары', 'Трубы', 'Фитинги', 'Клапаны'] as const
export type Category = (typeof categories)[number]

export function categoryOf(id: number): Exclude<Category, 'Все товары'> {
  return [1, 2, 8].includes(id) ? 'Трубы' : id === 9 ? 'Клапаны' : 'Фитинги'
}

const productPhotos: Record<number, string> = {
  1: 'pipe-dn110.webp',
  2: 'pipe-dn110.webp',
  3: 'elbow-45.webp',
  4: 'elbow-87.webp',
  5: 'tee-dn110.webp',
  6: 'coupling-dn110.webp',
  7: 'cap-dn110.webp',
  8: 'pipe-dn160.webp',
  9: 'valve-dn110.webp',
  10: 'tee-dn160-110.webp',
}

export function photoForProduct(id: number) {
  return `${import.meta.env.BASE_URL}products/${productPhotos[id]}`
}
