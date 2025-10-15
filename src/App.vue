<template>
  <div class="min-h-screen bg-gradient-to-b from-[#FAF9F6] to-[#F1EEE9] flex items-center justify-center p-4">
    <div class="relative w-full max-w-[390px] h-[844px] bg-white rounded-[3rem] shadow-2xl overflow-hidden border-8 border-gray-800">
      <div class="absolute top-0 left-1/2 -translate-x-1/2 w-40 h-7 bg-gray-800 rounded-b-3xl z-50" />

      <div class="relative h-full bg-gradient-to-b from-[#FAF9F6] to-[#F1EEE9] overflow-y-auto">
        <transition name="fade-slide" mode="out-in">
          <component :is="currentComponent" :key="activeTab" />
        </transition>
      </div>

      <BottomNavigation :active-tab="activeTab" @change="handleTabChange" />
    </div>
  </div>
</template>

<script setup lang="ts">
import { computed, ref } from 'vue';
import BottomNavigation from './components/BottomNavigation.vue';
import SocialPage from './components/SocialPage.vue';
import TaskPage from './components/TaskPage.vue';
import HealthPage from './components/HealthPage.vue';
import StatusPage from './components/StatusPage.vue';

const activeTab = ref<'social' | 'tasks' | 'health' | 'status'>('social');

const pages = {
  social: SocialPage,
  tasks: TaskPage,
  health: HealthPage,
  status: StatusPage,
} as const;

const currentComponent = computed(() => pages[activeTab.value]);

function handleTabChange(tab: keyof typeof pages) {
  activeTab.value = tab;
}
</script>

<style scoped>
.fade-slide-enter-active,
.fade-slide-leave-active {
  transition: opacity 0.3s ease, transform 0.3s ease;
}

.fade-slide-enter-from,
.fade-slide-leave-to {
  opacity: 0;
  transform: translateY(20px);
}

.fade-slide-leave-from,
.fade-slide-enter-to {
  opacity: 1;
  transform: translateY(0);
}
</style>
