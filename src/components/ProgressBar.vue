<template>
  <div class="bg-[#A3B18A]/20 relative h-3 w-full overflow-hidden rounded-full">
    <div
      class="bg-gradient-to-r from-[#A3B18A] to-[#7E8C77] h-full transition-all duration-300"
      :style="{ width: `${clampedValue}%` }"
    />
  </div>
</template>

<script setup lang="ts">
import { computed } from 'vue';

const props = defineProps<{ value: number }>();

const clampedValue = computed(() => Math.min(100, Math.max(0, props.value ?? 0)));
</script>
