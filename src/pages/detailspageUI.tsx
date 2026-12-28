import { useState, useEffect, useRef, useCallback, type ReactNode } from "react"
import { Bookmark, ChevronLeft, ChevronRight, CirclePlay, Play, X } from 'lucide-react';
import { Link } from "react-router-dom"
import { Button } from "@/components/ui/button"
import Bookmarked from "@/components/Bookmarked"

interface MediaCardItem {
  type: string
  title: string
  image_url: string
  href?: string
}

interface DetailspageUIProps {
  title: string
  image: string
  overview?: string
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
  relations?: MediaCardItem[]
  recommendations?: MediaCardItem[]
  ambientHero?: boolean
}

function getYouTubeEmbedUrl(url?: string): string | null {
  if (!url) return null
  try {
    const parsed = new URL(url)
    if (parsed.hostname.includes("youtu.be")) {
      const id = parsed.pathname.slice(1)
      return id ? `https://www.youtube.com/embed/${id}?autoplay=1` : null
    }
    if (parsed.hostname.includes("youtube.com")) {
      if (parsed.pathname.includes("/embed/")) {
        return url.includes("autoplay=") ? url : `${url}?autoplay=1`
      }
      const id = parsed.searchParams.get("v")
      return id ? `https://www.youtube.com/embed/${id}?autoplay=1` : null
    }
  } catch {
    return null
  }
  return null
}

function HorizontalRow({
  title,
  children,
  itemCount,
}: {
  title: string
  children: ReactNode
  itemCount: number
}) {
  const scrollRef = useRef<HTMLDivElement>(null)
  const [canScrollLeft, setCanScrollLeft] = useState(false)
  const [canScrollRight, setCanScrollRight] = useState(false)

  const updateButtons = useCallback(() => {
    const el = scrollRef.current
    if (!el) return
    setCanScrollLeft(el.scrollLeft > 2)
    setCanScrollRight(el.scrollLeft + el.clientWidth < el.scrollWidth - 2)
  }, [])

  useEffect(() => {
    updateButtons()
    window.addEventListener("resize", updateButtons)
    return () => window.removeEventListener("resize", updateButtons)
  }, [itemCount, updateButtons])

  const scroll = (direction: "left" | "right") => {
    const el = scrollRef.current
    if (!el) return
    const distance = Math.max(el.clientWidth * 0.8, 360)
    el.scrollBy({
      left: direction === "left" ? -distance : distance,
      behavior: "smooth",
    })
  }

  return (
    <div className="mt-8 w-full">
      <h2 className="mb-4 text-lg font-semibold text-zinc-200">{title}</h2>
      <div className="group/row relative w-full">
        {canScrollLeft && (
          <button
            type="button"
            aria-label={`Scroll ${title} left`}
            onClick={() => scroll("left")}
            className="absolute top-0 bottom-2 left-0 z-20 hidden w-12 cursor-pointer items-center justify-center rounded-l-md bg-gradient-to-r from-black/90 via-black/55 to-transparent text-white opacity-0 transition-opacity duration-200 group-hover/row:opacity-100 hover:text-red-400 md:flex"
          >
            <ChevronLeft className="h-7 w-7 drop-shadow-md" />
          </button>
        )}
        {canScrollRight && (
          <button
            type="button"
            aria-label={`Scroll ${title} right`}
            onClick={() => scroll("right")}
            className="absolute top-0 right-0 bottom-2 z-20 hidden w-12 cursor-pointer items-center justify-center rounded-r-md bg-gradient-to-l from-black/90 via-black/55 to-transparent text-white opacity-0 transition-opacity duration-200 group-hover/row:opacity-100 hover:text-red-400 md:flex"
          >
            <ChevronRight className="h-7 w-7 drop-shadow-md" />
          </button>
        )}
        <div
          ref={scrollRef}
          onScroll={updateButtons}
          className="no-scrollbar flex w-full flex-row flex-nowrap gap-2.5 overflow-x-auto scroll-smooth pb-2 sm:gap-4"
        >
          {children}
        </div>
      </div>
    </div>
  )
}

