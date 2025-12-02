"use client"

import { useState, useEffect } from "react"
import { Badge } from "@/components/ui/badge"
import { Cloud, CloudRain, Sun, Wind, Loader2, RefreshCw } from "lucide-react"
import { Button } from "@/components/ui/button"
import { Popover, PopoverContent, PopoverTrigger } from "@/components/ui/popover"
import { fetchWeatherData, CITIES } from "@/lib/weather-api"

export function WeatherIntegration() {
  const [weather, setWeather] = useState<any>(null)
  const [loading, setLoading] = useState(true)
  const [selectedCity, setSelectedCity] = useState("New York")

  useEffect(() => {
    fetchWeather()
    const interval = setInterval(fetchWeather, 300000) // Refresh every 5 minutes
    return () => clearInterval(interval)
  }, [selectedCity])

  async function fetchWeather() {
    setLoading(true)
    try {
      const data = await fetchWeatherData(selectedCity)
      setWeather({
        temp: data.temperature,
        humidity: data.humidity,
        windSpeed: data.windSpeed,
        condition: data.condition,
      })
    } catch (error) {
      console.error("Weather fetch error:", error)
      setWeather({
        temp: 28,
        humidity: 65,
        windSpeed: 12,
        condition: "Clear",
      })
    } finally {
      setLoading(false)
    }
  }

  function getWeatherCondition(code: number): string {
    if (code === 0) return "Clear"
    if (code <= 3) return "Cloudy"
    if (code <= 67) return "Rainy"
    return "Stormy"
  }

  function getWeatherIcon(condition: string) {
    switch (condition) {
      case "Clear":
        return <Sun className="h-3 w-3" />
      case "Cloudy":
        return <Cloud className="h-3 w-3" />
      case "Rainy":
        return <CloudRain className="h-3 w-3" />
      default:
        return <Wind className="h-3 w-3" />
    }
  }

  if (loading) {
    return (
      <Badge variant="outline" className="gap-1.5">
        <Loader2 className="h-3 w-3 animate-spin" />
        Loading...
      </Badge>
    )
  }

  return (
    <Popover>
      <PopoverTrigger asChild>
        <Button variant="outline" size="sm" className="gap-2 bg-transparent">
          {weather && getWeatherIcon(weather.condition)}
          {weather?.temp}°C
        </Button>
      </PopoverTrigger>
      <PopoverContent className="w-64">
        <div className="space-y-3">
          <div>
            <label className="text-xs text-muted-foreground mb-1 block">City</label>
            <select
              value={selectedCity}
              onChange={(e) => setSelectedCity(e.target.value)}
              className="w-full rounded-md border border-border bg-background px-3 py-1.5 text-sm"
            >
              {Object.keys(CITIES).map((city) => (
                <option key={city} value={city}>
                  {city}
                </option>
              ))}
            </select>
          </div>

          <div>
            <h4 className="font-medium text-sm mb-2">Current Weather</h4>
            <div className="space-y-2 text-sm">
              <div className="flex items-center justify-between">
                <span className="text-muted-foreground">Temperature</span>
                <span className="font-medium">{weather?.temp}°C</span>
              </div>
              <div className="flex items-center justify-between">
                <span className="text-muted-foreground">Humidity</span>
                <span className="font-medium">{weather?.humidity}%</span>
              </div>
              <div className="flex items-center justify-between">
                <span className="text-muted-foreground">Wind Speed</span>
                <span className="font-medium">{weather?.windSpeed} km/h</span>
              </div>
              <div className="flex items-center justify-between">
                <span className="text-muted-foreground">Condition</span>
                <span className="font-medium">{weather?.condition}</span>
              </div>
            </div>
          </div>
          <Button variant="ghost" size="sm" className="w-full gap-2" onClick={fetchWeather}>
            <RefreshCw className="h-3 w-3" />
            Refresh
          </Button>
        </div>
      </PopoverContent>
    </Popover>
  )
}
