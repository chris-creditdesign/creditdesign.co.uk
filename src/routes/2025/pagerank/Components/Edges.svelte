<script lang="ts">
	import { untrack } from 'svelte';
	import { SvelteMap } from 'svelte/reactivity';
	import { getGroupContext } from '../create-context.svelte';
	import { startpointOutside } from '../utils/start-point-outside';
	import { endpointOutside } from '../utils/end-point-outside';

	import Arrow from '#lib/layouts/canvas/Arrow.svelte';

	type Props = {
		key: string;
	};

	let { key }: Props = $props();

	const groupContext = untrack(() => getGroupContext(key));

	// Create a map for efficient node lookup by ID
	const nodeMap = $derived(
		new SvelteMap(groupContext.enhancedNodes.map((node) => [node.id, node]))
	);
</script>

{#each groupContext.enhancedEdges as { id, source, target, isBidirectional }, index (`${id}-${index}`)}
	{const sourceNode = $derived(nodeMap.get(source))}
	{const targetNode = $derived(nodeMap.get(target))}
	{#if sourceNode && targetNode}
		{const startPoint = $derived(
			startpointOutside(sourceNode, targetNode, groupContext.radius, groupContext.arrowPadding)
		)}
		{const endPoint = $derived(
			endpointOutside(sourceNode, targetNode, groupContext.radius, groupContext.arrowPadding)
		)}
		{const startX = $derived(startPoint.x)}
		{const startY = $derived(startPoint.y)}
		{const endX = $derived(endPoint.x)}
		{const endY = $derived(endPoint.y)}
		<Arrow
			{key}
			{startX}
			{startY}
			{endX}
			{endY}
			doubleHeaded={isBidirectional}
			opacity={groupContext.activeNodeId === null ||
			sourceNode.id === groupContext.activeNodeId ||
			targetNode.id === groupContext.activeNodeId
				? 1
				: 0.1}
		/>
	{/if}
{/each}
