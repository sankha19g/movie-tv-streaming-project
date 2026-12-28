import DetailspageUI from "@/pages/detailspageUI"
import { useEffect, useState } from "react"
import { useParams } from "react-router-dom"
import {
  getMovieDetails,
  getMovieCredits,
  getMovieReleaseDates,
  getMovieCollection,
  getMovieRecommendations,
  type MovieDetails
} from "@/services/tmdb"

export default function MovieDetails() {
  const { id } = useParams()
  const [movie, setMovie] = useState<MovieDetails | null>(null)
  const [characters, setCharacters] = useState<any[]>([])
  const [ageRating, setAgeRating] = useState<string>("")
  const [relations, setRelations] = useState<any[]>([])
  const [recommendations, setRecommendations] = useState<any[]>([])

  useEffect(() => {
    async function fetchMovieData() {
      if (!id) return
      const movieId = Number(id)

      try {
        const movieData = await getMovieDetails(movieId)
        setMovie(movieData)

        // If the movie has a collection, fetch sequels/prequels
        if (movieData.belongs_to_collection) {
          try {
            const collectionData = await getMovieCollection(movieData.belongs_to_collection.id)
            const collectionRels = (collectionData.parts || [])
              .filter((part: any) => part.id !== movieId)
              .map((part: any) => ({
                type: "Sequel/Prequel",
                title: part.title || "",
                image_url: part.poster_path ? `https://image.tmdb.org/t/p/w500${part.poster_path}` : "",
                href: `/movie/${part.id}`
              }))
            setRelations(collectionRels)
          } catch (err) {
            console.error("Error fetching movie collection:", err)
            setRelations([])
          }
        } else {
          setRelations([])
        }

        // Always fetch recommendations separately for the Recommended row
        try {
          const recommendationsData = await getMovieRecommendations(movieId)
          const recList = (recommendationsData.results || [])
            .filter((part: any) => part.poster_path)
            .slice(0, 12)
            .map((part: any) => ({
              type: "Recommended",
              title: part.title || "",
              image_url: `https://image.tmdb.org/t/p/w500${part.poster_path}`,
              href: `/movie/${part.id}`
            }))
          setRecommendations(recList)
        } catch (err) {
          console.error("Error fetching movie recommendations:", err)
          setRecommendations([])
        }
      } catch (error) {
        console.error("Error fetching movie details:", error)
      }

      // Fetch credits (cast)
      try {
        const creditsData = await getMovieCredits(movieId)
        const castList = (creditsData.cast || []).slice(0, 12).map((c: any) => ({
          name: c.name || "",
          image_url: c.profile_path ? `https://image.tmdb.org/t/p/original${c.profile_path}` : "",
          role: c.character || ""
        }))
        setCharacters(castList)
      } catch (error) {
        console.error("Error fetching movie credits:", error)
      }

      // Fetch release dates for age rating
      try {
        const releaseDatesData = await getMovieReleaseDates(movieId)
        let certification = ""
        const usRelease = releaseDatesData.results?.find((r: any) => r.iso_3166_1 === "US")
        if (usRelease) {
          const certObj = usRelease.release_dates?.find((rd: any) => rd.certification)
          if (certObj) {
            certification = certObj.certification
          }
        }
        if (!certification) {
          // Fallback to any region's non-empty certification
          for (const res of releaseDatesData.results || []) {
            const certObj = res.release_dates?.find((rd: any) => rd.certification)
            if (certObj) {
              certification = certObj.certification
              break
            }
          }
        }
        setAgeRating(certification || "G")
      } catch (error) {
        console.error("Error fetching movie release dates:", error)
      }
    }

    fetchMovieData()
  }, [id])

  if (!movie) {
    return <p className="text-white p-10">Loading...</p>
  }

  // Format releasedate to include release year and runtime, e.g., "2024 • 142 min"
  const year = movie.release_date ? movie.release_date.substring(0, 4) : ""
  const runtime = movie.runtime ? `${movie.runtime} min` : ""
  const releasedate = [year, runtime].filter(Boolean).join(" • ")

  const trailerVideo = movie.videos?.results?.find(
    (v: any) => v.site === "YouTube" && (v.type === "Trailer" || v.type === "Teaser")
  )
  const trailerUrl = trailerVideo ? `https://www.youtube.com/watch?v=${trailerVideo.key}` : ""
  const studioName = movie.production_companies?.map((c: any) => c.name).join(", ") || ""

  return (
    <DetailspageUI
      title={movie.title}
      genre={movie.genres.map((g) => g.name).join(", ")}
      releasedate={releasedate}
      poster={`https://image.tmdb.org/t/p/original${movie.poster_path}`}
      image={`https://image.tmdb.org/t/p/original${movie.backdrop_path}`}
      overview={movie.overview}
      rating={movie.vote_average}
      age_rating={ageRating}
      characters={characters}
      relations={relations}
      recommendations={recommendations}
      trailer={trailerUrl}
      studio={studioName}
    />
  )
}