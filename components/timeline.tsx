"use client"

import { useRef, useState } from "react"
import { Card } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Plus, Video, Music, Type } from "lucide-react"

interface TimelineProps {
  currentTime: number
  onTimeChange: (time: number) => void
}

export default function Timeline({ currentTime, onTimeChange }: TimelineProps) {
  const timelineRef = useRef<HTMLDivElement>(null)
  const [zoom, setZoom] = useState(1)

  return (
    <div className="flex h-full flex-col">
      {/* Timeline Header */}
      <div className="flex items-center justify-between border-b border-border bg-card px-4 py-2">
        <div className="flex items-center gap-2">
          <span className="text-sm font-medium text-foreground">Timeline</span>
          <Button variant="ghost" size="sm" className="h-7 gap-1 px-2">
            <Plus className="h-3 w-3" />
            Add Track
          </Button>
        </div>
        <div className="flex items-center gap-2">
          <Button
            variant="outline"
            size="sm"
            className="h-7 px-2 bg-transparent"
            onClick={() => setZoom(Math.max(0.5, zoom - 0.25))}
          >
            −
          </Button>
          <span className="text-xs text-muted-foreground">Zoom</span>
          <Button
            variant="outline"
            size="sm"
            className="h-7 px-2 bg-transparent"
            onClick={() => setZoom(Math.min(3, zoom + 0.25))}
          >
            +
          </Button>
        </div>
      </div>

      {/* Timeline Content */}
      <div className="flex flex-1 overflow-hidden">
        {/* Track Labels */}
        <div className="w-32 border-r border-border bg-card">
          <div className="flex h-12 items-center gap-2 border-b border-border px-3">
            <Video className="h-4 w-4 text-primary" />
            <span className="text-sm font-medium text-foreground">Video 1</span>
          </div>
          <div className="flex h-12 items-center gap-2 border-b border-border px-3">
            <Video className="h-4 w-4 text-primary" />
            <span className="text-sm font-medium text-foreground">Video 2</span>
          </div>
          <div className="flex h-12 items-center gap-2 border-b border-border px-3">
            <Music className="h-4 w-4 text-accent" />
            <span className="text-sm font-medium text-foreground">Audio</span>
          </div>
          <div className="flex h-12 items-center gap-2 border-b border-border px-3">
            <Type className="h-4 w-4 text-muted-foreground" />
            <span className="text-sm font-medium text-foreground">Text</span>
          </div>
        </div>

        {/* Timeline Tracks */}
        <div className="relative flex-1 overflow-x-auto" ref={timelineRef}>
          {/* Time Ruler */}
          <div className="sticky top-0 z-10 flex h-8 border-b border-border bg-[var(--color-timeline-track)]">
            {Array.from({ length: 60 }).map((_, i) => (
              <div key={i} className="flex-shrink-0 border-r border-border/50" style={{ width: `${40 * zoom}px` }}>
                <span className="ml-1 text-xs text-muted-foreground">{i}s</span>
              </div>
            ))}
          </div>

          {/* Video Track 1 */}
          <div className="flex h-12 items-center border-b border-border bg-[var(--color-timeline-bg)] px-2">
            <Card className="h-8 w-64 cursor-move border-primary/50 bg-primary/20 px-3 py-1">
              <p className="truncate text-xs font-medium text-foreground">sample-video.mp4</p>
            </Card>
          </div>

          {/* Video Track 2 */}
          <div className="flex h-12 items-center border-b border-border bg-[var(--color-timeline-bg)] px-2">
            {/* Empty track */}
          </div>

          {/* Audio Track */}
          <div className="flex h-12 items-center border-b border-border bg-[var(--color-timeline-bg)] px-2">
            <Card className="h-8 w-48 cursor-move border-accent/50 bg-accent/20 px-3 py-1">
              <p className="truncate text-xs font-medium text-foreground">background-music.mp3</p>
            </Card>
          </div>

          {/* Text Track */}
          <div className="flex h-12 items-center border-b border-border bg-[var(--color-timeline-bg)] px-2">
            {/* Empty track */}
          </div>

          {/* Playhead */}
          <div
            className="absolute top-0 h-full w-0.5 bg-[var(--color-playhead)]"
            style={{ left: `${currentTime * 40 * zoom}px` }}
          >
            <div className="absolute -left-2 top-0 h-4 w-4 rounded-full bg-[var(--color-playhead)]" />
          </div>
        </div>
      </div>
    </div>
  )
}
