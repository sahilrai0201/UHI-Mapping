"use client"

import { useState, useEffect } from "react"
import { Card } from "@/components/ui/card"
import { Calendar, TrendingUp, TrendingDown } from "lucide-react"
import { Badge } from "@/components/ui/badge"
import { generateHistoricalComparison } from "@/lib/uhi-data-generator"

export function HistoricalComparison() {
  const [baseTemp, setBaseTemp] = useState(28)
  const [comparisons, setComparisons] = useState<any[]>([])

  useEffect(() => {
    fetch("https://api.open-meteo.com/v1/forecast?latitude=40.7128&longitude=-74.0060&current=temperature_2m")
      .then((res) => res.json())
      .then((data) => {
        const temp = data.current.temperature_2m
        setBaseTemp(temp)
        setComparisons(generateHistoricalComparison(temp))
      })
      .catch(() => {
        setBaseTemp(28)
        setComparisons(generateHistoricalComparison(28))
      })
  }, [])

  return (
    <Card>
      <div className="border-b border-border bg-muted/30 px-4 py-3">
        <div className="flex items-center gap-2">
          <Calendar className="h-4 w-4 text-muted-foreground" />
          <h2 className="font-medium text-foreground">Historical Comparison</h2>
        </div>
      </div>
      <div className="p-4">
        <div className="space-y-3">
          {comparisons.map((comp, index) => (
            <div
              key={index}
              className="flex items-center justify-between rounded-lg border border-border bg-muted/20 p-3"
            >
              <div className="space-y-1">
                <div className="flex items-center gap-2">
                  <span className="text-sm font-medium">{comp.period}</span>
                  <Badge variant={comp.impact === "High" ? "destructive" : "secondary"} className="text-xs">
                    {comp.impact}
                  </Badge>
                </div>
                <p className="text-xs text-muted-foreground">{comp.areas}</p>
              </div>
              <div className="flex items-center gap-2">
                {comp.trend === "up" ? (
                  <TrendingUp className="h-4 w-4 text-destructive" />
                ) : (
                  <TrendingDown className="h-4 w-4 text-green-500" />
                )}
                <span className="text-sm font-medium text-destructive">+{comp.change}°C</span>
              </div>
            </div>
          ))}
        </div>
        <div className="mt-4 rounded-lg bg-primary/10 p-3">
          <p className="text-sm text-foreground">
            <strong>Trend Analysis:</strong> Urban heat intensity has increased by an average of{" "}
            <strong>1.7°C per year</strong> over the past 3 years, with current average temperature at{" "}
            <strong>{baseTemp.toFixed(1)}°C</strong>.
          </p>
        </div>
      </div>
    </Card>
  )
}
