"use client"

import { useState } from "react"
import { Button } from "@/components/ui/button"
import { Separator } from "@/components/ui/separator"
import { Play, Pause, SkipBack, SkipForward, Upload, Download, Undo, Redo, Settings } from "lucide-react"
import VideoPreview from "@/components/video-preview"
import Timeline from "@/components/timeline"
import ToolsPanel from "@/components/tools-panel"
import EffectsPanel from "@/components/effects-panel"

export default function VideoEditor() {
  const [isPlaying, setIsPlaying] = useState(false)
  const [currentTime, setCurrentTime] = useState(0)
  const [activeTab, setActiveTab] = useState<"tools" | "effects">("tools")

  return (
    <div className="flex h-full flex-col bg-background">
      {/* Header */}
      <header className="flex items-center justify-between border-b border-border bg-card px-6 py-3">
        <div className="flex items-center gap-4">
          <h1 className="font-sans text-2xl font-bold text-foreground">
            Video<span className="text-primary">Studio</span>
          </h1>
          <Separator orientation="vertical" className="h-6" />
          <span className="text-sm text-muted-foreground">Untitled Project</span>
        </div>

        <div className="flex items-center gap-2">
          <Button variant="ghost" size="icon">
            <Undo className="h-4 w-4" />
          </Button>
          <Button variant="ghost" size="icon">
            <Redo className="h-4 w-4" />
          </Button>
          <Separator orientation="vertical" className="h-6" />
          <Button variant="outline" size="sm">
            <Upload className="mr-2 h-4 w-4" />
            Import
          </Button>
          <Button size="sm" className="bg-primary text-primary-foreground hover:bg-primary/90">
            <Download className="mr-2 h-4 w-4" />
            Export
          </Button>
          <Button variant="ghost" size="icon">
            <Settings className="h-4 w-4" />
          </Button>
        </div>
      </header>

      {/* Main Content */}
      <div className="flex flex-1 overflow-hidden">
        {/* Left Sidebar - Tools/Effects Panel */}
        <aside className="w-80 border-r border-border bg-card">
          <div className="flex border-b border-border">
            <button
              onClick={() => setActiveTab("tools")}
              className={`flex-1 px-4 py-3 text-sm font-medium transition-colors ${
                activeTab === "tools"
                  ? "border-b-2 border-primary bg-secondary text-foreground"
                  : "text-muted-foreground hover:bg-secondary/50 hover:text-foreground"
              }`}
            >
              Tools
            </button>
            <button
              onClick={() => setActiveTab("effects")}
              className={`flex-1 px-4 py-3 text-sm font-medium transition-colors ${
                activeTab === "effects"
                  ? "border-b-2 border-primary bg-secondary text-foreground"
                  : "text-muted-foreground hover:bg-secondary/50 hover:text-foreground"
              }`}
            >
              Effects
            </button>
          </div>

          <div className="h-[calc(100%-49px)] overflow-y-auto">
            {activeTab === "tools" ? <ToolsPanel /> : <EffectsPanel />}
          </div>
        </aside>

        {/* Center - Preview and Timeline */}
        <div className="flex flex-1 flex-col">
          {/* Video Preview */}
          <div className="flex-1 bg-background p-6">
            <VideoPreview isPlaying={isPlaying} currentTime={currentTime} onTimeUpdate={setCurrentTime} />
          </div>

          {/* Playback Controls */}
          <div className="border-y border-border bg-card px-6 py-4">
            <div className="flex items-center justify-center gap-4">
              <Button variant="ghost" size="icon">
                <SkipBack className="h-5 w-5" />
              </Button>
              <Button
                size="icon"
                className="h-12 w-12 bg-primary text-primary-foreground hover:bg-primary/90"
                onClick={() => setIsPlaying(!isPlaying)}
              >
                {isPlaying ? <Pause className="h-6 w-6" /> : <Play className="h-6 w-6" />}
              </Button>
              <Button variant="ghost" size="icon">
                <SkipForward className="h-5 w-5" />
              </Button>
              <Separator orientation="vertical" className="h-8" />
              <div className="font-mono text-sm text-foreground">{formatTime(currentTime)} / 00:00:00</div>
            </div>
          </div>

          {/* Timeline */}
          <div className="h-64 border-t border-border bg-[var(--color-timeline-bg)]">
            <Timeline currentTime={currentTime} onTimeChange={setCurrentTime} />
          </div>
        </div>
      </div>
    </div>
  )
}

function formatTime(seconds: number): string {
  const hrs = Math.floor(seconds / 3600)
  const mins = Math.floor((seconds % 3600) / 60)
  const secs = Math.floor(seconds % 60)
  return `${hrs.toString().padStart(2, "0")}:${mins.toString().padStart(2, "0")}:${secs.toString().padStart(2, "0")}`
}
