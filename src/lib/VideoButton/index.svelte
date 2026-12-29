<script lang="ts">
	let {
		className = '',
		paused = true,
		pausedMessage = 'Play video',
		playingMessage = 'Pause video',
		theme = '',
		disabled = false,
		onclick
	}: {
		className?: string;
		paused?: boolean;
		pausedMessage?: string;
		playingMessage?: string;
		theme?: string;
		disabled?: boolean;
		onclick?: (event: MouseEvent) => void;
	} = $props();
</script>

<button
	aria-checked={paused}
	class={`${className} font-size:small`}
	role="switch"
	type="button"
	data-theme={theme}
	{onclick}
	{disabled}
>
	{#if paused}
		{pausedMessage}
	{:else}
		{playingMessage}
	{/if}
</button>

<style>
	button {
		z-index: 1; /* Make sure button is above video */
		font-weight: bold;
		color: var(--color--text-invert);
		text-transform: uppercase;
		background-color: var(--color--background-invert);
		border-color: var(--color--text-invert);
		border-width: 3px;
	}

	button:hover,
	button:focus {
		color: var(--color--link-active);
		background-color: var(--color--outline);
		border-color: var(--color--link-active);
	}
</style>
