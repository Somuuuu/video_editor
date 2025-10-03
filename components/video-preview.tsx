"use client"

import { useEffect, useRef } from "react"
import { Card } from "@/components/ui/card"

interface VideoPreviewProps {
  isPlaying: boolean
  currentTime: number
  onTimeUpdate: (time: number) => void
}

export default function VideoPreview({ isPlaying, currentTime, onTimeUpdate }: VideoPreviewProps) {
  const canvasRef = useRef<HTMLCanvasElement>(null)

  useEffect(() => {
    const canvas = canvasRef.current
    if (!canvas) return

    const ctx = canvas.getContext("2d")
    if (!ctx) return

    // Draw placeholder preview
    ctx.fillStyle = "oklch(0.18 0.015 264)"
    ctx.fillRect(0, 0, canvas.width, canvas.height)

    // Draw grid
    ctx.strokeStyle = "oklch(0.25 0.02 264)"
    ctx.lineWidth = 1
    for (let i = 0; i < canvas.width; i += 40) {
      ctx.beginPath()
      ctx.moveTo(i, 0)
      ctx.lineTo(i, canvas.height)
      ctx.stroke()
    }
    for (let i = 0; i < canvas.height; i += 40) {
      ctx.beginPath()
      ctx.moveTo(0, i)
      ctx.lineTo(canvas.width, i)
      ctx.stroke()
    }

    // Draw center text
    ctx.fillStyle = "oklch(0.60 0.01 264)"
    ctx.font = "20px var(--font-geist-sans)"
    ctx.textAlign = "center"
    ctx.textBaseline = "middle"
    ctx.fillText("Import video to start editing", canvas.width / 2, canvas.height / 2)
  }, [])

  return (
    <Card className="flex h-full items-center justify-center bg-card p-4">
      <div className="relative aspect-video w-full max-w-5xl">
        <canvas
          ref={canvasRef}
          width={1920}
          height={1080}
          className="h-full w-full rounded-lg border border-border bg-[var(--color-timeline-track)]"
        />

        {/* Overlay Info */}
        <div className="absolute bottom-4 left-4 rounded-md bg-background/80 px-3 py-2 backdrop-blur-sm">
          <p className="font-mono text-xs text-foreground">1920 × 1080 • 30fps</p>
        </div>
      </div>
    </Card>
  )
}
