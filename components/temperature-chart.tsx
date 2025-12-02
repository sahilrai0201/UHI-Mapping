"use client"

import { useEffect, useRef, useState } from "react"
import { generateTemperatureTimeSeries } from "@/lib/uhi-data-generator"

interface TemperatureChartProps {
  period: "daily" | "weekly" | "monthly"
  region: string | null
}

export function TemperatureChart({ period, region }: TemperatureChartProps) {
  const canvasRef = useRef<HTMLCanvasElement>(null)
  const [baseTemp, setBaseTemp] = useState(28)

  useEffect(() => {
    fetch("https://api.open-meteo.com/v1/forecast?latitude=40.7128&longitude=-74.0060&current=temperature_2m")
      .then((res) => res.json())
      .then((data) => setBaseTemp(data.current.temperature_2m))
      .catch(() => setBaseTemp(28))
  }, [])

  useEffect(() => {
    const canvas = canvasRef.current
    if (!canvas) return

    const ctx = canvas.getContext("2d")
    if (!ctx) return

    canvas.width = canvas.offsetWidth * 2
    canvas.height = canvas.offsetHeight * 2
    ctx.scale(2, 2)

    drawChart(ctx, canvas.width / 2, canvas.height / 2, period, baseTemp)
  }, [period, region, baseTemp])

  function drawChart(
    ctx: CanvasRenderingContext2D,
    width: number,
    height: number,
    period: TemperatureChartProps["period"],
    baseTemp: number
  ) {
    ctx.clearRect(0, 0, width, height)

    const padding = { top: 20, right: 30, bottom: 40, left: 50 }
    const chartWidth = width - padding.left - padding.right
    const chartHeight = height - padding.top - padding.bottom

    const periodMap = { daily: "hourly" as const, weekly: "daily" as const, monthly: "weekly" as const }
    const data = generateTemperatureTimeSeries(periodMap[period], baseTemp)
    const maxTemp = Math.max(...data.map((d) => d.value))
    const minTemp = Math.min(...data.map((d) => d.value))

    // Draw axes
    ctx.strokeStyle = "hsl(var(--border))"
    ctx.lineWidth = 1

    // Y-axis
    ctx.beginPath()
    ctx.moveTo(padding.left, padding.top)
    ctx.lineTo(padding.left, height - padding.bottom)
    ctx.stroke()

    // X-axis
    ctx.beginPath()
    ctx.moveTo(padding.left, height - padding.bottom)
    ctx.lineTo(width - padding.right, height - padding.bottom)
    ctx.stroke()

    // Draw grid lines
    ctx.strokeStyle = "hsl(var(--border))"
    ctx.lineWidth = 0.5
    const gridLines = 5

    for (let i = 0; i <= gridLines; i++) {
      const y = padding.top + (chartHeight / gridLines) * i
      ctx.beginPath()
      ctx.moveTo(padding.left, y)
      ctx.lineTo(width - padding.right, y)
      ctx.stroke()

      // Y-axis labels
      const temp = maxTemp - ((maxTemp - minTemp) / gridLines) * i
      ctx.fillStyle = "hsl(var(--muted-foreground))"
      ctx.font = "11px sans-serif"
      ctx.textAlign = "right"
      ctx.fillText(`${temp.toFixed(1)}°C`, padding.left - 10, y + 4)
    }

    // Draw line chart
    ctx.beginPath()
    ctx.strokeStyle = "hsl(var(--primary))"
    ctx.lineWidth = 2

    data.forEach((point, index) => {
      const x = padding.left + (chartWidth / (data.length - 1)) * index
      const y = height - padding.bottom - ((point.value - minTemp) / (maxTemp - minTemp)) * chartHeight

      if (index === 0) {
        ctx.moveTo(x, y)
      } else {
        ctx.lineTo(x, y)
      }
    })

    ctx.stroke()

    // Draw data points
    data.forEach((point, index) => {
      const x = padding.left + (chartWidth / (data.length - 1)) * index
      const y = height - padding.bottom - ((point.value - minTemp) / (maxTemp - minTemp)) * chartHeight

      // Point circle
      ctx.fillStyle = "hsl(var(--primary))"
      ctx.beginPath()
      ctx.arc(x, y, 4, 0, Math.PI * 2)
      ctx.fill()

      ctx.strokeStyle = "hsl(var(--background))"
      ctx.lineWidth = 2
      ctx.stroke()

      // X-axis labels
      ctx.fillStyle = "hsl(var(--muted-foreground))"
      ctx.font = "11px sans-serif"
      ctx.textAlign = "center"
      ctx.fillText(point.label, x, height - padding.bottom + 20)
    })

    // Draw area under the line
    ctx.globalAlpha = 0.1
    ctx.fillStyle = "hsl(var(--primary))"
    ctx.beginPath()
    ctx.moveTo(padding.left, height - padding.bottom)

    data.forEach((point, index) => {
      const x = padding.left + (chartWidth / (data.length - 1)) * index
      const y = height - padding.bottom - ((point.value - minTemp) / (maxTemp - minTemp)) * chartHeight
      ctx.lineTo(x, y)
    })

    ctx.lineTo(padding.left + chartWidth, height - padding.bottom)
    ctx.closePath()
    ctx.fill()
    ctx.globalAlpha = 1
  }

  return (
    <div className="relative h-[280px] w-full">
      <canvas ref={canvasRef} className="h-full w-full" />
    </div>
  )
}
