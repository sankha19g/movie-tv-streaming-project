import { useCallback, useEffect, useRef, useState } from "react"
import { ChevronLeft, ChevronRight } from "lucide-react"
import { styles } from "@/styles/common"

interface Studio {
  name: string
  logo: string
}

const studios: Studio[] = [
  {
    name: "Disney",
    logo: "https://image.tmdb.org/t/p/w500/wdrCwmRnLFJhEoH8GSfymY85KHT.png",
  },
  {
    name: "DC",
    logo: "https://image.tmdb.org/t/p/w500/4Y00XuSMuP1gimd0jP6JT57QbCI.png",
  },
  {
    name: "Pixar",
    logo: "https://image.tmdb.org/t/p/w500/1TjvGVDMYsj6JBxOAkUHpPEwLf7.png",
  },
  {
    name: "Lucasfilm",
    logo: "https://image.tmdb.org/t/p/w500/tlVSws0RvvtPBwViUyOFAO0vcQS.png",
  },
  {
    name: "Warner Bros.",
    logo: "https://image.tmdb.org/t/p/w500/zhD3hhtKB5qyv7ZeL4uLpNxgMVU.png",
  },
  {
    name: "Marvel Studios",
    logo: "https://image.tmdb.org/t/p/w500/mIkZDuulwMPzESbzF9lg3rD8CcO.png",
  },
  {
    name: "Universal Pictures",
    logo: "https://image.tmdb.org/t/p/w500/8lvHyhjr8oUKOOy2dKXoALWKdp0.png",
  },
  {
    name: "Sony Pictures",
    logo: "https://image.tmdb.org/t/p/w500/xAb1o9HrSvKBo9mnXC8fJKDNu00.png",
  },
  {
    name: "DreamWorks Animation",
    logo: "https://image.tmdb.org/t/p/w500/3BPX5VGBov8SDqTV7wC1L1xShAS.png",
  },
  {
    name: "A24",
    logo: "https://image.tmdb.org/t/p/w500/u7nsZM0vmBMDpzIy27164AwMjXV.png",
  },
]

export function StudiosRow() {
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
  }, [updateScrollButtons])

  const scroll = (direction: "left" | "right") => {
    const el = scrollRef.current
    if (!el) return
    const distance = Math.max(el.clientWidth * 0.75, 360)
    el.scrollBy({
      left: direction === "left" ? -distance : distance,
      behavior: "smooth",
    })
  }

  return (
    <section className="w-full">
      <h2 className={styles.sectionHeading}>Studios</h2>

      <div className="group/row relative">
        {canScrollLeft && (
          <button
            type="button"
            aria-label="Scroll Studios left"
            onClick={() => scroll("left")}
            className="absolute top-0 bottom-4 left-0 z-20 hidden w-12 cursor-pointer items-center justify-center rounded-l-xl bg-gradient-to-r from-black/90 via-black/55 to-transparent text-white opacity-0 transition-opacity duration-200 group-hover/row:opacity-100 hover:text-red-400 md:flex"
          >
            <ChevronLeft className="h-7 w-7 drop-shadow-md" />
          </button>
        )}

        {canScrollRight && (
          <button
            type="button"
            aria-label="Scroll Studios right"
            onClick={() => scroll("right")}
            className="absolute top-0 right-0 bottom-4 z-20 hidden w-12 cursor-pointer items-center justify-center rounded-r-xl bg-gradient-to-l from-black/90 via-black/55 to-transparent text-white opacity-0 transition-opacity duration-200 group-hover/row:opacity-100 hover:text-red-400 md:flex"
          >
            <ChevronRight className="h-7 w-7 drop-shadow-md" />
          </button>
        )}

        <div
          ref={scrollRef}
          onScroll={updateScrollButtons}
          className="no-scrollbar flex flex-row gap-2.5 overflow-x-auto pb-3 scroll-smooth sm:gap-4 sm:pb-4"
        >
          {studios.map((studio) => (
            <div
              key={studio.name}
              title={studio.name}
              className="flex h-16 w-28 min-w-[112px] shrink-0 cursor-pointer items-center justify-center rounded-lg border border-white/15 bg-zinc-100/95 p-3 shadow-lg transition duration-300 hover:scale-[1.03] hover:border-red-500/70 hover:bg-white sm:h-24 sm:w-44 sm:min-w-[176px] sm:rounded-xl sm:p-4 md:h-32 md:w-60 md:min-w-[240px] md:p-5"
            >
              <img
                src={studio.logo}
                alt={studio.name}
                loading="lazy"
                className="max-h-full max-w-full object-contain"
              />
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
