<script setup>
import BrandLogo from "../ui/BrandLogo.vue";
import BaseButton from "../ui/BaseButton.vue";
</script>

<template>
  <header class="fixed top-0 inset-x-0 z-50 bg-slate-950/80 backdrop-blur border-b border-slate-800">
    <div class="max-w-6xl mx-auto h-14 px-6 flex items-center justify-between">
      <BrandLogo />
      <nav class="flex items-center gap-8">
        <ul class="hidden md:flex items-center gap-8">
          <li>
            <a
              href="#about-section"
              class="text-sm text-slate-300 hover:text-white"
            >
              About
            </a>
          </li>
          <li>
            <a
              href="#features-section"
              class="text-sm text-slate-300 hover:text-white"
            >
              Features
            </a>
          </li>
          <li>
            <a
              href="#insights-section"
              class="text-sm text-slate-300 hover:text-white"
            >
              Insights
            </a>
          </li>
          <li>
            <a
              href="#contact-section"
              class="text-sm text-slate-300 hover:text-white"
            >
              Contact
            </a>
          </li>
        </ul>
        <BaseButton href="https://www.holbertonschool.fr/rejoindre-lhippocamp">
          Enroll now
        </BaseButton>
      </nav>
    </div>
  </header>
</template>
