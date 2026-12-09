<script lang="ts">
  import { clsx } from "clsx";
  import { twMerge } from "tailwind-merge";

  import InputField from "#lib/input-field/input-field.svelte";
  import InputLabel from "#lib/input-label/input-label.svelte";

  import type { InputButtonProps } from "./input-button.types.ts";

  const {
    buttonAriaLabel,
    class: className,
    hideLabel,
    icon,
    id,
    label,
    onButtonClick,
    ...rest
  }: InputButtonProps = $props();
</script>

<div class={twMerge("flex flex-1 flex-col gap-1", clsx(className))}>
  <InputLabel
    hideLabel={Boolean(hideLabel)}
    {id}
    {label} />
  <div class="relative flex grow items-stretch focus-within:z-10">
    <InputField
      {id}
      {...rest}
      withIconLeft={true} />
  </div>
  <button
    aria-label={buttonAriaLabel}
    class="relative -ml-px inline-flex cursor-pointer appearance-none items-center gap-x-1.5 rounded-r-md border border-l-0 border-ink-gray px-3 py-2 text-sm font-bold ring-inset hover:bg-primary-500 hover:text-ink-white focus:border-primary-300 focus:ring-1 focus:ring-primary-300 focus:ring-inset active:bg-primary-700"
    data-testid={id + "-button"}
    onclick={() => onButtonClick()}
    type="button">
    {#if icon}
      {@const Component = icon}
      <Component />
    {/if}
  </button>
</div>
