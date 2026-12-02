<script>
	// Proportional risk reduction per 38.7 mg/dL (1 mmol/L) lower LDL, by source of evidence.
	const rows = [
		{
			label: 'Born with lower LDL (genetics, lifelong)',
			v: 54.5,
			note: 'Ference 2012, 312,321 people',
			key: 'gen'
		},
		{
			label: 'Statin trials without heart disease (~5 yrs)',
			v: 30,
			note: 'Kalra 2026',
			key: 'trial'
		},
		{ label: 'All statin trials (~5 yrs)', v: 21, note: 'CTT 2012, 27 trials', key: 'trial' }
	];
	const summary = rows.map((r) => `${r.label}: ${r.v}% lower risk`).join('; ');
</script>

<figure class="my-6 border-y border-surface-500/20 py-5">
	<p class="text-sm font-extrabold tracking-tight">Lower risk per 38.7 mg/dL of lower LDL</p>
	<div class="mt-4 grid gap-3.5" role="img" aria-label={summary}>
		{#each rows as r (r.label)}
			<div
				class="grid grid-cols-[1fr_3.5rem] items-center gap-x-3 gap-y-1.5 sm:grid-cols-[minmax(10rem,15rem)_1fr_3.5rem]"
			>
				<span class="col-span-2 text-sm leading-snug font-semibold sm:col-span-1">
					{r.label}
					<small class="block text-xs font-normal opacity-65">{r.note}</small>
				</span>
				<span class="block h-3.5 overflow-hidden rounded-full bg-surface-500/15">
					<span
						class="block h-full rounded-full {r.key === 'gen'
							? 'bg-primary-500'
							: 'bg-primary-400/60'}"
						style="width:{(r.v / 60) * 100}%"
					></span>
				</span>
				<span class="text-right text-sm font-black tabular-nums">{r.v}%</span>
			</div>
		{/each}
	</div>
	<figcaption class="mt-4 text-xs leading-relaxed opacity-75">
		The same LDL difference matters about twice as much when it lasts a lifetime. That is the case
		for starting earlier; how much of it a midlife pill recovers is unknown.
	</figcaption>
</figure>
