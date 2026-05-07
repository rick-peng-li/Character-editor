export type CharacterPartType =
  | '发型'
  | '脸部'
  | '五官'
  | '表情'
  | '衣服'
  | '身材'
  | '鞋子'
  | '装饰'
  | '声音'
  | '动作'

export interface CanvasElement {
  id: string
  elementType: CharacterPartType
  label: string
  color: string
}

export interface CharacterModel {
  id: string
  name: string
  age: number
  type: string
  aiImages: string[]
  parts: CanvasElement[]
  prompt: string
  favorite: boolean
  likes: number
  views: number
}

