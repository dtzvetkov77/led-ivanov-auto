// Bulgarian Cyrillic → Latin (official streamlined system), so URLs stay plain ASCII.
const BG_TO_LATIN: Record<string, string> = {
  а: 'a', б: 'b', в: 'v', г: 'g', д: 'd', е: 'e', ж: 'zh', з: 'z', и: 'i', й: 'y',
  к: 'k', л: 'l', м: 'm', н: 'n', о: 'o', п: 'p', р: 'r', с: 's', т: 't', у: 'u',
  ф: 'f', х: 'h', ц: 'ts', ч: 'ch', ш: 'sh', щ: 'sht', ъ: 'a', ь: 'y', ю: 'yu', я: 'ya',
  // Russian/Ukrainian letters that turn up in brand names
  ё: 'yo', ы: 'y', э: 'e', є: 'ye', і: 'i', ї: 'yi', ґ: 'g',
}

export function transliterate(text: string): string {
  return Array.from(text.toLowerCase(), ch => BG_TO_LATIN[ch] ?? ch).join('')
}

// "Автосервиз при Нено" → "avtoserviz-pri-neno". Output only contains a-z, 0-9 and single dashes.
export function slugify(text: string): string {
  return transliterate(text)
    .normalize('NFKD')
    .replace(/[̀-ͯ]/g, '') // strip accents: "é" → "e"
    .replace(/['’`]/g, '') // "Kosta's" → "kostas"
    .replace(/&/g, ' and ')
    .replace(/[^a-z0-9]+/g, '-')
    .replace(/^-+|-+$/g, '')
}
