import { modeLabel } from "../../utils/i18n"

type Props = { mode?: "walk" | "bike" | "transit" }

export const ModeBadge = ({ mode }: Props) => {
  const icon = mode === "walk" ? "🚶" : mode === "bike" ? "🚴" : mode === "transit" ? "🚌" : "❓"
  return (
    <span className="inline-flex items-center gap-2 px-3 py-1 rounded-full text-sm border border-emerald-700/50 bg-emerald-900/10">
      <span>{icon}</span>
      <span className="font-medium">{modeLabel(mode)}</span>
    </span>
  )
}
