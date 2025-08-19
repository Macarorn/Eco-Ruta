export const startOfDay = (d: Date) => new Date(d.getFullYear(), d.getMonth(), d.getDate())
export const addDays = (d: Date, n: number) => new Date(d.getTime() + n * 86400000)
export const daysBackRange = (n: number) => {
  const out: Date[] = []
  const today = startOfDay(new Date())
  for (let i = n - 1; i >= 0; i--) out.push(addDays(today, -i))
  return out
}
export const sameDay = (a: Date, b: Date) => startOfDay(a).getTime() === startOfDay(b).getTime()
export const formatShort = (d: Date) => {
  const dd = d.getDate().toString().padStart(2, "0")
  const mm = (d.getMonth() + 1).toString().padStart(2, "0")
  return `${dd}/${mm}`
}
