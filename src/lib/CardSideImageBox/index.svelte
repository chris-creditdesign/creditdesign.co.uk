<script>
	import CardSideImage from '$lib/CardSideImage/index.svelte';

	let {
		boxSpace = 'var(--s-1)',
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
		theme = 'invert',
		children
	} = $props();
</script>

<div class={`card invert ${className}`} data-theme={theme}>
	<!-- <Box {boxSpace}> -->
	<div class="u-box" style="--box-space--component: {boxSpace};">
		<CardSideImage
			{cardData}
			{cardHeaderStackSpace}
			{headerLevel}
			{headlineFontSize}
			{id}
			{textMinWidth}
			{imageOnLeft}
			{sidebarSpace}
			{imageWidth}
			{stackSpace}
			{relatedLinksStackSpace}
			{theme}
		>
			{@render children?.()}
		</CardSideImage>
	</div>
	<!-- </Box> -->
</div>
