"use client"

import { useState } from "react"
import { Card } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { Button } from "@/components/ui/button"
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs"
import { LineChart, Line, AreaChart, Area, XAxis, YAxis, CartesianGrid, Tooltip, Legend, ResponsiveContainer } from "recharts"
import { Zap, TrendingUp, Calendar, AlertCircle } from "lucide-react"

interface PredictionsPanelProps {
  region: string | null
}

export function PredictionsPanel({ region }: PredictionsPanelProps) {
  const [predictionRange, setPredictionRange] = useState("7days")

  // Mock prediction data
  const sevenDaysForecast = [
    { date: "Today", actual: 32, predicted: 32, high: 35, low: 28 },
    { date: "Tomorrow", actual: null, predicted: 33, high: 36, low: 29 },
    { date: "Day 3", actual: null, predicted: 34, high: 37, low: 30 },
    { date: "Day 4", actual: null, predicted: 33, high: 35, low: 28 },
    { date: "Day 5", actual: null, predicted: 31, high: 33, low: 26 },
    { date: "Day 6", actual: null, predicted: 29, high: 31, low: 24 },
    { date: "Day 7", actual: null, predicted: 28, high: 30, low: 23 }
  ]

  const monthlyForecast = [
    { month: "Dec 2025", predicted: 28.5, high: 31, low: 25 },
    { month: "Jan 2026", predicted: 25.2, high: 28, low: 22 },
    { month: "Feb 2026", predicted: 26.1, high: 29, low: 23 },
    { month: "Mar 2026", predicted: 28.8, high: 32, low: 25 },
    { month: "Apr 2026", predicted: 31.2, high: 35, low: 28 },
    { month: "May 2026", predicted: 34.5, high: 38, low: 31 },
    { month: "Jun 2026", predicted: 36.2, high: 40, low: 33 },
    { month: "Jul 2026", predicted: 37.1, high: 41, low: 34 },
    { month: "Aug 2026", predicted: 36.8, high: 40, low: 33 },
    { month: "Sep 2026", predicted: 34.2, high: 38, low: 31 }
  ]

  const uhiIntensityPrediction = [
    { date: "Today", current: 4.2, predicted: 4.2 },
    { date: "Tomorrow", current: 4.2, predicted: 4.3 },
    { date: "Day 3", current: 4.2, predicted: 4.5 },
    { date: "Day 4", current: 4.2, predicted: 4.4 },
    { date: "Day 5", current: 4.2, predicted: 4.0 },
    { date: "Day 6", current: 4.2, predicted: 3.8 },
    { date: "Day 7", current: 4.2, predicted: 3.5 }
  ]

  return (
    <Card>
      <div className="border-b border-border bg-muted/30 px-4 py-3">
        <div className="flex items-center justify-between">
          <div className="flex items-center gap-2">
            <Zap className="h-4 w-4 text-muted-foreground" />
            <h2 className="font-medium text-foreground">AI Temperature Predictions</h2>
          </div>
          <Badge variant="secondary" className="gap-1">
            <TrendingUp className="h-3 w-3" />
            ML Model v2.1
          </Badge>
        </div>
      </div>
      <div className="p-6">
        {/* Prediction Accuracy */}
        <div className="mb-6 p-4 bg-blue-50 border border-blue-200 rounded-lg">
          <div className="flex items-start gap-3">
            <AlertCircle className="h-4 w-4 text-blue-600 flex-shrink-0 mt-0.5" />
            <div className="text-sm">
              <p className="font-medium text-blue-900">Model Accuracy</p>
              <p className="text-blue-800 text-xs mt-1">
                Current model has 87% accuracy for 7-day forecasts based on historical data. Accuracy decreases beyond 14 days.
              </p>
            </div>
          </div>
        </div>

        {/* Time Range Selection */}
        <div className="flex gap-2 mb-6">
          <Button
            variant={predictionRange === "7days" ? "default" : "outline"}
            size="sm"
            onClick={() => setPredictionRange("7days")}
          >
            <Calendar className="h-3 w-3 mr-1" />
            7 Days
          </Button>
          <Button
            variant={predictionRange === "monthly" ? "default" : "outline"}
            size="sm"
            onClick={() => setPredictionRange("monthly")}
          >
            <Calendar className="h-3 w-3 mr-1" />
            Monthly
          </Button>
        </div>

        {/* Charts */}
        <Tabs defaultValue="temperature" className="w-full">
          <TabsList className="grid w-full grid-cols-2">
            <TabsTrigger value="temperature">Temperature</TabsTrigger>
            <TabsTrigger value="uhi">UHI Intensity</TabsTrigger>
          </TabsList>

          <TabsContent value="temperature" className="mt-4">
            <p className="text-xs text-muted-foreground mb-4">
              {predictionRange === "7days" ? "7-Day Temperature Forecast (Urban)" : "Monthly Average Temperature Forecast"}
            </p>
            <ResponsiveContainer width="100%" height={300}>
              <AreaChart data={predictionRange === "7days" ? sevenDaysForecast : monthlyForecast}>
                <defs>
                  <linearGradient id="colorPredicted" x1="0" y1="0" x2="0" y2="1">
                    <stop offset="5%" stopColor="#f97316" stopOpacity={0.8} />
                    <stop offset="95%" stopColor="#f97316" stopOpacity={0.1} />
                  </linearGradient>
                </defs>
                <CartesianGrid strokeDasharray="3 3" />
                <XAxis dataKey={predictionRange === "7days" ? "date" : "month"} />
                <YAxis />
                <Tooltip />
                <Legend />
                <Area
                  type="monotone"
                  dataKey="predicted"
                  stroke="#f97316"
                  fillOpacity={1}
                  fill="url(#colorPredicted)"
                  name="Predicted"
                />
                {predictionRange === "7days" && (
                  <>
                    <Line type="monotone" dataKey="high" stroke="#ef4444" strokeDasharray="5 5" name="High" />
                    <Line type="monotone" dataKey="low" stroke="#3b82f6" strokeDasharray="5 5" name="Low" />
                  </>
                )}
              </AreaChart>
            </ResponsiveContainer>
          </TabsContent>

          <TabsContent value="uhi" className="mt-4">
            <p className="text-xs text-muted-foreground mb-4">
              Predicted Urban Heat Island Intensity for the next 7 days
            </p>
            <ResponsiveContainer width="100%" height={300}>
              <LineChart data={uhiIntensityPrediction}>
                <CartesianGrid strokeDasharray="3 3" />
                <XAxis dataKey="date" />
                <YAxis />
                <Tooltip />
                <Legend />
                <Line
                  type="monotone"
                  dataKey="current"
                  stroke="#3b82f6"
                  name="Current UHI"
                  strokeWidth={2}
                />
                <Line
                  type="monotone"
                  dataKey="predicted"
                  stroke="#f97316"
                  strokeDasharray="5 5"
                  name="Predicted UHI"
                  strokeWidth={2}
                />
              </LineChart>
            </ResponsiveContainer>
          </TabsContent>
        </Tabs>

        {/* Key Insights */}
        <div className="mt-6 space-y-3 p-4 bg-muted rounded-lg">
          <p className="text-sm font-medium text-foreground">Key Predictions</p>
          <div className="space-y-2 text-sm">
            <div className="flex justify-between">
              <span className="text-muted-foreground">Peak Temperature Expected</span>
              <span className="font-medium">Day 3 - 34°C</span>
            </div>
            <div className="flex justify-between">
              <span className="text-muted-foreground">Coolest Day</span>
              <span className="font-medium">Day 7 - 28°C</span>
            </div>
            <div className="flex justify-between">
              <span className="text-muted-foreground">Avg. UHI Intensity (7d)</span>
              <span className="font-medium">4.1°C</span>
            </div>
            <div className="flex justify-between">
              <span className="text-muted-foreground">Heat Alert Risk</span>
              <Badge variant="secondary" className="text-xs">Moderate (Days 2-4)</Badge>
            </div>
          </div>
        </div>
      </div>
    </Card>
  )
}
