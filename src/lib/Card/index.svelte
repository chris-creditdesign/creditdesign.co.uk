<script>
	/**
	 * A Card Component
	 *
	 * @component
	 */

	import CardHeader from '#lib/CardHeader/index.svelte';
	import Image from '#lib/Image/index.svelte';

	/**
	 * - altText
	 * - caption
	 * - eyebrow
	 * - footnote
	 * - headline
	 * - href
	 * - srcURL
	 * - subHead
	 * - text
	 */
	let {
		cardData,
		cardHeaderStackSpace = 'var(--s-4)',
		className = '',
		headerLevel = 'h2',
		headlineFontSize = 'big-2',
		id = '',
		stackSpace = 'var(--s-1)',
		theme = '',
		children = undefined
	} = $props();

	let { altText, caption, footnote, srcURL, text } = $derived(cardData);
</script>

<div class={`card ${className}`} data-theme={theme}>
	<div class="l-stack" style="--stack-space--component: {stackSpace};">
		{#if srcURL}
			<Image {altText} {caption} {srcURL} />
		{/if}

		<CardHeader {cardData} {cardHeaderStackSpace} {headerLevel} {headlineFontSize} {id} />

		{#if text}
			<p>
				<!-- eslint-disable-next-line svelte/no-at-html-tags -- Trusted markup authored in src/routes/projects.ts -->
				{@html text}
			</p>
		{/if}

		{#if footnote}
			<p class="b-footnote">
				<!-- eslint-disable-next-line svelte/no-at-html-tags -- Trusted markup authored in src/routes/projects.ts -->
				{@html footnote}
			</p>
		{/if}

		{@render children?.()}
	</div>
</div>

<style>
	.b-footnote {
		font-size: 0.8rem;
	}
</style>
