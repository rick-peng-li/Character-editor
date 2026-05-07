<script setup lang="ts">
import { computed } from 'vue'
import { useLayerStore } from '../stores/layerStore'
import { layerCanvasParse } from '../utils/layerCanvas'

const layerStore = useLayerStore()

const layers = computed(() => layerStore.partsByType)

function handleDrop(event: DragEvent) {
  const payload = event.dataTransfer?.getData('application/json+layer')
  if (!payload) return
  const element = layerCanvasParse(payload)
  layerStore.applyCanvasElement(element)
}
</script>

<template>
  <section class="canvas-shell">
    <header class="canvas-header">
      <div class="title-wrap">
        <h2 class="title">图层画布</h2>
        <span class="mode">当前模式：角色编辑</span>
      </div>
      <p class="subtitle">
        从右侧拖拽资源卡片到画布，图层会自动按照部位分类和覆盖。
      </p>
    </header>
    <div class="canvas-body">
      <div class="canvas-main">
        <div class="canvas-stage" @drop.prevent="handleDrop" @dragover.prevent>
          <div class="canvas-grid">
            <div
              v-for="(layer, key) in layers"
              :key="key"
              class="grid-cell"
              :class="{ active: layer }"
            >
              <div class="cell-label">
                <span class="cell-title">{{ key }}</span>
                <span v-if="layer" class="cell-sub">{{ layer.label }}</span>
                <span v-else class="cell-sub empty">未添加图层</span>
              </div>
              <div v-if="layer" class="cell-chip" :style="{ '--accent': layer.color }" />
            </div>
          </div>
        </div>
      </div>
    </div>
  </section>
</template>

<style scoped>
.canvas-shell {
  display: flex;
  flex-direction: column;
  gap: 0.75rem;
  height: 100%;
}

.canvas-header {
  display: flex;
  flex-direction: column;
  gap: 0.4rem;
}

.title-wrap {
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 0.5rem;
}

.title {
  font-size: 1rem;
  font-weight: 600;
  margin: 0;
}

.mode {
  font-size: 0.78rem;
  padding: 0.15rem 0.55rem;
  border-radius: 999px;
  background: rgba(15, 23, 42, 0.96);
  border: 1px solid rgba(96, 165, 250, 0.7);
  color: #bfdbfe;
}

.subtitle {
  margin: 0;
  font-size: 0.8rem;
  color: #9ca3af;
}

.canvas-body {
  flex: 1;
  display: flex;
}

.canvas-main {
  flex: 1;
  border-radius: 0.9rem;
  background: radial-gradient(circle at top, #0b1120, #020617);
  border: 1px dashed rgba(55, 65, 81, 0.9);
  padding: 0.8rem;
}

.canvas-stage {
  width: 100%;
  height: 100%;
  border-radius: 0.75rem;
  background-image: linear-gradient(
      rgba(15, 23, 42, 0.9),
      rgba(15, 23, 42, 0.9)
    ),
    radial-gradient(circle at top left, rgba(59, 130, 246, 0.42), transparent),
    radial-gradient(circle at bottom right, rgba(236, 72, 153, 0.4), transparent);
  background-blend-mode: overlay;
  padding: 0.75rem;
  box-sizing: border-box;
}

.canvas-grid {
  display: grid;
  grid-template-columns: repeat(2, minmax(0, 1fr));
  gap: 0.55rem;
  height: 100%;
}

.grid-cell {
  border-radius: 0.8rem;
  border: 1px dashed rgba(75, 85, 99, 0.9);
  padding: 0.55rem 0.6rem;
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 0.5rem;
  background: rgba(15, 23, 42, 0.9);
}

.grid-cell.active {
  border-style: solid;
  border-color: rgba(59, 130, 246, 0.85);
  box-shadow: 0 0 0 1px rgba(56, 189, 248, 0.3);
}

.cell-label {
  display: flex;
  flex-direction: column;
  gap: 0.15rem;
}

.cell-title {
  font-size: 0.85rem;
  font-weight: 500;
}

.cell-sub {
  font-size: 0.76rem;
  color: #9ca3af;
}

.cell-sub.empty {
  opacity: 0.7;
}

.cell-chip {
  width: 22px;
  height: 22px;
  border-radius: 999px;
  background: radial-gradient(circle at top, var(--accent), #020617);
  box-shadow: 0 0 0 1px rgba(15, 23, 42, 0.9), 0 0 18px color-mix(in srgb, var(--accent) 75%, #020617);
}

@media (max-width: 640px) {
  .canvas-grid {
    grid-template-columns: 1fr;
  }
}
</style>
