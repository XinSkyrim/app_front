<template>
  <div class="fixed bottom-0 left-0 right-0 bg-white/80 backdrop-blur-xl border-t border-gray-200/50 shadow-[0_-3px_15px_rgba(0,0,0,0.08)]">
    <div class="flex items-center justify-around h-20 max-w-md mx-auto px-6">
      <button
        v-for="tab in tabs"
        :key="tab.id"
        type="button"
        class="relative flex flex-col items-center justify-center gap-1 flex-1 py-2 transition-all"
        @click="$emit('change', tab.id)"
      >
        <div class="relative">
          <div
            class="w-12 h-12 rounded-2xl flex items-center justify-center transition-all"
            :class="tab.id === activeTab ? 'bg-gradient-to-br from-[#A3B18A] to-[#7E8C77] shadow-lg' : 'bg-transparent'"
          >
            <component
              :is="tab.icon"
              class="w-6 h-6 transition-colors"
              :class="tab.id === activeTab ? 'text-white' : 'text-gray-400'"
              :stroke-width="2"
            />
          </div>
          <div
            v-if="tab.id === activeTab"
            class="absolute -bottom-1 left-1/2 -translate-x-1/2 w-1 h-1 bg-[#A3B18A] rounded-full"
          />
        </div>
        <span
          class="transition-colors"
          :class="tab.id === activeTab ? 'text-[#A3B18A]' : 'text-gray-400'"
          style="font-size: 0.75rem"
        >
          {{ tab.label }}
        </span>
      </button>
    </div>
  </div>
</template>

<script setup lang="ts">
import { computed } from 'vue';
import { MessageCircle, CheckSquare, Heart, TrendingUp } from 'lucide-vue-next';

type TabId = 'social' | 'tasks' | 'health' | 'status';

const props = defineProps<{ activeTab: TabId }>();

defineEmits<{ change: [tab: TabId] }>();

const tabs = [
  { id: 'social' as const, label: '社交', icon: MessageCircle },
  { id: 'tasks' as const, label: '任务', icon: CheckSquare },
  { id: 'health' as const, label: '健康', icon: Heart },
  { id: 'status' as const, label: '状态', icon: TrendingUp },
];

const activeTab = computed(() => props.activeTab);
</script>
