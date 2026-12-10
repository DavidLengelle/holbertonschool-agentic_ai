<script setup>
import StatCard from "../cards/StatCard.vue";
import BackgroundEffects from "../ui/BackgroundEffects.vue";
import BaseButton from "../ui/BaseButton.vue";
import SectionBadge from "../ui/SectionBadge.vue";

const stats = [
  { value: "10K+", label: "Active agents" },
  { value: "99.9%", label: "Uptime" },
  { value: "50M+", label: "Tasks automated" },
  { value: "24/7", label: "Support" }
];
</script>

<template>
  <section
    id="hero-section"
    class="relative pt-36 pb-24 flex flex-col items-center border-b border-slate-900 bg-slate-950 overflow-hidden"
  >
    <BackgroundEffects />
    <div class="relative max-w-6xl mx-auto px-6 flex flex-col items-center gap-8 text-center">
      <SectionBadge>The future of coding</SectionBadge>
      <h1 class="text-5xl md:text-7xl font-black tracking-tight leading-none">
        Build smarter workflows
        <span class="block text-violet-300">
          with Agentic AI
        </span>
      </h1>
      <p class="max-w-2xl text-sm md:text-base text-slate-300">
        Create autonomous AI agents that think, plan, and execute complex tasks. Transform your business with intelligent automation.
      </p>
      <div class="mt-8 flex flex-col sm:flex-row items-center gap-4">
        <BaseButton href="https://www.holbertonschool.fr/">
          Start learning with Holberton School →
        </BaseButton>
        <BaseButton
          href="https://www.holbertonschool.fr/methodologie"
          variant="secondary"
        >
          Methodology
        </BaseButton>
      </div>
      <div class="w-full max-w-4xl mt-8 grid grid-cols-2 md:grid-cols-4 gap-8">
        <StatCard
          v-for="stat in stats"
          :key="stat.label"
          :value="stat.value"
          :label="stat.label"
        />
      </div>
    </div>
  </section>
</template>
