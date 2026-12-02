import { useMemo } from 'react'
import useSWR from 'swr'

const SEED = Math.floor(Math.random() * 2147483646) + 1

function seededShuffle(list) {
  let state = SEED
  const random = () => {
    state = (state * 16807) % 2147483647
    return (state - 1) / 2147483646
  }
  const result = [...list]
  for (let i = result.length - 1; i > 0; i--) {
    const j = Math.floor(random() * (i + 1))
    ;[result[i], result[j]] = [result[j], result[i]]
  }
  return result
}

function featuredFirst(list, featuredIds) {
  const rank = new Map(featuredIds.map((id, index) => [id, index]))
  const pinned = list.filter((p) => rank.has(p.id)).sort((a, b) => rank.get(a.id) - rank.get(b.id))
  const rest = seededShuffle(list.filter((p) => !rank.has(p.id)))
  return [...pinned, ...rest]
}

async function fetcher(url) {
  const response = await fetch(url)
  const data = await response.json().catch(() => ({}))
  if (!response.ok || data.error) throw new Error(data.message || 'Galerija trenutno nije dostupna.')
  return data
}

export function useFeed() {
  const { data, error, isLoading, mutate } = useSWR('/api/feed', fetcher, {
    refreshInterval: 300000,
    revalidateOnFocus: false,
    keepPreviousData: true,
  })

  return useMemo(() => {
    const rawStreet = data?.street || []
    const rawPortfolio = data?.portfolio || []
    const all = [...rawStreet, ...rawPortfolio]
    const byId = new Map(all.map((p) => [p.id, p]))
    const featuredIds = (data?.featured || []).filter((id) => byId.has(id))

    const street = featuredFirst(rawStreet, featuredIds)
    const portfolio = featuredFirst(rawPortfolio, featuredIds)

    const featuredPhotos = featuredIds.map((id) => byId.get(id))
    const highlights = featuredPhotos.length >= 6
      ? featuredPhotos
      : [...featuredPhotos, ...seededShuffle(all.filter((p) => !featuredIds.includes(p.id)))].slice(0, 12)

    const groups = new Map()
    for (const photo of all) {
      const isRoot = photo.album === 'Street' || photo.album === 'Portfolio'
      if (isRoot) continue
      if (!groups.has(photo.album)) groups.set(photo.album, { title: photo.album, kind: photo.kind, photos: [] })
      groups.get(photo.album).photos.push(photo)
    }
    const albums = [
      { title: 'Street', subtitle: 'Autorski radovi', kind: 'street', photos: street },
      { title: 'Portfolio', subtitle: 'Komercijalna fotografija', kind: 'portfolio', photos: portfolio },
      ...Array.from(groups.values()).map((g) => ({ ...g, subtitle: g.kind === 'street' ? 'Street album' : 'Portfolio album', photos: featuredFirst(g.photos, featuredIds) })),
    ].filter((a) => a.photos.length)

    return {
      loading: isLoading && !data,
      error,
      mutate,
      adminEnabled: Boolean(data?.adminEnabled),
      updatedAt: data?.updatedAt,
      rawStreet,
      rawPortfolio,
      street,
      portfolio,
      featuredIds,
      highlights,
      albums,
      subAlbums: {
        street: data?.albums?.street || [],
        portfolio: data?.albums?.portfolio || [],
      },
    }
  }, [data, error, isLoading, mutate])
}
