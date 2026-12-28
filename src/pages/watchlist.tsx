import { useEffect, useState } from "react"
import { Trash2, Bookmark, Film } from "lucide-react"
import { Button } from "@/components/ui/button"
import { Link } from "react-router-dom"

interface WatchlistItem {
  title: string
  poster: string
  genre: string
  rating: number
  releasedate: string | number
}

export function Watchlist() {
  const [watchlist, setWatchlist] = useState<WatchlistItem[]>([])

  useEffect(() => {
    try {
      const items = JSON.parse(localStorage.getItem("watchlist") || "[]")
      setWatchlist(items)
    } catch (e) {
      console.error(e)
    }
  }, [])

  const handleRemove = (title: string) => {
    try {
      const updated = watchlist.filter((item) => item.title !== title)
      localStorage.setItem("watchlist", JSON.stringify(updated))
      setWatchlist(updated)
    } catch (e) {
      console.error(e)
    }
  }

  return (
    <div className="min-h-screen bg-black text-white pt-20 pb-12 px-4 sm:pt-24 sm:px-6 md:px-12 max-w-7xl mx-auto w-full">
      <div className="flex flex-wrap items-center gap-2 sm:gap-3 border-b border-zinc-800 pb-4 sm:pb-5 mb-6 sm:mb-8">
        <Bookmark className="h-6 w-6 sm:h-7 sm:w-7 text-red-500 fill-red-500" />
        <h1 className="text-2xl sm:text-3xl font-extrabold tracking-tight bg-gradient-to-r from-white to-zinc-400 bg-clip-text text-transparent">
          My Watchlist
        </h1>
        <span className="ml-2 text-xs bg-zinc-800 text-zinc-400 px-2.5 py-1 rounded-full font-semibold">
          {watchlist.length} {watchlist.length === 1 ? "Item" : "Items"}
        </span>
      </div>

      {watchlist.length === 0 ? (
        <div className="flex flex-col items-center justify-center py-20 text-center bg-zinc-950/40 border border-zinc-800/50 rounded-2xl p-8 backdrop-blur-sm">
          <div className="p-4 rounded-full bg-zinc-900 text-zinc-600 mb-4">
            <Film className="h-10 w-10" />
          </div>
          <h2 className="text-xl font-bold text-zinc-300 mb-2">Your watchlist is empty</h2>
          <Link to="/">
            <Button className="bg-red-600 hover:bg-red-700 text-white font-medium px-6 py-2 rounded-xl transition duration-300">
              Explore Content
            </Button>
          </Link>
        </div>
      ) : (
        <div className="grid grid-cols-3 gap-2.5 sm:grid-cols-3 sm:gap-5 md:grid-cols-4 md:gap-6 lg:grid-cols-5">
          {watchlist.map((item) => (
            <div
              key={item.title}
              className="group relative rounded-lg sm:rounded-xl bg-zinc-900/60 border border-zinc-800/40 p-1.5 sm:p-3 transition-all duration-300 hover:scale-[1.03] hover:bg-zinc-900 hover:border-zinc-700/60 shadow-lg"
            >
              {/* Image Container with remove button on hover */}
              <div className="relative aspect-[2/3] w-full overflow-hidden rounded-md sm:rounded-lg bg-zinc-950 mb-1.5 sm:mb-3">
                <img
                  src={item.poster}
                  alt={item.title}
                  className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-105"
                  loading="lazy"
                />

                {/* Remove button */}
                <button
                  onClick={() => handleRemove(item.title)}
                  className="absolute top-2 right-2 p-2 rounded-lg bg-black/70 hover:bg-red-600 text-zinc-200 hover:text-white backdrop-blur-md transition-all duration-200 opacity-100 md:opacity-0 md:group-hover:opacity-100 shadow-md cursor-pointer z-10"
                  title="Remove from Watchlist"
                >
                  <Trash2 className="h-4 w-4" />
                </button>
              </div>

              {/* Title & Info */}
              <div className="px-1">
                <h3 className="line-clamp-1 text-sm font-semibold text-zinc-100 group-hover:text-red-500 transition-colors duration-200" title={item.title}>
                  {item.title}
                </h3>
                <div className="flex items-center justify-between mt-1 text-[11px] text-zinc-400">
                  <span>{item.genre}</span>
                  {item.rating > 0 && (
                    <span className="font-semibold text-green-500 bg-green-500/10 px-1.5 py-0.5 rounded">
                      ★ {Number(item.rating).toFixed(1)}
                    </span>
                  )}
                </div>
              </div>
            </div>
          ))}
        </div>
      )}
    </div>
  )
}
