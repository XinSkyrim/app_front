<template>
  <div class="flex flex-col px-6 pt-12 pb-24 min-h-screen">
    <h2 class="mb-8">健康趋势</h2>

    <div class="bg-gradient-to-br from-[#A3B18A] to-[#7E8C77] rounded-3xl p-6 mb-6 text-white shadow-[0_3px_15px_rgba(0,0,0,0.08)] animate-pop-in">
      <div class="flex items-center justify-between mb-2">
        <h3 class="text-white/90">本周健康分数</h3>
        <TrendingUp class="w-6 h-6 text-white/80" :stroke-width="2" />
      </div>
      <div class="flex items-baseline gap-2 animate-slide-up">
        <span class="text-white" style="font-size: 3.5rem; line-height: 1; font-weight: 600">{{ currentScore }}</span>
        <span class="text-white/80 text-xl">/ 100</span>
      </div>
      <p class="text-white/70 mt-2">比上周提升 8 分 🎉</p>
    </div>

    <div class="bg-white/80 backdrop-blur-sm rounded-3xl p-6 mb-6 shadow-[0_3px_15px_rgba(0,0,0,0.08)] animate-slide-up" style="animation-delay: 0.1s">
      <h4 class="mb-4">过去7天趋势</h4>
      <div class="w-full h-52">
        <svg viewBox="0 0 100 100" preserveAspectRatio="none" class="w-full h-full">
          <defs>
            <linearGradient id="lineGradient" x1="0%" y1="0%" x2="100%" y2="0%">
              <stop offset="0%" stop-color="#A3B18A" />
              <stop offset="100%" stop-color="#7E8C77" />
            </linearGradient>
            <linearGradient id="fillGradient" x1="0%" y1="0%" x2="0%" y2="100%">
              <stop offset="0%" stop-color="rgba(163, 177, 138, 0.35)" />
              <stop offset="100%" stop-color="rgba(163, 177, 138, 0)" />
            </linearGradient>
          </defs>
          <polyline
            :points="areaPoints"
            fill="url(#fillGradient)"
            stroke="none"
          />
          <polyline
            :points="linePoints"
            fill="none"
            stroke="url(#lineGradient)"
            stroke-width="3"
            stroke-linecap="round"
            stroke-linejoin="round"
          />
          <g v-for="(point, index) in pointPositions" :key="point.day">
            <circle :cx="point.x" :cy="point.y" r="1.8" fill="#fff" stroke="#A3B18A" stroke-width="0.6">
              <title>{{ point.day }}：{{ point.score }}分</title>
            </circle>
            <text :x="point.x" y="96" text-anchor="middle" fill="#7E8C77" font-size="4">{{ point.day }}</text>
          </g>
          <g>
            <line x1="0" y1="80" x2="100" y2="80" stroke="#E5E7EB" stroke-width="0.4" stroke-dasharray="2" />
            <line x1="0" y1="40" x2="100" y2="40" stroke="#E5E7EB" stroke-width="0.4" stroke-dasharray="2" />
          </g>
        </svg>
      </div>
    </div>

    <div>
      <h4 class="mb-4">关键指标</h4>
      <div class="grid grid-cols-2 gap-3">
        <div
          v-for="(indicator, index) in indicators"
          :key="indicator.title"
          class="bg-white/80 backdrop-blur-sm rounded-2xl p-4 shadow-[0_3px_15px_rgba(0,0,0,0.08)] animate-pop-in"
          :style="{ animationDelay: `${0.2 + index * 0.05}s` }"
        >
          <div class="flex items-center gap-2 mb-3">
            <div class="w-10 h-10 rounded-xl flex items-center justify-center" :style="{ backgroundColor: `${indicator.color}20` }">
              <span class="text-xl">{{ indicator.emoji }}</span>
            </div>
          </div>
          <h4 class="mb-1">{{ indicator.title }}</h4>
          <p class="text-muted-foreground mb-3 text-sm">{{ indicator.description }}</p>
          <div class="h-2 bg-gray-200 rounded-full overflow-hidden">
            <div
              class="h-full rounded-full"
              :style="{ width: `${indicator.progress}%`, backgroundColor: indicator.color, transition: 'width 0.8s ease-out' }"
            />
          </div>
        </div>
      </div>
    </div>

    <div class="mt-8 text-center text-muted-foreground animate-fade-in">
      <p>💪 继续保持，您做得真棒！</p>
    </div>
  </div>
</template>

<script setup lang="ts">
import { computed } from 'vue';
import { TrendingUp, Moon, Apple, Activity, MessageCircle } from 'lucide-vue-next';

const weeklyData = [
  { day: '周一', score: 72 },
  { day: '周二', score: 78 },
  { day: '周三', score: 75 },
  { day: '周四', score: 82 },
  { day: '周五', score: 85 },
  { day: '周六', score: 88 },
  { day: '周日', score: 90 },
] as const;

const indicators = [
  { icon: Moon, title: '睡眠充足', description: '昨晚睡眠 8小时', progress: 100, color: '#A3B18A', emoji: '🌙' },
  { icon: Apple, title: '饮食健康', description: '今日饮水已达标', progress: 85, color: '#DDB892', emoji: '🍎' },
  { icon: Activity, title: '运动活力', description: '完成今日步数目标', progress: 92, color: '#7E8C77', emoji: '🏃‍♂️' },
  { icon: MessageCircle, title: '社交互动', description: '今日互动 5次', progress: 75, color: '#588157', emoji: '💬' },
] as const;

const currentScore = weeklyData[weeklyData.length - 1].score;

const minScore = 60;
const maxScore = 100;

const pointPositions = computed(() => {
  const step = weeklyData.length > 1 ? 100 / (weeklyData.length - 1) : 0;
  return weeklyData.map((entry, index) => {
    const x = index * step;
    const y = ((maxScore - entry.score) / (maxScore - minScore)) * 80 + 10;
    return { ...entry, x, y };
  });
});

const linePoints = computed(() => pointPositions.value.map((point) => `${point.x},${point.y}`).join(' '));

const areaPoints = computed(() => {
  const points = pointPositions.value;
  if (!points.length) return '';
  const start = `0,100`;
  const lines = points.map((point) => `${point.x},${point.y}`).join(' ');
  const end = `100,100`;
  return `${start} ${lines} ${end}`;
});
</script>

<style scoped>
.animate-pop-in {
  animation: pop-in 0.3s ease-out both;
}

.animate-slide-up {
  animation: slide-up 0.4s ease-out 0.2s both;
}

.animate-fade-in {
  animation: fade-in 0.3s ease-out 0.6s both;
}

@keyframes pop-in {
  from {
    opacity: 0;
    transform: scale(0.9);
  }
  to {
    opacity: 1;
    transform: scale(1);
  }
}

@keyframes slide-up {
  from {
    opacity: 0;
    transform: translateY(20px);
  }
  to {
    opacity: 1;
    transform: translateY(0);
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
</style>
