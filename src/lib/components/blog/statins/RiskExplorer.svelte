<script>
	import { slide, fade } from 'svelte/transition';
	import { cubicOut } from 'svelte/easing';
	import { ChevronDown } from '@lucide/svelte';
	import { preventAscvd } from '$lib/blog/statins/prevent.js';
	import { REGIMENS, preventedPer1000, guidelineBand, fmt } from '$lib/blog/statins/model.js';
	import IconArray from './IconArray.svelte';

	const PRESETS = [
		{
			name: 'Healthy woman, 45',
			v: {
				age: 45,
				sex: 'female',
				totalChol: 170,
				hdl: 58,
				ldl: 90,
				sbp: 118,
				bpMeds: false,
				diabetes: false,
				smoker: false,
				egfr: 90
			}
		},
		{
			name: 'Healthy man, 40',
			v: {
				age: 40,
				sex: 'male',
				totalChol: 165,
				hdl: 48,
				ldl: 90,
				sbp: 120,
				bpMeds: false,
				diabetes: false,
				smoker: false,
				egfr: 90
			}
		},
		{
			name: 'Healthy man, 50',
			v: {
				age: 50,
				sex: 'male',
				totalChol: 170,
				hdl: 45,
				ldl: 90,
				sbp: 125,
				bpMeds: false,
				diabetes: false,
				smoker: false,
				egfr: 90
			}
		},
		{
			name: 'Man, 55, BP pills',
			v: {
				age: 55,
				sex: 'male',
				totalChol: 175,
				hdl: 40,
				ldl: 95,
				sbp: 135,
				bpMeds: true,
				diabetes: false,
				smoker: false,
				egfr: 90
			}
		},
		{
			name: 'Healthy man, 65',
			v: {
				age: 65,
				sex: 'male',
				totalChol: 170,
				hdl: 45,
				ldl: 90,
				sbp: 130,
				bpMeds: false,
				diabetes: false,
				smoker: false,
				egfr: 90
			}
		}
	];

	let p = $state({ ...PRESETS[2].v });
	let regimen = $state('rosu');
	let horizon = $state(10);
	let hasRiskFactors = $state(false);
	let showKidney = $state(false);

	const activePreset = $derived(
		PRESETS.find((preset) => Object.entries(preset.v).every(([k, val]) => p[k] === val))?.name ??
			null
	);

	const risk10 = $derived(preventAscvd(p, 10));
	const risk30 = $derived(p.age <= 59 ? preventAscvd(p, 30) : null);
	const nonHdl = $derived(p.totalChol - p.hdl);
	const band = $derived(
		guidelineBand({
			risk10,
			risk30: risk30 ?? 0,
			age: p.age,
			ldl: p.ldl,
			nonHdl,
			riskFactors: hasRiskFactors || p.smoker || p.diabetes || p.bpMeds
		})
	);

	const useRisk = $derived(horizon === 30 && risk30 !== null ? risk30 : risk10);
	const effHorizon = $derived(horizon === 30 && risk30 !== null ? 30 : 10);
	const rows = $derived(
		REGIMENS.map((r) => ({ ...r, prevented: preventedPer1000(r.id, p.ldl, useRisk) }))
	);
	const chosen = $derived(rows.find((r) => r.id === regimen));
	const untreated = $derived(useRisk * 1000);
	const nnt = $derived(chosen.prevented > 0 ? Math.round(1000 / chosen.prevented) : null);
	const maxBar = $derived(Math.max(...rows.map((r) => r.prevented), 1));

	const pct = (x) => fmt(x * 100, 1) + '%';
	const valid = $derived(p.hdl < p.totalChol && p.ldl < p.totalChol);

	const bandPreset = $derived(
		band.key === 'low' || band.key === 'none'
			? 'preset-tonal-success'
			: band.key === 'low-long' || band.key === 'borderline'
				? 'preset-tonal-warning'
				: 'preset-tonal-primary'
	);
</script>

