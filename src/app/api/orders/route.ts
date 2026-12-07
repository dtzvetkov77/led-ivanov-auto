import { NextRequest, NextResponse } from 'next/server'
import { z } from 'zod'
import { createServiceClient } from '@/lib/supabase/server'
import { generateOrderNumber } from '@/lib/order-number'
import { sendOrderEmails } from '@/lib/email'
import { checkDiscountCode, discountAmount } from '@/lib/discountCodes'

const CartItemSchema = z.object({
  product_id: z.string().min(1), // may be "uuid__variantAttrs" for variation products
  name: z.string().min(1),
  slug: z.string(),
  price: z.number().positive(),
  image: z.string(),
  qty: z.number().int().positive(),
})

const sourceField = z.string().max(300).optional()
const TouchSchema = z.object({
  utm_source: sourceField,
  utm_medium: sourceField,
  utm_campaign: sourceField,
  utm_term: sourceField,
  utm_content: sourceField,
  gclid: sourceField,
  fbclid: sourceField,
  srsltid: sourceField,
  gad_source: sourceField,
  gad_campaignid: sourceField,
  referrer: sourceField,
  landing_page: sourceField,
  captured_at: sourceField,
})
const SourceSchema = TouchSchema.extend({
  first: TouchSchema.optional().catch(undefined),
  visits: z.number().int().nonnegative().max(100000).optional().catch(undefined),
})

const OrderSchema = z.object({
  customer_name: z.string().min(2).max(100),
  customer_phone: z.string().min(7).max(20),
  customer_email: z.string().email().optional().or(z.literal('')),
  delivery_address: z.string().min(5).max(200),
  delivery_city: z.string().min(2).max(100),
  courier: z.enum(['ekont', 'speedy']),
  items: z.array(CartItemSchema).min(1),
  notes: z.string().max(500).optional(),
  discount_code: z.string().max(50).optional(),
  // Invalid/odd tracking data must never block an order
  source: SourceSchema.nullish().catch(null),
})

export async function POST(req: NextRequest) {
  let body: unknown
  try {
    body = await req.json()
  } catch {
    return NextResponse.json({ error: 'Invalid request body' }, { status: 400 })
  }
  const parsed = OrderSchema.safeParse(body)
  if (!parsed.success) {
    return NextResponse.json({ error: parsed.error.flatten() }, { status: 400 })
  }

  const data = parsed.data

  // Validate and replace prices with authoritative values from DB
  // product_id may be "uuid__variantAttrs" — extract base UUID for DB lookup
  const baseIds = [...new Set(data.items.map(i => i.product_id.split('__')[0]))]
  const supabase = createServiceClient()
  const { data: dbProducts, error: productsError } = await supabase
    .from('products')
    .select('id, sku, price, sale_price, variations, published')
    .in('id', baseIds)
    .eq('published', true)

  if (productsError || !dbProducts) {
    return NextResponse.json({ error: 'Грешка при запис' }, { status: 500 })
  }

  const productMap = new Map(dbProducts.map(p => [p.id, p]))

  // Reject if any base product_id not found (unpublished or doesn't exist)
  for (const item of data.items) {
    const baseId = item.product_id.split('__')[0]
    if (!productMap.has(baseId)) {
      return NextResponse.json({ error: 'Невалиден продукт в количката' }, { status: 400 })
    }
  }

  // Replace client prices with DB prices — use variation price when applicable
  const validatedItems = data.items.map(item => {
    const baseId = item.product_id.split('__')[0]
    const dbProduct = productMap.get(baseId)!
    let price = Number(dbProduct.sale_price ?? dbProduct.price)
    let sku: string | null = dbProduct.sku ?? null

    if (item.product_id.includes('__')) {
      const attrsJson = item.product_id.slice(baseId.length + 2)
      try {
        const attrs = JSON.parse(attrsJson)
        const variation = (dbProduct.variations as Array<{ attributes: Record<string, string>; price: number; sale_price: number | null; sku?: string | null }> | null)
          ?.find(v => Object.entries(attrs).every(([k, val]) => v.attributes[k] === val))
        if (variation) {
          price = Number(variation.sale_price ?? variation.price)
          if (variation.sku) sku = variation.sku
        }
      } catch { /* malformed attrs — fall back to base price */ }
    }

    return { ...item, price, sku }
  })

  const subtotal = validatedItems.reduce((s, i) => s + i.price * i.qty, 0)

  // Discount is recalculated here; the client value is only a preview.
  // Stored in notes so admin and emails show it without a schema change.
  let total = subtotal
  let discountNote = ''
  if (data.discount_code?.trim()) {
    const discount = checkDiscountCode(data.discount_code)
    if (!discount.ok) {
      return NextResponse.json({ error: { fieldErrors: { discount_code: [discount.error] } } }, { status: 400 })
    }
    const off = discountAmount(subtotal, discount.percent)
    total = Math.round((subtotal - off) * 100) / 100
    discountNote = `Код за отстъпка ${discount.code}: -${discount.percent}% (-${off.toFixed(2)} €, без отстъпка ${subtotal.toFixed(2)} €)`
  }
  const notes = [discountNote, data.notes?.trim()].filter(Boolean).join('\n') || null

  let order_number: string
  try {
    order_number = await generateOrderNumber()
  } catch {
    return NextResponse.json({ error: 'Грешка при запис' }, { status: 500 })
  }

  const row = {
    order_number,
    customer_name: data.customer_name,
    customer_phone: data.customer_phone,
    customer_email: data.customer_email || null,
    delivery_address: data.delivery_address,
    delivery_city: data.delivery_city,
    courier: data.courier,
    items: validatedItems,
    total,
    notes,
    source: data.source ?? null,
  }
  let { data: order, error } = await supabase.from('orders').insert(row).select().single()
  // Fallback until migration 017 (orders.source) is applied
  if (error && /source/.test(error.message)) {
    const { source: _source, ...rowWithoutSource } = row // eslint-disable-line @typescript-eslint/no-unused-vars
    ;({ data: order, error } = await supabase.from('orders').insert(rowWithoutSource).select().single())
  }

  if (error) return NextResponse.json({ error: 'Грешка при запис' }, { status: 500 })

  // Stop any pending abandoned-cart reminder for this customer (no-op until migration 019)
  if (row.customer_email) {
    await supabase
      .from('abandoned_carts')
      .update({ recovered_at: new Date().toISOString() })
      .eq('email', row.customer_email.trim().toLowerCase())
      .is('recovered_at', null)
  }

  await sendOrderEmails({ ...order, source: data.source ?? null })

  return NextResponse.json({ order_number: order.order_number, total: order.total }, { status: 201 })
}
