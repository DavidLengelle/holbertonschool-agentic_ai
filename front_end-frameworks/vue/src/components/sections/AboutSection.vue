<script setup>
import SectionBadge from "../ui/SectionBadge.vue";
import SectionTitle from "../ui/SectionTitle.vue";
import steps from "../../data/steps.js";
</script>

<template>
  <section
    id="about-section"
    class="relative py-24 flex flex-col items-center bg-black overflow-hidden"
  >
    <div class="relative max-w-6xl mx-auto px-6 flex flex-col items-center gap-8 text-center">
      <SectionBadge>What is Agentic AI?</SectionBadge>
      <SectionTitle highlight="It acts with purpose">
        AI that does more than answer
      </SectionTitle>
      <p class="max-w-2xl text-sm md:text-base text-slate-300 text-start">
        Agentic AI refers to artificial intelligence systems designed to pursue goals, make decisions, use tools, and adapt their actions across multiple steps. Instead of only responding to a single prompt, an AI agent can break down a task, plan a strategy, execute actions, evaluate results, and continue until the objective is reached.
      </p>
      <div class="mt-8 grid md:grid-cols-[1fr_1.2fr] items-center gap-8">
        <div class="p-8 flex flex-col items-start gap-4 text-start rounded-3xl border border-slate-800 bg-slate-950 shadow-xl shadow-slate-950/40">
          <div>
            <h3 class="text-lg font-bold">
              Traditional AI
            </h3>
            <p class="mt-2 text-sm text-slate-500">
              Responds to direct instructions, generates content, answers questions, or analyzes information within a limited interaction.
            </p>
          </div>
          <div class="w-full h-px bg-slate-800" />
          <div>
            <h3 class="text-lg font-bold text-violet-300">
              Agentic AI
            </h3>
            <p class="mt-2 text-sm text-slate-500">
              Understands a goal, chooses actions, uses external tools, follows a plan, and adjusts its behavior based on feedback.
            </p>
          </div>
        </div>
        <div class="relative mt-4">
          <div class="absolute left-4 top-4 bottom-4 w-px bg-linear-to-b from-violet-500 to-transparent" />
          <ol class="flex flex-col items-start gap-6">
            <li
              v-for="step in steps"
              :key="step.number"
              class="relative pl-12 flex flex-col items-start text-start"
            >
              <span class="absolute left-0 top-0 size-8 flex items-center justify-center text-xs font-black rounded-full bg-violet-500 shadow-lg shadow-violet-500/40">
                {{ step.number }}
              </span>
              <h3 class="mt-1 font-bold">
                {{ step.title }}
              </h3>
              <p class="mt-1 text-sm text-slate-300">
                {{ step.description }}
              </p>
            </li>
          </ol>
        </div>
      </div>
    </div>
  </section>
</template>
