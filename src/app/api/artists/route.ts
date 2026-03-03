import {type SanityDocument} from 'next-sanity'
import {NextRequest, NextResponse} from 'next/server'

import {client} from '@/sanity/client'

const DEFAULT_LIMIT = 12

export async function GET(request: NextRequest) {
  const searchParams = request.nextUrl.searchParams
  const startParam = searchParams.get('start') ?? '0'
  const limitParam = searchParams.get('limit') ?? String(DEFAULT_LIMIT)
  const qParam = searchParams.get('q')?.trim()

  const start = Number(startParam)
  const limit = Number(limitParam)

  if (
    !Number.isInteger(start) ||
    !Number.isInteger(limit) ||
    start < 0 ||
    limit <= 0 ||
    limit > 100
  ) {
    return NextResponse.json({error: 'Invalid query params'}, {status: 400})
  }

  const end = start + limit
  const q = qParam ? `*${qParam.replace(/\s+/g, '*')}*` : undefined
  const query = `*[_type == "artist" && defined(photo.asset._ref)${
    q ? ' && name match $q' : ''
  }] | order(name asc) [$start...$end]{_id, name, slug, photo}`
  const queryParams = q ? {start, end, q} : {start, end}
  const artists = await client.fetch<SanityDocument[]>(query, queryParams, {next: {revalidate: 30}})

  return NextResponse.json({artists})
}
