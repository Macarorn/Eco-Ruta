export type Mode = "walk" | "bike" | "transit"
export const speedKmh = (m?: Mode) => (m === "bike" ? 16 : m === "transit" ? 22 : 5)
export const co2KgPerKm = 0.192
export const kcalPerKm = (m?: Mode) => (m === "bike" ? 30 : m === "transit" ? 5 : 55)
