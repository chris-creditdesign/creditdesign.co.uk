<script lang="ts">
	import { onMount } from 'svelte';

	let {
		altText,
		caption = '',
		className = '',
		srcURL,
		/**
		 * Optional space to move caption in from side of video.
		 */
		captionSpace = 0
	} = $props();

	let image: HTMLImageElement;
	let captionStyle = $derived(
		captionSpace ? `--image-caption-space--component: ${captionSpace};` : ''
	);
	let loadFullSize = $state(false);
	let src = $derived(loadFullSize ? srcURL.replace(/-small/, '') : srcURL);

	onMount(() => {
		if ('loading' in HTMLImageElement.prototype || !('IntersectionObserver' in window)) {
			loadFullSize = true;
			return;
		}
		const observer = new IntersectionObserver(([entry]) => {
			if (entry.isIntersecting) {
				loadFullSize = true;
				observer.disconnect();
			}
		});
		observer.observe(image);
		return () => observer.disconnect();
	});
</script>

<figure class={`${className}`}>
	<img {src} alt={altText} bind:this={image} loading="lazy" />
	{#if caption.length}
		<figcaption style={captionStyle} class="font-size:small font-family:sans-serif">
			{caption}
		</figcaption>
	{/if}
</figure>

<style>
	:global(:root) {
		--image-caption-space--global: 0;
	}

	figure {
		--image-caption-space--component: initial;
		margin: 0;
	}

	img {
		display: block;
	}

	figcaption {
		--video-caption-space--component: initial;
		--image-caption-space: var(
			--image-caption-space--component,
			var(--image-caption-space--global, 0)
		);

		margin-top: var(--s-3);
		margin-right: var(--image-caption-space);
		margin-left: var(--image-caption-space);
	}
</style>
