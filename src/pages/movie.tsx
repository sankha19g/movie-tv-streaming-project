import { useEffect, useState } from "react"
import { Link } from "react-router-dom"
import { 
    getTrendingMovies, 
    getPopularMovies, 
    getTopRatedMovies, 
    getindianMovies, 
    getKidsAnimatedMovies,
    getActionMovies,
    getHorrorMovies,
    getComedyMovies,
    type Movie 
} from "@/services/tmdb"
import { HomeheroBanner } from "@/components/homeherobanner"
import { styles } from "@/styles/common"

export function Movies() {

    const [movies, setMovies] = useState<Movie[]>([])
    const [popularMovies, setPopularMovies] = useState<Movie[]>([])
    const [topRatedMovies, setTopRatedMovies] = useState<Movie[]>([])
    const [kidsMovies, setKidsMovies] = useState<Movie[]>([])
    const [actionMovies, setActionMovies] = useState<Movie[]>([])
    const [horrorMovies, setHorrorMovies] = useState<Movie[]>([])
    const [comedyMovies, setComedyMovies] = useState<Movie[]>([])
    const [Indianpopular, setIndianpopular] = useState<Movie[]>([])

    useEffect(() => {

        async function fetchMovies() {
            try {
                const trendingData = await getTrendingMovies()
                setMovies(trendingData || [])

                const popularMovieData = await getPopularMovies()
                setPopularMovies(popularMovieData || [])

                const topRatedData = await getTopRatedMovies()
                setTopRatedMovies(topRatedData || [])

                const kidsData = await getKidsAnimatedMovies()
                setKidsMovies(kidsData || [])

                const actionData = await getActionMovies()
                setActionMovies(actionData || [])

                const horrorData = await getHorrorMovies()
                setHorrorMovies(horrorData || [])

                const comedyData = await getComedyMovies()
                setComedyMovies(comedyData || [])

                const indiandata = await getindianMovies()
                setIndianpopular(indiandata || [])
            } catch (error) {
                console.error("Failed to fetch movies:", error)
            }
        }

        fetchMovies()

    }, [])


    return (
        <div className="min-h-screen bg-black pt-24 text-white">
            <HomeheroBanner movies={movies} />
            <div className="px-5 pb-16 w-full">
                <h1 className={styles.sectionHeading}>Top trending</h1>
                <div className={styles.moviecardsection}>

                    {movies.map((movie) => (

                        <div
                            key={movie.id}
                            className={styles.moviecardid}
                        >
                            <Link to={`/movie/${movie.id}`}>
                                <img
                                    src={`https://image.tmdb.org/t/p/w500${movie.poster_path}`}
                                    alt={movie.title}
                                    className={styles.moviecardimg}
                                />
                            </Link>

                            <h3 className={styles.moviecardtitle}>
                                {movie.title}
                            </h3>

                            <p className={styles.moviecardscore}>
                                ⭐ {movie.vote_average.toFixed(1)}
                            </p>

                        </div>
                    ))}

                </div>


                <h1 className={styles.sectionHeading}>Popular Movies</h1>
                <div className={styles.moviecardsection}>


                    {popularMovies.map((movie) => (

                        <div
                            key={movie.id}
                            className={styles.moviecardid}
                        >
                            <Link to={`/movie/${movie.id}`}>
                                <img
                                    src={`https://image.tmdb.org/t/p/w500${movie.poster_path}`}
                                    alt={movie.title}
                                    className={styles.moviecardimg}
                                />
                            </Link>

                            <h3 className={styles.moviecardtitle}>
                                {movie.title}
                            </h3>

                            <p className={styles.moviecardscore}>
                                ⭐ {movie.vote_average.toFixed(1)}
                            </p>

                        </div>
                    ))}

                </div>


                <h1 className={styles.sectionHeading}>Kids & Animated</h1>
                <div className={styles.moviecardsection}>


                    {kidsMovies.map((movie) => (

                        <div
                            key={movie.id}
                            className={styles.moviecardid}
                        >
                            <Link to={`/movie/${movie.id}`}>
                                <img
                                    src={`https://image.tmdb.org/t/p/w500${movie.poster_path}`}
                                    alt={movie.title}
                                    className={styles.moviecardimg}
                                />
                            </Link>

                            <h3 className={styles.moviecardtitle}>
                                {movie.title}
                            </h3>

                            <p className={styles.moviecardscore}>
                                ⭐ {movie.vote_average.toFixed(1)}
                            </p>

                        </div>
                    ))}

                </div>


                <h1 className={styles.sectionHeading}>Action Movies</h1>
                <div className={styles.moviecardsection}>


                    {actionMovies.map((movie) => (

                        <div
                            key={movie.id}
                            className={styles.moviecardid}
                        >
                            <Link to={`/movie/${movie.id}`}>
                                <img
                                    src={`https://image.tmdb.org/t/p/w500${movie.poster_path}`}
                                    alt={movie.title}
                                    className={styles.moviecardimg}
                                />
                            </Link>

                            <h3 className={styles.moviecardtitle}>
                                {movie.title}
                            </h3>

                            <p className={styles.moviecardscore}>
                                ⭐ {movie.vote_average.toFixed(1)}
                            </p>

                        </div>
                    ))}

                </div>


                <h1 className={styles.sectionHeading}>Horror Movies</h1>
                <div className={styles.moviecardsection}>


                    {horrorMovies.map((movie) => (

                        <div
                            key={movie.id}
                            className={styles.moviecardid}
                        >
                            <Link to={`/movie/${movie.id}`}>
                                <img
                                    src={`https://image.tmdb.org/t/p/w500${movie.poster_path}`}
                                    alt={movie.title}
                                    className={styles.moviecardimg}
                                />
                            </Link>

                            <h3 className={styles.moviecardtitle}>
                                {movie.title}
                            </h3>

                            <p className={styles.moviecardscore}>
                                ⭐ {movie.vote_average.toFixed(1)}
                            </p>

                        </div>
                    ))}

                </div>


                <h1 className={styles.sectionHeading}>Comedy Movies</h1>
                <div className={styles.moviecardsection}>


                    {comedyMovies.map((movie) => (

                        <div
                            key={movie.id}
                            className={styles.moviecardid}
                        >
                            <Link to={`/movie/${movie.id}`}>
                                <img
                                    src={`https://image.tmdb.org/t/p/w500${movie.poster_path}`}
                                    alt={movie.title}
                                    className={styles.moviecardimg}
                                />
                            </Link>

                            <h3 className={styles.moviecardtitle}>
                                {movie.title}
                            </h3>

                            <p className={styles.moviecardscore}>
                                ⭐ {movie.vote_average.toFixed(1)}
                            </p>

                        </div>
                    ))}

                </div>


                <h1 className={styles.sectionHeading}>Top Rated Movies</h1>
                <div className={styles.moviecardsection}>


                    {topRatedMovies.map((movie) => (

                        <div
                            key={movie.id}
                            className={styles.moviecardid}
                        >
                            <Link to={`/movie/${movie.id}`}>
                                <img
                                    src={`https://image.tmdb.org/t/p/w500${movie.poster_path}`}
                                    alt={movie.title}
                                    className={styles.moviecardimg}
                                />
                            </Link>

                            <h3 className={styles.moviecardtitle}>
                                {movie.title}
                            </h3>

                            <p className={styles.moviecardscore}>
                                ⭐ {movie.vote_average.toFixed(1)}
                            </p>

                        </div>
                    ))}

                </div>


                <h1 className={styles.sectionHeading}>Indian Movies</h1>
                <div className={styles.moviecardsection}>


                    {Indianpopular.map((movie) => (

                        <div
                            key={movie.id}
                            className={styles.moviecardid}
                        >
                            <Link to={`/movie/${movie.id}`}>

                                <img
                                    src={`https://image.tmdb.org/t/p/w500${movie.poster_path}`}
                                    alt={movie.title}
                                    className={styles.moviecardimg}
                                />
                            </Link>
                            <h3 className={styles.moviecardtitle}>
                                {movie.title}
                            </h3>

                            <p className={styles.moviecardscore}>
                                ⭐ {movie.vote_average.toFixed(1)}
                            </p>

                        </div>
                    ))}

                </div>

            </div>
        </div>
    )
}