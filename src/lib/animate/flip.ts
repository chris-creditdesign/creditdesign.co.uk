export interface AnimationConfig {
	delay?: number;
	duration?: number;
	easing?: (t: number) => number;
	css?: (t: number, u: number) => string;
	tick?: (t: number, u: number) => void;
}

export interface FlipParams {
	delay?: number;
	duration?: number | ((len: number) => number);
	easing?: (t: number) => number;
}

function cubicOut(t: number): number {
	const f = t - 1.0;
	return f * f * f + 1.0;
}

function get_zoom(element: Element): number {
	if ('currentCSSZoom' in element) {
		return Number(element.currentCSSZoom);
	}

	let current: Element | null = element;
	let zoom = 1;

	while (current !== null) {
		zoom *= +getComputedStyle(current).zoom;
		current = (current as HTMLElement).parentElement;
	}

	return zoom;
}

/**
 * Customised version of the Svelte flip animation function.
 * https://github.com/sveltejs/svelte/blob/main/packages/svelte/src/animate/index.js
 *
 * Returns early if the CSSStyleDeclaration.transformOrigin's y-value is 0 to avoid invalid transform warnings in the console.
 *
 * The flip function calculates the start and end position of an element and animates between them, translating the x and y values.
 * `flip` stands for [First, Last, Invert, Play](https://aerotwist.com/blog/flip-your-animations/).
 */
function flip(
	node: HTMLElement,
	{ from, to }: { from: DOMRect; to: DOMRect },
	params: FlipParams = {}
): AnimationConfig {
	const { delay = 0, duration = (d) => Math.sqrt(d) * 120, easing = cubicOut } = params;

	const style = getComputedStyle(node);

	// find the transform origin, expressed as a pair of values between 0 and 1
	const transform = style.transform === 'none' ? '' : style.transform;
	let [ox, oy] = style.transformOrigin.split(' ').map(parseFloat);

	if (oy === 0) {
		return {};
	}

	ox /= node.clientWidth;
	oy /= node.clientHeight;

	// calculate effect of parent transforms and zoom
	const zoom = get_zoom(node); // https://drafts.csswg.org/css-viewport/#effective-zoom
	const sx = node.clientWidth / to.width / zoom;
	const sy = node.clientHeight / to.height / zoom;

	// find the starting position of the transform origin
	const fx = from.left + from.width * ox;
	const fy = from.top + from.height * oy;

	// find the ending position of the transform origin
	const tx = to.left + to.width * ox;
	const ty = to.top + to.height * oy;

	// find the translation at the start of the transform
	const dx = (fx - tx) * sx;
	const dy = (fy - ty) * sy;

	// find the relative scale at the start of the transform
	const dsx = from.width / to.width;
	const dsy = from.height / to.height;

	return {
		delay,
		duration: typeof duration === 'function' ? duration(Math.sqrt(dx * dx + dy * dy)) : duration,
		easing,
		css: (t: number, u) => {
			const x = u * dx;
			const y = u * dy;
			const sx = t + u * dsx;
			const sy = t + u * dsy;

			return `transform: ${transform} translate(${x}px, ${y}px) scale(${sx}, ${sy});`;
		}
	};
}

export { flip };
