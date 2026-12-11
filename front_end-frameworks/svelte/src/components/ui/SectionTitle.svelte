<script>
  let { children, highlight, size = "default" } = $props();
</script>

<h2
  class={[
    "max-w-4xl font-black tracking-tight leading-none",
    {
      "text-4xl md:text-5xl": size === "default",
      "text-5xl md:text-7xl": size === "large",
    },
  ]}
>
  {@render children()}
  <span class="block text-violet-300">
    {highlight}
  </span>
</h2>
