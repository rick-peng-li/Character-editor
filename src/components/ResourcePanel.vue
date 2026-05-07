<script setup lang="ts">
import { computed } from 'vue'
import { useLayerStore } from '../stores/layerStore'
import { characterAttributes } from '../config/characterAttributes'
import { layerCanvasJsonBuilder } from '../utils/layerCanvas'
import type { CharacterPartType } from '../types/character'

const layerStore = useLayerStore()

interface ResourceItem {
  id: string
  label: string
  attributeKey: CharacterPartType
  color: string
}

const palette = ['#38bdf8', '#a855f7', '#f97316', '#22c55e'] as const

function getColor(index: number): string {
  const safeIndex = ((index % palette.length) + palette.length) % palette.length
  return palette[safeIndex] ?? palette[0]
}

const resources = computed<ResourceItem[]>(() => {
  const items: ResourceItem[] = []
  characterAttributes.forEach((attr: any, index: number) => {
    items.push(
      {
        id: `${attr.key}-primary`,
        label: `${attr.label}·标准款`,
        attributeKey: attr.key,
        color: getColor(index),
      },
      {
        id: `${attr.key}-alt`,
        label: `${attr.label}·个性款`,
        attributeKey: attr.key,
        color: getColor(index + 1),
      },
    )
  })
  return items
})

const filteredResources = computed(() => {
  if (!layerStore.currentAttribute) {
    return resources.value
  }
  return resources.value.filter((item) => item.attributeKey === layerStore.currentAttribute)
})

function handleDragStart(event: DragEvent, resource: ResourceItem) {
  if (!event.dataTransfer) return
  const payload = layerCanvasJsonBuilder({
    elementType: resource.attributeKey,
    label: resource.label,
    color: resource.color,
  })
  event.dataTransfer.setData('application/json+layer', payload)
}
</script>

<template>
  <section class="resource-panel">
    <header class="resource-header">
      <div class="title-row">
        <h2 class="title">资源面板</h2>
        <span class="badge">拖拽到中间画布</span>
      </div>
      <p class="subtitle">
        根据当前属性过滤可用资源，拖拽卡片到中间画布区域即可生成对应图层。
      </p>
    </header>
    <div class="resource-list">
      <article
        v-for="item in filteredResources"
        :key="item.id"
        class="resource-card"
        :style="{ '--accent': item.color }"
        draggable="true"
        @dragstart="handleDragStart($event, item)"
      >
        <div class="resource-avatar">
          <span class="dot" />
        </div>
        <div class="resource-body">
          <h3 class="resource-title">{{ item.label }}</h3>
          <p class="resource-meta">{{ item.attributeKey }} · 可叠加在角色图层中使用</p>
        </div>
      </article>
      <p v-if="!filteredResources.length" class="empty">
        暂无可用资源，请先在左侧选择要编辑的角色属性。
      </p>
    </div>
  </section>
</template>

<style scoped>
.resource-panel {
  display: flex;
  flex-direction: column;
  gap: 0.75rem;
  height: 100%;
}

.resource-header {
  display: flex;
  flex-direction: column;
  gap: 0.4rem;
}

.title-row {
  display: flex;
  justify-content: space-between;
  align-items: center;
  gap: 0.5rem;
}

.title {
  font-size: 1rem;
  font-weight: 600;
  margin: 0;
}

.badge {
  font-size: 0.75rem;
  padding: 0.15rem 0.55rem;
  border-radius: 999px;
  border: 1px dashed rgba(148, 163, 184, 0.9);
  color: #e5e7eb;
}

.subtitle {
  font-size: 0.8rem;
  margin: 0;
  color: #9ca3af;
}

.resource-list {
  margin-top: 0.35rem;
  flex: 1;
  display: flex;
  flex-direction: column;
  gap: 0.55rem;
  overflow-y: auto;
  padding-right: 0.1rem;
}

.resource-card {
  display: flex;
  align-items: center;
  gap: 0.7rem;
  padding: 0.55rem 0.6rem;
  border-radius: 0.85rem;
  border: 1px solid rgba(148, 163, 184, 0.7);
  background:
    radial-gradient(circle at top left, color-mix(in srgb, var(--accent) 40%, #020617), #020617),
    linear-gradient(to right, rgba(15, 23, 42, 0.96), rgba(15, 23, 42, 0.95));
  box-shadow: 0 10px 25px rgba(15, 23, 42, 0.85);
  cursor: grab;
  transition:
    transform 140ms ease-out,
    box-shadow 140ms ease-out,
    border-color 140ms ease-out;
}

.resource-card:active {
  cursor: grabbing;
}

.resource-card:hover {
  transform: translateY(-1px);
  box-shadow: 0 18px 40px rgba(15, 23, 42, 0.95);
  border-color: color-mix(in srgb, var(--accent) 70%, #e5e7eb);
}

.resource-avatar {
  width: 28px;
  height: 28px;
  border-radius: 999px;
  background: rgba(15, 23, 42, 0.9);
  display: flex;
  align-items: center;
  justify-content: center;
}

.dot {
  width: 12px;
  height: 12px;
  border-radius: 999px;
  background: color-mix(in srgb, var(--accent) 80%, #ffffff);
}

.resource-body {
  flex: 1;
  display: flex;
  flex-direction: column;
  gap: 0.15rem;
}

.resource-title {
  margin: 0;
  font-size: 0.86rem;
  font-weight: 500;
}

.resource-meta {
  margin: 0;
  font-size: 0.78rem;
  color: #9ca3af;
}

.empty {
  margin: 0.5rem 0;
  font-size: 0.8rem;
  color: #9ca3af;
}
</style>
