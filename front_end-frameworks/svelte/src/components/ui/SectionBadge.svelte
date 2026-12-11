<script>
  let { children } = $props();
</script>

<p class="px-4 py-2 flex items-center gap-2 text-xs text-violet-300 rounded-full border border-violet-500/20 bg-violet-500/10">
  <span class="text-[8px]">✦</span>
  <span>{@render children()}</span>
  <span class="text-[8px]">✦</span>
</p>
