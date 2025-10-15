<template>
  <div v-if="showLeaderboard" class="flex flex-col px-6 pt-12 pb-24 min-h-screen">
    <div class="flex items-center justify-between mb-6">
      <button type="button" class="text-muted-foreground" @click="showLeaderboard = false">← 返回</button>
      <h2>🏆 排行榜</h2>
      <div class="w-16" />
    </div>

    <div class="bg-gradient-to-r from-[#A3B18A] to-[#7E8C77] rounded-3xl p-6 mb-6 text-white shadow-[0_3px_15px_rgba(0,0,0,0.08)] animate-pop-in">
      <p class="text-white/80 mb-2">我的排名</p>
      <div class="flex items-center justify-between">
        <div class="flex items-center gap-2">
          <span>第 5 名</span>
        </div>
        <div class="text-right">
          <span>72 分</span>
        </div>
      </div>
    </div>

    <div class="space-y-3">
      <div
        v-for="(user, index) in leaderboardData"
        :key="user.rank"
        class="rounded-2xl p-4 shadow-[0_3px_15px_rgba(0,0,0,0.08)] backdrop-blur-sm animate-fade-card"
        :class="user.highlight ? 'bg-[#A3B18A]/10 border-2 border-[#A3B18A]' : 'bg-white/80'"
        :style="{ animationDelay: `${index * 0.05}s` }"
      >
        <div class="flex items-center gap-4">
          <div class="w-10 text-center">
            <span v-if="user.badge">{{ user.badge }}</span>
            <span v-else class="text-muted-foreground">#{{ user.rank }}</span>
          </div>
          <div class="flex-1">
            <h4 :class="user.highlight ? 'text-[#A3B18A]' : ''">{{ user.name }}</h4>
          </div>
          <div class="flex items-center gap-2">
            <div class="w-24 h-2 bg-gray-200 rounded-full overflow-hidden">
              <div class="h-full bg-gradient-to-r from-[#A3B18A] to-[#7E8C77]" :style="{ width: `${user.points}%` }" />
            </div>
            <span class="w-12 text-right">{{ user.points }}</span>
          </div>
        </div>
      </div>
    </div>
  </div>
  <div v-else class="flex flex-col px-6 pt-12 pb-24 min-h-screen">
    <div class="flex items-center justify-between mb-6">
      <h2>今日任务</h2>
      <button
        type="button"
        class="w-10 h-10 rounded-xl bg-gradient-to-br from-[#DDB892] to-[#C9A87C] flex items-center justify-center shadow-md transition-shadow hover:shadow-lg"
        @click="showLeaderboard = true"
      >
        <Trophy class="w-5 h-5 text-white" :stroke-width="2" />
      </button>
    </div>

    <div class="bg-white/80 backdrop-blur-sm rounded-3xl p-6 mb-6 shadow-[0_3px_15px_rgba(0,0,0,0.08)] animate-slide-up">
      <div class="flex items-center justify-between mb-3">
        <h3>今日进度</h3>
        <span class="text-[#A3B18A]">{{ completedPoints }}/{{ totalPoints }} 分</span>
      </div>
      <ProgressBar :value="progress" />
    </div>

    <div class="space-y-4">
      <section>
        <h4 class="mb-3 text-muted-foreground">系统任务 (1分/项)</h4>
        <div class="space-y-3">
          <div
            v-for="(task, index) in systemTasks"
            :key="task.id"
            class="rounded-2xl p-4 shadow-[0_3px_15px_rgba(0,0,0,0.08)] animate-fade-card"
            :class="getTaskBg(task.type)"
            :style="{ animationDelay: `${index * 0.05}s` }"
          >
            <div class="flex items-center gap-4">
              <button type="button" class="flex-shrink-0" @click="toggleTask(task.id)">
                <CheckCircle2 v-if="task.completed" class="w-7 h-7 text-[#A3B18A]" :stroke-width="2" />
                <Circle v-else class="w-7 h-7 text-gray-300" :stroke-width="2" />
              </button>
              <div class="flex-1">
                <h4 :class="task.completed ? 'line-through opacity-50' : ''">{{ task.title }}</h4>
                <p class="text-muted-foreground">{{ task.subtitle }}</p>
              </div>
            </div>
          </div>
        </div>
      </section>

      <section>
        <h4 class="mb-3 text-muted-foreground">自定义任务 (0.5分/项，上限2分)</h4>
        <div class="space-y-3">
          <div
            v-for="(task, index) in customTasks"
            :key="task.id"
            class="rounded-2xl p-4 shadow-[0_3px_15px_rgba(0,0,0,0.08)] animate-fade-card"
            :class="getTaskBg(task.type)"
            :style="{ animationDelay: `${0.15 + index * 0.05}s` }"
          >
            <div class="flex items-center gap-4">
              <button type="button" class="flex-shrink-0" @click="toggleTask(task.id)">
                <CheckCircle2 v-if="task.completed" class="w-7 h-7 text-[#A3B18A]" :stroke-width="2" />
                <Circle v-else class="w-7 h-7 text-gray-300" :stroke-width="2" />
              </button>
              <div class="flex-1">
                <h4 :class="task.completed ? 'line-through opacity-50' : ''">{{ task.title }}</h4>
                <p class="text-muted-foreground">{{ task.subtitle }}</p>
              </div>
            </div>
          </div>
        </div>
      </section>

      <section>
        <h4 class="mb-3 text-muted-foreground">奖励任务 (2分/项)</h4>
        <div class="space-y-3">
          <div
            v-for="(task, index) in bonusTasks"
            :key="task.id"
            class="rounded-2xl p-4 shadow-[0_3px_15px_rgba(0,0,0,0.08)] border-2 border-[#DDB892] animate-fade-card"
            :class="getTaskBg(task.type)"
            :style="{ animationDelay: `${0.25 + index * 0.05}s` }"
          >
            <div class="flex items-center gap-4">
              <button type="button" class="flex-shrink-0" @click="toggleTask(task.id)">
                <CheckCircle2 v-if="task.completed" class="w-7 h-7 text-[#DDB892]" :stroke-width="2" />
                <Circle v-else class="w-7 h-7 text-[#DDB892]" :stroke-width="2" />
              </button>
              <div class="flex-1">
                <h4 :class="task.completed ? 'line-through opacity-50' : ''">{{ task.title }}</h4>
                <p class="text-muted-foreground">{{ task.subtitle }}</p>
              </div>
            </div>
          </div>
        </div>
      </section>
    </div>
  </div>
