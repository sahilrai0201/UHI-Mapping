"use client"

import { useState, useEffect } from "react"
import { Button } from "@/components/ui/button"
import { Slider } from "@/components/ui/slider"
import { Play, Pause, RotateCcw } from "lucide-react"

interface TimeLapseControlProps {
  active: boolean
  onToggle: () => void
}

export function TimeLapseControl({ active, onToggle }: TimeLapseControlProps) {
  const [progress, setProgress] = useState(0)
  const [speed, setSpeed] = useState(1)

  useEffect(() => {
    if (!active) return

    const interval = setInterval(() => {
      setProgress((prev) => {
        if (prev >= 100) return 0
        return prev + speed
      })
    }, 100)

    return () => clearInterval(interval)
  }, [active, speed])

  function handleReset() {
    setProgress(0)
  }

  return (
    <div className="absolute bottom-20 left-4 right-4 z-10">
      <div className="rounded-lg border border-border bg-card p-4 shadow-lg">
        <div className="flex items-center gap-4">
          <Button variant="outline" size="icon" onClick={onToggle}>
            {active ? <Pause className="h-4 w-4" /> : <Play className="h-4 w-4" />}
          </Button>
          <div className="flex-1">
            <Slider
              value={[progress]}
              onValueChange={(value) => setProgress(value[0])}
              max={100}
              step={1}
              className="w-full"
            />
          </div>
          <Button variant="outline" size="icon" onClick={handleReset}>
            <RotateCcw className="h-4 w-4" />
          </Button>
          <div className="flex items-center gap-2">
            <span className="text-xs text-muted-foreground">Speed:</span>
            <Button variant={speed === 0.5 ? "default" : "outline"} size="sm" onClick={() => setSpeed(0.5)}>
              0.5x
            </Button>
            <Button variant={speed === 1 ? "default" : "outline"} size="sm" onClick={() => setSpeed(1)}>
              1x
            </Button>
            <Button variant={speed === 2 ? "default" : "outline"} size="sm" onClick={() => setSpeed(2)}>
              2x
            </Button>
          </div>
        </div>
        <div className="mt-2 text-xs text-muted-foreground text-center">
          Time Lapse: {Math.round(progress)}% • Showing data from{" "}
          {new Date(2020, 0, 1 + Math.round(progress * 3.65)).toLocaleDateString()}
        </div>
      </div>
    </div>
  )
}
