"use client"

import { useState, useEffect } from "react"
import { Card } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Badge } from "@/components/ui/badge"
import { Separator } from "@/components/ui/separator"
import { Brain, AlertTriangle, Lightbulb, TrendingUp, RefreshCw, Loader2 } from "lucide-react"

interface AIAnalysisPanelProps {
  region: string | null
  mode: "live" | "historical"
}

export function AIAnalysisPanel({ region, mode }: AIAnalysisPanelProps) {
  const [analysis, setAnalysis] = useState<any>(null)
  const [isLoading, setIsLoading] = useState(false)

  useEffect(() => {
    generateAnalysis()
  }, [region, mode])

  async function generateAnalysis() {
    setIsLoading(true)

    try {
      const prompt = `Analyze urban heat island patterns for ${region || "the selected area"}. 
      Mode: ${mode}
      Provide:
      1. Current heat intensity assessment
      2. Key risk factors and vulnerable areas
      3. Three actionable mitigation recommendations
      4. Temperature trend prediction for next 7 days
      
      Format as JSON with fields: intensity, riskLevel, risks (array), recommendations (array), prediction (array of {day, temp})`

      const response = await fetch("https://llm.blackbox.ai/chat/completions", {
        method: "POST",
        headers: {
          userEmail: "sc773777@gmail.com",
          "Content-Type": "application/json",
          Authorization: "Bearer xxx",
        },
        body: JSON.stringify({
          model: "custom/blackbox-ai-chat",
          messages: [
            {
              role: "system",
              content:
                "You are an expert environmental data analyst specializing in urban heat islands. Provide accurate, actionable insights based on temperature data patterns.",
            },
            {
              role: "user",
              content: prompt,
            },
          ],
          temperature: 0.7,
        }),
      })

      const data = await response.json()
      const content = data.choices[0].message.content

      // Parse JSON from response
      const jsonMatch = content.match(/\{[\s\S]*\}/)
      if (jsonMatch) {
        const parsedAnalysis = JSON.parse(jsonMatch[0])
        setAnalysis(parsedAnalysis)
      } else {
        // Fallback mock data
        setAnalysis({
          intensity: "High",
          riskLevel: "Warning",
          risks: [
            "Downtown commercial district showing 6°C elevation",
            "Limited vegetation in industrial zones",
            "Heat-absorbing surfaces covering 68% of area",
          ],
          recommendations: [
            "Increase urban tree canopy coverage by 15%",
            "Install cool roofing materials on public buildings",
            "Create green corridors connecting park spaces",
          ],
          prediction: [
            { day: "Mon", temp: 36.5 },
            { day: "Tue", temp: 37.2 },
            { day: "Wed", temp: 38.1 },
            { day: "Thu", temp: 37.8 },
            { day: "Fri", temp: 36.9 },
            { day: "Sat", temp: 35.4 },
            { day: "Sun", temp: 34.8 },
          ],
        })
      }
    } catch (error) {
      console.error("[v0] Error generating AI analysis:", error)
      // Set fallback mock data
      setAnalysis({
        intensity: "High",
        riskLevel: "Warning",
        risks: [
          "Downtown commercial district showing 6°C elevation",
          "Limited vegetation in industrial zones",
          "Heat-absorbing surfaces covering 68% of area",
        ],
        recommendations: [
          "Increase urban tree canopy coverage by 15%",
          "Install cool roofing materials on public buildings",
          "Create green corridors connecting park spaces",
        ],
        prediction: [
          { day: "Mon", temp: 36.5 },
          { day: "Tue", temp: 37.2 },
          { day: "Wed", temp: 38.1 },
          { day: "Thu", temp: 37.8 },
          { day: "Fri", temp: 36.9 },
          { day: "Sat", temp: 35.4 },
          { day: "Sun", temp: 34.8 },
        ],
      })
    } finally {
      setIsLoading(false)
    }
  }

  return (
    <div className="space-y-6">
      {/* AI Insights Card */}
      <Card>
        <div className="border-b border-border bg-muted/30 px-4 py-3">
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-2">
              <Brain className="h-4 w-4 text-primary" />
              <h2 className="font-medium text-foreground">AI Analysis</h2>
            </div>
            <Button variant="ghost" size="sm" onClick={generateAnalysis} disabled={isLoading}>
              {isLoading ? <Loader2 className="h-4 w-4 animate-spin" /> : <RefreshCw className="h-4 w-4" />}
            </Button>
          </div>
        </div>

        <div className="p-4 space-y-4">
          {isLoading ? (
            <div className="flex items-center justify-center py-8">
              <Loader2 className="h-6 w-6 animate-spin text-primary" />
            </div>
          ) : analysis ? (
            <>
              {/* Intensity Assessment */}
              <div>
                <div className="flex items-center justify-between mb-2">
                  <span className="text-sm font-medium text-foreground">Heat Intensity</span>
                  <Badge variant={analysis.riskLevel === "Warning" ? "destructive" : "secondary"}>
                    {analysis.intensity}
                  </Badge>
                </div>
                <div className="h-2 w-full rounded-full bg-secondary">
                  <div
                    className="h-full rounded-full bg-destructive transition-all"
                    style={{ width: analysis.intensity === "High" ? "75%" : "45%" }}
                  />
                </div>
              </div>

              <Separator />

              {/* Risk Factors */}
              <div>
                <div className="flex items-center gap-2 mb-3">
                  <AlertTriangle className="h-4 w-4 text-destructive" />
                  <h3 className="text-sm font-medium text-foreground">Risk Factors</h3>
                </div>
                <ul className="space-y-2">
                  {analysis.risks.map((risk: string, index: number) => (
                    <li key={index} className="flex items-start gap-2 text-sm text-muted-foreground">
                      <span className="mt-1.5 h-1 w-1 shrink-0 rounded-full bg-destructive" />
                      <span>{risk}</span>
                    </li>
                  ))}
                </ul>
              </div>

              <Separator />

              {/* Recommendations */}
              <div>
                <div className="flex items-center gap-2 mb-3">
                  <Lightbulb className="h-4 w-4 text-primary" />
                  <h3 className="text-sm font-medium text-foreground">Recommendations</h3>
                </div>
                <ul className="space-y-2">
                  {analysis.recommendations.map((rec: string, index: number) => (
                    <li key={index} className="flex items-start gap-2 text-sm text-muted-foreground">
                      <span className="mt-1.5 h-1 w-1 shrink-0 rounded-full bg-primary" />
                      <span>{rec}</span>
                    </li>
                  ))}
                </ul>
              </div>
            </>
          ) : null}
        </div>
      </Card>

      {/* 7-Day Forecast Card */}
      {analysis?.prediction && (
        <Card>
          <div className="border-b border-border bg-muted/30 px-4 py-3">
            <div className="flex items-center gap-2">
              <TrendingUp className="h-4 w-4 text-muted-foreground" />
              <h2 className="font-medium text-foreground">7-Day Forecast</h2>
            </div>
          </div>
          <div className="p-4">
            <div className="space-y-3">
              {analysis.prediction.map((day: any, index: number) => (
                <div key={index} className="flex items-center justify-between">
                  <span className="text-sm text-muted-foreground">{day.day}</span>
                  <div className="flex items-center gap-3">
                    <div className="h-1.5 w-24 rounded-full bg-secondary">
                      <div
                        className="h-full rounded-full bg-primary transition-all"
                        style={{ width: `${(day.temp / 40) * 100}%` }}
                      />
                    </div>
                    <span className="text-sm font-medium text-foreground w-12 text-right">{day.temp}°C</span>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </Card>
      )}

      {/* Statistics Card */}
      <Card>
        <div className="border-b border-border bg-muted/30 px-4 py-3">
          <h2 className="font-medium text-foreground">Key Metrics</h2>
        </div>
        <div className="p-4 space-y-4">
          <div className="flex items-center justify-between">
            <span className="text-sm text-muted-foreground">Average UHI Intensity</span>
            <span className="text-sm font-medium text-foreground">+5.2°C</span>
          </div>
          <div className="flex items-center justify-between">
            <span className="text-sm text-muted-foreground">Urban Coverage</span>
            <span className="text-sm font-medium text-foreground">68%</span>
          </div>
          <div className="flex items-center justify-between">
            <span className="text-sm text-muted-foreground">Green Space</span>
            <span className="text-sm font-medium text-foreground">22%</span>
          </div>
          <div className="flex items-center justify-between">
            <span className="text-sm text-muted-foreground">Risk Level</span>
            <Badge variant="destructive" className="text-xs">
              High
            </Badge>
          </div>
        </div>
      </Card>
    </div>
  )
}
