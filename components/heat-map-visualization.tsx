"use client"

import type React from "react"

import { useEffect, useState, useRef } from "react"
import { Badge } from "@/components/ui/badge"
import { Thermometer, MapPin } from "lucide-react"

interface HeatMapVisualizationProps {
  mode: "live" | "historical"
  onRegionSelect: (region: string | null) => void
  selectedRegion: string | null
  timeLapseActive?: boolean
}

interface HeatZone {
  x: number
  y: number
  name: string
  temp: number
  type: string
  lat: number
  lng: number
}

export function HeatMapVisualization({ mode, onRegionSelect, selectedRegion }: HeatMapVisualizationProps) {
  const canvasRef = useRef<HTMLCanvasElement>(null)
  const [hoveredZone, setHoveredZone] = useState<HeatZone | null>(null)
  const [mousePos, setMousePos] = useState({ x: 0, y: 0 })
  const [baseTemp, setBaseTemp] = useState(28)
  const [mounted, setMounted] = useState(false)
  const heatZones: HeatZone[] = [
    {
      x: 350,
      y: 450,
      name: "Financial District",
      temp: baseTemp + 5.2,
      type: "Commercial",
      lat: 40.7074,
      lng: -74.0113,
    },
    { x: 380, y: 280, name: "Midtown Manhattan", temp: baseTemp + 6.8, type: "Commercial", lat: 40.7549, lng: -73.984 },
    { x: 385, y: 265, name: "Times Square", temp: baseTemp + 7.5, type: "High Density", lat: 40.758, lng: -73.9855 },
    {
      x: 580,
      y: 380,
      name: "Queens Industrial",
      temp: baseTemp + 4.8,
      type: "Industrial",
      lat: 40.7282,
      lng: -73.7949,
    },
    {
      x: 560,
      y: 220,
      name: "LaGuardia Airport",
      temp: baseTemp + 5.9,
      type: "Infrastructure",
      lat: 40.7769,
      lng: -73.874,
    },
    {
      x: 450,
      y: 470,
      name: "Downtown Brooklyn",
      temp: baseTemp + 4.5,
      type: "Commercial",
      lat: 40.6782,
      lng: -73.9442,
    },
    { x: 700, y: 560, name: "JFK Airport", temp: baseTemp + 5.3, type: "Infrastructure", lat: 40.6413, lng: -73.7781 },
    { x: 380, y: 200, name: "Central Park", temp: baseTemp - 2.8, type: "Green Space", lat: 40.7829, lng: -73.9654 },
    { x: 420, y: 120, name: "Bronx", temp: baseTemp + 3.2, type: "Residential", lat: 40.8448, lng: -73.8648 },
    { x: 180, y: 640, name: "Staten Island", temp: baseTemp + 2.1, type: "Suburban", lat: 40.5795, lng: -74.1502 },
  ]

  useEffect(() => {
    setMounted(true)

    fetch(
      "https://api.open-meteo.com/v1/forecast?latitude=40.7128&longitude=-74.0060&current=temperature_2m,relative_humidity_2m,wind_speed_10m&timezone=America/New_York",
    )
      .then((res) => res.json())
      .then((data) => {
        console.log("[v0] Weather data loaded:", data.current.temperature_2m)
        setBaseTemp(data.current.temperature_2m || 28)
      })
      .catch((error) => {
        console.error("[v0] Weather fetch error:", error)
      })
  }, [])

  useEffect(() => {
    if (!mounted) return

    const canvas = canvasRef.current
    if (!canvas) return

    const ctx = canvas.getContext("2d")
    if (!ctx) return

    console.log("[v0] Drawing heat map...")

    ctx.fillStyle = "#1e293b"
    ctx.fillRect(0, 0, 800, 700)

    ctx.strokeStyle = "#475569"
    ctx.lineWidth = 2
    ctx.strokeRect(50, 50, 700, 600)

    ctx.strokeStyle = "#334155"
    ctx.lineWidth = 1
    for (let i = 0; i < 10; i++) {
      const x = 100 + i * 60
      const y = 100 + i * 50
      ctx.beginPath()
      ctx.moveTo(x, 50)
      ctx.lineTo(x, 650)
      ctx.stroke()
      ctx.beginPath()
      ctx.moveTo(50, y)
      ctx.lineTo(750, y)
      ctx.stroke()
    }

    heatZones.forEach((zone) => {
      const tempDiff = zone.temp - baseTemp
      let color
      if (tempDiff > 6) color = "#dc2626"
      else if (tempDiff > 4) color = "#ea580c"
      else if (tempDiff > 2) color = "#f59e0b"
      else if (tempDiff > 0) color = "#fbbf24"
      else if (tempDiff > -2) color = "#84cc16"
      else color = "#22c55e"

      const gradient = ctx.createRadialGradient(zone.x, zone.y, 0, zone.x, zone.y, 60)
      gradient.addColorStop(0, color + "aa")
      gradient.addColorStop(1, color + "00")
      ctx.fillStyle = gradient
      ctx.beginPath()
      ctx.arc(zone.x, zone.y, 60, 0, Math.PI * 2)
      ctx.fill()

      ctx.fillStyle = color
      ctx.beginPath()
      ctx.arc(zone.x, zone.y, 8, 0, Math.PI * 2)
      ctx.fill()
      ctx.strokeStyle = "#fff"
      ctx.lineWidth = 2
      ctx.stroke()

      ctx.fillStyle = "#fff"
      ctx.font = "10px sans-serif"
      ctx.textAlign = "center"
      ctx.fillText(zone.name, zone.x, zone.y - 15)
    })

    ctx.fillStyle = "#e2e8f0"
    ctx.font = "bold 16px sans-serif"
    ctx.textAlign = "left"
    ctx.fillText("New York City - Urban Heat Island Map", 60, 35)
  }, [mounted, baseTemp])

  const handleMouseMove = (e: React.MouseEvent<HTMLCanvasElement>) => {
    const canvas = canvasRef.current
    if (!canvas) return

    const rect = canvas.getBoundingClientRect()
    const x = e.clientX - rect.left
    const y = e.clientY - rect.top

    setMousePos({ x: e.clientX, y: e.clientY })

    const zone = heatZones.find((z) => {
      const distance = Math.sqrt((x - z.x) ** 2 + (y - z.y) ** 2)
      return distance < 30
    })

    setHoveredZone(zone || null)
  }

  const handleClick = (e: React.MouseEvent<HTMLCanvasElement>) => {
    const canvas = canvasRef.current
    if (!canvas) return

    const rect = canvas.getBoundingClientRect()
    const x = e.clientX - rect.left
    const y = e.clientY - rect.top

    const zone = heatZones.find((z) => {
      const distance = Math.sqrt((x - z.x) ** 2 + (y - z.y) ** 2)
      return distance < 30
    })

    if (zone) {
      console.log("[v0] Zone clicked:", zone.name)
      onRegionSelect(zone.name)
    }
  }

  if (!mounted) {
    return (
      <div className="flex h-[700px] items-center justify-center bg-muted">
        <div className="text-center">
          <Thermometer className="mx-auto h-8 w-8 animate-pulse text-primary" />
          <p className="mt-2 text-sm text-muted-foreground">Loading map...</p>
        </div>
      </div>
    )
  }

  return (
    <div className="relative">
      <canvas
        ref={canvasRef}
        width={800}
        height={700}
        className="w-full cursor-pointer rounded-lg border border-border"
        onMouseMove={handleMouseMove}
        onClick={handleClick}
        onMouseLeave={() => setHoveredZone(null)}
      />

      {hoveredZone && (
        <div
          className="pointer-events-none fixed z-50 rounded-lg border border-border bg-card p-3 shadow-xl"
          style={{
            left: mousePos.x + 15,
            top: mousePos.y + 15,
          }}
        >
          <div className="flex items-center gap-2">
            <MapPin className="h-4 w-4 text-primary" />
            <span className="font-semibold">{hoveredZone.name}</span>
          </div>
          <div className="mt-2 text-xs text-muted-foreground">{hoveredZone.type}</div>
          <div className="mt-2 flex items-center gap-2">
            <Thermometer className="h-3 w-3" />
            <span className="font-bold text-lg">{hoveredZone.temp.toFixed(1)}°C</span>
          </div>
          <div className="mt-1 text-xs">
            <Badge variant="secondary" className="text-xs">
              +{(hoveredZone.temp - baseTemp).toFixed(1)}°C vs ambient
            </Badge>
          </div>
        </div>
      )}

      <div className="mt-4 rounded-lg border border-border bg-card p-4">
        <div className="mb-3 font-semibold">Heat Island Intensity</div>
        <div className="grid grid-cols-2 gap-3 md:grid-cols-3 lg:grid-cols-6">
          <div className="flex items-center gap-2">
            <div className="h-4 w-4 rounded-full" style={{ backgroundColor: "#22c55e" }} />
            <span className="text-xs">Cool</span>
          </div>
          <div className="flex items-center gap-2">
            <div className="h-4 w-4 rounded-full" style={{ backgroundColor: "#84cc16" }} />
            <span className="text-xs">Normal</span>
          </div>
          <div className="flex items-center gap-2">
            <div className="h-4 w-4 rounded-full" style={{ backgroundColor: "#fbbf24" }} />
            <span className="text-xs">Warm</span>
          </div>
          <div className="flex items-center gap-2">
            <div className="h-4 w-4 rounded-full" style={{ backgroundColor: "#f59e0b" }} />
            <span className="text-xs">Hot</span>
          </div>
          <div className="flex items-center gap-2">
            <div className="h-4 w-4 rounded-full" style={{ backgroundColor: "#ea580c" }} />
            <span className="text-xs">Very Hot</span>
          </div>
          <div className="flex items-center gap-2">
            <div className="h-4 w-4 rounded-full" style={{ backgroundColor: "#dc2626" }} />
            <span className="text-xs">Extreme</span>
          </div>
        </div>
        <div className="mt-4 border-t border-border pt-3">
          <div className="flex items-center justify-between">
            <span className="text-sm text-muted-foreground">Ambient Temperature:</span>
            <span className="font-bold text-primary">{baseTemp.toFixed(1)}°C</span>
          </div>
        </div>
      </div>
    </div>
  )
}
