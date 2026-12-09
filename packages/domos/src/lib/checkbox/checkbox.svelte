<script lang="ts">
  import { clsx } from "clsx";
  import { twMerge } from "tailwind-merge";

  import InputLabel from "#lib/input-label/input-label.svelte";

  import type { CheckboxProps } from "./checkbox.types.ts";

  const {
    class: className,
    hideLabel,
    id,
    label,
    ...rest
  }: CheckboxProps = $props();
</script>

<div class="relative flex items-start gap-1">
  <div class="flex h-6 items-center">
    <input
      {...rest}
      {id}
      class={twMerge(
        "form-checkbox inline-block size-4 rounded-md border-0 bg-white p-1 text-primary-500 accent-primary-500 ring-1 ring-ink-500 ring-inset focus:border-primary-300 focus:ring-1 focus:ring-primary-300 focus:ring-inset dark:bg-ink-500",
        clsx(className),
      )}
      type="checkbox" />
  </div>
  <div class="leading-6">
    <InputLabel
      hideLabel={Boolean(hideLabel)}
      {id}
      {label} />
  </div>
</div>
