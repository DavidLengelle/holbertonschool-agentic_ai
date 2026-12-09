<script setup>
defineProps({
  highlight: {
    type: String,
    required: true,
  },
  size: {
    type: String,
    default: "default",
  },
});
</script>

<template>
  <h2
    class="max-w-4xl font-black tracking-tight leading-none"
    :class="{
      'text-4xl md:text-5xl': size === 'default',
      'text-5xl md:text-7xl': size === 'large',
    }"
  >
    <slot />
    <span class="block text-violet-300">
      {{ highlight }}
    </span>
  </h2>
</template>
