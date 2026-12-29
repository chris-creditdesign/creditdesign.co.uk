<script lang="ts">
	import { onMount } from 'svelte';
	import VideoButton from '#lib/VideoButton/index.svelte';

	let {
		srcURL,
		alt,
		coverSpace = 'var(--s0)',
		coverHeight = '100vh',
		buttonClassName = '',
		buttonPausedMessage = 'Play video',
		buttonPlayingMessage = 'Pause video',
		buttonTheme = '',
		children
	}: {
		srcURL: string;
		alt: string;
		coverSpace?: string;
		coverHeight?: string;
		buttonClassName?: string;
		buttonPausedMessage?: string;
		buttonPlayingMessage?: string;
		buttonTheme?: string;
		children?: import('svelte').Snippet;
	} = $props();
	let mounted = $state(false);
	let paused = $state(true);
	let prefersReducedMotion = $state(true);
	let video = $state<HTMLVideoElement>();
	const srcIMG = $derived(srcURL.replace(/-small/, ''));
	const base = $derived(srcIMG.slice(0, -4));
	onMount(() => {
		mounted = true;

		prefersReducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
	});
</script>

<div class={{ 'cover-with-background': !!children }}>
	<div
		class="l-cover"
		style:--cover-space--component={coverSpace}
		style:--cover-height--component={coverHeight}
	>
		{#if mounted}
			<video
				bind:this={video}
				poster={srcIMG}
				playsinline
				muted
				autoplay={!prefersReducedMotion}
				loop
				aria-label={alt}
				bind:paused
			>
				<source src={base + '.webm'} type="video/webm" />
				<source src={base + '.mp4'} type="video/mp4" />
			</video>
		{:else}
			<img src={srcURL} {alt} />
		{/if}

		<div class="e-cover__centered">
			{@render children?.()}
		</div>

		{#if mounted}
			<div class="l-cluster" style:--cluster-justify-content--component="flex-end">
				<VideoButton
					className={buttonClassName}
					pausedMessage={buttonPausedMessage}
					playingMessage={buttonPlayingMessage}
					theme={buttonTheme}
					{paused}
					onclick={() => video?.[paused ? 'play' : 'pause']()}
				/>
			</div>
		{/if}
	</div>
</div>

<style>
	/* Fall back styles for no custom properties */
	img,
	video {
		width: 600px;
		margin-right: auto;
		margin-left: auto;
	}

	@supports (color: var(--primary)) {
		img,
		video {
			position: absolute;
			top: 50%;
			left: 50%;
			z-index: -999;
			width: inherit;
			margin: 0;
			transform: translate(-50%, -50%);
		}

		/* Make the text visible over the dark background
       Only applied if there is a slot present */
		.cover-with-background {
			color: var(--color--white-0);
			background-color: rgba(10, 4, 4, 0.4);
		}
	}
</style>
