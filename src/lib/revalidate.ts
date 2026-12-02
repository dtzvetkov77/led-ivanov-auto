import { revalidatePath } from 'next/cache'

// Public pages (home, products, categories, gallery, blog) are ISR-cached.
// Call after any admin write so visitors see the change immediately instead of after the cache window.
export function revalidateSite() {
  revalidatePath('/', 'layout')
}
