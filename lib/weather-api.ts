export interface WeatherData {
  temperature: number
  humidity: number
  windSpeed: number
  weatherCode: number
  condition: string
}

export interface CityCoordinates {
  name: string
  latitude: number
  longitude: number
  timezone: string
}

// Major cities with their coordinates
export const CITIES: Record<string, CityCoordinates> = {
  "New York": { name: "New York", latitude: 40.7128, longitude: -74.006, timezone: "America/New_York" },
  "Los Angeles": { name: "Los Angeles", latitude: 34.0522, longitude: -118.2437, timezone: "America/Los_Angeles" },
  Tokyo: { name: "Tokyo", latitude: 35.6762, longitude: 139.6503, timezone: "Asia/Tokyo" },
  London: { name: "London", latitude: 51.5074, longitude: -0.1278, timezone: "Europe/London" },
  Paris: { name: "Paris", latitude: 48.8566, longitude: 2.3522, timezone: "Europe/Paris" },
  Mumbai: { name: "Mumbai", latitude: 19.076, longitude: 72.8777, timezone: "Asia/Kolkata" },
  Shanghai: { name: "Shanghai", latitude: 31.2304, longitude: 121.4737, timezone: "Asia/Shanghai" },
  "São Paulo": { name: "São Paulo", latitude: -23.5505, longitude: -46.6333, timezone: "America/Sao_Paulo" },
}

export async function fetchWeatherData(city = "New York"): Promise<WeatherData> {
  try {
    const coords = CITIES[city] || CITIES["New York"]

    const response = await fetch(
      `https://api.open-meteo.com/v1/forecast?latitude=${coords.latitude}&longitude=${coords.longitude}&current=temperature_2m,relative_humidity_2m,wind_speed_10m,weather_code&timezone=${coords.timezone}`,
    )

    if (!response.ok) throw new Error("Weather API failed")

    const data = await response.json()

    return {
      temperature: Math.round(data.current.temperature_2m * 10) / 10,
      humidity: data.current.relative_humidity_2m,
      windSpeed: Math.round(data.current.wind_speed_10m * 10) / 10,
      weatherCode: data.current.weather_code,
      condition: getWeatherCondition(data.current.weather_code),
    }
  } catch (error) {
    console.error("Weather fetch error:", error)
    // Fallback data
    return {
      temperature: 28.5,
      humidity: 65,
      windSpeed: 12.3,
      weatherCode: 0,
      condition: "Clear",
    }
  }
}

export async function fetchHistoricalWeather(
  city: string,
  startDate: string,
  endDate: string,
): Promise<{ date: string; maxTemp: number; minTemp: number; avgTemp: number }[]> {
  try {
    const coords = CITIES[city] || CITIES["New York"]

    const response = await fetch(
      `https://archive-api.open-meteo.com/v1/archive?latitude=${coords.latitude}&longitude=${coords.longitude}&start_date=${startDate}&end_date=${endDate}&daily=temperature_2m_max,temperature_2m_min,temperature_2m_mean&timezone=${coords.timezone}`,
    )

    if (!response.ok) throw new Error("Historical weather API failed")

    const data = await response.json()

    return data.daily.time.map((date: string, index: number) => ({
      date,
      maxTemp: Math.round(data.daily.temperature_2m_max[index] * 10) / 10,
      minTemp: Math.round(data.daily.temperature_2m_min[index] * 10) / 10,
      avgTemp: Math.round(data.daily.temperature_2m_mean[index] * 10) / 10,
    }))
  } catch (error) {
    console.error("Historical weather fetch error:", error)
    return []
  }
}

function getWeatherCondition(code: number): string {
  if (code === 0) return "Clear"
  if (code <= 3) return "Cloudy"
  if (code <= 67) return "Rainy"
  if (code <= 77) return "Snowy"
  return "Stormy"
}
