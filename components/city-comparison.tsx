"use client"

import { useRef, useEffect, useState } from "react"
import { Card } from "@/components/ui/card"
import { fetchWeatherData } from "@/lib/weather-api"
import { generateRealisticHeatZones } from "@/lib/uhi-data-generator"
import { Badge } from "@/components/ui/badge"
import { TrendingUp, TrendingDown, Droplets, Wind } from "lucide-react"

export function CityComparison() {
  const canvas1Ref = useRef<HTMLCanvasElement>(null)
  const canvas2Ref = useRef<HTMLCanvasElement>(null)
  const canvas3Ref = useRef<HTMLCanvasElement>(null)
  const canvas4Ref = useRef<HTMLCanvasElement>(null)

  const [citiesData, setCitiesData] = useState([
    { name: "New York", temp: 28, humidity: 65, windSpeed: 12 },
    { name: "Los Angeles", temp: 26, humidity: 55, windSpeed: 8 },
    { name: "Tokyo", temp: 30, humidity: 70, windSpeed: 15 },
    { name: "London", temp: 18, humidity: 75, windSpeed: 20 },
  ])

  const [mounted, setMounted] = useState(false)

  useEffect(() => {
    setMounted(true)

    Promise.all([
      fetchWeatherData("New York"),
      fetchWeatherData("Los Angeles"),
      fetchWeatherData("Tokyo"),
      fetchWeatherData("London"),
    ]).then(([ny, la, tokyo, london]) => {
      const data = [
        { name: "New York", temp: ny.temperature, humidity: ny.humidity, windSpeed: ny.windSpeed },
        { name: "Los Angeles", temp: la.temperature, humidity: la.humidity, windSpeed: la.windSpeed },
        { name: "Tokyo", temp: tokyo.temperature, humidity: tokyo.humidity, windSpeed: tokyo.windSpeed },
        { name: "London", temp: london.temperature, humidity: london.humidity, windSpeed: london.windSpeed },
      ]
      setCitiesData(data)

      drawCity(canvas1Ref.current, data[0])
      drawCity(canvas2Ref.current, data[1])
      drawCity(canvas3Ref.current, data[2])
      drawCity(canvas4Ref.current, data[3])
    })
  }, [])

  function drawCity(canvas: HTMLCanvasElement | null, cityData: any) {
    if (!canvas) return

    const ctx = canvas.getContext("2d")
    if (!ctx) return

    const width = 400
    const height = 300
    canvas.width = width
    canvas.height = height

    ctx.fillStyle = "#1e293b"
    ctx.fillRect(0, 0, width, height)

    const zones = generateRealisticHeatZones(cityData.temp, cityData.name, 0)

    zones.forEach((zone) => {
      const x = (zone.x / 700) * width
      const y = (zone.y / 500) * height
      const radius = (zone.radius / 700) * (width * 0.15)

      const gradient = ctx.createRadialGradient(x, y, 0, x, y, radius)

      if (zone.intensity > 0.7) {
        gradient.addColorStop(0, "rgba(220, 38, 38, 0.7)")
        gradient.addColorStop(1, "rgba(220, 38, 38, 0)")
      } else if (zone.intensity > 0.5) {
        gradient.addColorStop(0, "rgba(251, 191, 36, 0.6)")
        gradient.addColorStop(1, "rgba(251, 191, 36, 0)")
      } else {
        gradient.addColorStop(0, "rgba(132, 204, 22, 0.5)")
        gradient.addColorStop(1, "rgba(132, 204, 22, 0)")
      }

      ctx.fillStyle = gradient
      ctx.beginPath()
      ctx.arc(x, y, radius, 0, Math.PI * 2)
      ctx.fill()
    })

    ctx.font = "bold 18px sans-serif"
    ctx.fillStyle = "#e2e8f0"
    ctx.fillText(cityData.name, 15, 30)
  }

  if (!mounted) {
    return <div className="p-8 text-center text-muted-foreground">Loading comparison...</div>
  }

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <div>
          <h2 className="text-2xl font-bold">Multi-City Heat Comparison</h2>
          <p className="text-muted-foreground">Real-time UHI analysis across major metropolitan areas</p>
        </div>
      </div>

      <div className="grid gap-6 md:grid-cols-2">
        {citiesData.map((city, index) => {
          const canvasRef = [canvas1Ref, canvas2Ref, canvas3Ref, canvas4Ref][index]
          const avgTemp = citiesData.reduce((sum, c) => sum + c.temp, 0) / citiesData.length
          const tempDiff = city.temp - avgTemp

          return (
            <Card key={city.name} className="overflow-hidden">
              <canvas ref={canvasRef} className="w-full h-[300px] border-b border-border" />
              <div className="p-4 space-y-3">
                <div className="flex items-start justify-between">
                  <div>
                    <h3 className="font-semibold text-lg">{city.name}</h3>
                    <p className="text-2xl font-bold text-primary">{city.temp.toFixed(1)}°C</p>
                  </div>
                  <Badge variant={tempDiff > 0 ? "destructive" : "secondary"} className="gap-1">
                    {tempDiff > 0 ? <TrendingUp className="h-3 w-3" /> : <TrendingDown className="h-3 w-3" />}
                    {tempDiff > 0 ? "+" : ""}
                    {tempDiff.toFixed(1)}°C
                  </Badge>
                </div>

                <div className="grid grid-cols-2 gap-3 text-sm">
                  <div className="flex items-center gap-2">
                    <Droplets className="h-4 w-4 text-muted-foreground" />
                    <span className="text-muted-foreground">Humidity:</span>
                    <span className="font-medium">{city.humidity}%</span>
                  </div>
                  <div className="flex items-center gap-2">
                    <Wind className="h-4 w-4 text-muted-foreground" />
                    <span className="text-muted-foreground">Wind:</span>
                    <span className="font-medium">{city.windSpeed} km/h</span>
                  </div>
                </div>
              </div>
            </Card>
          )
        })}
      </div>

      <Card className="p-4">
        <h3 className="font-semibold mb-3">Comparison Insights</h3>
        <div className="space-y-2 text-sm">
          <p>
            <strong>Hottest City:</strong> {citiesData.reduce((max, city) => (city.temp > max.temp ? city : max)).name}{" "}
            at {citiesData.reduce((max, city) => (city.temp > max.temp ? city : max)).temp.toFixed(1)}°C
          </p>
          <p>
            <strong>Average Temperature:</strong>{" "}
            {(citiesData.reduce((sum, c) => sum + c.temp, 0) / citiesData.length).toFixed(1)}°C across all cities
          </p>
          <p>
            <strong>Temperature Range:</strong>{" "}
            {(Math.max(...citiesData.map((c) => c.temp)) - Math.min(...citiesData.map((c) => c.temp))).toFixed(1)}°C
            difference between hottest and coolest
          </p>
        </div>
      </Card>
    </div>
  )
}
