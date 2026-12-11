<script>
  import { AtSign, FolderCode, Mail, Sparkles, User, Users } from "@lucide/svelte";
  import BackgroundEffects from "../ui/BackgroundEffects.svelte";
  import Button from "../ui/Button.svelte";
  import SectionBadge from "../ui/SectionBadge.svelte";
  import SectionTitle from "../ui/SectionTitle.svelte";

  const emptyForm = {
    name: "",
    email: "",
    message: ""
  };

  const defaultFeedback = "Please fill all required fields.";

  let formData = $state({ ...emptyForm });
  let isSending = $state(false);
  let feedback = $state(defaultFeedback);

  let isNameValid = $derived(formData.name.trim().length >= 2);
  let isEmailValid = $derived(formData.email.includes("@") && formData.email.includes("."));
  let isMessageValid = $derived(formData.message.trim().length >= 10);
  let isFormValid = $derived(isNameValid && isEmailValid && isMessageValid);

  function resetFeedback() {
    feedback = defaultFeedback;
  }

  async function handleSubmit(event) {
    event.preventDefault();

    if (!isFormValid) {
      return;
    }

    isSending = true;
    feedback = "Sending message...";

    await new Promise((resolve) => setTimeout(resolve, 1500));

    isSending = false;
    feedback = "Your message has been sent successfully.";
    formData = { ...emptyForm };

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

<section id="contact-section" class="relative py-24 flex flex-col items-center border-b border-slate-900 overflow-hidden">
  <BackgroundEffects />
  <div class="relative w-full max-w-6xl mx-auto px-6 flex flex-col items-center gap-8 text-center">
    <SectionBadge>Start your AI journey</SectionBadge>
    <SectionTitle highlight="Agentic AI?" size="large">
      Ready to Explore
    </SectionTitle>
    <div class="mt-8 flex flex-col sm:flex-row items-center gap-4">
      <Button href="https://www.holbertonschool.fr/rejoindre-lhippocamp">
        Enroll at Holberton School →
      </Button>
      <Button href="https://www.holbertonschool.fr/admission" variant="secondary">
        Need more information?
      </Button>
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
    <form onsubmit={handleSubmit} class="w-full max-w-2xl mt-8 p-8 flex flex-col items-center gap-8 text-start rounded-3xl border border-slate-800 bg-slate-950/80 backdrop-blur shadow-2xl shadow-slate-950/40">
      <div class="w-full flex flex-col gap-2">
        <label for="name" class="ms-2 flex items-center gap-2 text-sm font-semibold">
          <User class="size-4 text-violet-500" />
          Full name
        </label>
        <input
          id="name"
          name="name"
          type="text"
          placeholder="Your full name..."
          bind:value={formData.name}
          oninput={resetFeedback}
          autocomplete="off"
          required
          class={getFieldClass(isNameValid)}
        />
      </div>
      <div class="w-full flex flex-col gap-2">
        <label for="email" class="ms-2 flex items-center gap-2 text-sm font-semibold">
          <AtSign class="size-4 text-violet-500" />
          Email
        </label>
        <input
          id="email"
          name="email"
          type="email"
          placeholder="you@example.com"
          bind:value={formData.email}
          oninput={resetFeedback}
          autocomplete="off"
          required
          class={getFieldClass(isEmailValid)}
        />
      </div>
      <div class="w-full flex flex-col gap-2">
        <label for="message" class="ms-2 flex items-center gap-2 text-sm font-semibold">
          <Mail class="size-4 text-violet-500" />
          Message
        </label>
        <textarea
          id="message"
          name="message"
          placeholder="Tell us about your project or learning goals!"
          bind:value={formData.message}
          oninput={resetFeedback}
          autocomplete="off"
          required
          class={[getFieldClass(isMessageValid), "min-h-32 resize-none"]}
        ></textarea>
      </div>
      <button
        type="submit"
        disabled={!isFormValid || isSending}
        class={[
          "w-full px-4 py-2 font-semibold text-slate-50 rounded-md bg-violet-500 shadow-lg shadow-violet-500/40 transition",
          isFormValid && !isSending ? "hover:bg-violet-600 cursor-pointer" : "opacity-60 cursor-not-allowed",
        ]}
      >
        {isSending ? "Sending..." : "Send message"}
      </button>
      <p class="min-h-5 text-sm text-slate-500 transition">
        {feedback}
      </p>
    </form>
  </div>
</section>
