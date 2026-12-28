import { useEffect, useState } from "react"
import type { Movie } from "@/services/tmdb"
import { Button } from "@/components/ui/button"
import { Bookmark, CirclePlay } from 'lucide-react';



interface HeroBannerProps {
  movies: Movie[]
}

export function HomeheroBanner({ movies }: HeroBannerProps) {

  const [currentIndex, setCurrentIndex] = useState(0)

  useEffect(() => {

    if (movies.length === 0) return

    const interval = setInterval(() => {

      setCurrentIndex((prevIndex) =>
        prevIndex === movies.length - 1 ? 0 : prevIndex + 1
      )

    }, 5000)

    return () => clearInterval(interval)

  }, [movies])

  if (movies.length === 0) {
    return (
      <div
        className="relative mx-3 mb-6 h-[340px] animate-pulse overflow-hidden rounded-2xl bg-zinc-900 sm:mx-5 sm:mb-10 sm:h-[420px] md:h-[500px]"
        aria-hidden="true"
      >
        <div className="flex h-full flex-col justify-end p-5 sm:p-8 md:p-10">
          <div className="mb-3 flex flex-row items-center gap-2 sm:mb-4">
            <div className="h-9 w-28 rounded-md bg-zinc-800 sm:w-32" />
            <div className="h-6 w-6 rounded bg-zinc-800" />
          </div>
          <div className="mb-3 h-8 w-2/3 max-w-xl rounded-lg bg-zinc-800 sm:mb-4 sm:h-12" />
          <div className="mb-2 h-3.5 w-full max-w-2xl rounded bg-zinc-800 sm:h-4" />
          <div className="mb-2 h-3.5 w-5/6 max-w-xl rounded bg-zinc-800 sm:h-4" />
          <div className="mt-2 h-4 w-16 rounded bg-zinc-800 sm:h-5" />
        </div>
      </div>
    )
  }

  const movie = movies[currentIndex]

  return (
    <div
      className="relative mx-3 mb-6 h-[340px] overflow-hidden rounded-2xl bg-cover bg-center transition-all duration-700 sm:mx-5 sm:mb-10 sm:h-[420px] md:h-[500px]"
      style={{
        backgroundImage: `url(https://image.tmdb.org/t/p/original${movie.backdrop_path})`
      }}
    >

      {/* Dark Overlay */}
      <div className="absolute inset-0 bg-black/40" />
      <div className="absolute inset-0 bg-gradient-to-t from-black via-black/30 to-transparent" />

      {/* Content */}
      <div className="relative z-10 flex h-full flex-col justify-end p-5 sm:p-8 md:p-10">
        <div className="flex flex-row items-center gap-2">
          <Button variant="outline" className="my-2 sm:my-3 hover:bg-red-500">Watch Now <CirclePlay /></Button>
          <Bookmark className="h-5 w-5 shrink-0 sm:h-6 sm:w-6" />

        </div>
        <h1 className="mb-2 max-w-2xl text-2xl font-bold text-white sm:mb-4 sm:text-4xl md:text-5xl">
          {movie.title}
        </h1>

        <p className="line-clamp-2 max-w-2xl text-sm text-zinc-300 sm:line-clamp-3 sm:text-base">
          {movie.overview}
        </p>
        <p className="mt-1 text-sm text-zinc-400 sm:text-lg">⭐ {movie.vote_average.toFixed(1)}
        </p>
      </div>
    </div>
  )
}