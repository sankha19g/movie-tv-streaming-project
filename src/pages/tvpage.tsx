import { useEffect, useState } from "react"
import {
  getTrendingTVShows,
  getPopularTVShows,
  getTopRatedTVShows,
  getindianTV,
  getKoreanTVShows,
  getKidsTVShows,
  getActionAdventureTVShows,
  getComedyTVShows,
  getSciFiFantasyTVShows,
  type Movie,
} from "@/services/tmdb"
import { HomeheroBanner } from "@/components/homeherobanner"
import { MediaRow, type MediaRowItem } from "@/components/MediaRow"

const mapTV = (items: Movie[]): MediaRowItem[] =>
  items.map((tv) => ({
    id: tv.id,
    title: tv.title,
    image: `https://image.tmdb.org/t/p/w500${tv.poster_path}`,
    score: tv.vote_average,
    href: `/tv/${tv.id}`,
  }))

export function TVShows() {
  const [tvShows, setTvShows] = useState<Movie[]>([])
  const [popularTvShows, setPopularTvShows] = useState<Movie[]>([])
  const [topRatedTvShows, setTopRatedTvShows] = useState<Movie[]>([])
  const [kidsTvShows, setKidsTvShows] = useState<Movie[]>([])
  const [actionTvShows, setActionTvShows] = useState<Movie[]>([])
  const [comedyTvShows, setComedyTvShows] = useState<Movie[]>([])
  const [sciFiFantasyTvShows, setSciFiFantasyTvShows] = useState<Movie[]>([])
  const [indianTvShows, setIndianTvShows] = useState<Movie[]>([])
  const [koreanTvShows, setKoreanTvShows] = useState<Movie[]>([])
  const [loading, setLoading] = useState(true)

  useEffect(() => {
    let isMounted = true

    async function fetchTVShows() {
      try {
        const [
          trendingData,
          popularData,
          topRatedData,
          kidsData,
          actionData,
          comedyData,
          sciFiData,
          indianData,
          koreanData,
        ] = await Promise.all([
          getTrendingTVShows(),
          getPopularTVShows(),
          getTopRatedTVShows(),
          getKidsTVShows(),
          getActionAdventureTVShows(),
          getComedyTVShows(),
          getSciFiFantasyTVShows(),
          getindianTV(),
          getKoreanTVShows(),
        ])

        if (!isMounted) return
        setTvShows(trendingData || [])
        setPopularTvShows(popularData || [])
        setTopRatedTvShows(topRatedData || [])
        setKidsTvShows(kidsData || [])
        setActionTvShows(actionData || [])
        setComedyTvShows(comedyData || [])
        setSciFiFantasyTvShows(sciFiData || [])
        setIndianTvShows(indianData || [])
        setKoreanTvShows(koreanData || [])
      } catch (error) {
        console.error("Failed to fetch TV shows:", error)
      } finally {
        if (isMounted) setLoading(false)
      }
    }

    fetchTVShows()
    return () => {
      isMounted = false
    }
  }, [])

  return (
    <div className="min-h-screen bg-black pt-20 text-white sm:pt-24">
      <HomeheroBanner movies={tvShows} />
      <div className="w-full space-y-4 px-3 pb-12 sm:space-y-6 sm:px-5 sm:pb-16">
        <MediaRow
          heading="Top trending"
          items={mapTV(tvShows)}
          loading={loading}
        />
        <MediaRow
          heading="Popular TV Shows"
          items={mapTV(popularTvShows)}
          loading={loading}
        />
        <MediaRow
          heading="Sci-Fi & Fantasy"
          items={mapTV(sciFiFantasyTvShows)}
          loading={loading}
        />
        <MediaRow
          heading="Kids & Animated TV Shows"
          items={mapTV(kidsTvShows)}
          loading={loading}
        />
        <MediaRow
          heading="Action & Adventure TV Shows"
          items={mapTV(actionTvShows)}
          loading={loading}
        />
        <MediaRow
          heading="Comedy TV Shows"
          items={mapTV(comedyTvShows)}
          loading={loading}
        />
        <MediaRow
          heading="Top Rated TV Shows"
          items={mapTV(topRatedTvShows)}
          loading={loading}
        />
        <MediaRow
          heading="Indian TV Shows"
          items={mapTV(indianTvShows)}
          loading={loading}
        />
        <MediaRow
          heading="Korean K-Dramas"
          items={mapTV(koreanTvShows)}
          loading={loading}
        />
      </div>
    </div>
  )
}
