import { useEffect, useState } from "react"
import { Link } from "react-router-dom"
import { 
  getTopAnime, 
  getSeasonNow, 
  getActionAnime, 
  getComedyAnime, 
  getRomanceAnime, 
  getShonenAnime, 
  type Anime 
} from "@/services/anime"
import { AnimeHeroBanner } from "@/components/animeherobanner"
import { styles } from "@/styles/common"

const AnimePage = () => {
  const [anime, setAnime] = useState<Anime[]>([])
  const [SeasonNow, setSeasonNow] = useState<Anime[]>([])
  const [actionAnime, setActionAnime] = useState<Anime[]>([])
  const [comedyAnime, setComedyAnime] = useState<Anime[]>([])
  const [romanceAnime, setRomanceAnime] = useState<Anime[]>([])
  const [shonenAnime, setShonenAnime] = useState<Anime[]>([])

  useEffect(() => {
    let isMounted = true
    const delay = (ms: number) => new Promise((resolve) => setTimeout(resolve, ms))

    async function fetchAnime() {
      try {
        const data = await getTopAnime()
        if (isMounted) setAnime(data || [])
        await delay(500)

        const seasonnow = await getSeasonNow()
        if (isMounted) setSeasonNow(seasonnow || [])
        await delay(500)

        const actionData = await getActionAnime()
        if (isMounted) setActionAnime(actionData || [])
        await delay(500)

        const comedyData = await getComedyAnime()
        if (isMounted) setComedyAnime(comedyData || [])
        await delay(500)

        const romanceData = await getRomanceAnime()
        if (isMounted) setRomanceAnime(romanceData || [])
        await delay(500)

        const shonenData = await getShonenAnime()
        if (isMounted) setShonenAnime(shonenData || [])
      } catch (error) {
        console.error("Failed to fetch anime:", error)
      }
    }

    fetchAnime()

    return () => {
      isMounted = false
    }
  }, [])

  return (
    <div className="min-h-screen bg-black pt-24 text-white">
      {/* Hero Banner */}
      <AnimeHeroBanner />

      {/* Anime Rows */}
      <div className="px-5 pb-16 w-full space-y-10">
        
        {/* Top Anime */}
        <div>
          <h1 className={styles.sectionHeading}>Top Anime</h1>
          <div className={styles.moviecardsection}>
            {anime.map((show) => (
              <div key={show.mal_id} className={styles.moviecardid}>
                <Link to={`/anime/${show.mal_id}`}>
                  <img
                    src={show.images.jpg.large_image_url}
                    alt={show.title}
                    className={styles.moviecardimg}
                  />
                </Link>
                <h3 className={styles.moviecardtitle}>{show.title}</h3>
                <p className={styles.moviecardscore}>⭐ {show.score}</p>
              </div>
            ))}
          </div>
        </div>

        {/* This Season */}
        <div>
          <h1 className={styles.sectionHeading}>This Season</h1>
          <div className={styles.moviecardsection}>
            {SeasonNow.map((show) => (
              <div key={show.mal_id} className={styles.moviecardid}>
                <Link to={`/anime/${show.mal_id}`}>
                  <img
                    src={show.images.jpg.large_image_url}
                    alt={show.title}
                    className={styles.moviecardimg}
                  />
                </Link>
                <h3 className={styles.moviecardtitle}>{show.title}</h3>
                <p className={styles.moviecardscore}>⭐ {show.score}</p>
              </div>
            ))}
          </div>
        </div>

        {/* Action Anime */}
        <div>
          <h1 className={styles.sectionHeading}>Action Anime</h1>
          <div className={styles.moviecardsection}>
            {actionAnime.map((show) => (
              <div key={show.mal_id} className={styles.moviecardid}>
                <Link to={`/anime/${show.mal_id}`}>
                  <img
                    src={show.images.jpg.large_image_url}
                    alt={show.title}
                    className={styles.moviecardimg}
                  />
                </Link>
                <h3 className={styles.moviecardtitle}>{show.title}</h3>
                <p className={styles.moviecardscore}>⭐ {show.score}</p>
              </div>
            ))}
          </div>
        </div>

        {/* Shonen Demographic */}
        <div>
          <h1 className={styles.sectionHeading}>Shonen Demographics</h1>
          <div className={styles.moviecardsection}>
            {shonenAnime.map((show) => (
              <div key={show.mal_id} className={styles.moviecardid}>
                <Link to={`/anime/${show.mal_id}`}>
                  <img
                    src={show.images.jpg.large_image_url}
                    alt={show.title}
                    className={styles.moviecardimg}
                  />
                </Link>
                <h3 className={styles.moviecardtitle}>{show.title}</h3>
                <p className={styles.moviecardscore}>⭐ {show.score}</p>
              </div>
            ))}
          </div>
        </div>

        {/* Romance Anime */}
        <div>
          <h1 className={styles.sectionHeading}>Romance Anime</h1>
          <div className={styles.moviecardsection}>
            {romanceAnime.map((show) => (
              <div key={show.mal_id} className={styles.moviecardid}>
                <Link to={`/anime/${show.mal_id}`}>
                  <img
                    src={show.images.jpg.large_image_url}
                    alt={show.title}
                    className={styles.moviecardimg}
                  />
                </Link>
                <h3 className={styles.moviecardtitle}>{show.title}</h3>
                <p className={styles.moviecardscore}>⭐ {show.score}</p>
              </div>
            ))}
          </div>
        </div>

        {/* Comedy Anime */}
        <div>
          <h1 className={styles.sectionHeading}>Comedy Anime</h1>
          <div className={styles.moviecardsection}>
            {comedyAnime.map((show) => (
              <div key={show.mal_id} className={styles.moviecardid}>
                <Link to={`/anime/${show.mal_id}`}>
                  <img
                    src={show.images.jpg.large_image_url}
                    alt={show.title}
                    className={styles.moviecardimg}
                  />
                </Link>
                <h3 className={styles.moviecardtitle}>{show.title}</h3>
                <p className={styles.moviecardscore}>⭐ {show.score}</p>
              </div>
            ))}
          </div>
        </div>

      </div>
    </div>
  )
}

export default AnimePage