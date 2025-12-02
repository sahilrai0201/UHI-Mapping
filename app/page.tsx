"use client"

import { useState } from "react"
import { Card } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { Button } from "@/components/ui/button"
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs"
import { MapPin, Thermometer, TrendingUp, Zap, Download, Globe, Settings, BarChart3, Menu, X } from "lucide-react"
import { DarkModeToggle } from "@/components/dark-mode-toggle"
import { HeatMapVisualization } from "@/components/heat-map-visualization"
import { AIAnalysisPanel } from "@/components/ai-analysis-panel"
import { TemperatureChart } from "@/components/temperature-chart"
import { HistoricalComparison } from "@/components/historical-comparison"
import { AlertSystem } from "@/components/alert-system"
import { ExportDialog } from "@/components/export-dialog"
import { CityComparison } from "@/components/city-comparison"
import { StatisticsDashboard } from "@/components/statistics-dashboard"
import { RegionDetailsPanel } from "@/components/region-details-panel"
import { PredictionsPanel } from "@/components/predictions-panel"
import { SettingsPanel } from "@/components/settings-panel"
import { LocationSearch } from "@/components/location-search"
import { DashboardOverview } from "@/components/dashboard-overview"
import { GoogleMapView } from "@/components/google-map-view"

export default function UHIMapPage() {
  const [selectedRegion, setSelectedRegion] = useState<string | null>(null)
  const [selectedLocation, setSelectedLocation] = useState({ lat: 40.7128, lng: -74.0060, name: "New York City" })
  const [activeView, setActiveView] = useState<"map" | "comparison" | "statistics" | "settings">("map")
  const [showExport, setShowExport] = useState(false)
  const [sidebarOpen, setSidebarOpen] = useState(true)

  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-50 via-indigo-50 to-purple-50">
      {/* Enhanced Header */}
      <header className="sticky top-0 z-40 backdrop-blur-md bg-white/80 border-b border-white/20 shadow-sm">
        <div className="container mx-auto px-4 py-4">
          <div className="flex items-center justify-between">
            {/* Logo & Brand */}
            <div className="flex items-center gap-3">
              <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-gradient-to-br from-blue-600 to-indigo-600 shadow-lg hover:shadow-xl hover:-translate-y-1 transition-all duration-300">
                <Thermometer className="h-6 w-6 text-white" />
              </div>
              <div>
                <h1 className="text-2xl font-bold bg-gradient-to-r from-blue-600 via-indigo-600 to-orange-500 bg-clip-text text-transparent">UHI Mapper Pro</h1>
                <p className="text-xs text-muted-foreground">Real-time Urban Heat Island Analysis</p>
              </div>
            </div>

            {/* Header Actions */}
            <div className="flex items-center gap-2">
              <Button variant="outline" size="sm" onClick={() => setShowExport(true)} className="gap-2">
                <Download className="h-4 w-4" />
                Export
              </Button>
              <Button
                variant={activeView === "statistics" ? "default" : "outline"}
                size="sm"
                onClick={() => setActiveView(activeView === "statistics" ? "map" : "statistics")}
                className="gap-2 hidden sm:flex"
              >
                <BarChart3 className="h-4 w-4" />
                Stats
              </Button>
              <Button
                variant={activeView === "comparison" ? "default" : "outline"}
                size="sm"
                onClick={() => setActiveView(activeView === "comparison" ? "map" : "comparison")}
                className="gap-2 hidden sm:flex"
              >
                <Globe className="h-4 w-4" />
                Compare
              </Button>
              <Button
                variant={activeView === "settings" ? "default" : "outline"}
                size="sm"
                onClick={() => setActiveView(activeView === "settings" ? "map" : "settings")}
                className="gap-2 hidden sm:flex"
              >
                <Settings className="h-4 w-4" />
              </Button>
              <Button
                variant="outline"
                size="sm"
                onClick={() => setSidebarOpen(!sidebarOpen)}
                className="gap-2 sm:hidden"
              >
                {sidebarOpen ? <X className="h-4 w-4" /> : <Menu className="h-4 w-4" />}
              </Button>
              <DarkModeToggle />
              <Badge variant="secondary" className="gap-1.5 animate-pulse">
                <Zap className="h-3 w-3" />
                Live
              </Badge>
            </div>
          </div>
        </div>
      </header>

      {/* Alert System */}
      <AlertSystem />

      {/* Main Content */}
      <div className="container mx-auto px-4 py-8">
        {activeView === "map" && (
          <div className="space-y-8">
            {/* Dashboard Overview Cards */}
            <DashboardOverview location={selectedLocation.name} />

            {/* Location Search & Map */}
            <div className="grid gap-6 lg:grid-cols-[1fr_350px]">
              <div className="space-y-6">
                {/* Google Map View */}
                <GoogleMapView
                  latitude={selectedLocation.lat}
                  longitude={selectedLocation.lng}
                  zoom={12}
                  onLocationSelect={(lat, lng) => setSelectedLocation({ ...selectedLocation, lat, lng })}
                />

                {/* Heat Island Map */}
                <Card className="overflow-hidden hover:shadow-xl hover:border-blue-400 transition-all duration-300">
                  <div className="border-b border-border bg-gradient-to-r from-blue-50 to-indigo-50 px-4 py-3">
                    <div className="flex items-center gap-2">
                      <MapPin className="h-4 w-4 text-blue-600" />
                      <h2 className="font-semibold text-foreground">Heat Island Map - {selectedLocation.name}</h2>
                    </div>
                  </div>
                  <div className="p-0">
                    <HeatMapVisualization
                      mode="live"
                      onRegionSelect={setSelectedRegion}
                      selectedRegion={selectedRegion}
                      timeLapseActive={false}
                    />
                  </div>
                </Card>

                {/* Temperature Analytics */}
                <Card className="hover:shadow-xl hover:border-orange-400 transition-all duration-300">
                  <div className="border-b border-border bg-gradient-to-r from-orange-50 to-red-50 px-4 py-3">
                    <div className="flex items-center gap-2">
                      <TrendingUp className="h-4 w-4 text-orange-600" />
                      <h2 className="font-semibold text-foreground">Temperature Trends</h2>
                    </div>
                  </div>
                  <div className="p-6">
                    <Tabs defaultValue="daily" className="w-full">
                      <TabsList className="grid w-full max-w-md grid-cols-3">
                        <TabsTrigger value="daily">Daily</TabsTrigger>
                        <TabsTrigger value="weekly">Weekly</TabsTrigger>
                        <TabsTrigger value="monthly">Monthly</TabsTrigger>
                      </TabsList>
                      <TabsContent value="daily" className="mt-6">
                        <TemperatureChart period="daily" region={selectedRegion} />
                      </TabsContent>
                      <TabsContent value="weekly" className="mt-6">
                        <TemperatureChart period="weekly" region={selectedRegion} />
                      </TabsContent>
                      <TabsContent value="monthly" className="mt-6">
                        <TemperatureChart period="monthly" region={selectedRegion} />
                      </TabsContent>
                    </Tabs>
                  </div>
                </Card>

                {/* Historical Comparison */}
                <HistoricalComparison />
              </div>

              {/* Right Sidebar */}
              <div className="space-y-6">
                {/* Location Search */}
                <div className="sticky top-24">
                  <LocationSearch onLocationSelect={(loc) => setSelectedLocation(loc)} />
                </div>
              </div>
            </div>

            {/* Statistics Dashboard */}
            <StatisticsDashboard />

            {/* Additional Insights */}
            <div className="grid gap-6 md:grid-cols-2">
              <AIAnalysisPanel region={selectedRegion} mode="live" />
              <PredictionsPanel region={selectedRegion} />
            </div>

            {/* Region Details */}
            <RegionDetailsPanel region={selectedRegion} />
          </div>
        )}

        {activeView === "comparison" && <CityComparison />}

        {activeView === "statistics" && (
          <div className="space-y-8">
            <DashboardOverview location={selectedLocation.name} />
            <StatisticsDashboard />
            <div className="grid gap-6 lg:grid-cols-[1fr_400px]">
              <PredictionsPanel region={selectedRegion} />
              <RegionDetailsPanel region={selectedRegion} />
            </div>
          </div>
        )}

        {activeView === "settings" && (
          <div className="max-w-4xl">
            <SettingsPanel />
          </div>
        )}
      </div>

      {/* Export Dialog */}
      <ExportDialog open={showExport} onOpenChange={setShowExport} />
    </div>
  )
}
