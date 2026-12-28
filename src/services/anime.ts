export interface AnimeGenre {
  mal_id: number
  type: string
  name: string
  url: string
}

export interface AnimeStudio {
  mal_id: number
  type: string
  name: string
  url: string
}

export interface Anime {
  mal_id: number
  title: string
  synopsis: string
  score: number

  images: {
    jpg: {
      image_url: string
      large_image_url: string
    }
  }
  cover_image?: string | null
  genres?: AnimeGenre[]
  aired?: {
    from?: string
    [key: string]: unknown
  }
  episodes?: number
  trailer?: string
  studios?: AnimeStudio[]
  rating?: string
  characters?: string[]
}

export interface AnimeCharacter {
  character: {
    mal_id: number
    url: string
    images: {
      jpg: {
        image_url: string
      }
    }
    name: string
  }
  role: string
  favorites: number
}

export interface AnimeEpisode {
  mal_id: number
  url: string
  title: string
  title_japanese: string
  title_romanji: string
  duration: number
  aired: string
  filler: boolean
  recap: boolean
  forum_url: string
}

export interface AnimeRelation {
  relation: string
  entry: {
    mal_id: number
    type: string
    name: string
    url: string
    image_url?: string
  }[]
}

const KITSU_BASE = "https://kitsu.io/api/edge"
const KITSU_HEADERS = {
  Accept: "application/vnd.api+json",
  "Content-Type": "application/vnd.api+json",
}

function mapKitsuAnime(item: any, included: any[] = []): Anime {
  const attrs = item.attributes || {}
  const rawRating = attrs.averageRating ? Number(attrs.averageRating) : 0
  const score = Number.isFinite(rawRating) && rawRating > 0 ? rawRating / 10 : 0
  const posterLarge =
    attrs.posterImage?.large ||
    attrs.posterImage?.original ||
    attrs.posterImage?.medium ||
    attrs.posterImage?.small ||
    ""
  const posterMedium =
    attrs.posterImage?.medium ||
    attrs.posterImage?.large ||
    attrs.posterImage?.original ||
    ""
  const coverImage =
    attrs.coverImage?.large || attrs.coverImage?.original || null

  const genreRels: { id: string; type: string }[] =
    item.relationships?.genres?.data || []
  const genres: AnimeGenre[] = genreRels
    .map((rel) => {
      const match = included.find(
        (inc) => inc.type === "genres" && inc.id === rel.id
      )
      if (!match) return null
      return {
        mal_id: Number(match.id) || 0,
        type: "genre",
        name: match.attributes?.name || "",
        url: "",
      }
    })
    .filter(Boolean) as AnimeGenre[]

  return {
    mal_id: Number(item.id),
    title:
      attrs.canonicalTitle ||
      attrs.titles?.en ||
      attrs.titles?.en_jp ||
      "Unknown Anime",
    synopsis: attrs.synopsis || attrs.description || "",
    score,
    images: {
      jpg: {
        image_url: posterMedium,
        large_image_url: posterLarge,
      },
    },
    cover_image: coverImage,
    genres,
    aired: {
      from: attrs.startDate || undefined,
    },
    episodes: attrs.episodeCount || 0,
    trailer: attrs.youtubeVideoId
      ? `https://www.youtube.com/watch?v=${attrs.youtubeVideoId}`
      : undefined,
    studios: [],
    rating: attrs.ageRating || attrs.ageRatingGuide || undefined,
  }
}

async function fetchKitsuList(query: string): Promise<Anime[]> {
  try {
    const response = await fetch(`${KITSU_BASE}/anime?${query}`, {
      headers: KITSU_HEADERS,
    })
    if (!response.ok) {
      throw new Error(`Failed to fetch from Kitsu: ${response.status}`)
    }
    const data = await response.json()
    if (!Array.isArray(data?.data)) return []
    return data.data.map((item: any) => mapKitsuAnime(item, data.included || []))
  } catch (error) {
    console.error("Error fetching Kitsu anime list:", error)
    return []
  }
}

// ============================================================================
// 1. TRENDING & SEASONAL ANIME SERVICES
// ============================================================================

