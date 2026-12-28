import { useEffect, useState } from "react"
import {
  getTopAnime,
  getSeasonNow,
  getActionAnime,
  getComedyAnime,
  getRomanceAnime,
  getShonenAnime,
  type Anime,
} from "@/services/anime"
import { AnimeHeroBanner } from "@/components/animeherobanner"
import { MediaRow, type MediaRowItem } from "@/components/MediaRow"

const mapAnime = (items: Anime[]): MediaRowItem[] =>
  items.map((show) => ({
    id: show.mal_id,
    title: show.title,
    image: show.images.jpg.large_image_url,
    score: show.score,
    href: `/anime/${show.mal_id}`,
  }))

const AnimePage = () => {
  const [anime, setAnime] = useState<Anime[]>([])
  const [seasonNow, setSeasonNow] = useState<Anime[]>([])
  const [actionAnime, setActionAnime] = useState<Anime[]>([])
  const [comedyAnime, setComedyAnime] = useState<Anime[]>([])
  const [romanceAnime, setRomanceAnime] = useState<Anime[]>([])
  const [shonenAnime, setShonenAnime] = useState<Anime[]>([])
  const [loading, setLoading] = useState(true)

  useEffect(() => {
    let isMounted = true

    async function fetchAnime() {
      try {
        const [
          topData,
          seasonData,
          actionData,
          comedyData,
          romanceData,
          shonenData,
        ] = await Promise.all([
          getTopAnime(),
          getSeasonNow(),
          getActionAnime(),
          getComedyAnime(),
          getRomanceAnime(),
          getShonenAnime(),
        ])

        if (!isMounted) return
        setAnime(topData || [])
        setSeasonNow(seasonData || [])
        setActionAnime(actionData || [])
        setComedyAnime(comedyData || [])
        setRomanceAnime(romanceData || [])
        setShonenAnime(shonenData || [])
      } catch (error) {
        console.error("Failed to fetch anime:", error)
      } finally {
        if (isMounted) setLoading(false)
      }
    }

    fetchAnime()

    return () => {
      isMounted = false
    }
  }, [])

  return (
    <div className="min-h-screen bg-black pt-20 text-white sm:pt-24">
      {/* Hero Banner */}
      <AnimeHeroBanner />

      {/* Anime Rows */}
      <div className="w-full space-y-4 px-3 pb-12 sm:space-y-6 sm:px-5 sm:pb-16">
        <MediaRow
          heading="Top Anime"
          items={mapAnime(anime)}
          loading={loading}
          emptyMessage="Unable to load Top Anime right now."
        />
        <MediaRow
          heading="This Season"
          items={mapAnime(seasonNow)}
          loading={loading}
          emptyMessage="Unable to load seasonal anime right now."
        />
        <MediaRow
          heading="Action Anime"
          items={mapAnime(actionAnime)}
          loading={loading}
          emptyMessage="Unable to load Action Anime right now."
        />
        <MediaRow
          heading="Shonen Demographics"
          items={mapAnime(shonenAnime)}
          loading={loading}
          emptyMessage="Unable to load Shonen Anime right now."
        />
        <MediaRow
          heading="Romance Anime"
          items={mapAnime(romanceAnime)}
          loading={loading}
          emptyMessage="Unable to load Romance Anime right now."
        />
        <MediaRow
          heading="Comedy Anime"
          items={mapAnime(comedyAnime)}
          loading={loading}
          emptyMessage="Unable to load Comedy Anime right now."
        />
      </div>
    </div>
  )
}

export default AnimePage