</template>

<script setup lang="ts">
import { computed, ref } from 'vue';
import { CheckCircle2, Circle, Trophy } from 'lucide-vue-next';
import ProgressBar from './ProgressBar.vue';

type TaskType = 'system' | 'custom' | 'bonus';

interface Task {
  id: string;
  title: string;
  subtitle: string;
  points: number;
  completed: boolean;
  type: TaskType;
}

const showLeaderboard = ref(false);
const tasks = ref<Task[]>([
  { id: '1', title: '晨间散步', subtitle: '完成30分钟户外活动', points: 1, completed: false, type: 'system' },
  { id: '2', title: '饮水提醒', subtitle: '喝够8杯水', points: 1, completed: true, type: 'system' },
  { id: '3', title: '健康饮食', subtitle: '记录三餐营养', points: 1, completed: false, type: 'system' },
  { id: '4', title: '练习书法', subtitle: '自定义目标', points: 0.5, completed: true, type: 'custom' },
  { id: '5', title: '与家人视频', subtitle: '自定义目标', points: 0.5, completed: false, type: 'custom' },
  { id: '6', title: '参加社区活动', subtitle: '限时任务：本周结束前', points: 2, completed: false, type: 'bonus' },
]);

const totalPoints = 5;

const completedPoints = computed(() =>
  tasks.value.reduce((sum, task) => (task.completed ? sum + task.points : sum), 0),
);

const progress = computed(() => (completedPoints.value / totalPoints) * 100);

const systemTasks = computed(() => tasks.value.filter((task) => task.type === 'system'));
const customTasks = computed(() => tasks.value.filter((task) => task.type === 'custom'));
const bonusTasks = computed(() => tasks.value.filter((task) => task.type === 'bonus'));

function toggleTask(id: string) {
  tasks.value = tasks.value.map((task) =>
    task.id === id ? { ...task, completed: !task.completed } : task,
  );
}

function getTaskBg(type: TaskType) {
  switch (type) {
    case 'system':
      return 'bg-[#A3B18A]/10';
    case 'custom':
      return 'bg-gray-100';
    case 'bonus':
      return 'bg-[#DDB892]/20';
    default:
      return 'bg-white';
  }
}

const leaderboardData = [
  { rank: 1, name: '王阿姨', points: 95, badge: '🥇' },
  { rank: 2, name: '李叔叔', points: 89, badge: '🥈' },
  { rank: 3, name: '张大妈', points: 82, badge: '🥉' },
  { rank: 4, name: '刘爷爷', points: 78, badge: '' },
  { rank: 5, name: '您', points: 72, badge: '', highlight: true },
  { rank: 6, name: '陈阿姨', points: 68, badge: '' },
  { rank: 7, name: '周叔叔', points: 65, badge: '' },
] as const;
</script>

<style scoped>
.animate-pop-in {
  animation: pop-in 0.3s ease-out;
}

.animate-slide-up {
  animation: slide-up 0.3s ease-out;
}

.animate-fade-card {
  animation: fade-card 0.3s ease-out both;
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
