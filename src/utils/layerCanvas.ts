import type { CanvasElement, CharacterPartType } from '../types/character'

export interface LayerCanvasJson {
  elementType: CharacterPartType
  label: string
  color: string
}

export function layerCanvasJsonBuilder(data: LayerCanvasJson): string {
  return JSON.stringify(data)
}

export function layerCanvasParse(payload: string): CanvasElement {
  const parsed = JSON.parse(payload) as LayerCanvasJson
  return {
    id: `canvas-${Date.now()}`,
    elementType: parsed.elementType,
    label: parsed.label,
    color: parsed.color,
  }
}

