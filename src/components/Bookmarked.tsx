import { useEffect } from "react"
import { Bookmark } from 'lucide-react'

interface BookmarkedProps {
  message?: string
  onClose?: () => void
}

const Bookmarked = ({ message = "Bookmarked Successfully", onClose }: BookmarkedProps) => {
  useEffect(() => {
    if (onClose) {
      const timer = setTimeout(() => {
        onClose()
      }, 3000)
      return () => clearTimeout(timer)
    }
  }, [onClose])

  return (
    <div className="fixed top-20 left-4 right-4 sm:top-24 sm:left-auto sm:right-6 z-[9999] flex items-center gap-3 bg-zinc-900/95 backdrop-blur-md text-white border border-green-500/30 px-4 sm:px-6 py-3 sm:py-4 rounded-xl shadow-2xl shadow-green-500/10 transition-all duration-300 ease-out animate-in slide-in-from-top-4 fade-in">
      <div className="p-1.5 rounded-lg bg-green-500/10 text-green-500">
        <Bookmark className="h-4 w-4 fill-current" />
      </div>
      <div className="flex flex-col">
        <span className="font-semibold text-sm tracking-wide text-zinc-100">{message}</span>
        <span className="text-xs text-zinc-400">Watchlist updated</span>
      </div>
    </div>
  )
}

export default Bookmarked