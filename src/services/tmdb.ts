export interface Movie {
  id: number
  title: string
  release_date: string
  poster_path: string
  vote_average: number
  backdrop_path: string
  overview: string
}

export interface MovieDetails extends Movie {
  backdrop_path: string
  release_date: string
  overview: string
  runtime: number
  genres: { id: number; name: string }[]
  belongs_to_collection?: {
    id: number
    name: string
    poster_path: string
    backdrop_path: string
  } | null
  production_companies?: { id: number; name: string; logo_path: string | null; origin_country: string }[]
  videos?: { results: any[] }
}

export interface TV {
  id: number
  name: string
  first_air_date: string
  overview: string
  poster_path: string
  backdrop_path: string
  vote_average: number
}

export interface TVDetails extends TV {
  number_of_seasons: number
  number_of_episodes: number
  genres: { id: number; name: string }[]
  production_companies?: { id: number; name: string; logo_path: string | null; origin_country: string }[]
  episode_run_time?: number[]
  videos?: { results: any[] }
}

const API_KEY = import.meta.env.VITE_TMDB_API_KEY

const BASE_URL = "https://api.themoviedb.org/3"

// ============================================================================
// 1. TRENDING & POPULAR CONTENT SERVICES
// ============================================================================

/**
 * Fetches the weekly trending movies list from TMDB.
 */
export async function getTrendingMovies(): Promise<Movie[]> {
  const response = await fetch(
    `${BASE_URL}/trending/movie/week?api_key=${API_KEY}`
  )

  const data = await response.json()

  return data.results
}

/**
 * Fetches popular movies currently playing or trending on TMDB.
 */
export async function getPopularMovies(): Promise<Movie[]> {
  const response = await fetch(
    `${BASE_URL}/movie/popular?api_key=${API_KEY}`
  )

  const data = await response.json()

  return data.results
}

/**
 * Fetches top rated movies on TMDB.
 */
export async function getTopRatedMovies(): Promise<Movie[]> {
  const response = await fetch(
    `${BASE_URL}/movie/top_rated?api_key=${API_KEY}`
  )

  const data = await response.json()

  return data.results
}

/**
 * Fetches upcoming movies on TMDB.
 */
export async function getUpcomingMovies(): Promise<Movie[]> {
  const response = await fetch(
    `${BASE_URL}/movie/upcoming?api_key=${API_KEY}`
  )

  const data = await response.json()

  return data.results
}

/**
 * Fetches movies currently playing in theatres on TMDB.
 */
export async function getNowPlayingMovies(): Promise<Movie[]> {
  const response = await fetch(
    `${BASE_URL}/movie/now_playing?api_key=${API_KEY}`
  )

  const data = await response.json()

  return data.results
}

/**
 * Helper to normalize TV show properties to align with Movie properties.
 */
function normalizeTV(results: any[]): Movie[] {
  if (!results) return []
  return results.map((tv: any) => ({
    ...tv,
    title: tv.name || tv.title || "",
    release_date: tv.first_air_date || tv.release_date || ""
  }))
}

/**
 * Fetches popular TV shows currently playing or trending on TMDB.
 */
export async function getPopularTVShows(): Promise<Movie[]> {
  const response = await fetch(
    `${BASE_URL}/tv/popular?api_key=${API_KEY}`
  )

  const data = await response.json()

  return normalizeTV(data.results)
}

/**
 * Fetches the weekly trending TV shows from TMDB.
 */
export async function getTrendingTVShows(): Promise<Movie[]> {
  const response = await fetch(
    `${BASE_URL}/trending/tv/week?api_key=${API_KEY}`
  )

  const data = await response.json()

  return normalizeTV(data.results)
}

/**
 * Fetches top rated TV shows from TMDB.
 */
export async function getTopRatedTVShows(): Promise<Movie[]> {
  const response = await fetch(
    `${BASE_URL}/tv/top_rated?api_key=${API_KEY}`
  )

  const data = await response.json()

  return normalizeTV(data.results)
}

/**
 * Fetches Kids & Animated TV shows (Genre IDs: 16 (Animation) and 10762 (Kids)) from TMDB.
 */
export async function getKidsTVShows(): Promise<Movie[]> {
  const response = await fetch(
    `${BASE_URL}/discover/tv?api_key=${API_KEY}&with_genres=16,10762&sort_by=popularity.desc`
  )

  const data = await response.json()

  return normalizeTV(data.results)
}

/**
 * Fetches Action & Adventure TV shows (Genre ID: 10759) from TMDB.
 */
