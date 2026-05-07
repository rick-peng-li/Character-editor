<script setup lang="ts">
import { computed, watch } from 'vue'
import type { CharacterPartType } from '../types/character'
import { useLayerStore } from '../stores/layerStore'

interface Props {
  visible: boolean
}

const props = defineProps<Props>()
const emit = defineEmits<{
  close: []
}>()

const layerStore = useLayerStore()

const character = computed(() => layerStore.character)
const partsByType = computed(() => layerStore.partsByType)

watch(
  () => props.visible,
  (newVal) => {
    if (newVal) {
      layerStore.increaseView()
    }
  },
)

const orderedKeys: CharacterPartType[] = [
  '发型',
  '脸部',
  '五官',
  '表情',
  '衣服',
  '身材',
  '鞋子',
  '装饰',
  '声音',
  '动作',
]

function getPartColor(key: CharacterPartType, fallback: string) {
  const map = partsByType.value
  const part = map[key]
  if (!part) {
    return fallback
  }
  return part.color || fallback
}

function hasPart(key: CharacterPartType) {
  const map = partsByType.value
  return Boolean(map[key])
}

function handleClose() {
  emit('close')
}
</script>

<template>
  <teleport to="body">
    <transition name="preview-fade">
      <div v-if="visible" class="preview-root">
        <div class="preview-backdrop" @click="handleClose" />
        <div class="preview-card">
          <header class="preview-header">
            <div class="preview-title-wrap">
              <h2 class="preview-title">角色预览</h2>
              <p class="preview-subtitle">当前配置下的角色概要形象与图层列表</p>
            </div>
            <button type="button" class="preview-close" @click="handleClose">
              关闭
            </button>
          </header>
          <section v-if="character" class="preview-body">
            <div class="preview-main">
              <div class="preview-stage">
                <div class="preview-stage-frame">
                  <div class="preview-stage-body">
                    <div
                      class="stage-hair"
                      v-if="hasPart('发型')"
                      :style="{ backgroundColor: getPartColor('发型', '#38bdf8') }"
                    />
                    <div
                      class="stage-head"
                      :style="{ backgroundColor: getPartColor('脸部', '#f97316') }"
                    >
                      <div
                        class="stage-eyes"
                        :class="{ 'stage-eyes-active': hasPart('五官') }"
                      />
                      <div
                        class="stage-mouth"
                        :class="{ 'stage-mouth-active': hasPart('表情') }"
                      />
                    </div>
                    <div
                      class="stage-body"
                      :style="{ backgroundColor: getPartColor('衣服', '#6366f1') }"
                    />
                    <div class="stage-legs">
                      <div
                        class="stage-leg"
                        :style="{ backgroundColor: getPartColor('身材', '#0ea5e9') }"
                      />
                      <div
                        class="stage-leg"
                        :style="{ backgroundColor: getPartColor('身材', '#0ea5e9') }"
                      />
                    </div>
                    <div class="stage-shoes">
                      <div
                        class="stage-shoe"
                        :style="{ backgroundColor: getPartColor('鞋子', '#22c55e') }"
                      />
                      <div
                        class="stage-shoe"
                        :style="{ backgroundColor: getPartColor('鞋子', '#22c55e') }"
                      />
                    </div>
                    <div
                      class="stage-accessory"
                      v-if="hasPart('装饰')"
                      :style="{ borderColor: getPartColor('装饰', '#eab308') }"
                    />
                    <div
                      class="stage-voice"
                      v-if="hasPart('声音')"
                      :style="{ borderColor: getPartColor('声音', '#f97316') }"
                    />
                  </div>
                </div>
                <div class="preview-stage-caption">
                  <div class="preview-avatar-chip">
                    <span class="preview-avatar-text">
                      {{ character.name.slice(0, 1) }}
                    </span>
                  </div>
                  <div class="preview-meta">
                    <h3 class="preview-name">
                      {{ character.name }}
                    </h3>
                    <p class="preview-desc">
                      {{ character.age }} 岁 · {{ character.type }}
                    </p>
                    <p class="preview-prompt">
                      AI 提示词：{{ character.prompt }}
                    </p>
                    <div class="preview-stats">
                      <button class="stat-btn" @click="layerStore.increaseLike()">
                        <span class="stat-icon">👍</span>
                        <span class="stat-num">{{ character.likes }}</span>
                      </button>
                      <button class="stat-btn" @click="layerStore.toggleFavorite()">
                        <span class="stat-icon">{{ character.favorite ? '❤️' : '🤍' }}</span>
                        <span class="stat-label">{{ character.favorite ? '已收藏' : '收藏' }}</span>
                      </button>
                      <div class="stat-info">
                        <span class="stat-icon">👁️</span>
                        <span class="stat-num">{{ character.views }}</span>
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            </div>
            <div class="preview-layers">
              <div
                v-for="key in orderedKeys"
                :key="key"
                class="preview-layer-row"
              >
                <div class="preview-layer-label">
                  <span class="preview-layer-title">{{ key }}</span>
                </div>
                <div class="preview-layer-value">
                  <template v-if="partsByType[key]">
                    <span
                      class="preview-layer-chip"
                      :style="{ '--accent': partsByType[key]?.color || '#38bdf8' }"
                    />
                    <span class="preview-layer-text">
                      {{ partsByType[key]?.label }}
                    </span>
                  </template>
                  <span v-else class="preview-layer-empty">未配置</span>
                </div>
              </div>
            </div>
          </section>
        </div>
      </div>
    </transition>
  </teleport>
