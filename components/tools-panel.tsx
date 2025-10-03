"use client"

import { Button } from "@/components/ui/button"
import { Card } from "@/components/ui/card"
import { Label } from "@/components/ui/label"
import { Slider } from "@/components/ui/slider"
import { Scissors, Crop, Layers, Volume2, Split, Trash2 } from "lucide-react"

export default function ToolsPanel() {
  return (
    <div className="space-y-4 p-4">
      {/* Basic Tools */}
      <Card className="p-4">
        <h3 className="mb-3 text-sm font-semibold text-foreground">Basic Tools</h3>
        <div className="grid grid-cols-2 gap-2">
          <Button variant="outline" className="h-20 flex-col gap-2 bg-transparent">
            <Scissors className="h-5 w-5 text-primary" />
            <span className="text-xs">Trim</span>
          </Button>
          <Button variant="outline" className="h-20 flex-col gap-2 bg-transparent">
            <Crop className="h-5 w-5 text-primary" />
            <span className="text-xs">Crop</span>
          </Button>
          <Button variant="outline" className="h-20 flex-col gap-2 bg-transparent">
            <Split className="h-5 w-5 text-primary" />
            <span className="text-xs">Split</span>
          </Button>
          <Button variant="outline" className="h-20 flex-col gap-2 bg-transparent">
            <Trash2 className="h-5 w-5 text-destructive" />
            <span className="text-xs">Delete</span>
          </Button>
        </div>
      </Card>

      {/* Clip Properties */}
      <Card className="p-4">
        <h3 className="mb-3 text-sm font-semibold text-foreground">Clip Properties</h3>
        <div className="space-y-4">
          <div className="space-y-2">
            <div className="flex items-center justify-between">
              <Label className="text-xs text-foreground">Duration</Label>
              <span className="font-mono text-xs text-muted-foreground">5.2s</span>
            </div>
            <Slider defaultValue={[52]} max={100} step={1} />
          </div>

          <div className="space-y-2">
            <div className="flex items-center justify-between">
              <Label className="text-xs text-foreground">Speed</Label>
              <span className="font-mono text-xs text-muted-foreground">1.0x</span>
            </div>
            <Slider defaultValue={[50]} max={100} step={1} />
          </div>

          <div className="space-y-2">
            <div className="flex items-center justify-between">
              <Label className="text-xs text-foreground">
                <Volume2 className="inline h-3 w-3" /> Volume
              </Label>
              <span className="font-mono text-xs text-muted-foreground">80%</span>
            </div>
            <Slider defaultValue={[80]} max={100} step={1} />
          </div>
        </div>
      </Card>

      {/* Merge & Combine */}
      <Card className="p-4">
        <h3 className="mb-3 text-sm font-semibold text-foreground">Merge & Combine</h3>
        <div className="space-y-2">
          <Button variant="outline" className="w-full justify-start gap-2 bg-transparent">
            <Layers className="h-4 w-4 text-primary" />
            Merge Selected Clips
          </Button>
          <Button variant="outline" className="w-full justify-start gap-2 bg-transparent">
            <Volume2 className="h-4 w-4 text-accent" />
            Merge Audio Tracks
          </Button>
        </div>
      </Card>

      {/* Placeholder for Future Features */}
      <Card className="border-dashed p-4">
        <h3 className="mb-2 text-sm font-semibold text-muted-foreground">Add More Tools</h3>
        <p className="text-xs text-muted-foreground">Space reserved for additional editing features</p>
      </Card>
    </div>
  )
}
