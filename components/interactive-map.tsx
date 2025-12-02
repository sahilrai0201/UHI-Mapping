"use client"

import { useEffect, useState } from "react"
import { MapContainer, TileLayer, Circle, Marker, Popup } from "react-leaflet"
import L from "leaflet"
import "leaflet/dist/leaflet.css"

if (typeof window !== "undefined") {
  delete (L.Icon.Default.prototype as any)._getIconUrl
  L.Icon.Default.mergeOptions({
    iconRetinaUrl: "https://unpkg.com/leaflet@1.9.4/dist/images/marker-icon-2x.png",
    iconUrl: "https://unpkg.com/leaflet@1.9.4/dist/images/marker-icon.png",
    shadowUrl: "https://unpkg.com/leaflet@1.9.4/dist/images/marker-shadow.png",
  })
}

interface InteractiveMapProps {
  mode: "live" | "historical"
  onRegionSelect: (region: string | null) => void
  selectedRegion: string | null
  timeLapseActive?: boolean
  weatherData?: any
}

const getHeatZones = (baseTemp: number, timeOffset = 0) => {
  const time = Date.now() / 1000 + timeOffset
  const heatVariation = Math.sin(time / 10) * 2

  return [
    {
      position: [40.7074, -74.0113] as [number, number],
      radius: 800,
      temp: baseTemp + 5.2 + heatVariation,
      name: "Financial District",
      type: "Commercial",
    },
    {
      position: [40.7549, -73.984] as [number, number],
      radius: 1000,
      temp: baseTemp + 6.8 + heatVariation * 0.8,
      name: "Midtown Manhattan",
      type: "Commercial",
    },
    {
      position: [40.758, -73.9855] as [number, number],
      radius: 600,
      temp: baseTemp + 7.5 + heatVariation * 1.2,
      name: "Times Square",
      type: "High Density",
    },
    {
      position: [40.7282, -73.7949] as [number, number],
      radius: 1200,
      temp: baseTemp + 4.8 + heatVariation,
      name: "Queens Industrial",
      type: "Industrial",
    },
    {
      position: [40.7769, -73.874] as [number, number],
      radius: 900,
      temp: baseTemp + 5.9 + heatVariation * 0.9,
      name: "LaGuardia Airport",
      type: "Infrastructure",
    },
    {
      position: [40.6782, -73.9442] as [number, number],
      radius: 850,
      temp: baseTemp + 4.5 + heatVariation,
      name: "Downtown Brooklyn",
      type: "Commercial",
    },
    {
      position: [40.6413, -73.7781] as [number, number],
      radius: 1100,
      temp: baseTemp + 5.3 + heatVariation * 0.7,
      name: "JFK Airport",
      type: "Infrastructure",
    },
    {
      position: [40.7829, -73.9654] as [number, number],
      radius: 700,
      temp: baseTemp - 2.8 + heatVariation * 0.3,
      name: "Central Park",
      type: "Green Space",
    },
    {
      position: [40.8448, -73.8648] as [number, number],
      radius: 800,
      temp: baseTemp + 3.2 + heatVariation,
      name: "Bronx",
      type: "Residential",
    },
    {
      position: [40.5795, -74.1502] as [number, number],
      radius: 900,
      temp: baseTemp + 2.1 + heatVariation * 0.5,
      name: "Staten Island",
      type: "Suburban",
    },
  ]
}

function MapUpdater({ timeLapseActive }: { timeLapseActive: boolean }) {
  const [, forceUpdate] = useState(0)

  useEffect(() => {
    if (timeLapseActive) {
      const interval = setInterval(() => {
        forceUpdate((n) => n + 1)
      }, 2000)
      return () => clearInterval(interval)
    }
  }, [timeLapseActive])

  return null
}

