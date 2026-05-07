import { defineStore } from 'pinia'
import type { CanvasElement, CharacterModel, CharacterPartType } from '../types/character'

export type LayerEditMode = 'character'

export interface LayerState {
  editMode: LayerEditMode
  currentAttribute: CharacterPartType | null
  character: CharacterModel | null
}

function createInitialCharacter(): CharacterModel {
  return {
    id: 'char-001',
    name: '默认角色',
    age: 22,
    type: '现代都市',
    aiImages: ['/placeholder/character-main.png'],
    parts: [],
    prompt: '年轻、友好的虚拟角色，适合对话与看板场景',
    favorite: false,
    likes: 0,
    views: 0,
  }
}

export const useLayerStore = defineStore('layer', {
  state: (): LayerState => ({
    editMode: 'character',
    currentAttribute: '发型',
    character: createInitialCharacter(),
  }),
  getters: {
    partsByType(state): Record<CharacterPartType, CanvasElement | null> {
      const result: Record<CharacterPartType, CanvasElement | null> = {
        发型: null,
        脸部: null,
        五官: null,
        表情: null,
        衣服: null,
        身材: null,
        鞋子: null,
        装饰: null,
        声音: null,
        动作: null,
      }
      if (!state.character) {
        return result
      }
      for (const part of state.character.parts) {
        result[part.elementType] = part
      }
      return result
    },
  },
  actions: {
    setEditMode(mode: LayerEditMode) {
      this.editMode = mode
    },
    setCurrentAttribute(attribute: CharacterPartType) {
      this.currentAttribute = attribute
    },
    toggleFavorite() {
      if (!this.character) return
      this.character.favorite = !this.character.favorite
    },
    increaseLike() {
      if (!this.character) return
      this.character.likes += 1
    },
    increaseView() {
      if (!this.character) return
      this.character.views += 1
    },
    loadCharacter(character: CharacterModel) {
      this.character = character
    },
    resetCharacterConfig() {
      this.currentAttribute = '发型'
      this.character = createInitialCharacter()
    },
    applyCanvasElement(element: CanvasElement) {
      if (!this.character) {
        this.character = createInitialCharacter()
      }
      const existingIndex = this.character.parts.findIndex(
        (item) => item.elementType === element.elementType,
      )
      if (existingIndex >= 0) {
        this.character.parts.splice(existingIndex, 1, element)
      } else {
        this.character.parts.push(element)
      }
    },
  },
})