/**
 * Fetches the top anime list ranked by rating from Kitsu API.
 */
export async function getTopAnime(): Promise<Anime[]> {
  return fetchKitsuList("sort=-averageRating&page[limit]=20")
}

/**
 * Fetches the currently airing anime list sorted by popularity from Kitsu API.
 */
export async function getSeasonNow(): Promise<Anime[]> {
  return fetchKitsuList("filter[status]=current&sort=-userCount&page[limit]=20")
}

// ============================================================================
// 2. DETAILED RESOURCE RETRIEVAL SERVICES
// ============================================================================

/**
 * Fetches full details for a specific Anime by its Kitsu ID.
 */
export async function getAnimeDetails(id: number): Promise<Anime> {
  const response = await fetch(`${KITSU_BASE}/anime/${id}?include=genres`, {
    headers: KITSU_HEADERS,
  })
  if (!response.ok) {
    throw new Error(`Failed to fetch anime details: ${response.status}`)
  }
  const data = await response.json()
  return mapKitsuAnime(data.data, data.included || [])
}

/**
 * Fetches the characters list (including names, images, and roles) for a specific Anime.
 */
export async function getAnimeCharacters(
  id: number
): Promise<AnimeCharacter[]> {
  const response = await fetch(
    `${KITSU_BASE}/anime/${id}/characters?include=character&page[limit]=12`,
    { headers: KITSU_HEADERS }
  )
  if (!response.ok) return []
  const data = await response.json()
  const included: any[] = data.included || []

  return (data.data || [])
    .map((entry: any) => {
      const charRelId = entry.relationships?.character?.data?.id
      const char = included.find(
        (inc) => inc.type === "characters" && inc.id === charRelId
      )
      if (!char) return null
      const attrs = char.attributes || {}
      return {
        character: {
          mal_id: Number(char.id) || 0,
          url: "",
          images: {
            jpg: {
              image_url:
                attrs.image?.original || attrs.image?.medium || "",
            },
          },
          name: attrs.canonicalName || attrs.name || "Unknown",
        },
        role: entry.attributes?.role || "",
        favorites: 0,
      }
    })
    .filter(Boolean) as AnimeCharacter[]
}

/**
 * Fetches the episodes list (including titles and air dates) for a specific Anime.
 */
export async function getAnimeEpisodes(id: number): Promise<AnimeEpisode[]> {
  const response = await fetch(
    `${KITSU_BASE}/anime/${id}/episodes?page[limit]=20`,
    { headers: KITSU_HEADERS }
  )
  if (!response.ok) return []
  const data = await response.json()

  return (data.data || []).map((ep: any) => {
    const attrs = ep.attributes || {}
    const epNum = attrs.number || Number(ep.id) || 0
    return {
      mal_id: epNum,
      url: "",
      title: attrs.canonicalTitle || attrs.titles?.en_jp || `Episode ${epNum}`,
      title_japanese: attrs.titles?.ja_jp || "",
      title_romanji: attrs.titles?.en_jp || "",
      duration: attrs.length || 0,
      aired: attrs.airdate || "",
      filler: false,
      recap: false,
      forum_url: "",
    }
  })
}

/**
 * Fetches sequels, prequels, and other relations for a specific Anime.
 */
export async function getAnimeRelations(id: number): Promise<AnimeRelation[]> {
  const response = await fetch(
    `${KITSU_BASE}/anime/${id}/media-relationships?include=destination&page[limit]=12`,
    { headers: KITSU_HEADERS }
  )
  if (!response.ok) return []
  const data = await response.json()
  const included: any[] = data.included || []

  return (data.data || [])
    .map((rel: any) => {
      const destRel = rel.relationships?.destination?.data
      if (!destRel) return null
      const dest = included.find(
        (inc) => inc.type === destRel.type && inc.id === destRel.id
      )
      if (!dest) return null
      const attrs = dest.attributes || {}
      return {
        relation: rel.attributes?.role || "",
        entry: [
          {
            mal_id: Number(dest.id) || 0,
            type: dest.type || "anime",
            name:
              attrs.canonicalTitle ||
              attrs.titles?.en ||
              attrs.titles?.en_jp ||
              "Related Title",
            url: "",
            image_url:
              attrs.posterImage?.medium ||
              attrs.posterImage?.large ||
              attrs.posterImage?.original ||
              "",
          },
        ],
      }
    })
    .filter(Boolean) as AnimeRelation[]
}

