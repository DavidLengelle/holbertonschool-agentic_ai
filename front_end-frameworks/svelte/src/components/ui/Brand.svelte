<script>
  import { BrainCircuit } from "@lucide/svelte";

  let { href = "#top" } = $props();
</script>

<a {href} class="flex items-center gap-2 font-bold">
  <span class="size-7 flex items-center justify-center rounded-lg bg-violet-500 shadow-lg shadow-violet-500/40">
    <BrainCircuit class="size-4 text-white" />
  </span>
  <span>Agentic AI</span>
</a>
