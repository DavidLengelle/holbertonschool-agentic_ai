<script>
  let { href, children, variant = "primary" } = $props();
</script>

<a
  {href}
  target="_blank"
  rel="noopener noreferrer"
  class={[
    "px-4 py-2 font-semibold rounded-md transition",
    {
      "bg-violet-500 hover:bg-violet-600 shadow-lg shadow-violet-500/40": variant === "primary",
      "border border-slate-800 bg-slate-950 hover:bg-slate-900": variant === "secondary",
    },
  ]}
>
  {@render children()}
</a>
