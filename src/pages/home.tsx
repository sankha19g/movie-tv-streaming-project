import { useEffect, useState } from "react"
import {
  getTrendingMovies,
  getPopularMovies,
  getPopularTVShows,
  getindianMovies,
  getindianTV,
  type Movie,
} from "@/services/tmdb"
import { HomeheroBanner } from "@/components/homeherobanner"
import { MediaRow, type MediaRowItem } from "@/components/MediaRow"
import { StudiosRow } from "@/components/StudiosRow"

const mapMovies = (items: Movie[], basePath: "/movie" | "/tv"): MediaRowItem[] =>
  items.map((item) => ({
    id: item.id,
    title: item.title,
    image: `https://image.tmdb.org/t/p/w500${item.poster_path}`,
    score: item.vote_average,
    href: `${basePath}/${item.id}`,
  }))

export function Home() {
  const [movies, setMovies] = useState<Movie[]>([])
  const [popularMovies, setPopularMovies] = useState<Movie[]>([])
  const [PopularTVShows, setPopularTVShows] = useState<Movie[]>([])
  const [Indianpopular, setIndianpopular] = useState<Movie[]>([])
  const [IndianpopularTV, setIndianpopularTV] = useState<Movie[]>([])
  const [loading, setLoading] = useState(true)

  useEffect(() => {
    let isMounted = true

    async function fetchMovies() {
      try {
        const [
          trendingData,
          popularMovieData,
          popularTVData,
          indiandata,
          indianTVdata,
        ] = await Promise.all([
          getTrendingMovies(),
          getPopularMovies(),
          getPopularTVShows(),
          getindianMovies(),
          getindianTV(),
        ])

        if (!isMounted) return
        setMovies(trendingData || [])
        setPopularMovies(popularMovieData || [])
        setPopularTVShows(popularTVData || [])
        setIndianpopular(indiandata || [])
        setIndianpopularTV(indianTVdata || [])
      } catch (error) {
        console.error("Failed to fetch home content:", error)
      } finally {
        if (isMounted) setLoading(false)
      }
    }

    fetchMovies()
    return () => {
      isMounted = false
    }
  }, [])

  return (
    <div className="min-h-screen bg-black pt-20 text-white sm:pt-24">
      <HomeheroBanner movies={movies} />
      <div className="w-full space-y-4 px-3 pb-12 sm:space-y-6 sm:px-5 sm:pb-16">
        <StudiosRow />
        <MediaRow
          heading="Top trending"
          items={mapMovies(movies, "/movie")}
          loading={loading}
        />
        <MediaRow
          heading="Popular Movies"
          items={mapMovies(popularMovies, "/movie")}
          loading={loading}
        />
        <MediaRow
          heading="Popular TV Shows"
          items={mapMovies(PopularTVShows, "/tv")}
          loading={loading}
        />
        <MediaRow
          heading="Indian Movies"
          items={mapMovies(Indianpopular, "/movie")}
          loading={loading}
        />
        <MediaRow
          heading="Indian TV Shows"
          items={mapMovies(IndianpopularTV, "/tv")}
          loading={loading}
        />
      </div>
    </div>
  )
}
