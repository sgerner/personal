<script>
	import { onMount } from 'svelte';

	// Approximate LDL-C lowered (mg/dL) from a starting LDL of about 90 mg/dL.
	const items = [
		{
			label: 'Rosuvastatin 5 mg',
			lo: 30,
			hi: 38,
			note: '−38% (95% CI −42% to −34%) in SPORT',
			kind: 'drug'
		},
		{
			label: 'Portfolio diet',
			lo: 21,
			hi: 31,
			note: '−26 mg/dL (95% CI −31 to −21)',
			kind: 'diet'
		},
		{ label: 'Vegan vs Mediterranean diet', lo: 6, hi: 24, note: 'about −15 mg/dL', kind: 'diet' },
		{ label: 'Psyllium fiber, ~10 g/day', lo: 10, hi: 15, note: 'about −13 mg/dL', kind: 'diet' },
		{ label: 'Plant sterols, 1.5–3 g/day', lo: 7, hi: 11, note: '−7.5% to −12%', kind: 'diet' },
		{ label: 'Losing 5 kg', lo: 1.5, hi: 8.5, note: '−0.3 to −1.7 mg/dL per kg', kind: 'diet' },
		{ label: 'Oatmeal, 3 servings/day', lo: 0, hi: 5, note: 'under −5 mg/dL', kind: 'diet' },
		{
			label: 'Supplements (red yeast rice, garlic, fish oil…)',
			lo: 0,
			hi: 0,
			note: 'no better than placebo in SPORT',
			kind: 'none'
		}
	];

	const max = 40;
	const ticks = [0, 10, 20, 30, 40];
	let el = $state();
	let shown = $state(false);

	onMount(() => {
		if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
			shown = true;
			return;
		}
		const io = new IntersectionObserver(
			(e) => {
				if (e[0].isIntersecting) {
					shown = true;
					io.disconnect();
				}
			},
			{ threshold: 0.2 }
		);
		io.observe(el);
		return () => io.disconnect();
	});
</script>

<figure bind:this={el} class="my-6">
	<div class="mb-4 flex flex-wrap items-center gap-4 text-xs font-semibold opacity-80">
		<span class="inline-flex items-center gap-1.5">
			<span class="inline-block size-2.5 rounded-full bg-primary-500" aria-hidden="true"></span>
			Medication
		</span>
		<span class="inline-flex items-center gap-1.5">
			<span class="inline-block size-2.5 rounded-full bg-secondary-500" aria-hidden="true"></span>
			Diet &amp; lifestyle
		</span>
		<span class="inline-flex items-center gap-1.5">
			<span class="inline-block size-2.5 rounded-full bg-surface-500/50" aria-hidden="true"></span>
			No effect over placebo
		</span>
	</div>

	<table class="w-full text-sm">
		<caption class="sr-only">
			Approximate LDL lowered by each approach, from a start of about 90 mg/dL
		</caption>
		<thead class="sr-only">
			<tr><th>Approach</th><th>Range lowered</th></tr>
		</thead>
		<tbody class="divide-y divide-surface-500/15">
			{#each items as it, i (it.label)}
				<tr>
					<th scope="row" class="w-[42%] py-3 pr-4 text-left align-top font-semibold">
						{it.label}
					</th>
					<td class="py-3 align-top">
						<span
							class="relative block h-3 overflow-hidden rounded-full bg-surface-500/15"
							aria-hidden="true"
						>
							<span
								class="absolute inset-y-0 origin-left rounded-full transition-transform duration-700 ease-out {it.kind ===
								'drug'
									? 'bg-primary-500'
									: it.kind === 'diet'
										? 'bg-secondary-500'
										: 'bg-surface-500/50'}"
								style="left:{(it.lo / max) * 100}%;width:{Math.max(
									2,
									((it.hi - it.lo) / max) * 100
								)}%;transform:scaleX({shown ? 1 : 0});transition-delay:{i * 60}ms"
							></span>
						</span>
						<span class="mt-1.5 block text-xs opacity-70">
							{it.note}{it.hi > 0 ? ` (≈ ${it.lo}–${it.hi} mg/dL)` : ''}
						</span>
					</td>
				</tr>
			{/each}
		</tbody>
	</table>

	<div class="mt-2 grid grid-cols-[42%_1fr] text-[11px] tabular-nums opacity-55" aria-hidden="true">
		<span></span>
		<div class="flex justify-between">
			{#each ticks as t (t)}
				<span>{t}</span>
			{/each}
		</div>
	</div>

	<figcaption class="mt-3 text-xs opacity-65">
		Bars show the likely range of LDL lowered, in mg/dL, from about 90 mg/dL (scale 0–40 mg/dL).
		Diet effects add to a statin's.
	</figcaption>
</figure>
