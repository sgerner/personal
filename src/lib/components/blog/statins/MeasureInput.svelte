<script>
	/**
	 * A measurement the reader may not know. Modes: unknown | low | typical | high | exact.
	 * `presets` gives the value used for low / typical / high.
	 */
	let {
		id,
		label,
		unit,
		presets,
		min,
		max,
		step = 1,
		hint = '',
		mode = $bindable('typical'),
		value = $bindable(0)
	} = $props();

	const choices = [
		{ key: 'unknown', text: "Don't know" },
		{ key: 'low', text: 'Low' },
		{ key: 'typical', text: 'Typical' },
		{ key: 'high', text: 'High' },
		{ key: 'exact', text: 'Enter number' }
	];

	function pick(key) {
		if (key === 'exact' && mode !== 'exact') {
			value = mode === 'unknown' ? presets.typical : presets[mode];
		}
		mode = key;
	}
</script>

<fieldset class="measure">
	<legend>
		<span>{label}</span>
		<span class="now">
			{#if mode === 'exact'}{value} {unit}{:else if mode === 'unknown'}using a range{:else}≈ {presets[
					mode
				]}
				{unit}{/if}
		</span>
	</legend>
	<div class="opts" role="radiogroup" aria-label="{label}: how do you want to enter it?">
		{#each choices as c}
			<label class="opt" class:on={mode === c.key}>
				<input
					type="radio"
					name="{id}-mode"
					value={c.key}
					checked={mode === c.key}
					onchange={() => pick(c.key)}
				/>
				{c.text}
			</label>
		{/each}
	</div>
	{#if mode === 'exact'}
		<div class="exact">
			<input
				type="range"
				{min}
				{max}
				{step}
				bind:value
				aria-label="{label} in {unit}"
				aria-valuetext="{value} {unit}"
			/>
			<input
				type="number"
				class="num"
				{min}
				{max}
				{step}
				bind:value
				aria-label="{label}, exact value in {unit}"
			/>
		</div>
	{/if}
	{#if hint}<p class="hint">{hint}</p>{/if}
</fieldset>

<style>
	.measure {
		display: grid;
		gap: 0.45rem;
		min-width: 0;
	}
	legend {
		display: flex;
		width: 100%;
		justify-content: space-between;
		gap: 0.5rem;
		font-size: 0.9rem;
		font-weight: 700;
		margin-bottom: 0.4rem;
	}
	.now {
		font-weight: 800;
		font-variant-numeric: tabular-nums;
		opacity: 0.85;
		white-space: nowrap;
	}
	.opts {
		display: flex;
		flex-wrap: wrap;
		gap: 0.3rem;
	}
	.opt {
		position: relative;
		display: inline-flex;
		align-items: center;
		border-radius: 999px;
		border: 1px solid rgb(100 116 139 / 0.35);
		padding: 0.3rem 0.7rem;
		font-size: 0.78rem;
		font-weight: 600;
		cursor: pointer;
		transition:
			background 150ms ease,
			border-color 150ms ease;
	}
	.opt input {
		position: absolute;
		opacity: 0;
		inset: 0;
		cursor: pointer;
	}
	.opt:has(input:focus-visible) {
		outline: 2px solid rgb(214 255 75 / 0.95);
		outline-offset: 2px;
	}
	.opt.on {
		background: rgb(139 92 246 / 0.28);
		border-color: rgb(139 92 246 / 0.8);
	}
	.exact {
		display: grid;
		grid-template-columns: 1fr 5rem;
		gap: 0.6rem;
		align-items: center;
	}
	input[type='range'] {
		accent-color: #8b5cf6;
		min-height: 1.75rem;
	}
	.num {
		border-radius: 0.5rem;
		border: 1px solid rgb(100 116 139 / 0.4);
		background: transparent;
		padding: 0.3rem 0.5rem;
		font-size: 0.9rem;
		font-variant-numeric: tabular-nums;
	}
	.hint {
		font-size: 0.75rem;
		opacity: 0.65;
	}
</style>
