import { useEffect, useState } from "react"
import { getHistory } from "../../store/history"
import { totalPoints } from "../../utils/points"

export default function PointsBadge() {
  const [pts, setPts] = useState(() => totalPoints(getHistory()))
  useEffect(() => {
    const refresh = () => setPts(totalPoints(getHistory()))
    refresh()
    const onFocus = () => refresh()
    const onStorage = () => refresh()
    window.addEventListener("focus", onFocus)
    window.addEventListener("storage", onStorage)
    return () => {
      window.removeEventListener("focus", onFocus)
      window.removeEventListener("storage", onStorage)
    }
  }, [])
  return (
    <div className="inline-flex items-center gap-2 px-3 py-1.5 rounded-full border border-emerald-700/50 bg-emerald-900/10">
      <span className="text-lg">🏆</span>
      <span className="text-sm">Puntos</span>
      <span className="font-semibold">{pts}</span>
    </div>
  )
}
