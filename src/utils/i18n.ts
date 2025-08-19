export type Mode = "walk" | "bike" | "transit"
export type ModeWithAll = Mode | "all"

const labels: Record<ModeWithAll, string> = {
  all: "Todos",
  walk: "Caminata",
  bike: "Paseo en bici",
  transit: "Transporte público",
}

export const modeLabel = (m?: ModeWithAll) => (m ? labels[m] : "—")
export const modeOptions: { value: ModeWithAll; label: string }[] = [
  { value: "all", label: labels.all },
  { value: "walk", label: labels.walk },
  { value: "bike", label: labels.bike },
  { value: "transit", label: labels.transit },
]
