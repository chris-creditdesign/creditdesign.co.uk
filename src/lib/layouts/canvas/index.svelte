<script lang="ts">
	import { untrack } from 'svelte';
	import type { Snippet } from 'svelte';
	import { setCanvasContext } from './create-canvas-context.svelte';

	interface Props {
		key: string;
		width: number;
		height: number;
		dpr: number;
		paddingLeft: number;
		paddingTop: number;
		children: Snippet;
	}

	let { key, width, height, dpr, paddingLeft, paddingTop, children }: Props = $props();

	const canvasContext = setCanvasContext(untrack(() => key));

	let ctx: CanvasRenderingContext2D | null;

	const drawCanvas = () => {
		if (!ctx) return;

		ctx.clearRect(0, 0, width * dpr, height * dpr);
		ctx.save();
		ctx.scale(dpr, dpr);

		ctx.translate(paddingLeft, paddingTop);

		canvasContext.linkDrawFunctions.forEach((drawFn) => {
			if (ctx) {
				drawFn(ctx);
			}
		});

		canvasContext.circleDrawFunctions.forEach((drawFn) => {
			if (ctx) {
				drawFn(ctx);
			}
		});

		canvasContext.lineDrawFunctions.forEach((drawFn) => {
			if (ctx) {
				drawFn(ctx);
			}
		});

		canvasContext.textDrawFunctions.forEach((drawFn) => {
			if (ctx) {
				drawFn(ctx);
			}
		});

		ctx.restore();
	};

	function setupCanvas(canvas: HTMLCanvasElement) {
		ctx = canvas.getContext('2d');

		if (!ctx) return;
		let frame: number;
		function animate() {
			drawCanvas();
			frame = requestAnimationFrame(animate);
		}
		untrack(animate);
		return () => {
			cancelAnimationFrame(frame);
			ctx = null;
		};
	}
</script>

<canvas {@attach setupCanvas} width={width * dpr} height={height * dpr} aria-hidden="true">
</canvas>

{@render children?.()}

<style>
	canvas {
		position: absolute;
		top: 0;
		left: 0;
		width: 100%;
		height: auto;
		pointer-events: none;
	}
</style>
