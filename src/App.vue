<script setup lang="ts">
import { computed, ref } from 'vue'
import AttributePanel from './components/AttributePanel.vue'
import LayerCanvas from './components/LayerCanvas.vue'
import CharacterInfoPanel from './components/CharacterInfoPanel.vue'
import ResourcePanel from './components/ResourcePanel.vue'
import ToastContainer from './components/ToastContainer.vue'
import CharacterPreviewModal from './components/CharacterPreviewModal.vue'
import type { CharacterPartType } from './types/character'
import { useLayerStore } from './stores/layerStore'
import { useToastStore } from './stores/toastStore'

const layerStore = useLayerStore()
const toastStore = useToastStore()

const previewVisible = ref(false)

const requiredParts: CharacterPartType[] = ['发型', '脸部', '五官', '表情', '衣服', '身材', '鞋子']

const isPreviewReady = computed(() => {
  const parts = layerStore.partsByType
  return requiredParts.every((key) => parts[key])
})

const missingParts = computed(() => {
  const parts = layerStore.partsByType
  return requiredParts.filter((key) => !parts[key])
})

function handleReset() {
  layerStore.resetCharacterConfig()
  toastStore.show('已重置当前角色配置', 'info')
}

function handlePreview() {
  if (!isPreviewReady.value) {
    const names = missingParts.value.join('、')
    toastStore.show(`预览前请先完成以下部位配置：${names}`, 'error')
    return
  }
  previewVisible.value = true
}

function handleClosePreview() {
  previewVisible.value = false
}
</script>

<template>
  <div class="app-shell">
    <header class="app-header">
      <div class="header-main">
        <div class="header-text">
          <div class="header-title">AI 角色编辑器</div>
          <div class="header-subtitle">通过图层组合，快速搭建个性化虚拟角色</div>
        </div>
        <div class="header-actions">
          <button type="button" class="reset-button" @click="handleReset">
            重置配置
          </button>
          <button type="button" class="preview-button" @click="handlePreview">
            预览角色
          </button>
        </div>
      </div>
    </header>
    <main class="app-main">
      <section class="panel panel-left">
        <CharacterInfoPanel />
        <AttributePanel />
      </section>
      <section class="panel panel-center">
        <LayerCanvas />
      </section>
      <section class="panel panel-right">
        <ResourcePanel />
      </section>
    </main>
    <ToastContainer />
    <CharacterPreviewModal :visible="previewVisible" @close="handleClosePreview" />
  </div>
</template>

<style scoped>
.app-shell {
  min-height: 100vh;
  display: flex;
  flex-direction: column;
  background: radial-gradient(circle at top, #1f2937 0, #020617 55%);
  color: #f9fafb;
}

.app-header {
  padding: 1.25rem 1.5rem;
  display: flex;
  flex-direction: column;
  gap: 0.25rem;
  border-bottom: 1px solid rgba(148, 163, 184, 0.3);
  backdrop-filter: blur(12px);
}

.header-main {
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 0.75rem;
}

.header-text {
  display: flex;
  flex-direction: column;
  gap: 0.25rem;
}

.header-actions {
  display: flex;
  align-items: center;
  gap: 0.5rem;
}

.header-title {
  font-size: 1.4rem;
  font-weight: 700;
  letter-spacing: 0.04em;
}

.header-subtitle {
  font-size: 0.9rem;
  color: #9ca3af;
}

.reset-button {
  border-radius: 999px;
  border: 1px solid rgba(148, 163, 184, 0.8);
  padding: 0.38rem 0.9rem;
  background: rgba(15, 23, 42, 0.96);
  color: #e5e7eb;
  font-size: 0.82rem;
  cursor: pointer;
}

.preview-button {
  border-radius: 999px;
  border: 1px solid rgba(96, 165, 250, 0.9);
  padding: 0.45rem 1.1rem;
  background: radial-gradient(circle at top left, rgba(59, 130, 246, 0.7), #020617);
  color: #eff6ff;
  font-size: 0.86rem;
  font-weight: 500;
  cursor: pointer;
  box-shadow: 0 12px 28px rgba(15, 23, 42, 0.9);
}

.app-main {
  flex: 1;
  display: grid;
  grid-template-columns: minmax(260px, 320px) minmax(0, 1.6fr) minmax(260px, 320px);
  gap: 1rem;
  padding: 1rem 1.5rem 1.5rem;
  box-sizing: border-box;
}

.panel {
  border-radius: 1rem;
  background: rgba(15, 23, 42, 0.9);
  border: 1px solid rgba(148, 163, 184, 0.35);
  box-shadow:
    0 18px 45px rgba(15, 23, 42, 0.8),
    0 0 0 1px rgba(15, 23, 42, 0.9);
  overflow: hidden;
  display: flex;
  flex-direction: column;
}

.panel-left {
  gap: 0.75rem;
}

.panel-center {
  padding: 0.75rem;
}

.panel-right {
  padding: 0.75rem;
}

@media (max-width: 960px) {
  .app-main {
    grid-template-columns: 1fr;
    grid-template-rows: auto auto auto;
  }

  .panel {
    min-height: 0;
  }

  .panel-center {
    order: -1;
  }
}

@media (max-width: 640px) {
  .app-header {
    padding-inline: 1rem;
  }

  .header-main {
    align-items: flex-start;
  }

  .app-main {
    padding-inline: 1rem;
  }

  .header-title {
    font-size: 1.2rem;
  }
}
</style>
