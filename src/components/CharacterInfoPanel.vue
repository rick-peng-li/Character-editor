<script setup lang="ts">
import { computed } from 'vue'
import { useLayerStore } from '../stores/layerStore'

const layerStore = useLayerStore()

const character = computed(() => layerStore.character)
</script>

<template>
  <section class="info-panel" v-if="character">
    <div class="info-main">
      <div class="avatar">
        <div class="avatar-ring">
          <div class="avatar-inner">
            <span class="avatar-text">
              {{ character.name.slice(0, 1) }}
            </span>
          </div>
        </div>
      </div>
      <div class="meta">
        <div class="meta-row">
          <h1 class="name">{{ character.name }}</h1>
          <span class="badge">角色编辑模式</span>
        </div>
        <p class="desc">
          {{ character.age }} 岁 · {{ character.type }} · 可通过图层自由组合形象与动作。
        </p>
      </div>
    </div>
    <div class="info-stats">
      <button type="button" class="stat" @click="layerStore.increaseLike">
        <span class="stat-label">点赞</span>
        <span class="stat-value">{{ character.likes }}</span>
      </button>
      <div class="stat">
        <span class="stat-label">收藏</span>
        <span class="stat-value">{{ character.favorite ? '已收藏' : '未收藏' }}</span>
      </div>
      <div class="stat">
        <span class="stat-label">浏览</span>
        <span class="stat-value">{{ character.views }}</span>
      </div>
    </div>
  </section>
</template>

<style scoped>
.info-panel {
  padding: 0.9rem 0.9rem 0.4rem;
  border-bottom: 1px solid rgba(30, 64, 175, 0.6);
  background: radial-gradient(circle at top left, rgba(56, 189, 248, 0.14), transparent);
}

.info-main {
  display: flex;
  align-items: center;
  gap: 0.85rem;
}

.avatar {
  flex-shrink: 0;
}

.avatar-ring {
  width: 52px;
  height: 52px;
  border-radius: 999px;
  background: conic-gradient(
    from 140deg,
    #38bdf8,
    #6366f1,
    #ec4899,
    #22c55e,
    #38bdf8
  );
  padding: 2px;
  display: flex;
  align-items: center;
  justify-content: center;
}

.avatar-inner {
  width: 100%;
  height: 100%;
  border-radius: inherit;
  background: rgba(15, 23, 42, 0.95);
  display: flex;
  align-items: center;
  justify-content: center;
}

.avatar-text {
  font-size: 1.5rem;
  font-weight: 700;
}

.meta {
  display: flex;
  flex-direction: column;
  gap: 0.25rem;
}

.meta-row {
  display: flex;
  align-items: center;
  gap: 0.5rem;
}

.name {
  font-size: 1.1rem;
  font-weight: 600;
  margin: 0;
}

.badge {
  font-size: 0.7rem;
  padding: 0.15rem 0.5rem;
  border-radius: 999px;
  background: rgba(59, 130, 246, 0.25);
  color: #bfdbfe;
}

.desc {
  margin: 0;
  font-size: 0.8rem;
  color: #9ca3af;
}

.info-stats {
  margin-top: 0.55rem;
  display: flex;
  gap: 0.5rem;
}

.stat {
  flex: 1;
  border-radius: 0.75rem;
  border: 1px solid rgba(148, 163, 184, 0.6);
  background: radial-gradient(circle at top, rgba(15, 23, 42, 0.9), #020617);
  padding: 0.45rem 0.6rem;
  display: flex;
  align-items: center;
  justify-content: space-between;
  font-size: 0.78rem;
  color: #e5e7eb;
}

.stat-label {
  opacity: 0.85;
}

.stat-value {
  font-weight: 600;
}

.stat[type='button'] {
  cursor: pointer;
}

@media (max-width: 640px) {
  .info-main {
    align-items: flex-start;
  }
}
</style>

