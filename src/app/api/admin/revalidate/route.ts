import { NextResponse } from 'next/server'
import { createClient } from '@/lib/supabase/server'
import { revalidateSite } from '@/lib/revalidate'

export async function POST() {
  const supabase = await createClient()
  const { data: { user } } = await supabase.auth.getUser()
  if (!user) return NextResponse.json({ error: 'Unauthorized' }, { status: 401 })

  revalidateSite()
  return NextResponse.json({ ok: true })
}
