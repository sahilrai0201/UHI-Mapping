"use client"

import { Card } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { Button } from "@/components/ui/button"
import { AlertCircle, TrendingUp, Cloud, Wind, Droplets, Eye, Activity, MapPin, Share2, RefreshCw } from "lucide-react"

interface DashboardOverviewProps {
  location?: string
}

export function DashboardOverview({ location = "New York City" }: DashboardOverviewProps) {
  return (
    <div className="grid gap-6 md:grid-cols-3 lg:grid-cols-4">
      {/* Main Alert Card */}
      <Card className="md:col-span-2 lg:col-span-2 bg-gradient-to-br from-orange-500 via-red-500 to-pink-500 text-white border-0 hover-lift">
        <div className="p-6">
          <div className="flex items-start justify-between mb-4">
            <div className="h-12 w-12 rounded-full bg-white/20 flex items-center justify-center">
              <AlertCircle className="h-6 w-6" />
            </div>
            <Badge className="bg-white/30 text-white hover:bg-white/40">Live Alert</Badge>
          </div>
          <h3 className="text-2xl font-bold mb-2">High Heat Risk</h3>
          <p className="text-white/90 text-sm mb-4">
            Temperature expected to reach 38°C today in {location}. Take precautions against heat exposure.
          </p>
          <div className="flex items-center gap-2">
            <Activity className="h-4 w-4" />
            <span className="text-xs font-medium">⚠️ Code Red - Extreme Heat Advisory</span>
          </div>
        </div>
      </Card>

      {/* Temperature Card */}
      <Card className="p-6 bg-gradient-to-br from-blue-50 to-cyan-50 border-blue-200 card-hover">
        <div className="flex items-start justify-between mb-4">
          <Badge variant="secondary" className="bg-blue-100 text-blue-700">Temperature</Badge>
          <RefreshCw className="h-4 w-4 text-muted-foreground cursor-pointer hover:rotate-180 smooth-transition" />
        </div>
        <div className="space-y-3">
          <div>
            <p className="text-4xl font-bold text-blue-600">32.5°C</p>
            <p className="text-sm text-muted-foreground">Current in {location}</p>
          </div>
          <div className="space-y-1">
            <div className="flex justify-between text-xs">
              <span>High: 35°C</span>
              <span className="text-muted-foreground">Low: 28°C</span>
            </div>
            <div className="h-1.5 bg-gradient-to-r from-blue-400 via-orange-400 to-red-400 rounded-full" />
          </div>
        </div>
      </Card>

      {/* UHI Intensity Card */}
      <Card className="p-6 bg-gradient-to-br from-amber-50 to-orange-50 border-amber-200 card-hover">
        <Badge variant="secondary" className="bg-amber-100 text-amber-700 mb-4">UHI Intensity</Badge>
        <div className="space-y-3">
          <div>
            <p className="text-4xl font-bold text-orange-600">4.2°C</p>
            <p className="text-sm text-muted-foreground">Above rural area</p>
          </div>
          <div className="flex items-center gap-2 text-xs">
            <TrendingUp className="h-4 w-4 text-red-500" />
            <span className="text-red-600 font-medium">+0.8°C from yesterday</span>
          </div>
        </div>
      </Card>

      {/* Air Quality Card */}
      <Card className="p-6 bg-gradient-to-br from-green-50 to-emerald-50 border-green-200 card-hover">
        <Badge variant="secondary" className="bg-green-100 text-green-700 mb-4">Air Quality</Badge>
        <div className="space-y-3">
          <div>
            <p className="text-4xl font-bold text-green-600">78</p>
            <p className="text-sm text-muted-foreground">AQI (Moderate)</p>
          </div>
          <div className="text-xs text-muted-foreground">
            PM2.5: 35 µg/m³
          </div>
        </div>
      </Card>

      {/* Humidity Card */}
      <Card className="p-6 bg-gradient-to-br from-cyan-50 to-blue-50 border-cyan-200 card-hover">
        <Badge variant="secondary" className="bg-cyan-100 text-cyan-700 mb-4">Humidity</Badge>
        <div className="space-y-3">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-3xl font-bold text-cyan-600">62%</p>
              <p className="text-sm text-muted-foreground">Relative</p>
            </div>
            <Droplets className="h-8 w-8 text-cyan-400" />
          </div>
        </div>
      </Card>

      {/* Wind Speed Card */}
      <Card className="p-6 bg-gradient-to-br from-slate-50 to-gray-50 border-slate-200 card-hover">
        <Badge variant="secondary" className="bg-slate-100 text-slate-700 mb-4">Wind Speed</Badge>
        <div className="space-y-3">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-3xl font-bold text-slate-600">12.3</p>
              <p className="text-sm text-muted-foreground">km/h</p>
            </div>
            <Wind className="h-8 w-8 text-slate-400" />
          </div>
        </div>
      </Card>

      {/* Visibility Card */}
      <Card className="p-6 bg-gradient-to-br from-purple-50 to-pink-50 border-purple-200 card-hover">
        <Badge variant="secondary" className="bg-purple-100 text-purple-700 mb-4">Visibility</Badge>
        <div className="space-y-3">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-3xl font-bold text-purple-600">8.5</p>
              <p className="text-sm text-muted-foreground">km</p>
            </div>
            <Eye className="h-8 w-8 text-purple-400" />
          </div>
        </div>
      </Card>
    </div>
  )
}
