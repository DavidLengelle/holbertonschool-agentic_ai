<script setup>
import { computed, ref } from "vue";
import { AtSign, FolderCode, Mail, Sparkles, User, Users } from "lucide-vue-next";
import BackgroundEffects from "../ui/BackgroundEffects.vue";
import BaseButton from "../ui/BaseButton.vue";
import SectionBadge from "../ui/SectionBadge.vue";
import SectionTitle from "../ui/SectionTitle.vue";

const emptyForm = {
  name: "",
  email: "",
  message: ""
};

const defaultFeedback = "Please fill all required fields.";

const formData = ref({ ...emptyForm });
const isSending = ref(false);
const feedback = ref(defaultFeedback);

const isNameValid = computed(() => formData.value.name.trim().length >= 2);
const isEmailValid = computed(() => formData.value.email.includes("@") && formData.value.email.includes("."));
const isMessageValid = computed(() => formData.value.message.trim().length >= 10);
const isFormValid = computed(() => isNameValid.value && isEmailValid.value && isMessageValid.value);

function resetFeedback() {
  feedback.value = defaultFeedback;
}

async function handleSubmit() {
  if (!isFormValid.value) {
    return;
  }

  isSending.value = true;
  feedback.value = "Sending message...";

  await new Promise((resolve) => setTimeout(resolve, 1500));

  isSending.value = false;
  feedback.value = "Your message has been sent successfully.";
  formData.value = { ...emptyForm };

  setTimeout(resetFeedback, 9000);
}

function getFieldClass(isValid) {
  let fieldClass = "px-4 py-2 text-sm text-slate-50 placeholder:text-slate-500 rounded-md border border-slate-800 focus:outline-none bg-black shadow-xl shadow-slate-950/40 transition";

  if (isValid) {
    fieldClass += " focus:border-violet-500";
  } else {
    fieldClass += " focus:border-red-500";
  }

  return fieldClass;
}
</script>

<template>
  <section
    id="contact-section"
    class="relative py-24 flex flex-col items-center border-b border-slate-900 overflow-hidden"
  >
    <BackgroundEffects />
    <div class="relative w-full max-w-6xl mx-auto px-6 flex flex-col items-center gap-8 text-center">
      <SectionBadge>Start your AI journey</SectionBadge>
      <SectionTitle
        highlight="Agentic AI?"
        size="large"
      >
        Ready to Explore
      </SectionTitle>
      <div class="mt-8 flex flex-col sm:flex-row items-center gap-4">
        <BaseButton href="https://www.holbertonschool.fr/rejoindre-lhippocamp">
          Enroll at Holberton School →
        </BaseButton>
        <BaseButton
          href="https://www.holbertonschool.fr/admission"
          variant="secondary"
        >
          Need more information?
        </BaseButton>
      </div>
      <ul class="flex flex-wrap justify-center items-center gap-8 text-sm text-slate-500">
        <li class="flex items-center gap-2">
          <FolderCode class="size-4 text-violet-500" />
          Project-based learning
        </li>
        <li class="flex items-center gap-2">
          <Users class="size-4 text-violet-500" />
          Peer learning environment
        </li>
        <li class="flex items-center gap-2">
          <Sparkles class="size-4 text-violet-500" />
          AI-powered workflows
        </li>
      </ul>
      <form
        class="w-full max-w-2xl mt-8 p-8 flex flex-col items-center gap-8 text-start rounded-3xl border border-slate-800 bg-slate-950/80 backdrop-blur shadow-2xl shadow-slate-950/40"
        @submit.prevent="handleSubmit"
      >
        <div class="w-full flex flex-col gap-2">
          <label
            for="name"
            class="ms-2 flex items-center gap-2 text-sm font-semibold"
          >
            <User class="size-4 text-violet-500" />
            Full name
          </label>
          <input
            id="name"
            v-model="formData.name"
            name="name"
            type="text"
            placeholder="Your full name..."
            autocomplete="off"
            required
            :class="getFieldClass(isNameValid)"
            @input="resetFeedback"
          >
        </div>
        <div class="w-full flex flex-col gap-2">
          <label
            for="email"
            class="ms-2 flex items-center gap-2 text-sm font-semibold"
          >
            <AtSign class="size-4 text-violet-500" />
            Email
          </label>
          <input
            id="email"
            v-model="formData.email"
            name="email"
            type="email"
            placeholder="you@example.com"
            autocomplete="off"
            required
            :class="getFieldClass(isEmailValid)"
            @input="resetFeedback"
          >
        </div>
        <div class="w-full flex flex-col gap-2">
          <label
            for="message"
            class="ms-2 flex items-center gap-2 text-sm font-semibold"
          >
            <Mail class="size-4 text-violet-500" />
            Message
          </label>
          <textarea
            id="message"
            v-model="formData.message"
            name="message"
            placeholder="Tell us about your project or learning goals!"
            autocomplete="off"
            required
            class="min-h-32 resize-none"
            :class="getFieldClass(isMessageValid)"
            @input="resetFeedback"
          />
        </div>
        <button
          type="submit"
          :disabled="!isFormValid || isSending"
          class="w-full px-4 py-2 font-semibold text-slate-50 rounded-md bg-violet-500 shadow-lg shadow-violet-500/40 transition"
          :class="isFormValid && !isSending ? 'hover:bg-violet-600 cursor-pointer' : 'opacity-60 cursor-not-allowed'"
        >
          {{ isSending ? "Sending..." : "Send message" }}
        </button>
        <p class="min-h-5 text-sm text-slate-500 transition">
          {{ feedback }}
        </p>
      </form>
    </div>
  </section>
</template>
