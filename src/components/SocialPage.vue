<template>
  <div class="flex flex-col items-center px-6 pt-12 pb-24 min-h-screen">
    <div class="flex flex-col items-center mb-8 animate-fade-in">
      <VirtualAvatar />
      <h2 class="mt-6 text-center px-4 animate-slide-up">您好！今天想和谁聊聊呢？</h2>
    </div>

    <div class="w-full max-w-md space-y-4">
      <button
        v-for="(card, index) in cards"
        :key="card.title"
        type="button"
        class="w-full bg-white/80 backdrop-blur-sm rounded-3xl p-6 shadow-[0_3px_15px_rgba(0,0,0,0.08)] transition-all duration-300 text-left hover:shadow-[0_8px_25px_rgba(0,0,0,0.12)] hover:-translate-y-0.5"
        :style="{ transitionDelay: `${0.2 + index * 0.1}s` }"
      >
        <div class="flex items-center gap-4">
          <div class="w-14 h-14 rounded-2xl bg-gradient-to-br flex items-center justify-center shadow-md" :class="card.color">
            <component :is="card.icon" class="w-7 h-7 text-white" :stroke-width="2" />
          </div>
          <div class="flex-1">
            <h3 class="mb-1">{{ card.title }}</h3>
            <p class="text-muted-foreground">{{ card.description }}</p>
          </div>
        </div>
      </button>
    </div>

    <div class="mt-12 text-center text-muted-foreground animate-fade-in-slow">
      <p>💚 让生活更有温度</p>
    </div>
  </div>
</template>

<script setup lang="ts">
import { MessageCircle, Users, Home } from 'lucide-vue-next';
import VirtualAvatar from './VirtualAvatar.vue';

const cards = [
  {
    icon: MessageCircle,
    title: '聊天',
    description: '与AI助手或好友畅聊',
    color: 'from-[#A3B18A] to-[#7E8C77]',
  },
  {
    icon: Users,
    title: '小组活动',
    description: '发现附近的兴趣小组',
    color: 'from-[#DDB892] to-[#C9A87C]',
  },
  {
    icon: Home,
    title: '社区广场',
    description: '查看最新动态与互动',
    color: 'from-[#7E8C77] to-[#588157]',
  },
] as const;
</script>

<style scoped>
.animate-fade-in {
  animation: fade-in 0.3s ease-out;
}

.animate-slide-up {
  animation: slide-up 0.3s ease-out 0.1s both;
}

.animate-fade-in-slow {
  animation: fade-in 0.4s ease-out 0.6s both;
}

@keyframes fade-in {
  from {
    opacity: 0;
  }
  to {
    opacity: 1;
  }
}

@keyframes slide-up {
  from {
    opacity: 0;
    transform: translateY(10px);
  }
  to {
    opacity: 1;
    transform: translateY(0);
  }
}
</style>
