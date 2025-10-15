<template>
  <div class="flex flex-col px-6 pt-12 pb-24 min-h-screen">
    <div class="flex items-center justify-center mb-8 animate-bounce-slow">
      <div class="relative">
        <div class="text-6xl">💊</div>
        <div class="absolute -top-2 -right-2 w-4 h-4 bg-[#DDB892] rounded-full animate-pulse" />
      </div>
    </div>

    <h2 class="text-center mb-8">健康管理</h2>

    <section class="mb-8">
      <div class="flex items-center gap-2 mb-4">
        <Pill class="w-5 h-5 text-[#A3B18A]" :stroke-width="2" />
        <h3>保健品提醒</h3>
      </div>

      <div class="bg-gradient-to-br from-[#A3B18A]/10 to-[#7E8C77]/5 rounded-3xl p-5 space-y-3 shadow-[0_3px_15px_rgba(0,0,0,0.08)]">
        <div
          v-for="(supplement, index) in supplements"
          :key="supplement.id"
          class="bg-white/80 backdrop-blur-sm rounded-2xl p-4 shadow-sm animate-fade-card"
          :style="{ animationDelay: `${index * 0.05}s` }"
        >
          <div class="flex items-center gap-4">
            <div class="w-12 h-12 rounded-xl bg-gradient-to-br from-[#A3B18A]/20 to-[#7E8C77]/10 flex items-center justify-center">
              <span class="text-2xl">{{ supplement.icon }}</span>
            </div>
            <div class="flex-1">
              <h4 :class="supplement.taken ? 'opacity-60' : ''">{{ supplement.name }}</h4>
              <p class="text-muted-foreground">{{ supplement.description }}</p>
            </div>
            <button
              type="button"
              class="flex-shrink-0 w-10 h-10 rounded-xl flex items-center justify-center transition-all"
              :class="supplement.taken ? 'bg-[#A3B18A] shadow-md text-white' : 'bg-gray-200 hover:bg-gray-300'"
              @click="toggleSupplement(supplement.id)"
            >
              <Check v-if="supplement.taken" class="w-5 h-5" :stroke-width="2.5" />
            </button>
          </div>
        </div>
      </div>
    </section>

    <section>
      <div class="flex items-center gap-2 mb-4">
        <Syringe class="w-5 h-5 text-[#DDB892]" :stroke-width="2" />
        <h3>疫苗提醒</h3>
      </div>

      <div class="bg-gradient-to-br from-[#DDB892]/10 to-[#C9A87C]/5 rounded-3xl p-5 space-y-3 shadow-[0_3px_15px_rgba(0,0,0,0.08)]">
        <div
          v-for="(vaccine, index) in vaccines"
          :key="vaccine.id"
          class="bg-white/80 backdrop-blur-sm rounded-2xl p-4 shadow-sm animate-fade-card"
          :style="{ animationDelay: `${0.2 + index * 0.05}s` }"
        >
          <div class="flex items-start gap-4">
            <div class="w-12 h-12 rounded-xl bg-gradient-to-br from-[#DDB892]/20 to-[#C9A87C]/10 flex items-center justify-center flex-shrink-0">
              <Syringe class="w-6 h-6 text-[#DDB892]" :stroke-width="2" />
            </div>
            <div class="flex-1">
              <div class="flex items-center gap-2 mb-1">
                <h4 :class="vaccine.completed ? 'opacity-60' : ''">{{ vaccine.name }}</h4>
                <Bell v-if="!vaccine.completed" class="w-4 h-4 text-[#DDB892]" :stroke-width="2" />
              </div>
              <p class="text-muted-foreground mb-2">{{ vaccine.description }}</p>
              <p class="text-[#DDB892]">截止时间：{{ vaccine.dueDate }}</p>
            </div>
          </div>
          <div class="flex gap-2 mt-3">
            <button
              type="button"
              class="flex-1 py-2 rounded-xl transition-all"
              :class="vaccine.completed ? 'bg-[#A3B18A] text-white shadow-md' : 'bg-[#DDB892] text-white hover:bg-[#C9A87C] shadow-md hover:shadow-lg'"
              @click="toggleVaccine(vaccine.id)"
            >
              {{ vaccine.completed ? '已完成 ✓' : '预约接种' }}
            </button>
            <button
              v-if="!vaccine.completed"
              type="button"
              class="px-4 py-2 rounded-xl bg-gray-100 text-muted-foreground hover:bg-gray-200 transition-all"
            >
              忽略
            </button>
          </div>
        </div>
      </div>
    </section>

    <div class="mt-8 text-center text-muted-foreground animate-fade-in">
      <p>💚 关注健康，享受生活</p>
    </div>
  </div>
</template>

<script setup lang="ts">
import { ref } from 'vue';
import { Pill, Syringe, Check, Bell } from 'lucide-vue-next';

type Supplement = {
  id: string;
  name: string;
  description: string;
  icon: string;
  taken: boolean;
};

type Vaccine = {
  id: string;
  name: string;
  description: string;
  dueDate: string;
  completed: boolean;
};

const supplements = ref<Supplement[]>([
  { id: '1', name: '钙片', description: '每日补钙，强健骨骼', icon: '💊', taken: true },
  { id: '2', name: '维生素D', description: '促进钙吸收', icon: '☀️', taken: false },
  { id: '3', name: '鱼油', description: '心脑血管保健', icon: '🐟', taken: false },
  { id: '4', name: '叶黄素', description: '保护视力健康', icon: '👁️', taken: true },
]);

const vaccines = ref<Vaccine[]>([
  { id: '1', name: '流感疫苗', description: '本月流感疫苗未完成', dueDate: '10月31日前', completed: false },
  { id: '2', name: '肺炎疫苗', description: '建议每年接种一次', dueDate: '11月15日前', completed: false },
]);

function toggleSupplement(id: string) {
  supplements.value = supplements.value.map((supplement) =>
    supplement.id === id ? { ...supplement, taken: !supplement.taken } : supplement,
  );
}

function toggleVaccine(id: string) {
  vaccines.value = vaccines.value.map((vaccine) =>
    vaccine.id === id ? { ...vaccine, completed: !vaccine.completed } : vaccine,
  );
}
</script>

<style scoped>
.animate-bounce-slow {
  animation: float 2s ease-in-out infinite;
}

.animate-fade-in {
  animation: fade-in 0.3s ease-out 0.4s both;
}

.animate-fade-card {
  animation: fade-card 0.3s ease-out both;
}

@keyframes float {
  0%,
  100% {
    transform: translateY(0);
    opacity: 1;
  }
  50% {
    transform: translateY(-10px);
  }
}

@keyframes fade-in {
  from {
    opacity: 0;
  }
  to {
    opacity: 1;
  }
}

@keyframes fade-card {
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
