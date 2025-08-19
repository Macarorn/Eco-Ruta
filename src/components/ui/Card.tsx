import { ReactNode } from "react"

export default function Card({ children, className="" }: { children: ReactNode, className?: string }) {
  return (
    <div className={`rounded-xl border border-emerald-700/40 bg-zinc-900/60 p-4 shadow ${className}`}>
      {children}
    </div>
  )
}
