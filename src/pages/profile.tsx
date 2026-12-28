import { useRef, useState, type ChangeEvent } from "react"
import { Link } from "react-router-dom"
import { Pencil, Clock, Heart, User } from "lucide-react"

interface FakeMediaItem {
  id: string
  title: string
  meta: string
  rating: string
  image: string
  href: string
}

const fakeHistory: FakeMediaItem[] = [
  {
    id: "h1",
    title: "Interstellar",
    meta: "Movie • Watched 2h ago",
    rating: "8.7",
    image: "https://image.tmdb.org/t/p/w500/8sNiAPPYU14PUepFNeSNGUTiHW.jpg",
    href: "/movie/157336",
  },
  {
    id: "h2",
    title: "Breaking Bad",
    meta: "TV • S5 E14 • Yesterday",
    rating: "9.5",
    image: "https://image.tmdb.org/t/p/w500/tsRy63Mu5cu8etL1X7ZLyf7UP1M.jpg",
    href: "/tv/1396",
  },
  {
    id: "h3",
    title: "Attack on Titan",
    meta: "Anime • Ep 25 • 2d ago",
    rating: "9.0",
    image: "https://media.kitsu.app/anime/cover_images/7442/large.jpg",
    href: "/anime/7442",
  },
  {
    id: "h4",
    title: "Dune: Part Two",
    meta: "Movie • 4d ago",
    rating: "8.5",
    image: "https://image.tmdb.org/t/p/w500/24Ov8wnusgnzXwjV1eDm0Lzo5da.jpg",
    href: "/movie/693134",
  },
  {
    id: "h5",
    title: "The Dark Knight",
    meta: "Movie • Last week",
    rating: "9.0",
    image: "https://image.tmdb.org/t/p/w500/cfT29Im5VDvjE0RpyKOSdCKZal7.jpg",
    href: "/movie/155",
  },
  {
    id: "h6",
    title: "Jujutsu Kaisen",
    meta: "Anime • Ep 18 • Last week",
    rating: "8.6",
    image: "https://media.kitsu.app/anime/cover_images/42765/large.jpg",
    href: "/anime/42765",
  },
]

const fakeFavourites: FakeMediaItem[] = [
  {
    id: "f1",
    title: "Inception",
    meta: "Sci-Fi • 2010",
    rating: "8.8",
    image: "https://image.tmdb.org/t/p/w500/8ZTVqvKDQ8emSGUEMjsS4yHAwrp.jpg",
    href: "/movie/27205",
  },
  {
    id: "f2",
    title: "Spirited Away",
    meta: "Anime • 2001",
    rating: "8.9",
    image: "https://media.kitsu.app/anime/cover_images/176/large.jpg",
    href: "/anime/176",
  },
  {
    id: "f3",
    title: "Stranger Things",
    meta: "TV Show • 2016",
    rating: "8.7",
    image: "https://image.tmdb.org/t/p/w500/9P4IIMYY3HifqeruZq0ZZ9g7YUi.jpg",
    href: "/tv/66732",
  },
  {
    id: "f4",
    title: "Spider-Man: Across the Spider-Verse",
    meta: "Animated • 2023",
    rating: "8.6",
    image: "https://image.tmdb.org/t/p/w500/kVd3a9YeLGkoeR50jGEXM6EqseS.jpg",
    href: "/movie/569094",
  },
  {
    id: "f5",
    title: "Fullmetal Alchemist: Brotherhood",
    meta: "Anime • 2009",
    rating: "9.1",
    image: "https://media.kitsu.app/anime/cover_images/3936/large.jpg",
    href: "/anime/3936",
  },
  {
    id: "f6",
    title: "The Shawshank Redemption",
    meta: "Drama • 1994",
    rating: "9.3",
    image: "https://image.tmdb.org/t/p/w500/kXfqcdQKsToO0OUXHcrrNCHDBzO.jpg",
    href: "/movie/278",
  },
]

