'use client'

import Image from 'next/image'
import Link from 'next/link'
import {type SanityDocument} from 'next-sanity'
import {useCallback, useEffect, useRef, useState} from 'react'

import {urlFor} from '@/sanity/image'

type ArtistsListProps = {
  initialArtists: SanityDocument[]
  pageSize: number
}

function escapeRegExp(value: string): string {
  return value.replace(/[.*+?^${}()|[\]\\]/g, '\\$&')
}

function highlightMatch(text: string | undefined, query: string) {
  if (!text) return null
  const trimmedQuery = query.trim()
  if (!trimmedQuery) return text

  const regex = new RegExp(`(${escapeRegExp(trimmedQuery)})`, 'ig')
  return text.split(regex).map((part, index) => {
    if (part.toLowerCase() === trimmedQuery.toLowerCase()) {
      return (
        <mark key={`${part}-${index}`} className="bg-transparent font-extrabold text-yellow-200">
          {part}
        </mark>
      )
    }
    return <span key={`${part}-${index}`}>{part}</span>
  })
}

export default function ArtistsList({initialArtists, pageSize}: ArtistsListProps) {
  const [artists, setArtists] = useState(initialArtists)
  const [searchInput, setSearchInput] = useState('')
  const [searchQuery, setSearchQuery] = useState('')
  const [visibleIds, setVisibleIds] = useState<Set<string>>(new Set())
  const [isLoading, setIsLoading] = useState(false)
  const [hasMore, setHasMore] = useState(initialArtists.length === pageSize)
  const sentinelRef = useRef<HTMLDivElement | null>(null)
  const searchInputRef = useRef<HTMLInputElement | null>(null)
  const didInitRef = useRef(false)
  const revealFrameRef = useRef<number | null>(null)

  const revealArtists = useCallback((ids: string[]) => {
    if (revealFrameRef.current !== null) {
      window.cancelAnimationFrame(revealFrameRef.current)
    }

    revealFrameRef.current = window.requestAnimationFrame(() => {
      setVisibleIds((prev) => {
        const next = new Set(prev)
        ids.forEach((id) => next.add(id))
        return next
      })
    })
  }, [])

  const fetchArtistsPage = useCallback(
    async (start: number, query: string) => {
      const params = new URLSearchParams({
        start: String(start),
        limit: String(pageSize),
      })
      if (query) {
        params.set('q', query)
      }

      const response = await fetch(`/api/artists?${params.toString()}`)
      if (!response.ok) throw new Error('Failed to fetch artists')
      return (await response.json()) as {artists: SanityDocument[]}
    },
    [pageSize]
  )

  const loadMore = useCallback(async () => {
    if (isLoading || !hasMore) return

    setIsLoading(true)
    try {
      const start = artists.length
      const data = await fetchArtistsPage(start, searchQuery)
      if (data.artists.length === 0) {
        setHasMore(false)
        return
      }

      setArtists((prev) => [...prev, ...data.artists])
      const addedIds = data.artists.map((artist) => artist._id)
      revealArtists(addedIds)

      if (data.artists.length < pageSize) {
        setHasMore(false)
      }
    } finally {
      setIsLoading(false)
    }
  }, [artists.length, fetchArtistsPage, hasMore, isLoading, searchQuery])

  useEffect(() => {
    const timeout = window.setTimeout(() => {
      setSearchQuery(searchInput.trim())
    }, 250)
    return () => window.clearTimeout(timeout)
  }, [searchInput])

  useEffect(() => {
    const sentinel = sentinelRef.current
    if (!sentinel || !hasMore) return

    const observer = new IntersectionObserver(
      (entries) => {
        const [entry] = entries
        if (entry?.isIntersecting) {
          void loadMore()
        }
      },
      {rootMargin: '300px'}
    )

    observer.observe(sentinel)
    return () => observer.disconnect()
  }, [hasMore, loadMore])

  useEffect(() => {
    revealArtists(initialArtists.map((artist) => artist._id))
    return () => {
      if (revealFrameRef.current !== null) {
        window.cancelAnimationFrame(revealFrameRef.current)
      }
    }
  }, [initialArtists, revealArtists])

  useEffect(() => {
    if (!didInitRef.current) {
      didInitRef.current = true
      return
    }

    let cancelled = false

    const loadFirstPage = async () => {
      setIsLoading(true)
      try {
        const data = await fetchArtistsPage(0, searchQuery)
        if (cancelled) return

        setArtists(data.artists)
        setVisibleIds(new Set())
        revealArtists(data.artists.map((artist) => artist._id))
        setHasMore(data.artists.length === pageSize)
      } finally {
        if (!cancelled) {
          setIsLoading(false)
        }
      }
    }

    void loadFirstPage()

    return () => {
      cancelled = true
    }
  }, [fetchArtistsPage, pageSize, searchQuery])

  return (
    <>
      <div className="mb-6">
        <div className="relative">
          <input
            ref={searchInputRef}
            type="text"
            value={searchInput}
            onChange={(event) => setSearchInput(event.target.value)}
            placeholder="Search artists..."
            className="w-full rounded-lg border border-gray-300 bg-white px-4 py-2 pr-10 text-sm text-gray-900 outline-none transition focus:border-gray-500"
          />
          {searchInput ? (
            <button
              type="button"
              onClick={() => {
                setSearchInput('')
                searchInputRef.current?.focus()
              }}
              aria-label="Clear search"
              className="absolute right-2 top-1/2 inline-flex h-6 w-6 -translate-y-1/2 items-center justify-center rounded-full text-gray-500 transition hover:bg-gray-100 hover:text-gray-700"
            >
              ×
            </button>
          ) : null}
        </div>
      </div>

      <ul className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-5">
        {artists.map((artist) => (
          <li
            key={artist._id}
            className={`transition-all duration-500 ${
              visibleIds.has(artist._id) ? 'translate-y-0 opacity-100' : 'translate-y-2 opacity-0'
            }`}
          >
            <Link
              href={`/${artist.slug.current}`}
              className="group relative block aspect-square overflow-hidden rounded-xl"
            >
              {artist.photo?.asset?._ref ? (
                <Image
                  src={urlFor(artist.photo).width(900).height(900).fit('crop').url()}
                  alt={artist.name ?? 'Artist image'}
                  fill
                  sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 33vw"
                  className="object-cover transition-transform duration-300 group-hover:scale-105"
                />
              ) : null}

              <div className="pointer-events-none absolute inset-0 bg-linear-to-t from-black/70 via-black/20 to-transparent" />

              <div className="w-full absolute bottom-4 right-3 text-right text-white">
                <h2 className="text-xl font-semibold leading-none transition-transform duration-300 group-hover:-translate-y-8">
                  {highlightMatch(artist.name, searchQuery)}
                </h2>
                <p className="pointer-events-none absolute bottom-0 right-0 flex translate-y-full items-center gap-1 text-sm tracking-wide opacity-0 transition-all duration-300 group-hover:translate-y-0 group-hover:opacity-100">
                  <span>See Events</span>
                  <svg
                    aria-hidden="true"
                    viewBox="0 0 20 20"
                    fill="none"
                    className="h-4 w-4"
                  >
                    <path
                      d="M4 10h11M10 5l5 5-5 5"
                      stroke="currentColor"
                      strokeWidth="1.75"
                      strokeLinecap="round"
                      strokeLinejoin="round"
                    />
                  </svg>
                </p>
              </div>
            </Link>
          </li>
        ))}
      </ul>

      <div ref={sentinelRef} className="h-8" />
      <div
        aria-hidden={!isLoading}
        className={`mt-2 flex justify-center transition-opacity duration-300 ${
          isLoading ? 'opacity-100' : 'opacity-0'
        }`}
      >
        <div
          className={`h-6 w-6 rounded-full border-2 border-gray-300 border-t-gray-700 ${
            isLoading ? 'animate-spin' : ''
          }`}
        />
      </div>
      {!hasMore && artists.length > 0 ? (
        <p className="mb-6 text-center text-sm text-gray-500">That's all the artists we have for now</p>
      ) : null}
      {!isLoading && artists.length === 0 ? (
        <p className="mb-6 text-center text-sm text-gray-500">No artists found.</p>
      ) : null}
    </>
  )
}