export async function getActionAdventureTVShows(): Promise<Movie[]> {
  const response = await fetch(
    `${BASE_URL}/discover/tv?api_key=${API_KEY}&with_genres=10759&sort_by=popularity.desc`
  )

  const data = await response.json()

  return normalizeTV(data.results)
}

/**
 * Fetches Comedy TV shows (Genre ID: 35) from TMDB.
 */
export async function getComedyTVShows(): Promise<Movie[]> {
  const response = await fetch(
    `${BASE_URL}/discover/tv?api_key=${API_KEY}&with_genres=35&sort_by=popularity.desc`
  )

  const data = await response.json()

  return normalizeTV(data.results)
}

/**
 * Fetches Sci-Fi & Fantasy TV shows (Genre ID: 10765) from TMDB.
 */
export async function getSciFiFantasyTVShows(): Promise<Movie[]> {
  const response = await fetch(
    `${BASE_URL}/discover/tv?api_key=${API_KEY}&with_genres=10765&sort_by=popularity.desc`
  )

  const data = await response.json()

  return normalizeTV(data.results)
}

// ============================================================================
// 2. REGION-SPECIFIC (INDIAN) CONTENT SERVICES
// ============================================================================

/**
 * Fetches popular Indian (Origin: IN) movies from TMDB sorted by popularity.
 */
export async function getindianMovies(): Promise<Movie[]> {
  const response = await fetch(
    `${BASE_URL}/discover/movie?api_key=${API_KEY}&with_origin_country=IN&sort_by=popularity.desc`
  )

  const data = await response.json()

  return data.results
}

/**
 * Fetches top-rated Indian (Origin: IN) TV shows with a substantial vote count.
 */
export async function getindianTV(): Promise<Movie[]> {
  const response = await fetch(
    `${BASE_URL}/discover/tv?api_key=${API_KEY}&with_origin_country=IN&sort_by=vote_average.desc&vote_count.gte=50`
  )

  const data = await response.json()

  return normalizeTV(data.results)
}

/**
 * Fetches popular Korean TV Shows (K-Dramas) (Origin: KR) from TMDB.
 */
export async function getKoreanTVShows(): Promise<Movie[]> {
  const response = await fetch(
    `${BASE_URL}/discover/tv?api_key=${API_KEY}&with_origin_country=KR&with_original_language=ko&sort_by=popularity.desc`
  )

  const data = await response.json()

  return normalizeTV(data.results)
}

// ============================================================================
// 3. DETAILED RESOURCE RETRIEVAL SERVICES
// ============================================================================

/**
 * Fetches full details for a specific Movie by its unique TMDB movie ID.
 */
export async function getMovieDetails(id: number): Promise<MovieDetails> {
  const res = await fetch(
    `${BASE_URL}/movie/${id}?api_key=${API_KEY}&append_to_response=videos`
  )

  return res.json()
}

/**
 * Fetches the credits (cast and crew) for a specific Movie.
 */
export async function getMovieCredits(id: number): Promise<{ cast: any[] }> {
  const response = await fetch(
    `${BASE_URL}/movie/${id}/credits?api_key=${API_KEY}`
  )
  return response.json()
}

/**
 * Fetches the release dates (including certifications/age rating) for a specific Movie.
 */
export async function getMovieReleaseDates(id: number): Promise<{ results: any[] }> {
  const response = await fetch(
    `${BASE_URL}/movie/${id}/release_dates?api_key=${API_KEY}`
  )
  return response.json()
}

/**
 * Fetches details of a specific Movie collection (franchise / sequels / prequels).
 */
export async function getMovieCollection(collectionId: number): Promise<{ parts: any[] }> {
  const response = await fetch(
    `${BASE_URL}/collection/${collectionId}?api_key=${API_KEY}`
  )
  return response.json()
}

/**
 * Fetches recommended movies for a specific Movie.
 */
export async function getMovieRecommendations(id: number): Promise<{ results: any[] }> {
  const response = await fetch(
    `${BASE_URL}/movie/${id}/recommendations?api_key=${API_KEY}`
  )
  return response.json()
}

/**
 * Fetches full details for a specific TV Series by its unique TMDB series ID.
 */
export async function getSeriesDetails(id: number): Promise<TVDetails> {
  const res = await fetch(
    `${BASE_URL}/tv/${id}?api_key=${API_KEY}&append_to_response=videos`
  )
  return res.json()
}