function ProfileMediaSection({
  title,
  icon,
  items,
}: {
  title: string
  icon: React.ReactNode
  items: FakeMediaItem[]
}) {
  return (
    <section className="w-full">
      <div className="mb-4 flex items-center gap-2">
        {icon}
        <h2 className="text-lg font-bold text-white sm:text-2xl">{title}</h2>
      </div>
      <div className="no-scrollbar flex flex-row gap-2.5 overflow-x-auto pb-3 sm:gap-4 sm:pb-4">
        {items.map((item) => (
          <Link
            key={item.id}
            to={item.href}
            className="group w-[135px] min-w-[135px] shrink-0 overflow-hidden rounded-lg border border-white/10 bg-zinc-900 transition hover:scale-[1.03] hover:border-red-500/50 sm:w-[180px] sm:min-w-[180px] sm:rounded-xl md:w-[220px] md:min-w-[220px]"
          >
            <div className="relative h-20 w-full overflow-hidden bg-zinc-800 sm:h-28 md:h-32">
              <img
                src={item.image}
                alt={item.title}
                loading="lazy"
                className="h-full w-full object-cover transition duration-300 group-hover:scale-105"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-transparent to-transparent" />
              <span className="absolute top-2 right-2 rounded bg-black/70 px-1.5 py-0.5 text-[11px] font-semibold text-yellow-400 backdrop-blur-sm">
                ⭐ {item.rating}
              </span>
            </div>
            <div className="px-3 py-2.5">
              <h3 className="line-clamp-1 text-sm font-semibold text-white group-hover:text-red-400">
                {item.title}
              </h3>
              <p className="line-clamp-1 text-xs text-zinc-400">{item.meta}</p>
            </div>
          </Link>
        ))}
      </div>
    </section>
  )
}

export function Profile() {
  const [avatarUrl, setAvatarUrl] = useState<string | null>(null)
  const fileInputRef = useRef<HTMLInputElement>(null)

  const handleAvatarChange = (e: ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0]
    if (!file) return
    const url = URL.createObjectURL(file)
    setAvatarUrl(url)
  }

  return (
    <div className="min-h-screen w-full bg-black px-4 pt-24 pb-16 text-white sm:px-6 md:px-10">
      <div className="mx-auto max-w-6xl space-y-10">
        {/* Top Profile Header */}
        <div className="flex flex-col items-center text-center">
          <div className="relative">
            <div className="flex h-28 w-28 items-center justify-center overflow-hidden rounded-full border-4 border-zinc-800 bg-zinc-900 shadow-2xl sm:h-36 sm:w-36">
              {avatarUrl ? (
                <img
                  src={avatarUrl}
                  alt="Profile"
                  className="h-full w-full object-cover"
                />
              ) : (
                <User className="h-14 w-14 text-zinc-500 sm:h-16 sm:w-16" />
              )}
            </div>

            <button
              type="button"
              aria-label="Edit profile photo"
              onClick={() => fileInputRef.current?.click()}
              className="absolute right-1 bottom-1 flex h-9 w-9 cursor-pointer items-center justify-center rounded-full border-2 border-black bg-red-600 text-white shadow-lg transition hover:bg-red-500"
            >
              <Pencil className="h-4 w-4" />
            </button>

            <input
              ref={fileInputRef}
              type="file"
              accept="image/*"
              onChange={handleAvatarChange}
              className="hidden"
            />
          </div>

          <h1 className="mt-4 text-2xl font-bold tracking-tight sm:text-3xl">
            Alex Mercer
          </h1>

          <div className="mt-2 flex items-center gap-3 text-sm text-zinc-400">
            <span>Male</span>
            <span className="h-1 w-1 rounded-full bg-zinc-600" />
            <span>Age 22</span>
          </div>
        </div>

        {/* History Section */}
        <ProfileMediaSection
          title="History"
          icon={<Clock className="h-5 w-5 text-red-500" />}
          items={fakeHistory}
        />

        {/* Favourites Section */}
        <ProfileMediaSection
          title="Favourites"
          icon={<Heart className="h-5 w-5 fill-red-500 text-red-500" />}
          items={fakeFavourites}
        />
      </div>
    </div>
  )
}
