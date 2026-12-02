<script>
	// Illustration of cumulative LDL exposure ("LDL-years"). Plaque thickness is drawn in
	// proportion to LDL × years above a nominal start; it is a teaching picture, not a model.
	let ldl = $state(100);
	let start = $state(60); // age treatment would start lowering LDL; 70 = never
	let lowered = $state(60);

	const exposure = $derived.by(() => {
		// mg/dL·years from age 20 to 70
		const before = Math.max(0, Math.min(start, 70) - 20) * ldl;
		const after = Math.max(0, 70 - Math.max(start, 20)) * lowered;
		return before + after;
	});
	const baseline = 50 * 100; // 100 mg/dL from 20 to 70
	const ratio = $derived(exposure / baseline);
	const plaque = $derived(Math.min(34, ratio * 18));
	const particles = Array.from({ length: 28 }, (_, i) => ({
		y: 70 + ((i * 37) % 60),
		d: 3 + ((i * 7) % 5),
		delay: -((i * 0.53) % 6)
	}));
	const visible = $derived(Math.round((ldl / 190) * particles.length + 4));
</script>

<figure aria-labelledby="artery-title">
	<p
		class="text-xs font-bold tracking-[0.25em] text-secondary-700 uppercase dark:text-secondary-300"
	>
		Illustration
	</p>
	<h3 id="artery-title" class="mt-1 text-xl font-extrabold tracking-tight sm:text-2xl">
		It's the dose over a lifetime
	</h3>
	<p class="mt-2 max-w-2xl text-sm leading-relaxed opacity-75">
		Plaque grows with how much LDL your arteries see, multiplied by how many years they see it. That
		is why genetics favor lowering LDL earlier. Drag the controls to compare.
	</p>

	<svg viewBox="0 0 640 200" class="mt-5 block h-auto w-full" aria-hidden="true">
		<defs>
			<linearGradient id="artery-wall" x1="0" y1="0" x2="0" y2="1">
				<stop offset="0" stop-color="var(--color-error-500)" stop-opacity="0.55" />
				<stop offset="1" stop-color="var(--color-error-700)" stop-opacity="0.78" />
			</linearGradient>
		</defs>
		<rect x="0" y="30" width="640" height="26" fill="url(#artery-wall)" rx="2" />
		<rect x="0" y="144" width="640" height="26" fill="url(#artery-wall)" rx="2" />
		<path d="M140 56 Q 320 {56 + plaque * 1.4} 500 56 Z" class="plaque fill-warning-400/85" />
		<path d="M200 144 Q 330 {144 - plaque} 460 144 Z" class="plaque fill-warning-400/85" />
		{#each particles.slice(0, visible) as p, i (i)}
			<circle
				cx={(i * 23) % 640}
				cy={p.y}
				r={p.d}
				class="ldl fill-warning-400/90"
				style="--x:{(i * 23) % 640}px;animation-delay:{p.delay}s"
			/>
		{/each}
	</svg>

	<div class="mt-5 grid gap-5 sm:grid-cols-3">
		<label class="grid gap-1.5 text-sm font-semibold">
			<span class="flex items-center justify-between gap-2">
				<span>Untreated LDL</span>
				<output class="badge preset-tonal-surface font-extrabold tabular-nums">{ldl} mg/dL</output>
			</span>
			<input
				type="range"
				min="60"
				max="190"
				step="5"
				bind:value={ldl}
				class="w-full accent-primary-500"
				aria-valuetext="{ldl} milligrams per deciliter"
			/>
		</label>

		<label class="grid gap-1.5 text-sm font-semibold">
			<span class="flex items-center justify-between gap-2">
				<span>Age LDL is lowered</span>
				<output class="badge preset-tonal-surface font-extrabold tabular-nums">
					{start >= 70 ? 'Never' : `Age ${start}`}
				</output>
			</span>
			<input
				type="range"
				min="20"
				max="70"
				step="5"
				bind:value={start}
				class="w-full accent-primary-500"
				aria-valuetext={start >= 70 ? 'never' : `age ${start}`}
			/>
		</label>

		<label class="grid gap-1.5 text-sm font-semibold">
			<span class="flex items-center justify-between gap-2">
				<span>LDL after lowering</span>
				<output class="badge preset-tonal-surface font-extrabold tabular-nums"
					>{lowered} mg/dL</output
				>
			</span>
			<input
				type="range"
				min="40"
				max="130"
				step="5"
				bind:value={lowered}
				class="w-full accent-primary-500"
				aria-valuetext="{lowered} milligrams per deciliter"
			/>
		</label>
	</div>

	<figcaption
		class="mt-5 border-l-2 border-secondary-500 pl-4 text-sm leading-relaxed"
		aria-live="polite"
	>
		From age 20 to 70 this adds up to
		<strong class="tabular-nums">{Math.round(exposure).toLocaleString('en-US')}</strong>
		mg/dL-years of LDL exposure: <strong class="tabular-nums">{Math.round(ratio * 100)}%</strong> of someone
		who stays at 100 mg/dL. Lifelong genetic differences of this kind are linked to large differences
		in heart disease; how much a pill started in midlife captures is less certain.
	</figcaption>
</figure>

<style>
	.plaque {
		transition: d 600ms cubic-bezier(0.2, 0.8, 0.2, 1);
	}
	.ldl {
		animation: flow 6s linear infinite;
	}
	@keyframes flow {
		from {
			transform: translateX(calc(-1 * var(--x) - 20px));
		}
		to {
			transform: translateX(calc(660px - var(--x)));
		}
	}
	@media (prefers-reduced-motion: reduce) {
		.ldl {
			animation: none;
		}
	}
</style>
