import { useEffect, useState } from "react"
import {
  getTrendingMovies,
  getPopularMovies,
  getTopRatedMovies,
  getindianMovies,
  getKidsAnimatedMovies,
  getActionMovies,
  getHorrorMovies,
  getComedyMovies,
  type Movie,
} from "@/services/tmdb"
import { HomeheroBanner } from "@/components/homeherobanner"
import { MediaRow, type MediaRowItem } from "@/components/MediaRow"

const mapMovies = (items: Movie[]): MediaRowItem[] =>
  items.map((movie) => ({
    id: movie.id,
    title: movie.title,
    image: `https://image.tmdb.org/t/p/w500${movie.poster_path}`,
    score: movie.vote_average,
    href: `/movie/${movie.id}`,
  }))

export function Movies() {
  const [movies, setMovies] = useState<Movie[]>([])
  const [popularMovies, setPopularMovies] = useState<Movie[]>([])
  const [topRatedMovies, setTopRatedMovies] = useState<Movie[]>([])
  const [kidsMovies, setKidsMovies] = useState<Movie[]>([])
  const [actionMovies, setActionMovies] = useState<Movie[]>([])
  const [horrorMovies, setHorrorMovies] = useState<Movie[]>([])
  const [comedyMovies, setComedyMovies] = useState<Movie[]>([])
  const [Indianpopular, setIndianpopular] = useState<Movie[]>([])
  const [loading, setLoading] = useState(true)

  useEffect(() => {
    let isMounted = true

    async function fetchMovies() {
      try {
        const [
          trendingData,
          popularMovieData,
          topRatedData,
          kidsData,
          actionData,
          horrorData,
          comedyData,
          indiandata,
        ] = await Promise.all([
          getTrendingMovies(),
          getPopularMovies(),
          getTopRatedMovies(),
          getKidsAnimatedMovies(),
          getActionMovies(),
          getHorrorMovies(),
          getComedyMovies(),
          getindianMovies(),
        ])

        if (!isMounted) return
        setMovies(trendingData || [])
        setPopularMovies(popularMovieData || [])
        setTopRatedMovies(topRatedData || [])
        setKidsMovies(kidsData || [])
        setActionMovies(actionData || [])
        setHorrorMovies(horrorData || [])
        setComedyMovies(comedyData || [])
        setIndianpopular(indiandata || [])
      } catch (error) {
        console.error("Failed to fetch movies:", error)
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
        <MediaRow
          heading="Top trending"
          items={mapMovies(movies)}
          loading={loading}
        />
        <MediaRow
          heading="Popular Movies"
          items={mapMovies(popularMovies)}
          loading={loading}
        />
        <MediaRow
          heading="Kids & Animated"
          items={mapMovies(kidsMovies)}
          loading={loading}
        />
        <MediaRow
          heading="Action Movies"
          items={mapMovies(actionMovies)}
          loading={loading}
        />
        <MediaRow
          heading="Horror Movies"
          items={mapMovies(horrorMovies)}
          loading={loading}
        />
        <MediaRow
          heading="Comedy Movies"
          items={mapMovies(comedyMovies)}
          loading={loading}
        />
        <MediaRow
          heading="Top Rated Movies"
          items={mapMovies(topRatedMovies)}
          loading={loading}
        />
        <MediaRow
          heading="Indian Movies"
          items={mapMovies(Indianpopular)}
          loading={loading}
        />
      </div>
    </div>
  )
}
