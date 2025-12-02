"use client"

import { useState } from "react"
import { Card } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { Button } from "@/components/ui/button"
import { Checkbox } from "@/components/ui/checkbox"
import { Label } from "@/components/ui/label"
import { Slider } from "@/components/ui/slider"
import { Separator } from "@/components/ui/separator"
import { Settings, Save, RotateCcw, Database, Eye, Palette } from "lucide-react"

interface SettingsPanelProps {
  onClose?: () => void
}

type Settings = {
  autoRefresh: boolean
  refreshInterval: number
  showGridLines: boolean
  showLabels: boolean
  heatmapOpacity: number
  dataSource: string
  temperatureUnit: string
  showPredictions: boolean
  enableAlerts: boolean
  alertThreshold: number
  colorScheme: string
}

type BooleanKeys = {
  [K in keyof Settings]: Settings[K] extends boolean ? K : never
}[keyof Settings]

type NumberKeys = {
  [K in keyof Settings]: Settings[K] extends number ? K : never
}[keyof Settings]

type StringKeys = {
  [K in keyof Settings]: Settings[K] extends string ? K : never
}[keyof Settings]

export function SettingsPanel({ onClose }: SettingsPanelProps) {
  const [settings, setSettings] = useState<Settings>({
    autoRefresh: true,
    refreshInterval: 30,
    showGridLines: true,
    showLabels: true,
    heatmapOpacity: 75,
    dataSource: "openweather",
    temperatureUnit: "celsius",
    showPredictions: true,
    enableAlerts: true,
    alertThreshold: 35,
    colorScheme: "default"
  })

  const handleToggle = (key: BooleanKeys) => {
    setSettings(prev => ({
      ...prev,
      [key]: !prev[key]
    }))
  }

  const handleSliderChange = (key: NumberKeys, value: number[]) => {
    setSettings(prev => ({
      ...prev,
      [key]: value[0] as Settings[typeof key]
    }))
  }

  const handleSelectChange = (key: StringKeys, value: string) => {
    setSettings(prev => ({
      ...prev,
      [key]: value as Settings[typeof key]
    }))
  }

  const handleReset = () => {
    setSettings({
      autoRefresh: true,
      refreshInterval: 30,
      showGridLines: true,
      showLabels: true,
      heatmapOpacity: 75,
      dataSource: "openweather",
      temperatureUnit: "celsius",
      showPredictions: true,
      enableAlerts: true,
      alertThreshold: 35,
      colorScheme: "default"
    })
  }

  const handleSave = () => {
    // Save settings to localStorage or API
    localStorage.setItem("uhi-mapper-settings", JSON.stringify(settings))
    alert("Settings saved successfully!")
  }

  return (
    <Card>
      <div className="border-b border-border bg-muted/30 px-4 py-3">
        <div className="flex items-center gap-2">
          <Settings className="h-4 w-4 text-muted-foreground" />
          <h2 className="font-medium text-foreground">Application Settings</h2>
        </div>
      </div>

      <div className="p-6 max-h-[600px] overflow-y-auto">
        {/* Data Source Settings */}
        <div className="space-y-4 mb-6">
          <div className="flex items-center gap-2">
            <Database className="h-4 w-4 text-muted-foreground" />
            <h3 className="font-medium text-foreground">Data Sources</h3>
          </div>

          <div className="space-y-3 ml-6">
            <div className="space-y-2">
              <Label className="text-sm">Data Provider</Label>
              <select
                value={settings.dataSource}
                onChange={(e) => handleSelectChange("dataSource", e.target.value)}
                className="w-full px-3 py-2 border border-input rounded-md bg-background text-sm"
              >
                <option value="openweather">OpenWeather API</option>
                <option value="nasa">NASA MODIS</option>
                <option value="sentinel">Copernicus Sentinel</option>
                <option value="local">Local Sensors</option>
              </select>
            </div>

            <div className="flex items-center gap-3">
              <Checkbox
                id="autoRefresh"
                checked={settings.autoRefresh}
                onCheckedChange={() => handleToggle("autoRefresh")}
              />
              <Label htmlFor="autoRefresh" className="text-sm font-normal cursor-pointer">
                Auto-refresh data
              </Label>
            </div>

            {settings.autoRefresh && (
              <div className="space-y-2 ml-4">
                <div className="flex justify-between items-center">
                  <Label className="text-sm">Refresh Interval</Label>
                  <Badge variant="secondary">{settings.refreshInterval} seconds</Badge>
                </div>
                <Slider
                  value={[settings.refreshInterval]}
                  onValueChange={(value) => handleSliderChange("refreshInterval", value)}
                  min={10}
                  max={300}
                  step={10}
                  className="w-full"
                />
              </div>
            )}
          </div>
        </div>

        <Separator className="my-6" />

        {/* Visualization Settings */}
        <div className="space-y-4 mb-6">
          <div className="flex items-center gap-2">
            <Eye className="h-4 w-4 text-muted-foreground" />
            <h3 className="font-medium text-foreground">Visualization</h3>
          </div>

          <div className="space-y-3 ml-6">
            <div className="flex items-center gap-3">
              <Checkbox
                id="showGridLines"
                checked={settings.showGridLines}
                onCheckedChange={() => handleToggle("showGridLines")}
              />
              <Label htmlFor="showGridLines" className="text-sm font-normal cursor-pointer">
                Show grid lines
              </Label>
            </div>

            <div className="flex items-center gap-3">
              <Checkbox
                id="showLabels"
                checked={settings.showLabels}
                onCheckedChange={() => handleToggle("showLabels")}
              />
              <Label htmlFor="showLabels" className="text-sm font-normal cursor-pointer">
                Show region labels
              </Label>
            </div>

            <div className="space-y-2">
              <div className="flex justify-between items-center">
                <Label className="text-sm">Heatmap Opacity</Label>
                <Badge variant="secondary">{settings.heatmapOpacity}%</Badge>
              </div>
              <Slider
                value={[settings.heatmapOpacity]}
                onValueChange={(value) => handleSliderChange("heatmapOpacity", value)}
                min={0}
                max={100}
                step={5}
                className="w-full"
              />
            </div>

            <div className="space-y-2">
              <Label className="text-sm">Color Scheme</Label>
              <select
                value={settings.colorScheme}
                onChange={(e) => handleSelectChange("colorScheme", e.target.value)}
                className="w-full px-3 py-2 border border-input rounded-md bg-background text-sm"
              >
                <option value="default">Default (Blue to Red)</option>
                <option value="viridis">Viridis</option>
                <option value="plasma">Plasma</option>
                <option value="coolwarm">Cool to Warm</option>
              </select>
            </div>
          </div>
        </div>

        <Separator className="my-6" />

        {/* Analysis Settings */}
        <div className="space-y-4 mb-6">
          <div className="flex items-center gap-2">
            <Palette className="h-4 w-4 text-muted-foreground" />
            <h3 className="font-medium text-foreground">Analysis</h3>
          </div>

          <div className="space-y-3 ml-6">
            <div className="flex items-center gap-3">
              <Checkbox
                id="showPredictions"
                checked={settings.showPredictions}
                onCheckedChange={() => handleToggle("showPredictions")}
              />
              <Label htmlFor="showPredictions" className="text-sm font-normal cursor-pointer">
                Enable AI predictions
              </Label>
            </div>

            <div className="flex items-center gap-3">
              <Checkbox
                id="enableAlerts"
                checked={settings.enableAlerts}
                onCheckedChange={() => handleToggle("enableAlerts")}
              />
              <Label htmlFor="enableAlerts" className="text-sm font-normal cursor-pointer">
                Enable temperature alerts
              </Label>
            </div>

            {settings.enableAlerts && (
              <div className="space-y-2 ml-4">
                <div className="flex justify-between items-center">
                  <Label className="text-sm">Alert Threshold</Label>
                  <Badge variant="secondary">{settings.alertThreshold}°C</Badge>
                </div>
                <Slider
                  value={[settings.alertThreshold]}
                  onValueChange={(value) => handleSliderChange("alertThreshold", value)}
                  min={25}
                  max={50}
                  step={1}
                  className="w-full"
                />
              </div>
            )}

            <div className="space-y-2">
              <Label className="text-sm">Temperature Unit</Label>
              <select
                value={settings.temperatureUnit}
                onChange={(e) => handleSelectChange("temperatureUnit", e.target.value)}
                className="w-full px-3 py-2 border border-input rounded-md bg-background text-sm"
              >
                <option value="celsius">Celsius (°C)</option>
                <option value="fahrenheit">Fahrenheit (°F)</option>
                <option value="kelvin">Kelvin (K)</option>
              </select>
            </div>
          </div>
        </div>

        <Separator className="my-6" />

        {/* Action Buttons */}
        <div className="flex gap-2">
          <Button onClick={handleSave} className="flex-1 gap-2">
            <Save className="h-4 w-4" />
            Save Settings
          </Button>
          <Button variant="outline" onClick={handleReset} className="flex-1 gap-2">
            <RotateCcw className="h-4 w-4" />
            Reset to Defaults
          </Button>
        </div>

        {/* Info */}
        <div className="mt-4 p-3 bg-muted rounded-lg text-xs text-muted-foreground">
          <p>Settings are saved locally in your browser. Changes take effect immediately.</p>
        </div>
      </div>
    </Card>
  )
}
