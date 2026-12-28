import DetailspageUI from "@/pages/detailspageUI"
import { useEffect, useState } from "react"
import { useParams } from "react-router-dom"
import {
  getSeriesDetails,
  getTVCredits,
  getTVContentRatings,
  getTVSeasonEpisodes,
  getTVRecommendations,
  type TVDetails
} from "@/services/tmdb"

export default function SeriesDetails() {
  const { id } = useParams()
  const [tv, setTv] = useState<TVDetails | null>(null)
  const [characters, setCharacters] = useState<any[]>([])
  const [ageRating, setAgeRating] = useState<string>("")
  const [episodesList, setEpisodesList] = useState<any[]>([])
  const [recommendations, setRecommendations] = useState<any[]>([])

  useEffect(() => {
    async function fetchTVData() {
      if (!id) return
      const tvId = Number(id)

      try {
        const tvData = await getSeriesDetails(tvId)
        setTv(tvData)
      } catch (error) {
        console.error("Error fetching TV details:", error)
      }

      // Fetch credits (cast)
      try {
        const creditsData = await getTVCredits(tvId)
        const castList = (creditsData.cast || []).slice(0, 12).map((c: any) => ({
          name: c.name || "",
          image_url: c.profile_path ? `https://image.tmdb.org/t/p/original${c.profile_path}` : "",
          role: c.character || ""
        }))
        setCharacters(castList)
      } catch (error) {
        console.error("Error fetching TV credits:", error)
      }

      // Fetch content ratings for age rating
      try {
        const ratingsData = await getTVContentRatings(tvId)
        let rating = ""
        const usRating = ratingsData.results?.find((r: any) => r.iso_3166_1 === "US")
        if (usRating) {
          rating = usRating.rating
        } else if (ratingsData.results && ratingsData.results.length > 0) {
          rating = ratingsData.results[0].rating
        }
        setAgeRating(rating || "TV-PG")
      } catch (error) {
        console.error("Error fetching TV content ratings:", error)
      }

      // Fetch Season 1 episodes list
      try {
        const episodesData = await getTVSeasonEpisodes(tvId, 1)
        const eps = (episodesData.episodes || []).map((ep: any) => ({
          title: ep.name || `Episode ${ep.episode_number}`,
          aired: ep.air_date || "N/A"
        }))
        setEpisodesList(eps)
      } catch (error) {
        console.error("Error fetching TV season episodes:", error)
      }

      // Fetch TV recommendations
      try {
        const recommendationsData = await getTVRecommendations(tvId)
        const recList = (recommendationsData.results || [])
          .filter((show: any) => show.poster_path)
          .slice(0, 12)
          .map((show: any) => ({
            type: "Recommended",
            title: show.name || "",
            image_url: `https://image.tmdb.org/t/p/w500${show.poster_path}`,
            href: `/tv/${show.id}`
          }))
        setRecommendations(recList)
      } catch (error) {
        console.error("Error fetching TV recommendations:", error)
        setRecommendations([])
      }
    }

    fetchTVData()
  }, [id])

  if (!tv) {
    return <p className="text-white p-10">Loading...</p>
  }

  // Format releasedate to include first air year and episode runtime, e.g., "2024 • 45m"
  const year = tv.first_air_date ? tv.first_air_date.substring(0, 4) : ""
  const runtime = tv.episode_run_time && tv.episode_run_time.length > 0 ? `${tv.episode_run_time[0]}m` : ""
  const releasedate = [year, runtime].filter(Boolean).join(" • ")

  const trailerVideo = tv.videos?.results?.find(
    (v: any) => v.site === "YouTube" && (v.type === "Trailer" || v.type === "Teaser")
  )
  const trailerUrl = trailerVideo ? `https://www.youtube.com/watch?v=${trailerVideo.key}` : ""
  const studioName = tv.production_companies?.map((c: any) => c.name).join(", ") || ""

  return (
    <DetailspageUI
      title={tv.name}
      genre={tv.genres.map((g) => g.name).join(", ")}
      releasedate={releasedate}
      poster={`https://image.tmdb.org/t/p/original${tv.poster_path}`}
      image={`https://image.tmdb.org/t/p/original${tv.backdrop_path}`}
      overview={tv.overview}
      rating={tv.vote_average}
      episodes={tv.number_of_episodes}
      age_rating={ageRating}
      characters={characters}
      episodes_list={episodesList}
      recommendations={recommendations}
      trailer={trailerUrl}
      studio={studioName}
    />
  )
}