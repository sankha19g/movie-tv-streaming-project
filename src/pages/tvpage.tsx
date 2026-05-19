import { useEffect, useState } from "react"
import { Link } from "react-router-dom"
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
    type Movie 
} from "@/services/tmdb"
import { HomeheroBanner } from "@/components/homeherobanner"
import { styles } from "@/styles/common"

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

    useEffect(() => {
        async function fetchTVShows() {
            try {
                const trendingData = await getTrendingTVShows()
                setTvShows(trendingData || [])

                const popularData = await getPopularTVShows()
                setPopularTvShows(popularData || [])

                const topRatedData = await getTopRatedTVShows()
                setTopRatedTvShows(topRatedData || [])

                const kidsData = await getKidsTVShows()
                setKidsTvShows(kidsData || [])

                const actionData = await getActionAdventureTVShows()
                setActionTvShows(actionData || [])

                const comedyData = await getComedyTVShows()
                setComedyTvShows(comedyData || [])

                const sciFiData = await getSciFiFantasyTVShows()
                setSciFiFantasyTvShows(sciFiData || [])

                const indianData = await getindianTV()
                setIndianTvShows(indianData || [])

                const koreanData = await getKoreanTVShows()
                setKoreanTvShows(koreanData || [])
            } catch (error) {
                console.error("Failed to fetch TV shows:", error)
            }
        }

        fetchTVShows()
    }, [])

    return (
        <div className="min-h-screen bg-black pt-24 text-white">
            <HomeheroBanner movies={tvShows} />
            <div className="px-5 pb-16 w-full">
                <h1 className={styles.sectionHeading}>Top trending</h1>
                <div className={styles.moviecardsection}>
                    {tvShows.map((tv) => (
                        <div key={tv.id} className={styles.moviecardid}>
                            <Link to={`/tv/${tv.id}`}>
                                <img
                                    src={`https://image.tmdb.org/t/p/w500${tv.poster_path}`}
                                    alt={tv.title}
                                    className={styles.moviecardimg}
                                />
                            </Link>
                            <h3 className={styles.moviecardtitle}>
                                {tv.title}
                            </h3>
                            <p className={styles.moviecardscore}>
                                ⭐ {tv.vote_average.toFixed(1)}
                            </p>
                        </div>
                    ))}
                </div>

                <h1 className={styles.sectionHeading}>Popular TV Shows</h1>
                <div className={styles.moviecardsection}>
                    {popularTvShows.map((tv) => (
                        <div key={tv.id} className={styles.moviecardid}>
                            <Link to={`/tv/${tv.id}`}>
                                <img
                                    src={`https://image.tmdb.org/t/p/w500${tv.poster_path}`}
                                    alt={tv.title}
                                    className={styles.moviecardimg}
                                />
                            </Link>
                            <h3 className={styles.moviecardtitle}>
                                {tv.title}
                            </h3>
                            <p className={styles.moviecardscore}>
                                ⭐ {tv.vote_average.toFixed(1)}
                            </p>
                        </div>
                    ))}
                </div>

                <h1 className={styles.sectionHeading}>Sci-Fi & Fantasy</h1>
                <div className={styles.moviecardsection}>
                    {sciFiFantasyTvShows.map((tv) => (
                        <div key={tv.id} className={styles.moviecardid}>
                            <Link to={`/tv/${tv.id}`}>
                                <img
                                    src={`https://image.tmdb.org/t/p/w500${tv.poster_path}`}
                                    alt={tv.title}
                                    className={styles.moviecardimg}
                                />
                            </Link>
                            <h3 className={styles.moviecardtitle}>
                                {tv.title}
                            </h3>
                            <p className={styles.moviecardscore}>
                                ⭐ {tv.vote_average.toFixed(1)}
                            </p>
                        </div>
                    ))}
                </div>

                <h1 className={styles.sectionHeading}>Kids & Animated TV Shows</h1>
                <div className={styles.moviecardsection}>
                    {kidsTvShows.map((tv) => (
                        <div key={tv.id} className={styles.moviecardid}>
                            <Link to={`/tv/${tv.id}`}>
                                <img
                                    src={`https://image.tmdb.org/t/p/w500${tv.poster_path}`}
                                    alt={tv.title}
                                    className={styles.moviecardimg}
                                />
                            </Link>
                            <h3 className={styles.moviecardtitle}>
                                {tv.title}
                            </h3>
                            <p className={styles.moviecardscore}>
                                ⭐ {tv.vote_average.toFixed(1)}
                            </p>
                        </div>
                    ))}
                </div>

                <h1 className={styles.sectionHeading}>Action & Adventure TV Shows</h1>
                <div className={styles.moviecardsection}>
                    {actionTvShows.map((tv) => (
                        <div key={tv.id} className={styles.moviecardid}>
                            <Link to={`/tv/${tv.id}`}>
                                <img
                                    src={`https://image.tmdb.org/t/p/w500${tv.poster_path}`}
                                    alt={tv.title}
                                    className={styles.moviecardimg}
                                />
                            </Link>
                            <h3 className={styles.moviecardtitle}>
                                {tv.title}
                            </h3>
                            <p className={styles.moviecardscore}>
                                ⭐ {tv.vote_average.toFixed(1)}
                            </p>
                        </div>
                    ))}
                </div>

                <h1 className={styles.sectionHeading}>Comedy TV Shows</h1>
                <div className={styles.moviecardsection}>
                    {comedyTvShows.map((tv) => (
                        <div key={tv.id} className={styles.moviecardid}>
                            <Link to={`/tv/${tv.id}`}>
                                <img
                                    src={`https://image.tmdb.org/t/p/w500${tv.poster_path}`}
                                    alt={tv.title}
                                    className={styles.moviecardimg}
                                />
                            </Link>
                            <h3 className={styles.moviecardtitle}>
                                {tv.title}
                            </h3>
                            <p className={styles.moviecardscore}>
                                ⭐ {tv.vote_average.toFixed(1)}
                            </p>
                        </div>
                    ))}
                </div>

                <h1 className={styles.sectionHeading}>Top Rated TV Shows</h1>
                <div className={styles.moviecardsection}>
                    {topRatedTvShows.map((tv) => (
                        <div key={tv.id} className={styles.moviecardid}>
                            <Link to={`/tv/${tv.id}`}>
                                <img
                                    src={`https://image.tmdb.org/t/p/w500${tv.poster_path}`}
                                    alt={tv.title}
                                    className={styles.moviecardimg}
                                />
                            </Link>
                            <h3 className={styles.moviecardtitle}>
                                {tv.title}
                            </h3>
                            <p className={styles.moviecardscore}>
                                ⭐ {tv.vote_average.toFixed(1)}
                            </p>
                        </div>
                    ))}
                </div>

                <h1 className={styles.sectionHeading}>Indian TV Shows</h1>
                <div className={styles.moviecardsection}>
                    {indianTvShows.map((tv) => (
                        <div key={tv.id} className={styles.moviecardid}>
                            <Link to={`/tv/${tv.id}`}>
                                <img
                                    src={`https://image.tmdb.org/t/p/w500${tv.poster_path}`}
                                    alt={tv.title}
                                    className={styles.moviecardimg}
                                />
                            </Link>
                            <h3 className={styles.moviecardtitle}>
                                {tv.title}
                            </h3>
                            <p className={styles.moviecardscore}>
                                ⭐ {tv.vote_average.toFixed(1)}
                            </p>
                        </div>
                    ))}
                </div>

                <h1 className={styles.sectionHeading}>Korean K-Dramas</h1>
                <div className={styles.moviecardsection}>
                    {koreanTvShows.map((tv) => (
                        <div key={tv.id} className={styles.moviecardid}>
                            <Link to={`/tv/${tv.id}`}>
                                <img
                                    src={`https://image.tmdb.org/t/p/w500${tv.poster_path}`}
                                    alt={tv.title}
                                    className={styles.moviecardimg}
                                />
                            </Link>
                            <h3 className={styles.moviecardtitle}>
                                {tv.title}
                            </h3>
                            <p className={styles.moviecardscore}>
                                ⭐ {tv.vote_average.toFixed(1)}
                            </p>
                        </div>
                    ))}
                </div>
            </div>
        </div>
    )
}
