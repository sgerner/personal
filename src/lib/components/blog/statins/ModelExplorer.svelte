<script>
	import { fade } from 'svelte/transition';
	import { REGIMENS, DEFAULTS, preventedPer1000, ldlDrop, fmt } from '$lib/blog/statins/model.js';
	import { RotateCcw } from '@lucide/svelte';

	let risk = $state(2);
	let ldl = $state(80);
	let rr = $state(0.78);
	let response = $state(41);

	const isDefault = $derived(risk === 2 && ldl === 80 && rr === 0.78 && response === 41);

	function reset() {
		risk = 2;
		ldl = 80;
		rr = 0.78;
		response = 41;
	}

	const a = $derived({ ...DEFAULTS, rrPerMmol: rr, rosuvaResponse: response / 100 });
	const rows = $derived(
		REGIMENS.map((r) => ({
			...r,
			drop: ldlDrop(r.id, ldl, a),
			prevented: preventedPer1000(r.id, ldl, risk / 100, a)
		}))
	);
	const scaleMax = 25;
	const summary = $derived(
		`At ${risk}% ten-year risk and LDL ${ldl} mg/dL: ` +
			rows.map((r) => `${r.label} prevents ${fmt(r.prevented)} per 1,000`).join('; ') +
			'.'
	);

	const barFill = {
		eze: 'fill-primary-400/60',
		rosu: 'fill-primary-500',
		both: 'fill-secondary-500'
	};
</script>

<section aria-labelledby="model-title">
	<div class="flex flex-wrap items-start justify-between gap-4">
		<div>
			<p
				class="text-xs font-bold tracking-[0.25em] text-secondary-700 uppercase dark:text-secondary-300"
			>
				Try the model
			</p>
			<h3 id="model-title" class="mt-1 text-xl font-extrabold tracking-tight sm:text-2xl">
				Move the assumptions, watch the answer
			</h3>
			<p class="mt-2 max-w-2xl text-sm leading-relaxed opacity-75">
				Risk drives the result far more than starting LDL. Pushing every assumption to its most
				optimistic value still leaves the benefit in single digits per 1,000 at low risk.
			</p>
		</div>
		{#if !isDefault}
			<button
				type="button"
				class="btn preset-outlined-surface-500 btn-sm"
				onclick={reset}
				transition:fade={{ duration: 150 }}
			>
				<RotateCcw size={14} aria-hidden="true" />
				Reset
			</button>
		{/if}
	</div>

	<div class="mt-6 grid gap-5 sm:grid-cols-2">
		<label class="grid gap-1.5 text-sm font-semibold">
			<span class="flex items-center justify-between gap-2">
				<span>10-year risk</span>
				<output class="badge preset-tonal-surface font-extrabold tabular-nums">{risk}%</output>
			</span>
			<input
				type="range"
				min="0.5"
				max="10"
				step="0.5"
				bind:value={risk}
				class="w-full accent-primary-500"
				aria-valuetext="{risk} percent"
			/>
		</label>

		<label class="grid gap-1.5 text-sm font-semibold">
			<span class="flex items-center justify-between gap-2">
				<span>Starting LDL</span>
				<output class="badge preset-tonal-surface font-extrabold tabular-nums">{ldl} mg/dL</output>
			</span>
			<input
				type="range"
				min="60"
				max="130"
				step="5"
				bind:value={ldl}
				class="w-full accent-primary-500"
				aria-valuetext="{ldl} milligrams per deciliter"
			/>
		</label>

		<label class="grid gap-1.5 text-sm font-semibold">
			<span class="flex items-center justify-between gap-2">
				<span>Risk left per 38.7 mg/dL lowered</span>
				<output class="badge preset-tonal-surface font-extrabold tabular-nums"
					>{rr.toFixed(2)}</output
				>
			</span>
			<input
				type="range"
				min="0.7"
				max="0.85"
				step="0.01"
				bind:value={rr}
				class="w-full accent-primary-500"
				aria-valuetext={rr.toFixed(2)}
			/>
			<small class="text-xs font-normal opacity-65">
				0.70 optimistic (primary-prevention trials) · 0.78 central (CTT) · 0.85 cautious
			</small>
		</label>

		<label class="grid gap-1.5 text-sm font-semibold">
			<span class="flex items-center justify-between gap-2">
				<span>Rosuvastatin 5 mg LDL drop</span>
				<output class="badge preset-tonal-surface font-extrabold tabular-nums">{response}%</output>
			</span>
			<input
				type="range"
				min="35"
				max="45"
				bind:value={response}
				class="w-full accent-primary-500"
				aria-valuetext="{response} percent"
			/>
			<small class="text-xs font-normal opacity-65">41% Cochrane average · 45% FDA label</small>
		</label>
	</div>

	<div class="mt-8 overflow-x-auto">
		<svg
			class="block h-auto w-full min-w-[28rem]"
			viewBox="0 0 640 190"
			role="img"
			aria-label={summary}
		>
			{#each [0, 5, 10, 15, 20, 25] as t (t)}
				<line
					x1={150 + (t / scaleMax) * 440}
					x2={150 + (t / scaleMax) * 440}
					y1="8"
					y2="160"
					class="stroke-surface-500/20"
				/>
				<text
					x={150 + (t / scaleMax) * 440}
					y="180"
					text-anchor="middle"
					class="fill-current text-[12px] tabular-nums opacity-60"
				>
					{t}
				</text>
			{/each}
			{#each rows as r, i (r.id)}
				<text
					x="140"
					y={36 + i * 50}
					text-anchor="end"
					class="fill-current text-[13.5px] font-bold"
				>
					{r.label}
				</text>
				<text
					x="140"
					y={52 + i * 50}
					text-anchor="end"
					class="fill-current text-[11.5px] tabular-nums opacity-60"
				>
					−{fmt(r.drop, 0)} mg/dL
				</text>
				<rect
					x="150"
					y={22 + i * 50}
					height="28"
					rx="6"
					width={Math.max(2, (Math.min(r.prevented, scaleMax) / scaleMax) * 440)}
					class="transition-[width] duration-500 ease-out {barFill[r.id]}"
				/>
				<text
					x={158 + (Math.min(r.prevented, scaleMax) / scaleMax) * 440}
					y={41 + i * 50}
					class="fill-current text-[13.5px] font-extrabold tabular-nums transition-[x] duration-500 ease-out"
				>
					{fmt(r.prevented)}
				</text>
			{/each}
		</svg>
	</div>
	<p class="mt-2 text-center text-xs opacity-65">
		Heart attacks, strokes or coronary deaths prevented per 1,000 people over 10 years
	</p>
</section>
