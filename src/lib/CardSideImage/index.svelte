<script>
	import Card from '$lib/Card/index.svelte';
	import Image from '$lib/Image/index.svelte';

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
		/**
		 * Minimum percentage of the components width that the text can
		 * be squashed to before switching to the stacked view.
		 */
		textMinWidth = '50%',
		imageOnLeft = true,
		/**
		 * Space between the text block and the image,
		 * either stacked or side by side.
		 */
		sidebarSpace = 'var(--s-1)',
		/**
		 * Width of the image when in side by side view.
		 */
		imageWidth = 'var(--s7)',
		/**
		 * Stack space within the text block
		 */
		stackSpace = 'var(--s-1)',
		relatedLinksStackSpace = 'var(--s-3)',
		theme = '',
		children
	} = $props();

	let { altText, caption, srcURL } = cardData;

	let cardDataNoImage = { ...cardData, srcURL: undefined };
</script>

<div class={`card--side-image ${className}`} data-theme={theme}>
	{#if srcURL}
		<div class="l-stack" style="--stack-space--component: {sidebarSpace};">
			<div
				class="l-sidebar"
				style="--sidebar-space--component: {sidebarSpace}; --sidebar-width--component: {imageWidth}; --sidebar-on-right--component: {imageOnLeft
					? 'false'
					: 'true'}; --sidebar-content-min-width--component: {textMinWidth};"
			>
				<div class="l-sidebar__content">
					<Image {altText} {caption} {srcURL} />
				</div>
				<div class="l-sidebar__main-content">
					<Card
						{cardHeaderStackSpace}
						{headerLevel}
						{headlineFontSize}
						{id}
						{stackSpace}
						{relatedLinksStackSpace}
						cardData={cardDataNoImage}
						{theme}
					/>
				</div>
			</div>
		</div>
	{:else}
		<Card
			{cardData}
			{cardHeaderStackSpace}
			{headerLevel}
			{id}
			{stackSpace}
			{relatedLinksStackSpace}
			{theme}
		>
			{@render children?.()}
		</Card>
	{/if}
</div>
