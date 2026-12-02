import { NextRequest, NextResponse } from 'next/server'
import { createClient, createServiceClient } from '@/lib/supabase/server'
import { slugify } from '@/lib/slugify'

export async function GET() {
  const supabase = await createClient()
  const { data, error } = await supabase
    .from('partners')
    .select('*')
    .order('position')

  if (error) return NextResponse.json({ error: error.message }, { status: 500 })
  return NextResponse.json(data)
}

export async function POST(req: NextRequest) {
  const supabase = await createClient()
  const { data: { user } } = await supabase.auth.getUser()
  if (!user) return NextResponse.json({ error: 'Unauthorized' }, { status: 401 })

  const body = await req.json()
  const { name, city, address, phone, hours } = body
  const baseSlug = slugify(body.slug || '') || slugify(name || '')

  if (!name || !baseSlug || !city || !address || !phone || !hours) {
    return NextResponse.json({ error: 'Missing required fields' }, { status: 400 })
  }

  const service = createServiceClient()

  // Two partners with the same name get kostas-garage, kostas-garage-2, ...
  const { data: taken } = await service.from('partners').select('slug').like('slug', `${baseSlug}%`)
  const takenSet = new Set((taken ?? []).map(p => p.slug as string))
  let slug = baseSlug
  for (let n = 2; takenSet.has(slug); n++) slug = `${baseSlug}-${n}`

  const { data, error } = await service
    .from('partners')
    .insert({ name, slug, city, address, phone, hours, published: true, position: 0 })
    .select('*')
    .single()

  if (error) return NextResponse.json({ error: error.message }, { status: 500 })
  return NextResponse.json(data)
}
