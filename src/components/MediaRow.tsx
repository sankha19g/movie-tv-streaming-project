import { useCallback, useEffect, useRef, useState } from "react"
import { Link } from "react-router-dom"
import { ChevronLeft, ChevronRight } from "lucide-react"
import { styles } from "@/styles/common"

export interface MediaRowItem {
  id: string | number
  title: string
  image: string
  score?: number | null
  href: string
}

interface MediaRowProps {
  heading: string
  items: MediaRowItem[]
  loading?: boolean
  skeletonCount?: number
  emptyMessage?: string
}

export function MediaRow({
  heading,
  items,
  loading = false,
  skeletonCount = 8,
  emptyMessage,
}: MediaRowProps) {
  const scrollRef = useRef<HTMLDivElement>(null)
  const [canScrollLeft, setCanScrollLeft] = useState(false)
  const [canScrollRight, setCanScrollRight] = useState(false)

  const updateScrollButtons = useCallback(() => {
    const el = scrollRef.current
    if (!el) return
    setCanScrollLeft(el.scrollLeft > 2)
    setCanScrollRight(el.scrollLeft + el.clientWidth < el.scrollWidth - 2)
  }, [])

  useEffect(() => {
    updateScrollButtons()
    window.addEventListener("resize", updateScrollButtons)
    return () => window.removeEventListener("resize", updateScrollButtons)
  }, [items, loading, updateScrollButtons])

  const scroll = (direction: "left" | "right") => {
    const el = scrollRef.current
    if (!el) return
    const distance = Math.max(el.clientWidth * 0.8, 420)
    el.scrollBy({
      left: direction === "left" ? -distance : distance,
      behavior: "smooth",
    })
  }

  return (
    <section className="w-full">
      <h2 className={styles.sectionHeading}>{heading}</h2>

      <div className="group/row relative">
        {/* Left hover arrow */}
        {!loading && canScrollLeft && (
          <button
            type="button"
            aria-label={`Scroll ${heading} left`}
            onClick={() => scroll("left")}
            className="absolute top-0 bottom-5 left-0 z-20 hidden w-12 cursor-pointer items-center justify-center rounded-l-xl bg-gradient-to-r from-black/90 via-black/55 to-transparent text-white opacity-0 transition-opacity duration-200 group-hover/row:opacity-100 hover:text-red-400 md:flex"
          >
            <ChevronLeft className="h-8 w-8 drop-shadow-md" />
          </button>
        )}

        {/* Right hover arrow */}
        {!loading && canScrollRight && (
          <button
            type="button"
            aria-label={`Scroll ${heading} right`}
            onClick={() => scroll("right")}
            className="absolute top-0 right-0 bottom-5 z-20 hidden w-12 cursor-pointer items-center justify-center rounded-r-xl bg-gradient-to-l from-black/90 via-black/55 to-transparent text-white opacity-0 transition-opacity duration-200 group-hover/row:opacity-100 hover:text-red-400 md:flex"
          >
            <ChevronRight className="h-8 w-8 drop-shadow-md" />
          </button>
        )}

        {/* Scrollable cards / skeletons */}
        <div
          ref={scrollRef}
          onScroll={updateScrollButtons}
          className={styles.moviecardsection}
        >
          {loading
            ? Array.from({ length: skeletonCount }).map((_, idx) => (
                <div
                  key={`skeleton-${idx}`}
                  className="w-[110px] min-w-[110px] shrink-0 rounded-lg bg-zinc-900 p-1.5 sm:w-[155px] sm:min-w-[155px] sm:rounded-xl sm:p-2.5 md:w-[200px] md:min-w-[200px] md:p-3"
                  aria-hidden="true"
                >
                  <div className="mb-1.5 h-40 w-full animate-pulse rounded-lg bg-zinc-800 sm:mb-2.5 sm:h-56 md:mb-3 md:h-72" />
                  <div className="mb-1.5 h-3.5 w-4/5 animate-pulse rounded bg-zinc-800 sm:mb-2 sm:h-4 md:h-5" />
                  <div className="h-3 w-1/3 animate-pulse rounded bg-zinc-800 sm:h-3.5 md:h-4" />
                </div>
              ))
            : items.length > 0
              ? items.map((item) => (
                  <div key={item.id} className={styles.moviecardid}>
                    <Link to={item.href}>
                      <img
                        src={item.image}
                        alt={item.title}
                        loading="lazy"
                        className={styles.moviecardimg}
                      />
                    </Link>
                    <h3 className={styles.moviecardtitle} title={item.title}>
                      {item.title}
                    </h3>
                    <p className={styles.moviecardscore}>
                      {item.score != null && item.score > 0
                        ? `⭐ ${item.score.toFixed(1)}`
                        : "⭐ N/A"}
                    </p>
                  </div>
                ))
              : emptyMessage && (
                  <p className="py-10 text-sm text-zinc-400">{emptyMessage}</p>
                )}
        </div>
      </div>
    </section>
  )
}
