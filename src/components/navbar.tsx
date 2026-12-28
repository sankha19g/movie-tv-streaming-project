import { useEffect, useRef, useState } from "react"
import { Film, Search, Bookmark, User, Menu, X, Loader2 } from "lucide-react"
import { Button } from "@/components/ui/button"
import { Link, useNavigate } from "react-router-dom"
import { searchTMDB, type SearchResult } from "@/services/tmdb"
import { searchAnime } from "@/services/anime"

const navLinks = [
  { to: "/", label: "Home" },
  { to: "/movies", label: "Movies" },
  { to: "/tvshows", label: "TV Shows" },
  { to: "/anime", label: "Anime" },
]

export function Navbar() {
  const [menuOpen, setMenuOpen] = useState(false)
  const [searchOpen, setSearchOpen] = useState(false)
  const [query, setQuery] = useState("")
  const [results, setResults] = useState<SearchResult[]>([])
  const [searching, setSearching] = useState(false)
  const inputRef = useRef<HTMLInputElement>(null)
  const navigate = useNavigate()

  useEffect(() => {
    if (searchOpen) {
      setTimeout(() => inputRef.current?.focus(), 50)
    } else {
      setQuery("")
      setResults([])
    }
  }, [searchOpen])

  useEffect(() => {
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") {
        setSearchOpen(false)
        setMenuOpen(false)
      }
    }
    window.addEventListener("keydown", onKeyDown)
    return () => window.removeEventListener("keydown", onKeyDown)
  }, [])

  useEffect(() => {
    const trimmed = query.trim()
    if (!trimmed) {
      setResults([])
      setSearching(false)
      return
    }

    let cancelled = false
    setSearching(true)

    const timer = setTimeout(async () => {
      try {
        const [tmdbResults, animeResults] = await Promise.all([
          searchTMDB(trimmed),
          searchAnime(trimmed),
        ])

        if (cancelled) return

        const mappedAnime: SearchResult[] = animeResults
          .filter((a) => a.images?.jpg?.image_url)
          .map((a) => ({
            id: a.mal_id,
            title: a.title,
            media_type: "anime",
            poster: a.images.jpg.image_url,
            year: a.aired?.from ? a.aired.from.substring(0, 4) : "",
            rating: a.score || 0,
          }))

        setResults([...tmdbResults, ...mappedAnime])
      } catch (error) {
        console.error("Search failed:", error)
      } finally {
        if (!cancelled) setSearching(false)
      }
    }, 300)

    return () => {
      cancelled = true
      clearTimeout(timer)
    }
  }, [query])

  const handleSelect = (item: SearchResult) => {
    setSearchOpen(false)
    setMenuOpen(false)
    navigate(`/${item.media_type}/${item.id}`)
  }

  return (
    <header className="fixed top-0 z-50 w-full border-b border-white/10 bg-black/80 backdrop-blur-md">
      <div className="mx-auto flex h-16 max-w-7xl items-center justify-between px-4 sm:px-6">
        {/* Logo */}
        <Link
          to="/"
          onClick={() => {
            setMenuOpen(false)
            setSearchOpen(false)
          }}
          className="flex shrink-0 items-center gap-2"
        >
          <Film className="h-5 w-5 text-red-500 sm:h-6 sm:w-6" />
          <h1 className="text-lg font-bold tracking-wide text-white sm:text-xl">
            CineVault
          </h1>
        </Link>

        {/* Desktop Navigation */}
        <nav className="hidden items-center gap-6 md:flex">
          {navLinks.map((link) => (
            <Link
              key={link.to}
              to={link.to}
              className="text-sm font-medium text-gray-300 transition hover:text-white"
            >
              {link.label}
            </Link>
          ))}
        </nav>

        {/* Right Section */}
        <div className="flex items-center gap-1.5 sm:gap-3">
          <Button
            variant="ghost"
            size="icon"
            aria-label={searchOpen ? "Close search" : "Search"}
            onClick={() => {
              setSearchOpen((prev) => !prev)
              setMenuOpen(false)
            }}
            className="text-gray-300 hover:text-white"
          >
            {searchOpen ? (
              <X className="h-5 w-5" />
            ) : (
              <Search className="h-5 w-5" />
            )}
          </Button>

          <Link to="/watchlist" aria-label="Watchlist">
            <Button
              variant="ghost"
              size="icon"
              className="text-gray-300 hover:text-white"
            >
              <Bookmark className="h-5 w-5" />
            </Button>
          </Link>

          <Link to="/profile" aria-label="Profile">
            <Button
              variant="secondary"
              className="h-9 gap-2 rounded-full bg-white/10 px-2.5 text-white hover:bg-white/20 sm:px-4"
            >
              <User className="h-4 w-4" />
              <span className="hidden sm:inline">Profile</span>
            </Button>
          </Link>

          {/* Mobile Menu Toggle */}
          <Button
            variant="ghost"
            size="icon"
            aria-label={menuOpen ? "Close menu" : "Open menu"}
            aria-expanded={menuOpen}
            onClick={() => {
              setMenuOpen((prev) => !prev)
              setSearchOpen(false)
            }}
            className="text-gray-300 hover:text-white md:hidden"
          >
            {menuOpen ? (
              <X className="h-5 w-5" />
            ) : (
              <Menu className="h-5 w-5" />
            )}
          </Button>
        </div>
      </div>

      {/* Expandable Search Bar & Results */}
      {searchOpen && (
        <div className="border-t border-white/10 bg-zinc-950/95 px-4 py-3 backdrop-blur-md">
          <div className="mx-auto max-w-3xl">
            <div className="relative flex items-center">
              <Search className="pointer-events-none absolute left-3 h-4 w-4 text-zinc-400" />
              <input
                ref={inputRef}
                type="text"
                value={query}
                onChange={(e) => setQuery(e.target.value)}
                placeholder="Search movies, TV shows, or anime..."
                className="w-full rounded-xl border border-white/10 bg-zinc-900 py-2.5 pr-10 pl-10 text-sm text-white placeholder-zinc-500 outline-none focus:border-red-500/60"
              />
              {searching && (
                <Loader2 className="absolute right-3 h-4 w-4 animate-spin text-zinc-400" />
              )}
              {!searching && query && (
                <button
                  type="button"
                  aria-label="Clear search"
                  onClick={() => setQuery("")}
                  className="absolute right-3 cursor-pointer text-zinc-400 hover:text-white"
                >
                  <X className="h-4 w-4" />
                </button>
              )}
            </div>

            {query.trim() && (
              <div className="no-scrollbar mt-3 max-h-[60vh] overflow-y-auto rounded-xl border border-white/10 bg-zinc-900/90">
                {searching && results.length === 0 ? (
                  <p className="p-4 text-center text-sm text-zinc-400">
                    Searching...
                  </p>
                ) : results.length === 0 ? (
                  <p className="p-4 text-center text-sm text-zinc-400">
                    No results found for "{query}".
                  </p>
                ) : (
                  <ul className="divide-y divide-white/5">
                    {results.map((item) => (
                      <li key={`${item.media_type}-${item.id}`}>
                        <button
                          type="button"
                          onClick={() => handleSelect(item)}
                          className="flex w-full cursor-pointer items-center gap-3 p-2.5 text-left transition hover:bg-white/10"
                        >
                          <img
                            src={item.poster}
                            alt={item.title}
                            className="h-14 w-10 shrink-0 rounded object-cover bg-zinc-800"
                          />
                          <div className="min-w-0 flex-1">
                            <p className="line-clamp-1 text-sm font-semibold text-white">
                              {item.title}
                            </p>
                            <div className="mt-0.5 flex items-center gap-2 text-xs text-zinc-400">
                              <span className="rounded bg-white/10 px-1.5 py-0.5 uppercase text-[10px] font-semibold text-zinc-200">
                                {item.media_type}
                              </span>
                              {item.year && <span>{item.year}</span>}
                              {item.rating > 0 && (
                                <span className="text-yellow-400">
                                  ⭐ {item.rating.toFixed(1)}
                                </span>
                              )}
                            </div>
                          </div>
                        </button>
                      </li>
                    ))}
                  </ul>
                )}
              </div>
            )}
          </div>
        </div>
      )}

      {/* Mobile Navigation Drawer */}
      {menuOpen && (
        <nav className="border-t border-white/10 bg-black/95 px-4 py-3 backdrop-blur-md md:hidden">
          <div className="flex flex-col gap-1">
            {navLinks.map((link) => (
              <Link
                key={link.to}
                to={link.to}
                onClick={() => setMenuOpen(false)}
                className="rounded-lg px-3 py-2.5 text-sm font-medium text-gray-200 transition hover:bg-white/10 hover:text-white"
              >
                {link.label}
              </Link>
            ))}
            <Link
              to="/watchlist"
              onClick={() => setMenuOpen(false)}
              className="rounded-lg px-3 py-2.5 text-sm font-medium text-gray-200 transition hover:bg-white/10 hover:text-white"
            >
              Watchlist
            </Link>
          </div>
        </nav>
      )}
    </header>
  )
}
