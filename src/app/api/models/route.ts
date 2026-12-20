import { NextRequest, NextResponse } from 'next/server'
import { getMake, getModels } from '@/lib/brand-data'

// Models of one make for the home-page car finder: [{ id, name, slug }], DB models plus catalogue generations, natural order, no duplicates.
export async function GET(req: NextRequest) {
  const makeSlug = req.nextUrl.searchParams.get('make')
  if (!makeSlug) return NextResponse.json([])
  const make = await getMake(makeSlug)
  if (!make) return NextResponse.json([])
  return NextResponse.json(await getModels(make.id, make.slug), {
    headers: { 'Cache-Control': 'public, s-maxage=600, stale-while-revalidate=86400' },
  })
}
