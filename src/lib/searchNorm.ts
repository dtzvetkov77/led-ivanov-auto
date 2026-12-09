// Bulgarian phonetic keyboard → Latin, so "а4" / "голф" typed on a BG layout match "A4" / "Golf".
const PHONETIC: Record<string, string> = {
  а: 'a', б: 'b', в: 'w', г: 'g', д: 'd', е: 'e', ж: 'v', з: 'z', и: 'i', й: 'j', к: 'k', л: 'l',
  м: 'm', н: 'n', о: 'o', п: 'p', р: 'r', с: 's', т: 't', у: 'u', ф: 'f', х: 'h', ц: 'c', ч: 'ch',
  ш: 'sh', щ: 'sht', ъ: 'y', ь: 'x', ю: 'yu', я: 'q',
}

export function normSearch(s: string): string {
  return s
    .toLowerCase()
    .replace(/[а-яё]/g, c => PHONETIC[c] ?? c)
    .replace(/[\s\-_.]+/g, '')
}

// Model search inside one make: drop the make's own name, so "ауди а4" → "a4" and "ауди" → "" (show all).
export function normModelQuery(query: string, makeName: string): string {
  const make = normSearch(makeName)
  const q = normSearch(query.trim())
  return make ? q.split(make).join('') : q
}
