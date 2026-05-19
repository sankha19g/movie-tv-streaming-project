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
  }[]
}

// ============================================================================
// 1. TRENDING & SEASONAL ANIME SERVICES
// ============================================================================

/**
 * Fetches the top anime list ranked by popularity/rating from Jikan API.
 */
export async function getTopAnime(): Promise<Anime[]> {
  const response = await fetch(
    "https://api.jikan.moe/v4/top/anime"
  )

  const data = await response.json()

  return data.data
}

/**
 * Fetches the currently airing anime list for the current season.
 */
export async function getSeasonNow(): Promise<Anime[]> {
  const response = await fetch(
    "https://api.jikan.moe/v4/seasons/now"
  )

  const data = await response.json()

  return data.data
}

// ============================================================================
// 2. DETAILED RESOURCE RETRIEVAL SERVICES
// ============================================================================

/**
 * Fetches full details for a specific Anime by its unique MyAnimeList (MAL) ID.
 */
export async function getAnimeDetails(id: number): Promise<Anime> {
  const response = await fetch(
    `https://api.jikan.moe/v4/anime/${id}/full`
  )

  const data = await response.json()

  return data.data
}

/**
 * Fetches the characters list (including names, images, and roles) for a specific Anime.
 */
export async function getAnimeCharacters(id: number): Promise<AnimeCharacter[]> {
  const response = await fetch(
    `https://api.jikan.moe/v4/anime/${id}/characters`
  )

  const data = await response.json()

  return data.data
}

/**
 * Fetches the episodes list (including titles and air dates) for a specific Anime.
 */
export async function getAnimeEpisodes(id: number): Promise<AnimeEpisode[]> {
  const response = await fetch(
    `https://api.jikan.moe/v4/anime/${id}/episodes`
  )

  const data = await response.json()

  return data.data
}

/**
 * Fetches sequels, prequels, and other relations for a specific Anime.
 */
export async function getAnimeRelations(id: number): Promise<AnimeRelation[]> {
  const response = await fetch(
    `https://api.jikan.moe/v4/anime/${id}/relations`
  )

  const data = await response.json()

  return data.data
}

// ============================================================================
// 3. GENRE-SPECIFIC ANIME SERVICES
// ============================================================================

/**
 * Fetches Action anime (Genre ID: 1) sorted by popularity.
 */
export async function getActionAnime(): Promise<Anime[]> {
  const response = await fetch(
    "https://api.jikan.moe/v4/anime?genres=1&order_by=members&sort=desc"
  )
  const data = await response.json()
  return data.data || []
}

/**
 * Fetches Comedy anime (Genre ID: 4) sorted by popularity.
 */
export async function getComedyAnime(): Promise<Anime[]> {
  const response = await fetch(
    "https://api.jikan.moe/v4/anime?genres=4&order_by=members&sort=desc"
  )
  const data = await response.json()
  return data.data || []
}

/**
 * Fetches Romance anime (Genre ID: 22) sorted by popularity.
 */
export async function getRomanceAnime(): Promise<Anime[]> {
  const response = await fetch(
    "https://api.jikan.moe/v4/anime?genres=22&order_by=members&sort=desc"
  )
  const data = await response.json()
  return data.data || []
}

/**
 * Fetches Shonen anime (Demographic ID: 27) sorted by popularity.
 */
export async function getShonenAnime(): Promise<Anime[]> {
  const response = await fetch(
    "https://api.jikan.moe/v4/anime?genres=27&order_by=members&sort=desc"
  )
  const data = await response.json()
  return data.data || []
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
      "https://kitsu.io/api/edge/anime?sort=-userCount&page[limit]=15",
      {
        headers: {
          "Accept": "application/vnd.api+json",
          "Content-Type": "application/vnd.api+json"
        }
      }
    )
    if (!response.ok) {
      throw new Error(`Failed to fetch from Kitsu: ${response.status}`)
    }
    const data = await response.json()
    const results: KitsuAnimeBanner[] = []

    if (data && data.data) {
      for (const item of data.data) {
        const attrs = item.attributes
        // We only want items that actually have a high quality cover image/banner
        if (attrs && attrs.coverImage && (attrs.coverImage.large || attrs.coverImage.original)) {
          results.push({
            id: item.id,
            title: attrs.canonicalTitle || attrs.titles?.en || attrs.titles?.en_jp || "Unknown Anime",
            synopsis: attrs.synopsis || attrs.description || "",
            coverImage: attrs.coverImage.large || attrs.coverImage.original,
            posterImage: attrs.posterImage?.medium || attrs.posterImage?.original || ""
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
export async function getKitsuAnimeBannerByTitle(title: string): Promise<string | null> {
  try {
    const response = await fetch(
      `https://kitsu.io/api/edge/anime?filter[text]=${encodeURIComponent(title)}&page[limit]=1`,
      {
        headers: {
          "Accept": "application/vnd.api+json",
          "Content-Type": "application/vnd.api+json"
        }
      }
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