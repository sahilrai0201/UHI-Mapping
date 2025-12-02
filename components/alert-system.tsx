"use client"

import { useState } from "react"
import { Badge } from "@/components/ui/badge"
import { Button } from "@/components/ui/button"
import { AlertTriangle, X, Bell, Clock } from "lucide-react"

export function AlertSystem() {
  const [isVisible, setIsVisible] = useState(true)

  if (!isVisible) return null

  const alerts = [
    {
      severity: "critical",
      title: "Extreme Heat Warning",
      message: "Downtown area expected to reach 42°C by 3 PM today",
      time: "2 minutes ago",
      area: "Downtown District",
    },
    {
      severity: "warning",
      title: "High UHI Intensity Detected",
      message: "Industrial zone showing 8°C elevation above rural baseline",
      time: "15 minutes ago",
      area: "Industrial Zone",
    },
    {
      severity: "info",
      title: "Cooling Period Expected",
      message: "Evening temperatures forecasted to drop below 30°C",
      time: "1 hour ago",
      area: "City-wide",
    },
  ]

  return (
    <div className="border-b border-border bg-card">
      <div className="container mx-auto px-4 py-3">
        <div className="flex items-start justify-between gap-4">
          <div className="flex-1 space-y-2">
            <div className="flex items-center gap-2">
              <Bell className="h-4 w-4 text-muted-foreground" />
              <h3 className="text-sm font-medium">Active Alerts</h3>
            </div>
            <div className="grid gap-2 md:grid-cols-3">
              {alerts.map((alert, index) => (
                <div key={index} className="rounded-lg border border-border bg-background p-3">
                  <div className="flex items-start justify-between gap-2 mb-2">
                    <Badge
                      variant={
                        alert.severity === "critical"
                          ? "destructive"
                          : alert.severity === "warning"
                            ? "default"
                            : "secondary"
                      }
                      className="text-xs"
                    >
                      {alert.severity === "critical" && <AlertTriangle className="h-3 w-3 mr-1" />}
                      {alert.severity.toUpperCase()}
                    </Badge>
                    <div className="flex items-center gap-1 text-xs text-muted-foreground">
                      <Clock className="h-3 w-3" />
                      {alert.time}
                    </div>
                  </div>
                  <h4 className="text-sm font-medium mb-1">{alert.title}</h4>
                  <p className="text-xs text-muted-foreground mb-2">{alert.message}</p>
                  <p className="text-xs text-primary">{alert.area}</p>
                </div>
              ))}
            </div>
          </div>
          <Button variant="ghost" size="icon" onClick={() => setIsVisible(false)}>
            <X className="h-4 w-4" />
          </Button>
        </div>
      </div>
    </div>
  )
}
