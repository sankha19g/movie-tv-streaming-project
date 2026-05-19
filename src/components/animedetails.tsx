import DetailspageUI from "@/pages/detailspageUI"
import { useEffect, useState } from "react"
import { useParams } from "react-router-dom"
import { getAnimeDetails, getAnimeCharacters, getAnimeEpisodes, getAnimeRelations, getKitsuAnimeBannerByTitle, type Anime } from "@/services/anime"

export default function SeriesDetails() {

    const { id } = useParams()
    const [anime, setAnime] = useState<Anime | null>(null)
    const [characters, setCharacters] = useState<any[]>([])
    const [episodes, setEpisodes] = useState<any[]>([])
    const [relations, setRelations] = useState<any[]>([])
    const [relationImages, setRelationImages] = useState<Record<string, string>>({})
    const [bannerImage, setBannerImage] = useState<string | null>(null)

    useEffect(() => {

        async function fetchRelationImage(type: string, malId: number) {
            try {
                // Slight delay to handle Jikan's rate limits gracefully
                await new Promise(resolve => setTimeout(resolve, Math.random() * 800));
                
                const res = await fetch(`https://api.jikan.moe/v4/${type}/${malId}`);
                if (res.status === 429) {
                    await new Promise(resolve => setTimeout(resolve, 1500));
                    const retryRes = await fetch(`https://api.jikan.moe/v4/${type}/${malId}`);
                    if (!retryRes.ok) return;
                    const data = await retryRes.json();
                    const imgUrl = data.data?.images?.jpg?.large_image_url || data.data?.images?.jpg?.image_url;
                    if (imgUrl) {
                        setRelationImages(prev => ({ ...prev, [`${type}-${malId}`]: imgUrl }));
                    }
                    return;
                }
                if (!res.ok) return;
                const data = await res.json();
                const imgUrl = data.data?.images?.jpg?.large_image_url || data.data?.images?.jpg?.image_url;
                if (imgUrl) {
                    setRelationImages(prev => ({ ...prev, [`${type}-${malId}`]: imgUrl }));
                }
            } catch (e) {
                console.error("Error fetching relation image:", e);
            }
        }

        async function fetchAnime() {

            if (!id) return

            try {
                const data = await getAnimeDetails(Number(id))
                setAnime(data)
                
                // Asynchronously fetch high-quality backdrop banner from Kitsu using the anime title!
                if (data && data.title) {
                    getKitsuAnimeBannerByTitle(data.title).then((backdrop) => {
                        if (backdrop) setBannerImage(backdrop)
                    }).catch(err => console.error("Error fetching anime backdrop:", err))
                }
            } catch (error) {
                console.error("Error fetching anime details:", error)
            }

            try {
                const chars = await getAnimeCharacters(Number(id))
                setCharacters(chars || [])
            } catch (error) {
                console.error("Error fetching anime characters:", error)
            }

            try {
                const eps = await getAnimeEpisodes(Number(id))
                setEpisodes(eps || [])
            } catch (error) {
                console.error("Error fetching anime episodes:", error)
            }

            try {
                const rels = await getAnimeRelations(Number(id))
                setRelations(rels || [])

                // Asynchronously fetch relation images in the background
                const entries = (rels || []).flatMap((r: any) => r.entry || []);
                for (const entry of entries) {
                    if (entry.mal_id && entry.type) {
                        fetchRelationImage(entry.type, entry.mal_id);
                    }
                }
            } catch (error) {
                console.error("Error fetching anime relations:", error)
            }

        }

        fetchAnime()

    }, [id])

    if (!anime) {
        return <p className="text-white p-10">Loading...</p>
    }

    return (
        <DetailspageUI
            title={anime.title}
            genre={anime.genres?.map((g: any) => g.name).join(", ") || ""}
            releasedate={anime.aired?.from ? anime.aired.from.substring(0, 4) : ""}
            poster={anime.images?.jpg.image_url}
            image={bannerImage || anime.images?.jpg.large_image_url}
            overview={anime.synopsis}
            rating={anime.score}
            episodes={anime.episodes || 0}
            trailer={anime.trailer}
            studio={anime.studios?.map((s: any) => s.name).join(", ") || ""}
            age_rating={anime.rating}
            characters={characters.slice(0, 12).map((c: any) => ({
                name: c.character?.name || "",
                image_url: c.character?.images?.jpg?.image_url || "",
                role: c.role || ""
            }))}
            episodes_list={episodes.map((ep: any) => ({
                title: ep.title || `Episode ${ep.mal_id}`,
                aired: ep.aired ? ep.aired.split('T')[0] : "N/A"
            }))}
            relations={relations.flatMap((r: any) =>
                (r.entry || []).map((e: any) => ({
                    type: r.relation || "",
                    title: e.name || "",
                    image_url: relationImages[`${e.type}-${e.mal_id}`] || ""
                }))
            )}
            ambientHero={!bannerImage}
        />
    )
}