// ============================================================================
// 3. GENRE-SPECIFIC ANIME SERVICES
// ============================================================================

/**
 * Fetches Action anime sorted by popularity.
 */
export async function getActionAnime(): Promise<Anime[]> {
  return fetchKitsuList("filter[categories]=action&sort=-userCount&page[limit]=20")
}

/**
 * Fetches Comedy anime sorted by popularity.
 */
export async function getComedyAnime(): Promise<Anime[]> {
  return fetchKitsuList("filter[categories]=comedy&sort=-userCount&page[limit]=20")
}

/**
 * Fetches Romance anime sorted by popularity.
 */
export async function getRomanceAnime(): Promise<Anime[]> {
  return fetchKitsuList("filter[categories]=romance&sort=-userCount&page[limit]=20")
}

/**
 * Fetches Shonen anime sorted by popularity.
 */
export async function getShonenAnime(): Promise<Anime[]> {
  return fetchKitsuList("filter[categories]=shounen&sort=-userCount&page[limit]=20")
}

/**
 * Searches anime on Kitsu API by text query.
 */
export async function searchAnime(query: string): Promise<Anime[]> {
  if (!query.trim()) return []
  return fetchKitsuList(
    `filter[text]=${encodeURIComponent(query)}&page[limit]=6`
  )
}

// ============================================================================
// 4. KITSU ANIME BANNER SERVICES
// ============================================================================

export interface KitsuAnimeBanner {
  id: string
  title: string
  synopsis: string
  coverImage: string
  posterImage: string
}

/**
 * Fetches popular anime from Kitsu API to get high-quality landscape cover images for the hero banner.
 */
export async function getKitsuAnimeBanners(): Promise<KitsuAnimeBanner[]> {
  try {
    const response = await fetch(
      `${KITSU_BASE}/anime?sort=-userCount&page[limit]=15`,
      { headers: KITSU_HEADERS }
    )
    if (!response.ok) {
      throw new Error(`Failed to fetch from Kitsu: ${response.status}`)
    }
    const data = await response.json()
    const results: KitsuAnimeBanner[] = []

    if (data && data.data) {
      for (const item of data.data) {
        const attrs = item.attributes
        if (
          attrs &&
          attrs.coverImage &&
          (attrs.coverImage.large || attrs.coverImage.original)
        ) {
          results.push({
            id: item.id,
            title:
              attrs.canonicalTitle ||
              attrs.titles?.en ||
              attrs.titles?.en_jp ||
              "Unknown Anime",
            synopsis: attrs.synopsis || attrs.description || "",
            coverImage: attrs.coverImage.large || attrs.coverImage.original,
            posterImage:
              attrs.posterImage?.medium || attrs.posterImage?.original || "",
          })
        }
      }
    }
    return results
  } catch (error) {
    console.error("Error fetching Kitsu anime banners:", error)
    return []
  }
}

/**
 * Fetches the banner/cover image for a specific anime from Kitsu API using its title.
 */
export async function getKitsuAnimeBannerByTitle(
  title: string
): Promise<string | null> {
  try {
    const response = await fetch(
      `${KITSU_BASE}/anime?filter[text]=${encodeURIComponent(title)}&page[limit]=1`,
      { headers: KITSU_HEADERS }
    )
    if (!response.ok) {
      throw new Error(`Failed to fetch from Kitsu: ${response.status}`)
    }
    const data = await response.json()
    if (data && data.data && data.data.length > 0) {
      const attrs = data.data[0].attributes
      if (attrs && attrs.coverImage) {
        return attrs.coverImage.large || attrs.coverImage.original || null
      }
    }
    return null
  } catch (error) {
    console.error("Error fetching Kitsu anime banner by title:", error)
    return null
  }
}
