import { Routes, Route } from "react-router-dom"
import { Navbar } from "@/components/navbar"
import { Watchlist } from "@/pages/watchlist"
import { Profile } from "@/pages/profile"
import { Home } from "@/pages/home"
import { Movies } from "@/pages/movie"
import { TVShows } from "@/pages/tvpage"
import Anime from "@/pages/anime"
import MovieDetails from "@/components/moviedetails"
import SeriesDetails from "@/components/tvdetails"
import AnimeDetails from "@/components/animedetails"




function App() {
  return (
    <div className="min-h-screen bg-black">
      <Navbar />

      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/movies" element={<Movies />} />
        <Route path="/tvshows" element={<TVShows />} />
        <Route path="/anime" element={<Anime />} />
        <Route path="/watchlist" element={<Watchlist />} />
        <Route path="/profile" element={<Profile />} />
        <Route path="/movie/:id" element={<MovieDetails />} />
        <Route path="/tv/:id" element={<SeriesDetails />} />
        <Route path="/anime/:id" element={<AnimeDetails />} />


      </Routes>
    </div>
  )
}

export default App