"use client"

import { useEffect, useState } from "react"
import { Sun, Moon } from "lucide-react"

export function DarkModeToggle() {
  const [isDark, setIsDark] = useState(() => {
    if (typeof window === "undefined") return false
    try {
      return localStorage.getItem("prefers-dark") === "true"
    } catch {
      return false
    }
  })

  useEffect(() => {
    const root = window.document.documentElement
    if (isDark) {
      root.classList.add("dark")
      localStorage.setItem("prefers-dark", "true")
    } else {
      root.classList.remove("dark")
      localStorage.setItem("prefers-dark", "false")
    }
  }, [isDark])

  return (
    <button
      aria-label="Toggle dark mode"
      title="Toggle dark mode"
      onClick={() => setIsDark(!isDark)}
      className="p-2 rounded-md bg-transparent hover:bg-muted/60 transition"
    >
      {isDark ? <Sun className="h-5 w-5" /> : <Moon className="h-5 w-5" />}
    </button>
  )
}
