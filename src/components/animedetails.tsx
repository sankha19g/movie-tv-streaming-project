import DetailspageUI from "@/pages/detailspageUI"
import { useEffect, useState } from "react"
import { useParams } from "react-router-dom"
import {
  getAnimeDetails,
  getAnimeCharacters,
  getAnimeEpisodes,
  getAnimeRelations,
  type Anime,
  type AnimeCharacter,
  type AnimeEpisode,
  type AnimeRelation,
} from "@/services/anime"

export default function SeriesDetails() {
  const { id } = useParams()
  const [anime, setAnime] = useState<Anime | null>(null)
  const [characters, setCharacters] = useState<AnimeCharacter[]>([])
  const [episodes, setEpisodes] = useState<AnimeEpisode[]>([])
  const [relations, setRelations] = useState<AnimeRelation[]>([])
  const [loading, setLoading] = useState(true)

  useEffect(() => {
    let isMounted = true

    async function fetchAnime() {
      if (!id) return
      setLoading(true)

      try {
        const animeId = Number(id)
        const [data, chars, eps, rels] = await Promise.all([
          getAnimeDetails(animeId),
          getAnimeCharacters(animeId),
          getAnimeEpisodes(animeId),
          getAnimeRelations(animeId),
        ])

        if (!isMounted) return
        setAnime(data)
        setCharacters(chars || [])
        setEpisodes(eps || [])
        setRelations(rels || [])
      } catch (error) {
        console.error("Error fetching anime details:", error)
      } finally {
        if (isMounted) setLoading(false)
      }
    }

    fetchAnime()
    return () => {
      isMounted = false
    }
  }, [id])

  if (loading || !anime) {
    return (
      <div className="min-h-screen w-full animate-pulse bg-black pt-16 text-white">
        <div className="h-[280px] w-full bg-zinc-900 sm:h-[380px] md:h-[500px]" />
        <div className="px-4 sm:px-8 md:px-10">
          <div className="relative -mt-24 h-44 w-32 rounded border-2 border-black bg-zinc-800 sm:-mt-32 sm:h-60 sm:w-44 md:-mt-40 md:h-72 md:w-52" />
        </div>
        <div className="space-y-4 px-4 py-6 sm:px-8 sm:py-8 md:p-10">
          <div className="h-8 w-2/3 max-w-sm rounded bg-zinc-800 sm:h-10" />
          <div className="h-5 w-1/3 max-w-xs rounded bg-zinc-800" />
          <div className="h-4 w-1/2 max-w-md rounded bg-zinc-800" />
          <div className="h-4 w-5/12 max-w-sm rounded bg-zinc-800" />
        </div>
      </div>
    )
  }

  return (
    <DetailspageUI
      title={anime.title}
      genre={anime.genres?.map((g) => g.name).join(", ") || ""}
      releasedate={anime.aired?.from ? anime.aired.from.substring(0, 4) : ""}
      poster={anime.images?.jpg.image_url}
      image={anime.cover_image || anime.images?.jpg.large_image_url}
      overview={anime.synopsis}
      rating={anime.score}
      episodes={anime.episodes || 0}
      trailer={anime.trailer}
      studio={anime.studios?.map((s) => s.name).join(", ") || ""}
      age_rating={anime.rating}
      characters={characters.slice(0, 12).map((c) => ({
        name: c.character?.name || "",
        image_url: c.character?.images?.jpg?.image_url || "",
        role: c.role || "",
      }))}
      episodes_list={episodes.map((ep) => ({
        title: ep.title || `Episode ${ep.mal_id}`,
        aired: ep.aired ? ep.aired.split("T")[0] : "N/A",
      }))}
      relations={relations.flatMap((r) =>
        (r.entry || []).map((e) => ({
          type: r.relation || "",
          title: e.name || "",
          image_url: e.image_url || "",
        }))
      )}
      ambientHero={!anime.cover_image}
    />
  )
}