export default function InteractiveMap({
  mode,
  onRegionSelect,
  selectedRegion,
  timeLapseActive,
  weatherData,
}: InteractiveMapProps) {
  const [timeOffset, setTimeOffset] = useState(0)
  const [mounted, setMounted] = useState(false)
  const baseTemp = weatherData?.current?.temperature_2m || 28
  const heatZones = getHeatZones(baseTemp, timeOffset)

  useEffect(() => {
    setMounted(true)
    console.log("[v0] Interactive map mounted, base temp:", baseTemp)
  }, [baseTemp])

  useEffect(() => {
    if (timeLapseActive) {
      const interval = setInterval(() => {
        setTimeOffset((prev) => prev + 100)
      }, 2000)
      return () => clearInterval(interval)
    }
  }, [timeLapseActive])

  const getHeatColor = (temp: number, baseTemp: number) => {
    const diff = temp - baseTemp
    if (diff > 6) return "#dc2626"
    if (diff > 4) return "#ea580c"
    if (diff > 2) return "#f59e0b"
    if (diff > 0) return "#fbbf24"
    if (diff > -2) return "#84cc16"
    return "#22c55e"
  }

  const customIcon = (color: string) =>
    L.divIcon({
      className: "custom-marker",
      html: `<div style="background-color: ${color}; width: 20px; height: 20px; border-radius: 50%; border: 3px solid white; box-shadow: 0 2px 8px rgba(0,0,0,0.3);"></div>`,
      iconSize: [20, 20],
      iconAnchor: [10, 10],
    })

  if (!mounted) {
    return <div className="h-[600px] w-full bg-muted" />
  }

  return (
    <div className="relative h-[600px] w-full rounded-lg overflow-hidden">
      <MapContainer
        center={[40.7128, -73.906]}
        zoom={11}
        style={{ height: "100%", width: "100%" }}
        className="z-0"
        whenReady={() => console.log("[v0] Map is ready")}
      >
        <TileLayer
          attribution='&copy; <a href="https://www.openstreetmap.org/copyright">OpenStreetMap</a>'
          url="https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png"
        />

        <MapUpdater timeLapseActive={!!timeLapseActive} />

        {heatZones.map((zone, idx) => {
          const color = getHeatColor(zone.temp, baseTemp)
          return (
            <div key={idx}>
              <Circle
                center={zone.position}
                radius={zone.radius}
                pathOptions={{
                  color: color,
                  fillColor: color,
                  fillOpacity: 0.3,
                  weight: 2,
                  opacity: 0.6,
                }}
                eventHandlers={{
                  click: () => {
                    console.log("[v0] Zone clicked:", zone.name)
                    onRegionSelect(zone.name)
                  },
                }}
              />
              <Marker
                position={zone.position}
                icon={customIcon(color)}
                eventHandlers={{
                  click: () => {
                    console.log("[v0] Marker clicked:", zone.name)
                    onRegionSelect(zone.name)
                  },
                }}
              >
                <Popup>
                  <div className="p-2">
                    <div className="font-semibold text-sm">{zone.name}</div>
                    <div className="text-xs text-muted-foreground">{zone.type}</div>
                    <div className="mt-2 flex items-center gap-2">
                      <span className="text-xs">Temperature:</span>
                      <span className="font-bold text-sm" style={{ color }}>
                        {zone.temp.toFixed(1)}°C
                      </span>
                    </div>
                    <div className="mt-1 text-xs text-muted-foreground">
                      +{(zone.temp - baseTemp).toFixed(1)}°C vs ambient
                    </div>
                  </div>
                </Popup>
              </Marker>
            </div>
          )
        })}
      </MapContainer>

      {/* Legend */}
      <div className="absolute bottom-4 left-4 z-[1000] rounded-lg border bg-white p-4 shadow-lg">
        <div className="mb-3 text-sm font-semibold">Heat Island Intensity</div>
        <div className="space-y-2">
          <div className="flex items-center gap-3">
            <div className="h-4 w-4 rounded-full" style={{ backgroundColor: "#22c55e" }} />
            <span className="text-xs">Cool (-2°C or less)</span>
          </div>
          <div className="flex items-center gap-3">
            <div className="h-4 w-4 rounded-full" style={{ backgroundColor: "#84cc16" }} />
            <span className="text-xs">Normal (0 to -2°C)</span>
          </div>
          <div className="flex items-center gap-3">
            <div className="h-4 w-4 rounded-full" style={{ backgroundColor: "#fbbf24" }} />
            <span className="text-xs">Warm (+0 to +2°C)</span>
          </div>
          <div className="flex items-center gap-3">
            <div className="h-4 w-4 rounded-full" style={{ backgroundColor: "#f59e0b" }} />
            <span className="text-xs">Hot (+2 to +4°C)</span>
          </div>
          <div className="flex items-center gap-3">
            <div className="h-4 w-4 rounded-full" style={{ backgroundColor: "#ea580c" }} />
            <span className="text-xs">Very Hot (+4 to +6°C)</span>
          </div>
          <div className="flex items-center gap-3">
            <div className="h-4 w-4 rounded-full" style={{ backgroundColor: "#dc2626" }} />
            <span className="text-xs">Extreme (+6°C or more)</span>
          </div>
        </div>
        {weatherData && (
          <div className="mt-4 border-t pt-3">
            <div className="text-xs font-medium">Current Ambient</div>
            <div className="mt-1 text-lg font-bold text-blue-600">{baseTemp.toFixed(1)}°C</div>
            <div className="mt-1 text-xs text-gray-600">Humidity: {weatherData.current.relative_humidity_2m}%</div>
          </div>
        )}
      </div>

      {/* Info overlay */}
      <div className="absolute right-4 top-4 z-[1000] rounded-lg border bg-white p-3 shadow-lg">
        <div className="flex items-center gap-2">
          <div className="h-2 w-2 animate-pulse rounded-full bg-green-500" />
          <span className="text-xs font-medium">Live Data - New York City</span>
        </div>
        {mode === "historical" && <div className="mt-2 text-xs text-gray-600">Historical mode active</div>}
      </div>
    </div>
  )
}
