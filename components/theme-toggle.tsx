"use client"

import { useTheme } from "next-themes"
import { useEffect, useState } from "react"
import { MoonStar, Sun } from "lucide-react"

/* dark/light switch without relying on default buttons */
export default function ThemeToggle() {
  const { resolvedTheme, setTheme } = useTheme()
  const [mounted, setMounted] = useState(false)

  useEffect(() => {
    setMounted(true)
  }, [])

  if (!mounted) {
    return <div className="h-10 w-10 rounded-xl border border-border bg-secondary/30" aria-hidden />
  }

  const isDark = resolvedTheme === "dark"

  return (
    <button
      type="button"
      onClick={() => setTheme(isDark ? "light" : "dark")}
      aria-label={isDark ? "Activate light mode" : "Activate dark mode"}
      aria-pressed={isDark}
      className="relative flex h-10 w-10 items-center justify-center rounded-xl border border-border bg-secondary/40 text-muted-foreground transition focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 focus-visible:ring-offset-background hover:border-primary"
    >
      <span className="sr-only">Toggle theme</span>
      {isDark ? <Sun className="h-5 w-5 text-primary" /> : <MoonStar className="h-5 w-5 text-primary" />}
    </button>
  )
}
