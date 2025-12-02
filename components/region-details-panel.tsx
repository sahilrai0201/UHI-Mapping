"use client"

import { useState } from "react"
import { Card } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { Button } from "@/components/ui/button"
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs"
import { BarChart, Bar, LineChart, Line, XAxis, YAxis, CartesianGrid, Tooltip, Legend, ResponsiveContainer } from "recharts"
import { MapPin, Building2, Trees, AlertTriangle, TrendingUp } from "lucide-react"
import { exportToCsv } from "@/lib/utils"

interface RegionDetailsProps {
  region: string | null
}

export function RegionDetailsPanel({ region }: RegionDetailsProps) {
  const [selectedMetric, setSelectedMetric] = useState("temperature")

  // Mock data for the selected region
  const regionData = {
    name: region || "Manhattan",
    population: "1.6M",
    area: "59.1 km²",
    greenArea: "23%",
    urbanDensity: "High",
    uhiIntensity: 4.2,
    avgTemp: 32.5,
    comparisonToRural: 5.8,
    buildings: 45230,
    parks: 152,
    pollutionLevel: "Moderate",
    trending: "↑ Increasing"
  }

  const temperatureData = [
    { time: "00:00", temp: 24, rural: 18 },
    { time: "04:00", temp: 22, rural: 16 },
    { time: "08:00", temp: 26, rural: 20 },
    { time: "12:00", temp: 32, rural: 25 },
    { time: "16:00", temp: 35, rural: 27 },
    { time: "20:00", temp: 30, rural: 24 },
    { time: "24:00", temp: 26, rural: 20 }
  ]

  const uhiData = [
    { month: "Jan", intensity: 2.1 },
    { month: "Feb", intensity: 2.4 },
    { month: "Mar", intensity: 3.1 },
    { month: "Apr", intensity: 3.8 },
    { month: "May", intensity: 4.2 },
    { month: "Jun", intensity: 4.1 },
    { month: "Jul", intensity: 4.5 },
    { month: "Aug", intensity: 4.3 },
    { month: "Sep", intensity: 3.9 },
    { month: "Oct", intensity: 3.2 },
    { month: "Nov", intensity: 2.7 },
    { month: "Dec", intensity: 2.2 }
  ]

  if (!region) {
    return (
      <Card>
        <div className="p-12 text-center">
          <MapPin className="h-12 w-12 text-muted-foreground mx-auto mb-4 opacity-50" />
          <p className="text-muted-foreground">Select a region on the map to view detailed analysis</p>
        </div>
      </Card>
    )
  }

  return (
    <Card>
      <div className="border-b border-border bg-muted/30 px-4 py-3">
        <div className="flex items-center justify-between">
          <div className="flex items-center gap-2">
            <MapPin className="h-4 w-4 text-muted-foreground" />
            <h2 className="font-medium text-foreground">{regionData.name} Details</h2>
          </div>
          <div className="flex items-center gap-2">
            <Badge variant="secondary" className="gap-1">
              <TrendingUp className="h-3 w-3" />
              {regionData.trending}
            </Badge>
            <Button size="sm" onClick={() => exportToCsv(`${regionData.name.replace(/\s+/g,'_')}-details.csv`, [regionData])}>
              Export CSV
            </Button>
          </div>
        </div>
      </div>
      <div className="p-6">
        {/* Key Metrics */}
        <div className="grid gap-3 mb-6 md:grid-cols-3">
          <div className="space-y-1 p-3 bg-muted rounded-lg">
            <p className="text-xs text-muted-foreground">Current Temperature</p>
            <p className="text-2xl font-bold">{regionData.avgTemp}°C</p>
            <p className="text-xs text-orange-600">+{regionData.comparisonToRural}°C vs rural</p>
          </div>
          <div className="space-y-1 p-3 bg-muted rounded-lg">
            <p className="text-xs text-muted-foreground">UHI Intensity</p>
            <p className="text-2xl font-bold">{regionData.uhiIntensity}°C</p>
            <p className="text-xs text-amber-600">Moderate level</p>
          </div>
          <div className="space-y-1 p-3 bg-muted rounded-lg">
            <p className="text-xs text-muted-foreground">Air Quality</p>
            <p className="text-2xl font-bold">AQI 78</p>
            <p className="text-xs text-yellow-600">{regionData.pollutionLevel}</p>
          </div>
        </div>

        {/* Region Statistics */}
        <div className="space-y-3 mb-6 pb-6 border-b border-border">
          <p className="text-sm font-medium text-foreground">Region Overview</p>
          <div className="grid gap-2 text-sm">
            <div className="flex justify-between">
              <span className="text-muted-foreground">Population</span>
              <span className="font-medium">{regionData.population}</span>
            </div>
            <div className="flex justify-between">
              <span className="text-muted-foreground">Area</span>
              <span className="font-medium">{regionData.area}</span>
            </div>
            <div className="flex justify-between">
              <span className="text-muted-foreground">Buildings</span>
              <span className="font-medium">{regionData.buildings.toLocaleString()}</span>
            </div>
            <div className="flex justify-between">
              <span className="text-muted-foreground">Parks</span>
              <span className="font-medium">{regionData.parks}</span>
            </div>
            <div className="flex justify-between">
              <span className="text-muted-foreground">Green Area</span>
              <span className="font-medium">{regionData.greenArea}</span>
            </div>
          </div>
        </div>

        {/* Charts */}
        <Tabs defaultValue="temperature" className="w-full">
          <TabsList className="grid w-full grid-cols-2">
            <TabsTrigger value="temperature">Temperature Profile</TabsTrigger>
            <TabsTrigger value="trend">Annual Trend</TabsTrigger>
          </TabsList>

          <TabsContent value="temperature" className="mt-4">
            <p className="text-xs text-muted-foreground mb-4">Daily temperature comparison (Urban vs Rural)</p>
            <ResponsiveContainer width="100%" height={250}>
              <LineChart data={temperatureData}>
                <CartesianGrid strokeDasharray="3 3" />
                <XAxis dataKey="time" />
                <YAxis />
                <Tooltip />
                <Legend />
                <Line type="monotone" dataKey="temp" stroke="#f97316" name="Urban" />
                <Line type="monotone" dataKey="rural" stroke="#3b82f6" name="Rural" />
              </LineChart>
            </ResponsiveContainer>
          </TabsContent>

          <TabsContent value="trend" className="mt-4">
            <p className="text-xs text-muted-foreground mb-4">UHI Intensity throughout the year</p>
            <ResponsiveContainer width="100%" height={250}>
              <BarChart data={uhiData}>
                <CartesianGrid strokeDasharray="3 3" />
                <XAxis dataKey="month" />
                <YAxis />
                <Tooltip />
                <Bar dataKey="intensity" fill="#f97316" name="UHI Intensity (°C)" />
              </BarChart>
            </ResponsiveContainer>
          </TabsContent>
        </Tabs>

        {/* Recommendations */}
        <div className="mt-6 p-3 bg-amber-50 border border-amber-200 rounded-lg">
          <div className="flex gap-2">
            <AlertTriangle className="h-4 w-4 text-amber-600 flex-shrink-0 mt-0.5" />
            <div className="text-sm">
              <p className="font-medium text-amber-900">Recommendations for {regionData.name}</p>
              <ul className="text-amber-800 text-xs mt-1 space-y-1 list-disc list-inside">
                <li>Increase green spaces and tree coverage</li>
                <li>Implement cool roofing standards for new buildings</li>
                <li>Enhance water features and urban cooling</li>
                <li>Monitor air quality levels during peak heat</li>
              </ul>
            </div>
          </div>
        </div>
      </div>
    </Card>
  )
}
