export function compactProductName(name: string): string {
  return name
    .replace(/\s+для наружной канализации/g, '')
    .replace(/\s+наружной канализации/g, '')
    .replace(/\s+канализационный/g, '')
    .replace(/\s+соединительная/g, '')
    .replace(/^Труба ПВХ (Sinikon\b)/, '$1')
    .replace(
      /, (\d{4}) мм(?=$|[\s,])/g,
      (_, millimeters: string) =>
        `, ${(Number(millimeters) / 1000).toString().replace('.', ',')} м`,
    )
    .replace(/\s{2,}/g, ' ')
    .trim()
}
