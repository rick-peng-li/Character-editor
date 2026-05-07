<script setup lang="ts">
import { computed } from 'vue'
import { useLayerStore } from '../stores/layerStore'
import { characterAttributes } from '../config/characterAttributes'
import type { CharacterPartType } from '../types/character'

const layerStore = useLayerStore()

const currentAttributeKey = computed(() => layerStore.currentAttribute)

const currentAttribute = computed(() =>
  characterAttributes.find((item: any) => item.key === currentAttributeKey.value) ?? null,
)

function handleSelectAttribute(key: CharacterPartType) {
  layerStore.setEditMode('character')
  layerStore.setCurrentAttribute(key)
}
</script>

<template>
  <section class="attribute-panel">
    <header class="attribute-header">
      <div class="title-row">
        <h2 class="title">角色属性编辑器</h2>
        <span v-if="currentAttribute" class="tag">{{ currentAttribute.category }}</span>
      </div>
      <p class="subtitle">
        选择一个属性进入编辑模式，右侧资源面板会根据属性展示可拖拽组件。
      </p>
    </header>
    <div class="attribute-grid">
      <button
        v-for="item in characterAttributes"
        :key="item.key"
        type="button"
        class="attribute-chip"
        :class="{ active: item.key === currentAttributeKey }"
        @click="handleSelectAttribute(item.key)"
      >
        <span class="chip-label">{{ item.label }}</span>
      </button>
    </div>
    <footer class="attribute-footer" v-if="currentAttribute">
      <div class="footer-title">AI 提示词参考</div>
      <p class="footer-text">{{ currentAttribute.prompt }}</p>
    </footer>
  </section>
</template>

<style scoped>
.attribute-panel {
  padding: 0.9rem 0.9rem 0.9rem;
  display: flex;
  flex-direction: column;
  gap: 0.75rem;
}

.attribute-header {
  display: flex;
  flex-direction: column;
  gap: 0.4rem;
}

.title-row {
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

.tag {
  font-size: 0.75rem;
  padding: 0.15rem 0.55rem;
  border-radius: 999px;
  background: rgba(56, 189, 248, 0.16);
  color: #38bdf8;
  border: 1px solid rgba(56, 189, 248, 0.4);
}

.subtitle {
  margin: 0;
  font-size: 0.8rem;
  color: #9ca3af;
}

.attribute-grid {
  display: grid;
  grid-template-columns: repeat(2, minmax(0, 1fr));
  gap: 0.5rem;
}

.attribute-chip {
  border-radius: 999px;
  border: 1px solid rgba(148, 163, 184, 0.5);
  padding: 0.5rem 0.8rem;
  font-size: 0.85rem;
  font-weight: 500;
  background: radial-gradient(circle at top left, rgba(148, 163, 184, 0.26), #020617);
  color: #e5e7eb;
  cursor: pointer;
  display: flex;
  align-items: center;
  justify-content: center;
  transition:
    background 160ms ease-out,
    border-color 160ms ease-out,
    transform 120ms ease-out,
    box-shadow 120ms ease-out;
}

.attribute-chip:hover {
  border-color: rgba(96, 165, 250, 0.9);
  box-shadow: 0 0 0 1px rgba(37, 99, 235, 0.6);
  transform: translateY(-1px);
}

.attribute-chip.active {
  background: radial-gradient(circle at top left, rgba(59, 130, 246, 0.7), #020617);
  border-color: rgba(59, 130, 246, 0.9);
  color: #f9fafb;
}

.chip-label {
  white-space: nowrap;
}

.attribute-footer {
  margin-top: 0.5rem;
  padding: 0.6rem 0.7rem;
  border-radius: 0.75rem;
  background: rgba(15, 23, 42, 0.9);
  border: 1px dashed rgba(148, 163, 184, 0.7);
}

.footer-title {
  font-size: 0.8rem;
  font-weight: 600;
  color: #e5e7eb;
  margin-bottom: 0.2rem;
}

.footer-text {
  font-size: 0.78rem;
  color: #9ca3af;
  margin: 0;
  line-height: 1.5;
}

@media (max-width: 640px) {
  .attribute-grid {
    grid-template-columns: repeat(3, minmax(0, 1fr));
  }
}
</style>

