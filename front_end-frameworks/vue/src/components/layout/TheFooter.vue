<script setup>
import BrandLogo from "../ui/BrandLogo.vue";
import SocialLink from "../ui/SocialLink.vue";

const socialLinks = [
  { href: "https://www.instagram.com/holbertonfrance/", label: "Instagram", iconClassName: "bi bi-instagram" },
  { href: "https://www.tiktok.com/@holbertonfrance", label: "TikTok", iconClassName: "bi bi-tiktok" },
  { href: "https://x.com/HolbertonFRA", label: "X", iconClassName: "bi bi-twitter-x" },
  { href: "https://www.youtube.com/@HolbertonFrance", label: "YouTube", iconClassName: "bi bi-youtube" }
];

const currentYear = new Date().getFullYear();
</script>

<template>
  <footer class="px-6 bg-black">
    <div class="max-w-6xl mx-auto pt-24 pb-12 grid md:grid-cols-5 gap-8">
      <div class="md:col-span-2 flex flex-col items-start gap-4">
        <BrandLogo />
        <p class="text-xs text-slate-500">
          Explore the future of development with Agentic AI.
        </p>
        <ul class="flex items-center gap-2">
          <li
            v-for="socialLink in socialLinks"
            :key="socialLink.label"
          >
            <SocialLink
              :href="socialLink.href"
              :label="socialLink.label"
              :icon-class-name="socialLink.iconClassName"
            />
          </li>
        </ul>
      </div>
      <div>
        <h3 class="mb-4 text-sm font-bold">
          Navigation
        </h3>
        <ul class="flex flex-col items-start gap-2 text-xs text-slate-500">
          <li>
            <a
              href="#hero-section"
              class="hover:text-slate-50"
            >
              Hero section
            </a>
          </li>
          <li>
            <a
              href="#about-section"
              class="hover:text-slate-50"
            >
              About
            </a>
          </li>
          <li>
            <a
              href="#features-section"
              class="hover:text-slate-50"
            >
              Features
            </a>
          </li>
          <li>
            <a
              href="#insights-section"
              class="hover:text-slate-50"
            >
              Insights
            </a>
          </li>
          <li>
            <a
              href="#contact-section"
              class="hover:text-slate-50"
            >
              Contact
            </a>
          </li>
        </ul>
      </div>
      <div>
        <h3 class="mb-4 text-sm font-bold">
          Holberton School
        </h3>
        <ul class="flex flex-col items-start gap-2 text-xs text-slate-500">
          <li>
            <a
              href="https://www.holbertonschool.fr/"
              target="_blank"
              rel="noopener noreferrer"
              class="hover:text-slate-50"
            >
              About
            </a>
          </li>
          <li>
            <a
              href="https://www.holbertonschool.fr/methodologie"
              target="_blank"
              rel="noopener noreferrer"
              class="hover:text-slate-50"
            >
              Methodology
            </a>
          </li>
          <li>
            <a
              href="https://www.holbertonschool.fr/a-propos"
              target="_blank"
              rel="noopener noreferrer"
              class="hover:text-slate-50"
            >
              Story
            </a>
          </li>
          <li>
            <a
              href="https://www.holbertonschool.fr/"
              target="_blank"
              rel="noopener noreferrer"
              class="hover:text-slate-50"
            >
              Agenda
            </a>
          </li>
        </ul>
      </div>
      <div>
        <h3 class="mb-4 text-sm font-bold">
          Curriculum
        </h3>
        <ul class="flex flex-col items-start gap-2 text-xs text-slate-500">
          <li>
            <a
              href="https://www.holbertonschool.fr/programme/bachelor-ai-augmented-software-engineering"
              target="_blank"
              rel="noopener noreferrer"
              class="hover:text-slate-50"
            >
              Bachelor
            </a>
          </li>
          <li>
            <a
              href="https://www.holbertonschool.fr/programme/bachelor-ai-augmented-software-engineering#programme"
              target="_blank"
              rel="noopener noreferrer"
              class="hover:text-slate-50"
            >
              Program
            </a>
          </li>
        </ul>
      </div>
    </div>
    <div class="max-w-6xl mx-auto pt-6 pb-24 flex flex-col md:flex-row md:justify-between items-start md:items-center gap-2 text-xs text-slate-500 border-t border-slate-900">
      <p>
        © {{ currentYear }}
        <a
          href="https://github.com/davidlengelle"
          target="_blank"
          rel="noopener noreferrer"
          class="hover:text-slate-50"
        >
          David Lengellé
        </a>
      </p>
      <p>
        Built for the Holberton School Front-end Frameworks curriculum.
      </p>
    </div>
  </footer>
</template>
