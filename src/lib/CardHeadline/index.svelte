<script>
	/**
	 * - href
	 */
	let { cardData, headerLevel = 'h2', headlineFontSize = 'big-2', id = '', children } = $props();

	let { href } = $derived(cardData);

	let useId = $derived(id.length && href !== undefined ? id : null);
	let tabindex = $derived(useId ? -1 : null);
	let className = $derived(`u-font-size:${headlineFontSize} u-font-weight:bold`);
	let tag = $derived(headerLevel === 'none' ? 'span' : headerLevel);
</script>

<svelte:element this={tag} id={useId} {tabindex} class={className}>
	{@render children?.()}
</svelte:element>
