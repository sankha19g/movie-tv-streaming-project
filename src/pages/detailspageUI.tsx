import { useState, useEffect } from "react"
import { Bookmark, CirclePlay, Play } from 'lucide-react';
import { Button } from "@/components/ui/button"
import Bookmarked from "@/components/Bookmarked"

interface DetailspageUIProps {
  title: string
  image: string
  overview: string
  rating: number
  poster: string
  releasedate: string | number
  genre: string
  episodes?: number
  trailer?: string
  studio?: string
  age_rating?: string
  characters?: {
    name: string
    image_url: string
    role: string
  }[]
  episodes_list?: {
    title: string
    aired: string
  }[]
  relations?: {
    type: string
    title: string
    image_url: string
  }[]
  ambientHero?: boolean
}

export default function DetailspageUI({
  title,
  image,
  poster,
  overview,
  releasedate,
  genre,
  rating,
  episodes,
  trailer,
  studio,
  age_rating,
  characters,
  episodes_list,
  relations,
  ambientHero = false,
}: DetailspageUIProps) {
  const [showToast, setShowToast] = useState(false)
  const [toastMessage, setToastMessage] = useState("")
  const [isBookmarked, setIsBookmarked] = useState(false)

  useEffect(() => {
    try {
      const watchlist = JSON.parse(localStorage.getItem("watchlist") || "[]")
      const exists = watchlist.some((item: any) => item.title === title)
      setIsBookmarked(exists)
    } catch (e) {
      console.error(e)
    }
  }, [title])

  const handleBookmarkToggle = () => {
    try {
      const watchlist = JSON.parse(localStorage.getItem("watchlist") || "[]")
      const exists = watchlist.some((item: any) => item.title === title)
      
      if (exists) {
        const updated = watchlist.filter((item: any) => item.title !== title)
        localStorage.setItem("watchlist", JSON.stringify(updated))
        setIsBookmarked(false)
        setToastMessage("Removed from Watchlist")
        setShowToast(true)
      } else {
        const newItem = {
          title,
          poster,
          genre,
          rating,
          releasedate
        }
        watchlist.push(newItem)
        localStorage.setItem("watchlist", JSON.stringify(watchlist))
        setIsBookmarked(true)
        setToastMessage("Added to Watchlist")
        setShowToast(true)
      }
    } catch (e) {
      console.error(e)
    }
  }

  return (
    <div className="min-h-screen bg-black text-white pt-24 w-full relative">

      {/* Hero Image */}
      <div className="relative h-[500px] w-full overflow-hidden bg-zinc-950">
        {ambientHero ? (
          <>
            {/* Highly blurred ambient background */}
            <div
              className="absolute inset-0 bg-cover bg-center scale-110 filter blur-3xl opacity-40 transition-all duration-500"
              style={{
                backgroundImage: `url(${image})`
              }}
            />
            {/* Dramatic radial and linear dark overlays for cinematic premium feel */}
            <div className="absolute inset-0 bg-gradient-to-t from-black via-black/60 to-black/20" />
            <div className="absolute inset-0 bg-gradient-to-b from-black/40 via-transparent to-transparent" />
          </>
        ) : (
          <>
            {/* Standard crisp high-res banner for movies/TV */}
            <div
              className="absolute inset-0 bg-cover bg-center"
              style={{
                backgroundImage: `url(${image})`
              }}
            />
            <div className="absolute inset-0 bg-gradient-to-t from-black via-transparent to-transparent" />
          </>
        )}
      </div>

      {/* right buttons */}
      <div className="flex flex-row float-right mr-3 mt-2 gap-3 items-center ">
        <Button variant="outline" className="w-30   hover:bg-red-500" onClick={() => window.open(trailer, "_blank")}> Trailer <Play /></Button>
        <Button variant="outline" className="w-30   hover:bg-red-500">Watch Now <CirclePlay /></Button>
        <Bookmark 
          className={`h-6 w-6 cursor-pointer transition-all duration-300 ${
            isBookmarked 
              ? "text-green-500 fill-green-500 scale-110" 
              : "text-zinc-400 hover:text-white hover:scale-110"
          }`} 
          onClick={handleBookmarkToggle} 
        />
      </div>

      {/* poster image */}
      <div className="text-black h-72 w-52 bg-cover bg-center  ml-10 -mt-40 bg-white z-1500 relative border-black border-2 "
        style={{
          backgroundImage: `url(${poster})`
        }}>
      </div>

      {/* Content */}
      <div className="p-10">

        <h1 className="text-4xl font-bold">
          {title}
        </h1>
        <div className='float-right mr-3 flex flex-col gap-6'>
          <div>
            {episodes_list !== undefined && episodes_list.length > 0 && (
              <div className="mt-8 mb-6 w-100">
                <h2 className="text-lg font-semibold mb-4 text-zinc-200">Episodes - {episodes_list.length}</h2>
                <div className="flex flex-col max-h-150 overflow-y-auto gap-2 border-2 border-zinc-800 rounded-md p-2">
                  {episodes_list.map((episode) => (
                    <div key={episode.title} className="flex flex-row items-center gap-4 border-b-2 flex-shrink-0 text-center group">
                      <div
                        className="h-18 w-28 rounded-md bg-cover bg-center bg-zinc-800 border-2 border-zinc-800 mb-2 shadow-md transition-all duration-300 group-hover:scale-105 group-hover:border-red-500"
                        style={{ backgroundImage: `url(${poster})` }}
                      />
                      <div className="flex flex-col  text-left">
                        <span className="text-xs font-semibold text-white line-clamp-1 w-full group-hover:text-red-400 transition-colors duration-200">
                          {episodes_list.indexOf(episode) + 1}. {episode.title}
                        </span>
                        <span className="text-[10px] text-zinc-400 line-clamp-1 w-full">
                          {episode.aired}
                        </span>
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            )}
          </div>
          <div>
            {relations !== undefined && relations.length > 0 && (
              <div className="mt-8 mb-6 w-100">
                <h2 className="text-lg font-semibold mb-4 text-zinc-200">Sequels and Prequels</h2>
                <div className="flex flex-row max-h-150 overflow-y-auto gap-2 border-2 border-zinc-800 rounded-md p-2">
                  {relations.map((relation) => (
                    <div key={relation.title} className="flex flex-col  gap-4 border-b-2 flex-shrink-0 text-center group">
                      <div
                        className="h-42 w-28 rounded-md bg-cover bg-center bg-zinc-800 border-2 border-zinc-800 mb-2 shadow-md transition-all duration-300 group-hover:scale-105 group-hover:border-red-500"
                        style={{ backgroundImage: `url(${relation.image_url || poster})` }}
                      />
                      <div className="flex flex-col  text-left">
                        <span className="text-xs font-semibold text-white line-clamp-1 w-30 group-hover:text-red-400 transition-colors duration-200">
                          {relations.indexOf(relation) + 1}. {relation.title}
                        </span>
                        <span className="text-[10px] text-zinc-400 line-clamp-1 w-full">
                          {relation.type}
                        </span>
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            )}
          </div>
        </div>

        <h1 className="text-md font-medium">
          {releasedate}
        </h1>
        <p className="mt-4 text-yellow-400 font-semibold">
          ⭐ {rating.toFixed(1)}
        </p>

        <h1 className="text-md font-medium">
          {genre}
        </h1>
        {episodes !== undefined && (
          <h1 className="text-md font-bold">
            Episodes : {episodes}
          </h1>
        )}
        {studio !== undefined && (
          <h1 className="text-md font-medium">
            Studio : {studio}
          </h1>
        )}
        {age_rating !== undefined && (
          <h1 className="text-md font-medium">
            Age Rating : {age_rating}
          </h1>
        )}
        {characters !== undefined && characters.length > 0 && (
          <div className="mt-8 mb-6">
            <h2 className="text-lg font-semibold mb-4 text-zinc-200">Characters</h2>
            <div className="flex  flex-wrap w-1/2  gap-2">
              {characters.map((char) => (
                <div key={char.name} className="flex flex-col items-center flex-shrink-0 w-24 text-center group">
                  <div
                    className="h-32 w-24 rounded-md bg-cover bg-center bg-zinc-800 border-2 border-zinc-800 mb-2 shadow-md transition-all duration-300 group-hover:scale-105 group-hover:border-red-500"
                    style={{ backgroundImage: `url(${char.image_url})` }}
                  />
                  <span className="text-xs font-semibold text-white line-clamp-1 w-full group-hover:text-red-400 transition-colors duration-200">
                    {char.name}
                  </span>
                  <span className="text-[10px] text-zinc-400 line-clamp-1 w-full">
                    {char.role}
                  </span>
                </div>
              ))}
            </div>
          </div>
        )}



        <p className="mt-4 text-zinc-300  w-6/12 leading-relaxed">
          {overview}
        </p>

      </div>

      {showToast && (
        <Bookmarked 
          message={toastMessage} 
          onClose={() => setShowToast(false)} 
        />
      )}
    </div>
  )
}