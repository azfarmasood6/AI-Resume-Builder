"use client";

import { useState } from "react";
import { HexColorPicker } from "react-colorful";
import { Input } from "@/components/shadcn-ui/ui/input";
import { Label } from "@/components/shadcn-ui/ui/label";
import { Button } from "@/components/shadcn-ui/ui/button";
import { Palette } from "lucide-react";

interface ColorPickerProps {
  color: string;
  onChange: (color: string) => void;
  label?: string;
}

const PRESET_COLORS = [
  "#EF4444", // Red
  "#F97316", // Orange
  "#FBBF24", // Yellow
  "#10B981", // Green
  "#06B6D4", // Cyan
  "#3B82F6", // Blue
  "#8B5CF6", // Purple
  "#EC4899", // Pink
  "#000000", // Black
  "#6B7280", // Gray
  "#FFFFFF", // White
];

export function ColorPicker({ color, onChange, label = "Theme Color" }: ColorPickerProps) {
  const [showPicker, setShowPicker] = useState(false);
  const [hexInput, setHexInput] = useState(color);

  const handleHexInputChange = (value: string) => {
    setHexInput(value);
    // Only update if valid hex
    if (/^#[0-9A-F]{6}$/i.test(value)) {
      onChange(value);
    }
  };

  const handleColorChange = (newColor: string) => {
    onChange(newColor);
    setHexInput(newColor);
  };

  return (
    <div className="space-y-3">
      <Label className="text-sm font-medium text-slate-200">{label}</Label>
      
      <div className="space-y-3">
        {/* Color Preview & Toggle */}
        <div className="flex items-center space-x-3">
          <Button
            type="button"
            variant="outline"
            className="relative h-12 w-12 overflow-hidden rounded-xl border-2 border-white/10 p-0 transition-all hover:scale-105 hover:border-white/30"
            onClick={() => setShowPicker(!showPicker)}
          >
            <div
              className="h-full w-full"
              style={{ backgroundColor: color }}
            />
            <div className="absolute inset-0 flex items-center justify-center bg-black/20 opacity-0 transition-opacity hover:opacity-100">
              <Palette className="h-5 w-5 text-white" />
            </div>
          </Button>

          <div className="flex-1">
            <div className="flex items-center space-x-2">
              <span className="text-xs font-medium text-slate-400 uppercase">Hex:</span>
              <Input
                type="text"
                value={hexInput}
                onChange={(e) => handleHexInputChange(e.target.value.toUpperCase())}
                placeholder="#000000"
                className="h-10 flex-1 border-white/10 bg-slate-950/50 font-mono text-white placeholder:text-slate-500"
                maxLength={7}
              />
            </div>
          </div>
        </div>

        {/* Color Picker */}
        {showPicker && (
          <div className="rounded-xl border border-white/10 bg-slate-900/50 p-4 backdrop-blur-sm">
            <HexColorPicker color={color} onChange={handleColorChange} className="w-full!" />
            
            {/* Preset Colors */}
            <div className="mt-4 space-y-2">
              <Label className="text-xs text-slate-400">Preset Colors</Label>
              <div className="grid grid-cols-11 gap-2">
                {PRESET_COLORS.map((presetColor) => (
                  <button
                    key={presetColor}
                    type="button"
                    className={`h-8 w-8 rounded-lg border-2 transition-all hover:scale-110 ${
                      color.toUpperCase() === presetColor.toUpperCase()
                        ? "border-cyan-400 ring-2 ring-cyan-400/50"
                        : "border-white/10 hover:border-white/30"
                    }`}
                    style={{ backgroundColor: presetColor }}
                    onClick={() => handleColorChange(presetColor)}
                  />
                ))}
              </div>
            </div>
          </div>
        )}
      </div>
    </div>
  );
}

