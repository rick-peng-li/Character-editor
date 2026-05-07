<script setup lang="ts">
import { computed } from 'vue'
import { useToastStore } from '../stores/toastStore'

const toastStore = useToastStore()

const visible = computed(() => toastStore.visible)
const message = computed(() => toastStore.message)
const type = computed(() => toastStore.type)
</script>

<template>
  <transition name="toast-fade">
    <div v-if="visible" class="toast-root">
      <div class="toast" :class="`toast-${type}`">
        <span class="toast-message">{{ message }}</span>
      </div>
    </div>
  </transition>
</template>

<style scoped>
.toast-root {
  position: fixed;
  left: 0;
  right: 0;
  top: 1.25rem;
  display: flex;
  justify-content: center;
  pointer-events: none;
  z-index: 50;
}

.toast {
  pointer-events: auto;
  max-width: min(420px, 92vw);
  border-radius: 999px;
  padding: 0.6rem 1.3rem;
  display: inline-flex;
  align-items: center;
  justify-content: center;
  font-size: 0.86rem;
  font-weight: 500;
  box-shadow:
    0 18px 40px rgba(15, 23, 42, 0.95),
    0 0 0 1px rgba(15, 23, 42, 0.8);
  background: rgba(15, 23, 42, 0.98);
  border: 1px solid rgba(148, 163, 184, 0.65);
  color: #e5e7eb;
}

.toast-error {
  border-color: rgba(248, 113, 113, 0.9);
  background: radial-gradient(circle at top, rgba(248, 113, 113, 0.2), #020617);
}

.toast-success {
  border-color: rgba(74, 222, 128, 0.9);
  background: radial-gradient(circle at top, rgba(74, 222, 128, 0.24), #020617);
}

.toast-info {
  border-color: rgba(96, 165, 250, 0.9);
  background: radial-gradient(circle at top, rgba(96, 165, 250, 0.24), #020617);
}

.toast-message {
  white-space: pre-line;
}

.toast-fade-enter-active,
.toast-fade-leave-active {
  transition:
    opacity 160ms ease-out,
    transform 160ms ease-out;
}

.toast-fade-enter-from,
.toast-fade-leave-to {
  opacity: 0;
  transform: translateY(8px);
}
</style>
