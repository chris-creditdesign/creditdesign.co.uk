<script lang="ts">
	import { resolve } from '$app/paths';
	import Footer from '#lib/Footer/index.svelte';
	import '#lib/scss/index.scss';
	let { children }: import('./$types').LayoutProps = $props();
</script>

<header class="l-cluster u-box" style="--box-padding: var(--s1);" data-theme="invert">
	<a href={resolve('/')}>CreditDesign</a>
</header>

{@render children()}

<Footer />

<style>
	a {
		text-decoration: none;
	}
</style>
