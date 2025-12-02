import { clsx, type ClassValue } from "clsx"
import { twMerge } from "tailwind-merge"

export function cn(...inputs: ClassValue[]) {
  return twMerge(clsx(inputs))
}

// Export region data to CSV and trigger download
export function exportToCsv(filename: string, rows: Record<string, any>[]) {
  if (!rows || !rows.length) return

  const keys = Object.keys(rows[0])
  const csv = [keys.join(",")]
    .concat(
      rows.map(r =>
        keys
          .map(k => {
            const val = r[k] ?? ""
            // escape quotes
            const cell = String(val).replace(/"/g, '""')
            return `"${cell}"`
          })
          .join(",")
      )
    )
    .join("\n")

  const blob = new Blob([csv], { type: "text/csv;charset=utf-8;" })
  const url = URL.createObjectURL(blob)
  const a = document.createElement("a")
  a.href = url
  a.download = filename
  document.body.appendChild(a)
  a.click()
  document.body.removeChild(a)
  URL.revokeObjectURL(url)
}