/**
 * Fetches the credits (cast and crew) for a specific TV Series.
 */
export async function getTVCredits(id: number): Promise<{ cast: any[] }> {
  const response = await fetch(
    `${BASE_URL}/tv/${id}/credits?api_key=${API_KEY}`
  )
  return response.json()
}

/**
 * Fetches the content ratings (certifications/age rating) for a specific TV Series.
 */
export async function getTVContentRatings(id: number): Promise<{ results: any[] }> {
  const response = await fetch(
    `${BASE_URL}/tv/${id}/content_ratings?api_key=${API_KEY}`
  )
  return response.json()
}

/**
 * Fetches episodes for a specific TV Series season.
 */
export async function getTVSeasonEpisodes(id: number, seasonNumber: number = 1): Promise<{ episodes: any[] }> {
  const response = await fetch(
    `${BASE_URL}/tv/${id}/season/${seasonNumber}?api_key=${API_KEY}`
  )
  return response.json()
}

/**
 * Fetches recommended TV shows for a specific TV Series.
 */
export async function getTVRecommendations(id: number): Promise<{ results: any[] }> {
  const response = await fetch(
    `${BASE_URL}/tv/${id}/recommendations?api_key=${API_KEY}`
  )
  return response.json()
}

// ============================================================================
// 4. GENRE LISTING SERVICES
// ============================================================================

/**
 * Fetches the master list of movie genres configured on TMDB.
 */
export const getMovieGenres = async () => {
  const response = await fetch(
    `${BASE_URL}/genre/movie/list?api_key=${API_KEY}`
  )

  const data = await response.json()
  return data.genres
}

/**
 * Fetches the master list of TV show genres configured on TMDB.
 */
export const getTVGenres = async () => {
  const response = await fetch(
    `${BASE_URL}/genre/tv/list?api_key=${API_KEY}`
  )

  const data = await response.json()
  return data.genres
}

/**
 * Fetches Kids/Animated movies (Genre IDs: 16 (Animation) and 10751 (Family)) from TMDB.
 */
export async function getKidsAnimatedMovies(): Promise<Movie[]> {
  const response = await fetch(
    `${BASE_URL}/discover/movie?api_key=${API_KEY}&with_genres=16,10751&sort_by=popularity.desc`
  )
  const data = await response.json()
  return data.results
}

/**
 * Fetches Action movies (Genre ID: 28) from TMDB.
 */
export async function getActionMovies(): Promise<Movie[]> {
  const response = await fetch(
    `${BASE_URL}/discover/movie?api_key=${API_KEY}&with_genres=28&sort_by=popularity.desc`
  )
  const data = await response.json()
  return data.results
}

/**
 * Fetches Horror movies (Genre ID: 27) from TMDB.
 */
export async function getHorrorMovies(): Promise<Movie[]> {
  const response = await fetch(
    `${BASE_URL}/discover/movie?api_key=${API_KEY}&with_genres=27&sort_by=popularity.desc`
  )
  const data = await response.json()
  return data.results
}

/**
 * Fetches Comedy movies (Genre ID: 35) from TMDB.
 */
export async function getComedyMovies(): Promise<Movie[]> {
  const response = await fetch(
    `${BASE_URL}/discover/movie?api_key=${API_KEY}&with_genres=35&sort_by=popularity.desc`
  )
  const data = await response.json()
  return data.results
}

export interface SearchResult {
  id: number
  title: string
  media_type: "movie" | "tv" | "anime"
  poster: string
  year: string
  rating: number
}

/**
 * Searches TMDB for movies and TV shows.
 */
export async function searchTMDB(query: string): Promise<SearchResult[]> {
  if (!query.trim()) return []
  try {
    const response = await fetch(
      `${BASE_URL}/search/multi?api_key=${API_KEY}&query=${encodeURIComponent(query)}&page=1`
    )
    if (!response.ok) return []
    const data = await response.json()
    return (data.results || [])
      .filter(
        (item: any) =>
          (item.media_type === "movie" || item.media_type === "tv") &&
          item.poster_path
      )
      .slice(0, 8)
      .map((item: any) => ({
        id: item.id,
        title: item.title || item.name || "Untitled",
        media_type: item.media_type as "movie" | "tv",
        poster: `https://image.tmdb.org/t/p/w200${item.poster_path}`,
        year: (item.release_date || item.first_air_date || "").substring(0, 4),
        rating: item.vote_average || 0,
      }))
  } catch (error) {
    console.error("Error searching TMDB:", error)
    return []
  }
}
