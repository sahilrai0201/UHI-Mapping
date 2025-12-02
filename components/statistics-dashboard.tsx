"use client"

import { Card } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { TrendingUp, TrendingDown, Cloud, Wind, Droplets, Eye } from "lucide-react"

interface StatItem {
  label: string
  value: string | number
  unit?: string
  change?: number
  icon: React.ReactNode
}

export function StatisticsDashboard() {
  const stats: StatItem[] = [
    {
      label: "Average UHI Intensity",
      value: 4.2,
      unit: "°C",
      change: 0.8,
      icon: <TrendingUp className="h-5 w-5 text-orange-500" />
    },
    {
      label: "Peak Temperature",
      value: 38.5,
      unit: "°C",
      change: -1.2,
      icon: <TrendingDown className="h-5 w-5 text-blue-500" />
    },
    {
      label: "Humidity Level",
      value: 62,
      unit: "%",
      change: 2.1,
      icon: <Droplets className="h-5 w-5 text-cyan-500" />
    },
    {
      label: "Wind Speed",
      value: 12.3,
      unit: "km/h",
      change: -0.5,
      icon: <Wind className="h-5 w-5 text-gray-500" />
    },
    {
      label: "Visibility",
      value: 8.5,
      unit: "km",
      change: 0.3,
      icon: <Eye className="h-5 w-5 text-purple-500" />
    },
    {
      label: "Cloud Coverage",
      value: 35,
      unit: "%",
      change: 5.2,
      icon: <Cloud className="h-5 w-5 text-gray-400" />
    }
  ]

  return (
    <Card>
      <div className="border-b border-border bg-muted/30 px-4 py-3">
        <h2 className="font-medium text-foreground">Real-Time Statistics</h2>
      </div>
      <div className="p-6">
        <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-3">
          {stats.map((stat, index) => (
            <div key={index} className="space-y-2">
              <div className="flex items-center justify-between">
                <span className="text-sm text-muted-foreground">{stat.label}</span>
                <div className="flex items-center gap-1">
                  {stat.icon}
                  {stat.change !== undefined && (
                    <Badge
                      variant={stat.change >= 0 ? "destructive" : "secondary"}
                      className="text-xs gap-1"
                    >
                      {stat.change > 0 ? "+" : ""}{stat.change}%
                    </Badge>
                  )}
                </div>
              </div>
              <div className="flex items-baseline gap-1">
                <span className="text-2xl font-bold text-foreground">{stat.value}</span>
                {stat.unit && <span className="text-sm text-muted-foreground">{stat.unit}</span>}
              </div>
              <div className="h-1 w-full bg-muted rounded-full overflow-hidden">
                <div
                  className="h-full bg-gradient-to-r from-blue-500 to-orange-500 rounded-full"
                  style={{ width: `${Math.min((Number(stat.value) / 50) * 100, 100)}%` }}
                />
              </div>
            </div>
          ))}
        </div>
      </div>
    </Card>
  )
}
