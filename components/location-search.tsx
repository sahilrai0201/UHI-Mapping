"use client"

import { useEffect, useState } from "react"
import { Card } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Badge } from "@/components/ui/badge"
import { MapPin, Search, Navigation, X, Clock, Thermometer } from "lucide-react"

interface LocationSearchProps {
  onLocationSelect?: (location: { lat: number; lng: number; name: string }) => void
}

export function LocationSearch({ onLocationSelect }: LocationSearchProps) {
  const [searchQuery, setSearchQuery] = useState("")
  const [isSearching, setIsSearching] = useState(false)
  const [searchResults, setSearchResults] = useState<any[]>([])
  const [recentLocations, setRecentLocations] = useState([
    { name: "Manhattan, NYC", lat: 40.7831, lng: -73.9712, temp: "32°C", status: "High UHI" },
    { name: "Brooklyn, NYC", lat: 40.6782, lng: -73.9442, temp: "30°C", status: "Moderate UHI" },
    { name: "Queens, NYC", lat: 40.7282, lng: -73.7949, temp: "28°C", status: "Moderate UHI" }
  ])
  const [favorites, setFavorites] = useState<any[]>([])

  useEffect(() => {
    try {
      const raw = localStorage.getItem("uhi-favorites")
      if (raw) setFavorites(JSON.parse(raw))
    } catch {}
  }, [])

  const saveFavorites = (next: any[]) => {
    setFavorites(next)
    try {
      localStorage.setItem("uhi-favorites", JSON.stringify(next))
    } catch {}
  }

  const handleSearch = async (e: React.FormEvent) => {
    e.preventDefault()
    setIsSearching(true)

    // Simulate API call to Google Maps API
    // In production, you'd call: https://maps.googleapis.com/maps/api/place/autocomplete/json
    setTimeout(() => {
      const mockResults = [
        { name: "Manhattan, New York", lat: 40.7831, lng: -73.9712 },
        { name: "Manhattan Beach, California", lat: 33.8816, lng: -118.4104 },
        { name: "Manhattan, Kansas", lat: 39.1839, lng: -97.4867 }
      ].filter(r => r.name.toLowerCase().includes(searchQuery.toLowerCase()))

      setSearchResults(mockResults)
      setIsSearching(false)
    }, 500)
  }

  const handleSelectLocation = (location: any) => {
    onLocationSelect?.(location)
    setSearchQuery("")
    setSearchResults([])
    
    // Add to recent locations
    if (!recentLocations.find(l => l.name === location.name)) {
      setRecentLocations([location, ...recentLocations].slice(0, 5))
    }
  }

  const toggleFavorite = (location: any) => {
    const exists = favorites.find((f: any) => f.name === location.name)
    if (exists) {
      saveFavorites(favorites.filter((f: any) => f.name !== location.name))
    } else {
      saveFavorites([location, ...favorites].slice(0, 10))
    }
  }

  const handleUseCurrentLocation = () => {
    // In production, use geolocation API
    if (navigator.geolocation) {
      navigator.geolocation.getCurrentPosition(
        (position) => {
          const location = {
            lat: position.coords.latitude,
            lng: position.coords.longitude,
            name: "Your Location"
          }
          handleSelectLocation(location)
        },
        (error) => console.error(error)
      )
    }
  }

  return (
    <div className="space-y-4">
      {/* Search Bar */}
      <div className="relative">
        <form onSubmit={handleSearch} className="flex gap-2">
          <div className="relative flex-1">
            <div className="absolute left-3 top-1/2 -translate-y-1/2 text-muted-foreground">
              <MapPin className="h-4 w-4" />
            </div>
            <input
              type="text"
              placeholder="Search locations... (e.g., Manhattan, NYC)"
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              className="w-full pl-10 pr-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent"
            />
            {searchQuery && (
              <button
                type="button"
                onClick={() => {
                  setSearchQuery("")
                  setSearchResults([])
                }}
                className="absolute right-3 top-1/2 -translate-y-1/2 text-muted-foreground hover:text-foreground"
              >
                <X className="h-4 w-4" />
              </button>
            )}
          </div>
          <Button type="submit" disabled={!searchQuery} className="gap-2">
            <Search className="h-4 w-4" />
            Search
          </Button>
          <Button
            type="button"
            variant="outline"
            onClick={handleUseCurrentLocation}
            title="Use your current location"
            className="gap-2"
          >
            <Navigation className="h-4 w-4" />
          </Button>
        </form>

        {/* Search Results Dropdown */}
        {searchResults.length > 0 && (
          <div className="absolute top-full left-0 right-0 mt-2 bg-white border border-gray-300 rounded-lg shadow-lg z-50">
            {searchResults.map((result, idx) => (
              <button
                key={idx}
                onClick={() => handleSelectLocation(result)}
                className="w-full text-left px-4 py-3 hover:bg-blue-50 border-b last:border-b-0 transition-colors"
              >
                <div className="flex items-center gap-2">
                  <MapPin className="h-4 w-4 text-blue-600 flex-shrink-0" />
                  <div>
                    <p className="font-medium text-sm">{result.name}</p>
                    <p className="text-xs text-muted-foreground">Lat: {result.lat.toFixed(4)}, Lng: {result.lng.toFixed(4)}</p>
                  </div>
                </div>
              </button>
            ))}
          </div>
        )}
      </div>

      {/* Favorites */}
      {favorites.length > 0 && (
        <Card className="p-4">
          <div className="flex items-center gap-2 mb-3">
            <Clock className="h-4 w-4 text-muted-foreground" />
            <p className="text-sm font-medium text-foreground">Favorites</p>
          </div>
          <div className="space-y-2">
            {favorites.map((location, idx) => (
              <div key={idx} className="w-full text-left p-3 bg-gradient-to-r from-yellow-50 to-amber-50 rounded-lg border border-amber-200 flex items-center justify-between">
                <div className="flex items-center gap-3 flex-1 cursor-pointer" onClick={() => handleSelectLocation(location)}>
                  <div className="h-2 w-2 rounded-full bg-amber-600" />
                  <div>
                    <p className="text-sm font-medium text-foreground">{location.name}</p>
                    <p className="text-xs text-muted-foreground">{location.lat.toFixed(4)}°, {location.lng.toFixed(4)}°</p>
                  </div>
                </div>
                <div className="flex items-center gap-2">
                  <Button variant="outline" size="sm" onClick={() => toggleFavorite(location)} className="text-xs">Remove</Button>
                </div>
              </div>
            ))}
          </div>
        </Card>
      )}

      {/* Recent Locations */}
      {recentLocations.length > 0 && (
        <Card className="p-4">
          <div className="flex items-center gap-2 mb-3">
            <Clock className="h-4 w-4 text-muted-foreground" />
            <p className="text-sm font-medium text-foreground">Recent Locations</p>
          </div>
          <div className="space-y-2">
            {recentLocations.map((location, idx) => (
              <div key={idx} className="w-full text-left p-3 bg-gradient-to-r from-blue-50 to-indigo-50 hover:from-blue-100 hover:to-indigo-100 rounded-lg transition-colors border border-blue-200 flex items-center justify-between">
                <div className="flex items-center gap-3 flex-1 cursor-pointer" onClick={() => handleSelectLocation(location)}>
                  <div className="h-2 w-2 rounded-full bg-blue-600" />
                  <div>
                    <p className="text-sm font-medium text-foreground">{location.name}</p>
                    <p className="text-xs text-muted-foreground">{location.lat.toFixed(4)}°, {location.lng.toFixed(4)}°</p>
                  </div>
                </div>
                <div className="flex items-center gap-2">
                  <Badge variant="secondary" className="text-xs gap-1">
                    <Thermometer className="h-3 w-3" />
                    {location.temp}
                  </Badge>
                  <Badge variant="outline" className="text-xs">{location.status}</Badge>
                  <Button size="sm" variant="ghost" onClick={() => toggleFavorite(location)}>★</Button>
                </div>
              </div>
            ))}
          </div>
        </Card>
      )}
    </div>
  )
}
