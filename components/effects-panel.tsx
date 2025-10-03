"use client"

import { Button } from "@/components/ui/button"
import { Card } from "@/components/ui/card"
import { Label } from "@/components/ui/label"
import { Slider } from "@/components/ui/slider"
import { Palette, Sun, Contrast, Droplets, Sparkles } from "lucide-react"

export default function EffectsPanel() {
  return (
    <div className="space-y-4 p-4">
      {/* Color Grading */}
      <Card className="p-4">
        <h3 className="mb-3 flex items-center gap-2 text-sm font-semibold text-foreground">
          <Palette className="h-4 w-4 text-primary" />
          Color Grading
        </h3>
        <div className="space-y-4">
          <div className="space-y-2">
            <div className="flex items-center justify-between">
              <Label className="text-xs text-foreground">
                <Sun className="inline h-3 w-3" /> Brightness
              </Label>
              <span className="font-mono text-xs text-muted-foreground">0</span>
            </div>
            <Slider defaultValue={[50]} max={100} step={1} />
          </div>

          <div className="space-y-2">
            <div className="flex items-center justify-between">
              <Label className="text-xs text-foreground">
                <Contrast className="inline h-3 w-3" /> Contrast
              </Label>
              <span className="font-mono text-xs text-muted-foreground">0</span>
            </div>
            <Slider defaultValue={[50]} max={100} step={1} />
          </div>

          <div className="space-y-2">
            <div className="flex items-center justify-between">
              <Label className="text-xs text-foreground">
                <Droplets className="inline h-3 w-3" /> Saturation
              </Label>
              <span className="font-mono text-xs text-muted-foreground">100%</span>
            </div>
            <Slider defaultValue={[50]} max={100} step={1} />
          </div>

          <div className="space-y-2">
            <div className="flex items-center justify-between">
              <Label className="text-xs text-foreground">Temperature</Label>
              <span className="font-mono text-xs text-muted-foreground">0</span>
            </div>
            <Slider defaultValue={[50]} max={100} step={1} />
          </div>

          <div className="space-y-2">
            <div className="flex items-center justify-between">
              <Label className="text-xs text-foreground">Exposure</Label>
              <span className="font-mono text-xs text-muted-foreground">0</span>
            </div>
            <Slider defaultValue={[50]} max={100} step={1} />
          </div>

          <div className="space-y-2">
            <div className="flex items-center justify-between">
              <Label className="text-xs text-foreground">Highlights</Label>
              <span className="font-mono text-xs text-muted-foreground">0</span>
            </div>
            <Slider defaultValue={[50]} max={100} step={1} />
          </div>

          <div className="space-y-2">
            <div className="flex items-center justify-between">
              <Label className="text-xs text-foreground">Shadows</Label>
              <span className="font-mono text-xs text-muted-foreground">0</span>
            </div>
            <Slider defaultValue={[50]} max={100} step={1} />
          </div>
        </div>
      </Card>

      {/* Presets */}
      <Card className="p-4">
        <h3 className="mb-3 flex items-center gap-2 text-sm font-semibold text-foreground">
          <Sparkles className="h-4 w-4 text-primary" />
          Color Presets
        </h3>
        <div className="grid grid-cols-2 gap-2">
          <Button variant="outline" className="h-16 flex-col gap-1 bg-transparent">
            <div className="h-6 w-full rounded bg-gradient-to-r from-amber-400 to-orange-500" />
            <span className="text-xs">Warm</span>
          </Button>
          <Button variant="outline" className="h-16 flex-col gap-1 bg-transparent">
            <div className="h-6 w-full rounded bg-gradient-to-r from-blue-400 to-cyan-500" />
            <span className="text-xs">Cool</span>
          </Button>
          <Button variant="outline" className="h-16 flex-col gap-1 bg-transparent">
            <div className="h-6 w-full rounded bg-gradient-to-r from-purple-400 to-pink-500" />
            <span className="text-xs">Vibrant</span>
          </Button>
          <Button variant="outline" className="h-16 flex-col gap-1 bg-transparent">
            <div className="h-6 w-full rounded bg-gradient-to-r from-gray-400 to-gray-600" />
            <span className="text-xs">B&W</span>
          </Button>
          <Button variant="outline" className="h-16 flex-col gap-1 bg-transparent">
            <div className="h-6 w-full rounded bg-gradient-to-r from-yellow-300 to-amber-400" />
            <span className="text-xs">Vintage</span>
          </Button>
          <Button variant="outline" className="h-16 flex-col gap-1 bg-transparent">
            <div className="h-6 w-full rounded bg-gradient-to-r from-teal-400 to-emerald-500" />
            <span className="text-xs">Cinematic</span>
          </Button>
        </div>
      </Card>

      {/* Placeholder for Future Effects */}
      <Card className="border-dashed p-4">
        <h3 className="mb-2 text-sm font-semibold text-muted-foreground">Add More Effects</h3>
        <p className="text-xs text-muted-foreground">Space reserved for transitions, filters, and advanced effects</p>
      </Card>
    </div>
  )
}
