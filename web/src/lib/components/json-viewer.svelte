<script lang="ts">
  let { value }: { value: string } = $props();
</script>

{#await import("./json-editor.svelte")}
  <pre class="h-full overflow-auto text-xs">{value}</pre>
{:then editor}
  <editor.default {value} readonly />
{/await}
