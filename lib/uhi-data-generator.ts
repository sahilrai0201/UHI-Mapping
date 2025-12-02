export interface HeatZone {
  x: number
  y: number
  radius: number
  intensity: number
  temperature: number
  type: "commercial" | "industrial" | "residential" | "park"
}

export interface LocationMarker {
  x: number
  y: number
  label: string
  temperature: number
  type: string
}

// Generate realistic heat zones based on urban area types
export function generateRealisticHeatZones(baseTemp: number, cityName = "New York", time = 0): HeatZone[] {
  const zones: HeatZone[] = []

  // Urban heat island patterns - commercial/industrial areas are hottest
  const patterns = [
    // Downtown commercial district - highest temperatures
    { x: 0.2, y: 0.3, radius: 100, intensity: 0.9, type: "commercial" as const, tempOffset: 6 },
    { x: 0.25, y: 0.35, radius: 80, intensity: 0.85, type: "commercial" as const, tempOffset: 5.5 },

    // Industrial zones - very hot
    { x: 0.7, y: 0.4, radius: 90, intensity: 0.8, type: "industrial" as const, tempOffset: 5 },
    { x: 0.75, y: 0.35, radius: 70, intensity: 0.75, type: "industrial" as const, tempOffset: 4.5 },

    // Residential areas - moderately hot
    { x: 0.4, y: 0.7, radius: 85, intensity: 0.6, type: "residential" as const, tempOffset: 3.5 },
    { x: 0.5, y: 0.65, radius: 75, intensity: 0.55, type: "residential" as const, tempOffset: 3 },
    { x: 0.6, y: 0.75, radius: 70, intensity: 0.5, type: "residential" as const, tempOffset: 2.5 },

    // Park areas - coolest spots
    { x: 0.8, y: 0.65, radius: 95, intensity: 0.2, type: "park" as const, tempOffset: -2 },
    { x: 0.15, y: 0.75, radius: 80, intensity: 0.25, type: "park" as const, tempOffset: -1.5 },
  ]

  const width = 700
  const height = 500

  patterns.forEach((pattern) => {
    // Add time-based variation (heat varies throughout day)
    const timeOffset = Math.sin(time * 0.1) * 2

    zones.push({
      x: pattern.x * width,
      y: pattern.y * height,
      radius: pattern.radius + Math.sin(time * 0.05 + pattern.x) * 10,
      intensity: pattern.intensity,
      temperature: baseTemp + pattern.tempOffset + timeOffset,
      type: pattern.type,
    })
  })

  return zones
}

// Generate location markers with realistic temperatures
export function generateLocationMarkers(baseTemp: number): LocationMarker[] {
  return [
    {
      x: 150,
      y: 150,
      label: "Downtown",
      temperature: baseTemp + 6.2,
      type: "commercial",
    },
    {
      x: 480,
      y: 200,
      label: "Industrial Zone",
      temperature: baseTemp + 5.1,
      type: "industrial",
    },
    {
      x: 280,
      y: 350,
      label: "Residential",
      temperature: baseTemp + 3.4,
      type: "residential",
    },
    {
      x: 550,
      y: 320,
      label: "Central Park",
      temperature: baseTemp - 1.8,
      type: "park",
    },
    {
      x: 100,
      y: 380,
      label: "Waterfront",
      temperature: baseTemp - 0.5,
      type: "park",
    },
  ]
}

// Generate realistic temperature time series
export function generateTemperatureTimeSeries(
  period: "hourly" | "daily" | "weekly" | "monthly",
  baseTemp: number,
): { label: string; value: number; timestamp: Date }[] {
  const now = new Date()

  switch (period) {
    case "hourly":
      return Array.from({ length: 24 }, (_, i) => {
        const hour = i
        // Temperature peaks at 2-4 PM, lowest at 5-6 AM
        const hourlyVariation = -5 * Math.cos(((hour - 14) * Math.PI) / 12)
        return {
          label: `${hour.toString().padStart(2, "0")}:00`,
          value: Math.round((baseTemp + hourlyVariation) * 10) / 10,
          timestamp: new Date(now.getFullYear(), now.getMonth(), now.getDate(), hour),
        }
      })

    case "daily":
      return Array.from({ length: 7 }, (_, i) => {
        const date = new Date(now)
        date.setDate(date.getDate() - (6 - i))
        // Small daily variation
        const dailyVariation = Math.sin(i * 0.5) * 2 + Math.random() * 1.5
        return {
          label: date.toLocaleDateString("en-US", { weekday: "short" }),
          value: Math.round((baseTemp + dailyVariation) * 10) / 10,
          timestamp: date,
        }
      })

    case "weekly":
      return Array.from({ length: 8 }, (_, i) => {
        const date = new Date(now)
        date.setDate(date.getDate() - (7 - i) * 7)
        const weeklyVariation = Math.sin(i * 0.3) * 3 + Math.random() * 2
        return {
          label: `W${i + 1}`,
          value: Math.round((baseTemp + weeklyVariation) * 10) / 10,
          timestamp: date,
        }
      })

    case "monthly":
      return Array.from({ length: 12 }, (_, i) => {
        const date = new Date(now)
        date.setMonth(date.getMonth() - (11 - i))
        // Seasonal variation (assuming northern hemisphere)
        const month = date.getMonth()
        const seasonalVariation = 10 * Math.cos(((month - 6) * Math.PI) / 6)
        return {
          label: date.toLocaleDateString("en-US", { month: "short" }),
          value: Math.round((baseTemp + seasonalVariation) * 10) / 10,
          timestamp: date,
        }
      })
  }
}

// Generate realistic historical comparison data
export function generateHistoricalComparison(currentTemp: number) {
  const currentYear = new Date().getFullYear()

  return [
    {
      period: `${currentYear} vs ${currentYear - 1}`,
      change: 2.3,
      trend: "up" as const,
      avgTemp: currentTemp,
      previousAvgTemp: currentTemp - 2.3,
      areas: "Downtown, Industrial Zone",
      impact: "High" as const,
    },
    {
      period: `${currentYear - 1} vs ${currentYear - 2}`,
      change: 1.8,
      trend: "up" as const,
      avgTemp: currentTemp - 2.3,
      previousAvgTemp: currentTemp - 4.1,
      areas: "Residential, Commercial",
      impact: "Medium" as const,
    },
    {
      period: `${currentYear - 2} vs ${currentYear - 3}`,
      change: 1.2,
      trend: "up" as const,
      avgTemp: currentTemp - 4.1,
      previousAvgTemp: currentTemp - 5.3,
      areas: "Suburban Areas",
      impact: "Low" as const,
    },
  ]
}