<section aria-labelledby="explorer-title">
	<div>
		<p
			class="text-xs font-bold tracking-[0.25em] text-secondary-700 uppercase dark:text-secondary-300"
		>
			Interactive
		</p>
		<h2 id="explorer-title" class="mt-1 text-3xl font-extrabold tracking-tight sm:text-4xl">
			Estimate your own risk and benefit
		</h2>
		<p class="mt-2 max-w-2xl text-sm leading-relaxed opacity-75">
			Uses the American Heart Association's PREVENT equations and this report's benefit model.
			Nothing you enter leaves your browser. It is an educational estimate, not medical advice.
		</p>
	</div>

	<fieldset class="mt-6">
		<legend class="text-xs font-bold tracking-[0.18em] uppercase opacity-70">
			Start from an example
		</legend>
		<div class="mt-2.5 flex flex-wrap gap-2">
			{#each PRESETS as preset (preset.name)}
				<button
					type="button"
					class="chip {activePreset === preset.name
						? 'preset-filled-primary-500'
						: 'preset-outlined-surface-500'}"
					onclick={() => (p = { ...preset.v })}
				>
					{preset.name}
				</button>
			{/each}
		</div>
	</fieldset>

	<div class="mt-8 grid gap-10 lg:grid-cols-[minmax(0,0.9fr)_minmax(0,1.1fr)] lg:items-start">
		<form
			class="grid content-start items-start gap-x-6 gap-y-5 sm:grid-cols-2"
			onsubmit={(e) => e.preventDefault()}
			aria-label="Your risk factors"
		>
			<label class="grid gap-1.5 text-sm font-semibold">
				<span class="flex items-center justify-between gap-2">
					<span>Age</span>
					<output class="badge preset-tonal-surface font-extrabold tabular-nums">{p.age}</output>
				</span>
				<input
					type="range"
					min="30"
					max="79"
					bind:value={p.age}
					class="w-full accent-primary-500"
					aria-valuetext="{p.age} years"
				/>
			</label>

			<fieldset class="grid gap-1.5 text-sm font-semibold">
				<legend class="mb-1">Sex</legend>
				<div class="flex gap-2" role="radiogroup">
					<label
						class="chip flex-1 cursor-pointer justify-center {p.sex === 'female'
							? 'preset-filled-primary-500'
							: 'preset-tonal-surface'}"
					>
						<input type="radio" bind:group={p.sex} value="female" class="sr-only" />
						Female
					</label>
					<label
						class="chip flex-1 cursor-pointer justify-center {p.sex === 'male'
							? 'preset-filled-primary-500'
							: 'preset-tonal-surface'}"
					>
						<input type="radio" bind:group={p.sex} value="male" class="sr-only" />
						Male
					</label>
				</div>
			</fieldset>

			<label class="grid gap-1.5 text-sm font-semibold">
				<span class="flex items-center justify-between gap-2">
					<span>Total cholesterol</span>
					<output class="badge preset-tonal-surface font-extrabold tabular-nums">
						{p.totalChol} mg/dL
					</output>
				</span>
				<input
					type="range"
					min="120"
					max="320"
					step="5"
					bind:value={p.totalChol}
					class="w-full accent-primary-500"
					aria-valuetext="{p.totalChol} milligrams per deciliter"
				/>
			</label>

			<label class="grid gap-1.5 text-sm font-semibold">
				<span class="flex items-center justify-between gap-2">
					<span>HDL cholesterol</span>
					<output class="badge preset-tonal-surface font-extrabold tabular-nums"
						>{p.hdl} mg/dL</output
					>
				</span>
				<input
					type="range"
					min="20"
					max="100"
					bind:value={p.hdl}
					class="w-full accent-primary-500"
					aria-valuetext="{p.hdl} milligrams per deciliter"
				/>
			</label>

			<label class="grid gap-1.5 text-sm font-semibold">
				<span class="flex items-center justify-between gap-2">
					<span>LDL cholesterol</span>
					<output class="badge preset-tonal-surface font-extrabold tabular-nums"
						>{p.ldl} mg/dL</output
					>
				</span>
				<input
					type="range"
					min="50"
					max="190"
					step="5"
					bind:value={p.ldl}
					class="w-full accent-primary-500"
					aria-valuetext="{p.ldl} milligrams per deciliter"
				/>
			</label>

			<label class="grid gap-1.5 text-sm font-semibold">
				<span class="flex items-center justify-between gap-2">
					<span>Systolic BP</span>
					<output class="badge preset-tonal-surface font-extrabold tabular-nums"
						>{p.sbp} mmHg</output
					>
				</span>
				<input
					type="range"
					min="90"
					max="200"
					bind:value={p.sbp}
					class="w-full accent-primary-500"
					aria-valuetext="{p.sbp} millimeters of mercury"
				/>
			</label>

			<div class="grid gap-2.5 sm:col-span-2">
				<span class="text-sm font-semibold">Check any that apply</span>
				<div class="flex flex-wrap gap-x-5 gap-y-2.5 text-sm">
					<label class="inline-flex cursor-pointer items-center gap-2">
						<input type="checkbox" bind:checked={p.bpMeds} class="checkbox" />
						<span>Blood-pressure medicine</span>
					</label>
					<label class="inline-flex cursor-pointer items-center gap-2">
						<input type="checkbox" bind:checked={p.smoker} class="checkbox" />
						<span>Currently smoke</span>
					</label>
					<label class="inline-flex cursor-pointer items-center gap-2">
						<input type="checkbox" bind:checked={p.diabetes} class="checkbox" />
						<span>Have diabetes</span>
					</label>
					<label class="inline-flex cursor-pointer items-center gap-2">
						<input type="checkbox" bind:checked={hasRiskFactors} class="checkbox" />
						<span>Other risk factor (e.g. family history, high Lp(a))</span>
					</label>
				</div>
			</div>

			<div class="border-t border-surface-500/20 pt-4 sm:col-span-2">
				<button
					type="button"
					class="flex w-full cursor-pointer items-center justify-between gap-2 text-left text-sm font-semibold opacity-80 hover:opacity-100"
					aria-expanded={showKidney}
					aria-controls="kidney-panel"
					onclick={() => (showKidney = !showKidney)}
				>
					<span>Kidney function (optional)</span>
					<ChevronDown
						size={16}
						class="shrink-0 transition-transform duration-200 {showKidney ? 'rotate-180' : ''}"
						aria-hidden="true"
					/>
				</button>
				{#if showKidney}
					<div id="kidney-panel" transition:slide={{ duration: 200, easing: cubicOut }}>
						<label class="mt-3 grid gap-1.5 text-sm font-semibold">
							<span class="flex items-center justify-between gap-2">
								<span>eGFR</span>
								<output class="badge preset-tonal-surface font-extrabold tabular-nums">
									{p.egfr} mL/min
								</output>
							</span>
							<input
								type="range"
								min="15"
								max="120"
								bind:value={p.egfr}
								class="w-full accent-primary-500"
								aria-valuetext={p.egfr}
							/>
						</label>
					</div>
				{/if}
			</div>
		</form>

		<div class="space-y-6 lg:border-l lg:border-surface-500/20 lg:pl-8" aria-live="polite">
			{#if !valid}
				<p
					class="card preset-tonal-warning p-4 text-sm font-medium"
					transition:fade={{ duration: 150 }}
				>
					HDL and LDL must be lower than total cholesterol.
				</p>
			{:else}
				<div class="grid grid-cols-2 divide-x divide-surface-500/20">
					<div class="pr-4">
						<p class="text-[11px] font-bold tracking-[0.18em] uppercase opacity-70">10-year risk</p>
						<p class="mt-1 text-4xl font-black tracking-tight tabular-nums sm:text-5xl">
							{pct(risk10)}
						</p>
						<p class="mt-1 text-xs opacity-65">US adults 30–59 average 2.0%</p>
					</div>
					<div class="pl-5">
						<p class="text-[11px] font-bold tracking-[0.18em] uppercase opacity-70">30-year risk</p>
						<p class="mt-1 text-4xl font-black tracking-tight tabular-nums sm:text-5xl">
							{risk30 === null ? '—' : pct(risk30)}
						</p>
						<p class="mt-1 text-xs opacity-65">
							{risk30 === null ? 'Only estimated to age 59' : 'Average 9.7%'}
						</p>
					</div>
				</div>

				<div class="card {bandPreset} p-4">
					<p class="text-xs font-bold tracking-[0.18em] uppercase">
						2026 guideline: {band.label}
					</p>
					<p class="mt-1 text-sm leading-relaxed">{band.text}</p>
				</div>

				<div class="flex flex-wrap items-center gap-x-4 gap-y-3">
					<div class="flex flex-wrap items-center gap-1.5" role="radiogroup" aria-label="Treatment">
						{#each REGIMENS as r (r.id)}
							<button
								type="button"
								class="chip {regimen === r.id
									? 'preset-filled-primary-500'
									: 'preset-tonal-surface'}"
								onclick={() => (regimen = r.id)}
							>
								{r.label}
							</button>
						{/each}
					</div>

					<div class="flex items-center gap-1.5" role="radiogroup" aria-label="Time horizon">
						<button
							type="button"
							class="chip {horizon === 10
								? 'preset-filled-secondary-500'
								: 'preset-outlined-surface-500'}"
							onclick={() => (horizon = 10)}
						>
							10 yrs
						</button>
						<button
							type="button"
							disabled={risk30 === null}
							class="chip {effHorizon === 30
								? 'preset-filled-secondary-500'
								: 'preset-outlined-surface-500'} disabled:cursor-not-allowed disabled:opacity-40"
							onclick={() => (horizon = 30)}
						>
							30 yrs
						</button>
					</div>
				</div>

				<p class="text-base leading-relaxed sm:text-lg">
					Of 1,000 people like you, about
					<strong class="font-extrabold text-secondary-700 tabular-nums dark:text-secondary-300">
						{fmt(untreated, 0)}
					</strong>
					would have a heart attack, stroke or coronary death in {effHorizon} years without treatment.
					{chosen.label} would prevent about
					<strong class="font-extrabold text-secondary-700 tabular-nums dark:text-secondary-300">
						{fmt(chosen.prevented)}
					</strong>{#if nnt}&nbsp;— roughly 1 in {nnt.toLocaleString('en-US')} people treated{/if}.
				</p>

				<IconArray
					avoided={chosen.prevented}
					anyway={untreated - chosen.prevented}
					label="{chosen.label}, {effHorizon} years"
				/>

				<div class="pt-2">
					<p class="text-xs font-bold tracking-[0.18em] uppercase opacity-70">
						Events prevented per 1,000 by treatment
					</p>
					<ul class="mt-3 space-y-2.5">
						{#each rows as r (r.id)}
							<li class="grid grid-cols-[8.5rem_1fr_3rem] items-center gap-3 text-sm">
								<span class={r.id === regimen ? 'font-bold' : 'opacity-80'}>{r.label}</span>
								<span
									class="block h-2.5 overflow-hidden rounded-full bg-surface-500/15"
									aria-hidden="true"
								>
									<span
										class="block h-full rounded-full transition-[width] duration-500 ease-out {r.id ===
										regimen
											? 'bg-secondary-500'
											: 'bg-primary-400/60'}"
										style="width:{(r.prevented / maxBar) * 100}%"
									></span>
								</span>
								<span class="text-right font-bold tabular-nums">{fmt(r.prevented)}</span>
							</li>
						{/each}
					</ul>
				</div>

				<p class="text-xs leading-relaxed opacity-65">
					Assumes untreated LDL of {p.ldl} mg/dL, a 41% drop with rosuvastatin 5 mg, 19% with ezetimibe
					alone, and 22% fewer events per 38.7 mg/dL lowered (CTT). Counts heart attacks, strokes and
					coronary deaths. Survival benefit is not proven at low risk.
				</p>
			{/if}
		</div>
	</div>
</section>
