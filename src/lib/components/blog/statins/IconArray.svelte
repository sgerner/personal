<script>
	/**
	 * 1,000-person icon array. Each square is one person.
	 * avoided: events prevented by treatment; anyway: events that still happen.
	 */
	import { onMount } from 'svelte';

	let { avoided = 0, anyway = 0, label = '', compact = false } = $props();

	const TOTAL = 1000;
	const COLS = 40;
	const people = Array.from({ length: TOTAL }, (_, i) => i);

	let el = $state();
	let shown = $state(false);

	const nAvoided = $derived(Math.round(avoided));
	const nAnyway = $derived(Math.max(0, Math.round(anyway)));
	const nNone = $derived(TOTAL - nAvoided - nAnyway);

	const summary = $derived(
		`${label ? label + ': ' : ''}out of 1,000 people, ${nAvoided} avoid an event because of treatment, ${nAnyway} have one anyway, and ${nNone} have no event either way.`
	);

	onMount(() => {
		const reduce = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
		if (reduce || !('IntersectionObserver' in window)) {
			shown = true;
			return;
		}
		const io = new IntersectionObserver(
			(entries) => {
				if (entries.some((e) => e.isIntersecting)) {
					shown = true;
					io.disconnect();
				}
			},
			{ threshold: 0.25 }
		);
		io.observe(el);
		return () => io.disconnect();
	});

	function kind(i) {
		if (i < nAvoided) return 'avoided';
		if (i < nAvoided + nAnyway) return 'anyway';
		return 'none';
	}
</script>

<figure bind:this={el} class="icon-array" class:shown>
	<svg
		viewBox="0 0 {COLS * 10} {(TOTAL / COLS) * 10}"
		role="img"
		aria-label={summary}
		preserveAspectRatio="xMidYMid meet"
		class="block h-auto w-full {compact ? 'max-w-[22rem]' : ''}"
	>
		{#each people as i (i)}
			{@const k = kind(i)}
			<rect
				x={(i % COLS) * 10 + 1}
				y={Math.floor(i / COLS) * 10 + 1}
				width="8"
				height="8"
				rx="2"
				class="cell {k === 'avoided'
					? 'fill-secondary-500'
					: k === 'anyway'
						? 'fill-primary-500'
						: 'fill-surface-500/20'}"
				class:animated={k !== 'none'}
				style="--d:{k === 'none' ? 0 : Math.min(i, 120) * 10}ms"
			/>
		{/each}
	</svg>
	<figcaption class="mt-3 grid gap-1.5 text-sm {compact ? '' : 'sm:grid-cols-3'}">
		<span class="flex items-center gap-2">
			<span class="inline-block size-3 shrink-0 rounded-xs bg-secondary-500" aria-hidden="true"
			></span>
			<span><strong class="tabular-nums">{nAvoided}</strong> avoid an event</span>
		</span>
		<span class="flex items-center gap-2">
			<span class="inline-block size-3 shrink-0 rounded-xs bg-primary-500" aria-hidden="true"
			></span>
			<span><strong class="tabular-nums">{nAnyway}</strong> have one anyway</span>
		</span>
		<span class="flex items-center gap-2">
			<span class="inline-block size-3 shrink-0 rounded-xs bg-surface-500/30" aria-hidden="true"
			></span>
			<span><strong class="tabular-nums">{nNone}</strong> no event either way</span>
		</span>
	</figcaption>
</figure>

<style>
	.cell {
		transition:
			fill 350ms ease,
			opacity 450ms ease,
			transform 450ms cubic-bezier(0.2, 0.8, 0.2, 1);
		transform-box: fill-box;
		transform-origin: center;
	}
	figure:not(.shown) .cell.animated {
		opacity: 0;
		transform: scale(0.25);
	}
	figure.shown .cell.animated {
		transition-delay: var(--d);
	}
</style>
