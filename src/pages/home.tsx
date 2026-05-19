import { useEffect, useState } from "react"
import { Link } from "react-router-dom"
import { getTrendingMovies, type Movie } from "@/services/tmdb"
import { getPopularMovies } from "@/services/tmdb"
import { getPopularTVShows } from "@/services/tmdb"
import { HomeheroBanner } from "@/components/homeherobanner"
import { getindianMovies } from "@/services/tmdb"
import { getindianTV } from "@/services/tmdb"
import { styles } from "@/styles/common"


export function Home() {

  const [movies, setMovies] = useState<Movie[]>([])
  const [popularMovies, setPopularMovies] = useState<Movie[]>([])
  const [PopularTVShows, setPopularTVShows] = useState<Movie[]>([])
  const [Indianpopular, setIndianpopular] = useState<Movie[]>([])
  const [IndianpopularTV, setIndianpopularTV] = useState<Movie[]>([])

  useEffect(() => {

    async function fetchMovies() {
      const trendingData = await getTrendingMovies()
      setMovies(trendingData)

      const popularMovieData = await getPopularMovies()
      setPopularMovies(popularMovieData)

      const popularTVData = await getPopularTVShows()
      setPopularTVShows(popularTVData)

      const indiandata = await getindianMovies()
      setIndianpopular(indiandata)

      const indianTVdata = await getindianTV()
      setIndianpopularTV(indianTVdata)
    }

    fetchMovies()

  }, [])


  return (
    <div className="pt-24 text-white">
      <HomeheroBanner movies={movies} />
      <div className="h-screen ">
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

        <h1 className={styles.sectionHeading}>Popular TV Shows</h1>
        <div className={styles.moviecardsection}>


          {PopularTVShows.map((movie) => (

            <div
              key={movie.id}
              className={styles.moviecardid}
            >
              <Link to={`/tv/${movie.id}`}>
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

        <h1 className={styles.sectionHeading}>Indian TV Shows</h1>
        <div className={styles.moviecardsection}>


          {IndianpopularTV.map((movie) => (

            <div
              key={movie.id}
              className={styles.moviecardid}
            >
              <Link to={`/tv/${movie.id}`}>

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