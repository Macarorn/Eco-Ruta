import { getHistory } from "./history"
import { totalPoints } from "../utils/points"

export type LeaderRow = { id: string; name: string; points: number }

const KEY = "ecoruta:leaderboard_seed"

const seed = (): LeaderRow[] => [
  { id: "u1", name: "Valentina", points: 860 },
  { id: "u2", name: "Carlos", points: 740 },
  { id: "u3", name: "María", points: 690 },
  { id: "u4", name: "Julián", points: 610 },
  { id: "u5", name: "Laura", points: 540 },
]

const ensureSeed = () => {
  const raw = localStorage.getItem(KEY)
  if (!raw) localStorage.setItem(KEY, JSON.stringify(seed()))
}

export const getLeaderboard = (): LeaderRow[] => {
  ensureSeed()
  const bots: LeaderRow[] = JSON.parse(localStorage.getItem(KEY) || "[]")
  const mePts = totalPoints(getHistory())
  const me: LeaderRow = { id: "me", name: "Tú", points: mePts }
  const list = [...bots, me].sort((a, b) => b.points - a.points).map((r, i) => ({ ...r, id: r.id || `row_${i}` }))
  return list
}
