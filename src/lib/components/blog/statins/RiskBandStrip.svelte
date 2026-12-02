<script>
	import { fade } from 'svelte/transition';

	// 10-year PREVENT risk scale with the 2026 ACC/AHA bands and the example people placed on it.
	const MAX = 10;
	const bands = [
		{ from: 0, to: 3, label: 'Low', action: 'Lifestyle first', fill: 'fill-success-500/25' },
		{
			from: 3,
			to: 5,
			label: 'Borderline',
			action: 'Enhancers can tip it',
			fill: 'fill-warning-500/25'
		},
		{
			from: 5,
			to: 10,
			label: 'Intermediate',
			action: 'Statin recommended',
			fill: 'fill-primary-500/25'
		}
	];
	const people = [
		{ who: 'Woman 45', r: 0.6, r30: '4.7%', long: false },
		{ who: 'Man 40', r: 0.8, r30: '5.6%', long: false },
		{ who: 'Man 50', r: 1.9, r30: '11.6%', long: true },
		{ who: 'Man 45, smoker', r: 2.2, r30: '12.1%', long: true },
		{ who: 'Man 55, BP pills', r: 4.2, r30: '19.4%', long: true },
		{ who: 'Man 65', r: 5.8, r30: '—', long: false }
	];

	let activeIndex = $state(null);

	const x = (v) => 20 + (v / MAX) * 720;
	const summary =
		'Ten-year risk scale. Low under 3%: lifestyle first. Borderline 3 to 5%: risk enhancers can justify a statin. Intermediate 5 to 10%: statin recommended. ' +
		people.map((p) => `${p.who} at ${p.r}%`).join(', ') +
		'. Man 50, Man 45 smoker and Man 55 also have a 30-year risk of 10% or more.';
</script>

<figure>
	<div class="overflow-x-auto pb-1">
		<svg viewBox="0 0 760 212" role="img" aria-label={summary} class="h-auto w-full min-w-[34rem]">
			{#each bands as b (b.label)}
				<rect x={x(b.from)} y="70" width={x(b.to) - x(b.from)} height="34" rx="4" class={b.fill} />
				<text
					x={(x(b.from) + x(b.to)) / 2}
					y="92"
					text-anchor="middle"
					class="fill-current text-[13px] font-extrabold"
				>
					{b.label}
				</text>
				<text
					x={(x(b.from) + x(b.to)) / 2}
					y="124"
					text-anchor="middle"
					class="fill-current text-[11.5px] opacity-70"
				>
					{b.action}
				</text>
			{/each}

			{#each [0, 1, 2, 3, 4, 5, 6, 7, 8, 9, 10] as t (t)}
				<text
					x={x(t)}
					y="146"
					text-anchor="middle"
					class="fill-current text-[11px] tabular-nums opacity-60"
				>
					{t}%
				</text>
			{/each}

			{#each people as p, i (p.who)}
				{@const up = i % 2 === 0}
				{@const isActive = activeIndex === i}
				<g
					role="presentation"
					class="cursor-pointer transition-opacity duration-150 {activeIndex !== null && !isActive
						? 'opacity-40'
						: 'opacity-100'}"
					onmouseenter={() => (activeIndex = i)}
					onmouseleave={() => (activeIndex = null)}
				>
					<line
						x1={x(p.r)}
						x2={x(p.r)}
						y1={up ? 42 : 104}
						y2={up ? 70 : 170}
						class="stroke-current opacity-35"
					/>
					<circle
						cx={x(p.r)}
						cy={up ? 70 : 104}
						r={isActive ? 8 : 6}
						class="fill-current transition-all duration-150 {p.long
							? 'stroke-secondary-500 stroke-[3.5]'
							: ''}"
					/>
					<text
						x={x(p.r)}
						y={up ? 32 : 188}
						text-anchor="middle"
						class="fill-current text-[12px] font-bold"
					>
						{p.who}
					</text>
				</g>
			{/each}
		</svg>
	</div>

	<div class="mt-2 flex flex-wrap items-center justify-between gap-2 text-xs opacity-75">
		<figcaption>
			10-year risk from the PREVENT equations.
			<span
				class="mx-1 inline-block size-3 rounded-full bg-current align-[-2px] ring-2 ring-secondary-500"
				aria-hidden="true"
			></span>
			Ringed dots also have a 30-year risk of 10% or more, where the guideline calls a statin reasonable
			even at low 10-year risk.
		</figcaption>
		{#if activeIndex !== null}
			{@const p = people[activeIndex]}
			<span
				class="badge preset-tonal-secondary font-semibold tabular-nums"
				transition:fade={{ duration: 150 }}
			>
				{p.who}: {p.r}% (10-yr) · {p.r30} (30-yr)
			</span>
		{/if}
	</div>
</figure>