export default function DetailspageUI({
  title,
  image,
  poster,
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
  recommendations,
  ambientHero = false,
}: DetailspageUIProps) {
  const [showToast, setShowToast] = useState(false)
  const [toastMessage, setToastMessage] = useState("")
  const [isBookmarked, setIsBookmarked] = useState(false)
  const [showTrailerModal, setShowTrailerModal] = useState(false)

  const trailerEmbedUrl = getYouTubeEmbedUrl(trailer)

  useEffect(() => {
    if (!showTrailerModal) return
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") setShowTrailerModal(false)
    }
    window.addEventListener("keydown", onKeyDown)
    return () => window.removeEventListener("keydown", onKeyDown)
  }, [showTrailerModal])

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
    <div className="min-h-screen bg-black text-white pt-16 w-full relative overflow-x-hidden">

      {/* Hero Image */}
      <div className="relative h-[280px] sm:h-[380px] md:h-[500px] w-full overflow-hidden bg-zinc-950">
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
            <div className="absolute inset-0 bg-gradient-to-t from-black via-black/20 to-transparent" />
          </>
        )}
      </div>

      {/* Poster & Action Buttons Row */}
      <div className="relative z-10 flex flex-col gap-4 px-4 sm:flex-row sm:items-end sm:justify-between sm:px-8 md:px-10">
        {/* poster image */}
        <div
          className="-mt-24 h-44 w-32 shrink-0 rounded-md border-2 border-black bg-zinc-900 bg-cover bg-center shadow-xl sm:-mt-32 sm:h-60 sm:w-44 md:-mt-40 md:h-72 md:w-52"
          style={{
            backgroundImage: `url(${poster})`
          }}
        />

        {/* action buttons */}
        <div className="flex flex-wrap items-center gap-2 sm:gap-3 sm:pb-2">
          {trailer && (
            <Button
              variant="outline"
              className="hover:bg-red-500"
              onClick={() => setShowTrailerModal(true)}
            >
              Trailer <Play />
            </Button>
          )}
          <Button variant="outline" className="hover:bg-red-500">
            Watch Now <CirclePlay />
          </Button>
          <Bookmark
            className={`h-6 w-6 shrink-0 cursor-pointer transition-all duration-300 ${
              isBookmarked
                ? "scale-110 fill-green-500 text-green-500"
                : "text-zinc-400 hover:scale-110 hover:text-white"
            }`}
            onClick={handleBookmarkToggle}
          />
        </div>
      </div>

      {/* Content */}
      <div className="px-4 py-6 sm:px-8 sm:py-8 md:p-10">

        <div className="flex flex-col gap-6 lg:flex-row lg:items-start lg:justify-between">
          <div className="min-w-0">
            <h1 className="text-2xl font-bold sm:text-3xl md:text-4xl">
              {title}
            </h1>

            {/* Rating, runtime/year, and age rating badge */}
            <div className="mt-3 flex flex-wrap items-center gap-3 text-sm sm:text-base">
              <span className="font-semibold text-yellow-400">
                ⭐ {rating.toFixed(1)}
              </span>
              {releasedate && (
                <span className="font-medium text-zinc-300">
                  {releasedate}
                </span>
              )}
              {age_rating && (
                <span className="rounded border border-zinc-600 bg-zinc-900 px-2 py-0.5 text-xs font-semibold tracking-wide text-zinc-100">
                  {age_rating}
                </span>
              )}
            </div>

            {genre && (
              <p className="mt-3 text-sm font-medium text-zinc-300 sm:text-base">
                {genre}
              </p>
            )}
            {episodes !== undefined && (
              <p className="mt-1 text-sm font-bold text-zinc-200 sm:text-base">
                Episodes : {episodes}
              </p>
            )}
            {studio && (
              <p className="mt-1 text-sm font-medium text-zinc-300 sm:text-base">
                Studio : {studio}
              </p>
            )}
          </div>

          {episodes_list !== undefined && episodes_list.length > 0 && (
            <div className="w-full shrink-0 lg:w-96">
              <h2 className="mb-4 text-lg font-semibold text-zinc-200">Episodes - {episodes_list.length}</h2>
              <div className="flex max-h-96 flex-col gap-2 overflow-y-auto rounded-md border-2 border-zinc-800 p-2 lg:max-h-150">
                {episodes_list.map((episode, index) => (
                  <div key={`${episode.title}-${index}`} className="group flex flex-shrink-0 flex-row items-center gap-3 border-b border-zinc-800 pb-2 text-left sm:gap-4">
                    <div
                      className="h-16 w-24 shrink-0 rounded-md border-2 border-zinc-800 bg-zinc-800 bg-cover bg-center shadow-md transition-all duration-300 group-hover:scale-105 group-hover:border-red-500 sm:h-18 sm:w-28"
                      style={{ backgroundImage: `url(${poster})` }}
                    />
                    <div className="flex min-w-0 flex-col text-left">
                      <span className="line-clamp-1 w-full text-xs font-semibold text-white transition-colors duration-200 group-hover:text-red-400">
                        {index + 1}. {episode.title}
                      </span>
                      <span className="line-clamp-1 w-full text-[10px] text-zinc-400">
                        {episode.aired}
                      </span>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          )}
        </div>

        {/* Characters / Cast - single full-width scrollable row */}
        {characters !== undefined && characters.length > 0 && (
          <HorizontalRow title="Characters" itemCount={characters.length}>
            {characters.map((char, index) => (
              <div key={`${char.name}-${index}`} className="group flex w-20 min-w-[80px] shrink-0 flex-col items-center text-center sm:w-28 sm:min-w-[112px]">
                <div
                  className="mb-1.5 h-28 w-20 rounded-md border-2 border-zinc-800 bg-zinc-800 bg-cover bg-center shadow-md transition-all duration-300 group-hover:scale-105 group-hover:border-red-500 sm:mb-2 sm:h-36 sm:w-28"
                  style={{ backgroundImage: `url(${char.image_url})` }}
                />
                <span className="line-clamp-1 w-full text-xs font-semibold text-white transition-colors duration-200 group-hover:text-red-400">
                  {char.name}
                </span>
                <span className="line-clamp-1 w-full text-[10px] text-zinc-400">
                  {char.role}
                </span>
              </div>
            ))}
          </HorizontalRow>
        )}

        {/* Sequels and Prequels - below cast, single full-width scrollable row */}
        {relations !== undefined && relations.length > 0 && (
          <HorizontalRow title="Sequels and Prequels" itemCount={relations.length}>
            {relations.map((relation, index) => {
              const card = (
                <div className="group flex w-24 min-w-[96px] shrink-0 flex-col gap-1.5 text-center sm:w-32 sm:min-w-[128px] sm:gap-2">
                  <div
                    className="h-36 w-24 rounded-md border-2 border-zinc-800 bg-zinc-800 bg-cover bg-center shadow-md transition-all duration-300 group-hover:scale-105 group-hover:border-red-500 sm:h-44 sm:w-32"
                    style={{ backgroundImage: `url(${relation.image_url || poster})` }}
                  />
                  <div className="flex flex-col text-left">
                    <span className="line-clamp-1 w-full text-xs font-semibold text-white transition-colors duration-200 group-hover:text-red-400">
                      {index + 1}. {relation.title}
                    </span>
                    <span className="line-clamp-1 w-full text-[10px] text-zinc-400">
                      {relation.type}
                    </span>
                  </div>
                </div>
              )
              return relation.href ? (
                <Link key={`${relation.title}-${index}`} to={relation.href}>
                  {card}
                </Link>
              ) : (
                <div key={`${relation.title}-${index}`}>{card}</div>
              )
            })}
          </HorizontalRow>
        )}

        {/* Recommended - below sequels and prequels */}
        {recommendations !== undefined && recommendations.length > 0 && (
          <HorizontalRow title="Recommended" itemCount={recommendations.length}>
            {recommendations.map((rec, index) => {
              const card = (
                <div className="group flex w-24 min-w-[96px] shrink-0 flex-col gap-1.5 text-center sm:w-32 sm:min-w-[128px] sm:gap-2">
                  <div
                    className="h-36 w-24 rounded-md border-2 border-zinc-800 bg-zinc-800 bg-cover bg-center shadow-md transition-all duration-300 group-hover:scale-105 group-hover:border-red-500 sm:h-44 sm:w-32"
                    style={{ backgroundImage: `url(${rec.image_url || poster})` }}
                  />
                  <div className="flex flex-col text-left">
                    <span className="line-clamp-1 w-full text-xs font-semibold text-white transition-colors duration-200 group-hover:text-red-400">
                      {rec.title}
                    </span>
                    <span className="line-clamp-1 w-full text-[10px] text-zinc-400">
                      {rec.type}
                    </span>
                  </div>
                </div>
              )
              return rec.href ? (
                <Link key={`${rec.title}-${index}`} to={rec.href}>
                  {card}
                </Link>
              ) : (
                <div key={`${rec.title}-${index}`}>{card}</div>
              )
            })}
          </HorizontalRow>
        )}

      </div>

      {/* Trailer Popup Modal */}
      {showTrailerModal && (
        <div
          className="fixed inset-0 z-[100] flex items-center justify-center bg-black/85 p-4 backdrop-blur-sm"
          onClick={() => setShowTrailerModal(false)}
        >
          <div
            className="relative w-full max-w-4xl overflow-hidden rounded-2xl border border-white/10 bg-zinc-950 shadow-2xl"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="flex items-center justify-between border-b border-white/10 px-4 py-3">
              <h3 className="line-clamp-1 text-sm font-semibold text-white sm:text-base">
                {title} — Trailer
              </h3>
              <button
                type="button"
                aria-label="Close trailer"
                onClick={() => setShowTrailerModal(false)}
                className="cursor-pointer rounded-full p-1.5 text-zinc-400 transition hover:bg-white/10 hover:text-white"
              >
                <X className="h-5 w-5" />
              </button>
            </div>
            {trailerEmbedUrl ? (
              <div className="aspect-video w-full bg-black">
                <iframe
                  src={trailerEmbedUrl}
                  title={`${title} Trailer`}
                  className="h-full w-full"
                  allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
                  allowFullScreen
                />
              </div>
            ) : (
              <div className="flex aspect-video w-full items-center justify-center bg-zinc-900 p-6 text-center text-sm text-zinc-400">
                Trailer preview unavailable.
              </div>
            )}
          </div>
        </div>
      )}

      {showToast && (
        <Bookmarked 
          message={toastMessage} 
          onClose={() => setShowToast(false)} 
        />
      )}
    </div>
  )
}