</template>

<style scoped>
.preview-root {
  position: fixed;
  inset: 0;
  display: flex;
  align-items: center;
  justify-content: center;
  z-index: 40;
}

.preview-backdrop {
  position: absolute;
  inset: 0;
  background: radial-gradient(circle at top, rgba(15, 23, 42, 0.9), #020617);
  backdrop-filter: blur(14px);
}

.preview-card {
  position: relative;
  width: min(840px, 96vw);
  max-height: min(560px, 90vh);
  border-radius: 1.25rem;
  background: radial-gradient(circle at top left, rgba(59, 130, 246, 0.3), #020617);
  border: 1px solid rgba(148, 163, 184, 0.6);
  box-shadow:
    0 32px 80px rgba(15, 23, 42, 0.95),
    0 0 0 1px rgba(15, 23, 42, 0.9);
  padding: 1.1rem 1.2rem 1rem;
  display: flex;
  flex-direction: column;
}

.preview-header {
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 0.75rem;
}

.preview-title-wrap {
  display: flex;
  flex-direction: column;
  gap: 0.2rem;
}

.preview-title {
  margin: 0;
  font-size: 1.1rem;
  font-weight: 600;
}

.preview-subtitle {
  margin: 0;
  font-size: 0.8rem;
  color: #9ca3af;
}

.preview-close {
  border-radius: 999px;
  border: 1px solid rgba(148, 163, 184, 0.7);
  padding: 0.35rem 0.85rem;
  background: rgba(15, 23, 42, 0.96);
  color: #e5e7eb;
  font-size: 0.8rem;
  cursor: pointer;
}

.preview-body {
  margin-top: 0.8rem;
  display: grid;
  grid-template-columns: minmax(0, 1.6fr) minmax(0, 1.1fr);
  gap: 1rem;
  overflow: hidden;
}

.preview-main {
  border-radius: 1rem;
  padding: 0.8rem;
  background: radial-gradient(circle at top, rgba(15, 23, 42, 0.96), #020617);
  border: 1px solid rgba(55, 65, 81, 0.9);
}

.preview-stage {
  display: flex;
  flex-direction: column;
  gap: 0.75rem;
}

.preview-stage-frame {
  border-radius: 0.9rem;
  padding: 0.6rem;
  background: radial-gradient(circle at top, rgba(15, 23, 42, 0.96), #020617);
  border: 1px solid rgba(55, 65, 81, 0.9);
}

.preview-stage-body {
  margin-inline: auto;
  width: 180px;
  height: 260px;
  position: relative;
  display: flex;
  align-items: center;
  justify-content: center;
  animation: avatarFloat 4s ease-in-out infinite;
}

.stage-head {
  position: absolute;
  top: 22px;
  width: 70px;
  height: 70px;
  border-radius: 999px;
  display: flex;
  align-items: center;
  justify-content: center;
  box-shadow:
    0 12px 28px rgba(15, 23, 42, 0.8),
    0 0 0 1px rgba(15, 23, 42, 0.9);
}

.stage-hair {
  position: absolute;
  top: 10px;
  width: 82px;
  height: 40px;
  border-radius: 999px 999px 40px 40px;
  box-shadow: 0 10px 18px rgba(15, 23, 42, 0.9);
  animation: hairWave 5.6s ease-in-out infinite;
  transform-origin: center top;
}

.stage-eyes {
  width: 42px;
  height: 14px;
  border-radius: 999px;
  background: linear-gradient(to right, rgba(15, 23, 42, 0.85), rgba(15, 23, 42, 0.75));
  opacity: 0.5;
  position: relative;
  display: flex;
  align-items: center;
  justify-content: space-between;
  padding-inline: 6px;
}

.stage-eyes::before,
.stage-eyes::after {
  content: '';
  width: 9px;
  height: 9px;
  border-radius: 999px;
  background: #e5e7eb;
}

.stage-eyes-active {
  opacity: 1;
}

.stage-mouth {
  position: absolute;
  bottom: 16px;
  width: 26px;
  height: 10px;
  border-radius: 999px;
  border: 2px solid rgba(15, 23, 42, 0.8);
  border-top-color: transparent;
}

.stage-mouth-active {
  border-width: 3px;
}

.stage-body {
  position: absolute;
  top: 88px;
  width: 76px;
  height: 70px;
  border-radius: 26px;
}

.stage-legs {
  position: absolute;
  top: 152px;
  width: 70px;
  display: flex;
  justify-content: space-between;
}

.stage-leg {
  width: 26px;
  height: 32px;
  border-radius: 999px;
}

.stage-shoes {
  position: absolute;
  top: 182px;
  width: 80px;
  display: flex;
  justify-content: space-between;
}

.stage-shoe {
  width: 30px;
  height: 10px;
  border-radius: 999px;
}

.stage-accessory {
  position: absolute;
  top: 20px;
  right: 8px;
  width: 14px;
  height: 24px;
  border-radius: 999px;
  border: 2px solid #eab308;
  box-shadow: 0 0 16px rgba(250, 204, 21, 0.6);
  animation: glowPulse 3.2s ease-in-out infinite;
}

.stage-voice {
  position: absolute;
  left: 8px;
  top: 60px;
  width: 16px;
  height: 22px;
  border-radius: 999px;
  border: 2px solid #f97316;
  box-shadow: 0 0 16px rgba(249, 115, 22, 0.6);
  animation: glowPulse 2.8s ease-in-out infinite;
}

.preview-stage-caption {
  display: flex;
  align-items: center;
  gap: 0.6rem;
}

.preview-avatar-chip {
  width: 40px;
  height: 40px;
  border-radius: 999px;
  background: radial-gradient(circle at top, #0b1120, #020617);
  border: 1px solid rgba(148, 163, 184, 0.8);
  display: flex;
  align-items: center;
  justify-content: center;
}

.preview-avatar-text {
  font-size: 1.2rem;
  font-weight: 700;
}

.preview-meta {
  display: flex;
  flex-direction: column;
  gap: 0.35rem;
  justify-content: center;
}

.preview-name {
  margin: 0;
  font-size: 1.1rem;
  font-weight: 600;
}

.preview-desc {
  margin: 0;
  font-size: 0.85rem;
  color: #9ca3af;
}

.preview-prompt {
  margin: 0;
  font-size: 0.8rem;
  color: #e5e7eb;
}

.preview-layers {
  border-radius: 1rem;
  padding: 0.8rem;
  background: radial-gradient(circle at top, rgba(15, 23, 42, 0.98), #020617);
  border: 1px solid rgba(55, 65, 81, 0.9);
  display: flex;
  flex-direction: column;
  gap: 0.4rem;
  overflow-y: auto;
}

.preview-layer-row {
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 0.6rem;
  padding: 0.45rem 0.5rem;
  border-radius: 0.75rem;
  border: 1px solid rgba(55, 65, 81, 0.9);
}

.preview-layer-label {
  min-width: 3.5rem;
}

.preview-layer-title {
  font-size: 0.82rem;
  font-weight: 500;
}

.preview-layer-value {
  flex: 1;
  display: flex;
  align-items: center;
  gap: 0.4rem;
  justify-content: flex-end;
}

.preview-layer-chip {
  width: 18px;
  height: 18px;
  border-radius: 999px;
  background: radial-gradient(circle at top, var(--accent), #020617);
  box-shadow: 0 0 0 1px rgba(15, 23, 42, 0.9);
}

.preview-layer-text {
  font-size: 0.8rem;
}

.preview-layer-empty {
  font-size: 0.8rem;
  color: #9ca3af;
}

.preview-fade-enter-active,
.preview-fade-leave-active {
  transition:
    opacity 160ms ease-out,
    transform 160ms ease-out;
}

.preview-fade-enter-from,
.preview-fade-leave-to {
  opacity: 0;
  transform: translateY(4px);
}

@keyframes avatarFloat {
  0%,
  100% {
    transform: translateY(0);
  }
  50% {
    transform: translateY(-8px);
  }
}

@keyframes hairWave {
  0%,
  100% {
    transform: translateY(0) rotate(0deg);
  }
  50% {
    transform: translateY(-2px) rotate(-2deg);
  }
}

@keyframes glowPulse {
  0%,
  100% {
    opacity: 0.7;
    transform: scale(1);
  }
  50% {
    opacity: 1;
    transform: scale(1.06);
  }
}

.preview-stats {
  display: flex;
  align-items: center;
  justify-content: center;
  gap: 1.2rem;
  margin-top: 1.2rem;
}

.stat-btn {
  display: flex;
  align-items: center;
  gap: 0.35rem;
  background: rgba(255, 255, 255, 0.06);
  border: 1px solid rgba(255, 255, 255, 0.1);
  padding: 0.35rem 0.8rem;
  border-radius: 999px;
  color: #e2e8f0;
  font-size: 0.85rem;
  cursor: pointer;
  transition: all 0.2s ease;
}

.stat-btn:hover {
  background: rgba(255, 255, 255, 0.12);
  transform: translateY(-1px);
}

.stat-btn:active {
  transform: translateY(0);
}

.stat-info {
  display: flex;
  align-items: center;
  gap: 0.35rem;
  color: #94a3b8;
  font-size: 0.85rem;
}

.stat-icon {
  font-size: 1rem;
}

@media (max-width: 768px) {
  .preview-card {
    width: 94vw;
    max-height: 90vh;
  }

  .preview-body {
    grid-template-columns: minmax(0, 1fr);
  }
}
</style>
