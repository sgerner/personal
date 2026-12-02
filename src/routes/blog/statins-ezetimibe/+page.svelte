<script>
	import { onMount } from 'svelte';
	import { slide } from 'svelte/transition';
	import { cubicOut } from 'svelte/easing';
	import Seo from '$lib/components/meta/Seo.svelte';
	import { POSTS, formatDate } from '$lib/blog/posts.js';
	import { SOURCE_GROUPS } from '$lib/blog/statins/sources.js';
	import RiskExplorer from '$lib/components/blog/statins/RiskExplorer.svelte';
	import IconArray from '$lib/components/blog/statins/IconArray.svelte';
	import ModelExplorer from '$lib/components/blog/statins/ModelExplorer.svelte';
	import LifestyleChart from '$lib/components/blog/statins/LifestyleChart.svelte';
	import ArteryExposure from '$lib/components/blog/statins/ArteryExposure.svelte';
	import RiskBandStrip from '$lib/components/blog/statins/RiskBandStrip.svelte';
	import LifelongVsTrials from '$lib/components/blog/statins/LifelongVsTrials.svelte';
	import {
		FileDown,
		Calculator,
		ArrowUpRight,
		Clock,
		BookOpen,
		ChevronDown,
		ArrowLeft
	} from '@lucide/svelte';

	const post = POSTS.find((p) => p.slug === 'statins-ezetimibe');

	const toc = [
		{ id: 'bottom-line', label: 'Bottom line' },
		{ id: 'at-a-glance', label: 'Who benefits' },
		{ id: 'calculator', label: 'Your own estimate' },
		{ id: 'deciding', label: 'Making the call' },
		{ id: 'tests', label: 'Tests that settle it' },
		{ id: 'lifestyle', label: 'Lifestyle & supplements' },
		{ id: 'starting', label: 'If you start' },
		{ id: 'evidence', label: 'The evidence' },
		{ id: 'glossary', label: 'Glossary' },
		{ id: 'sources', label: 'Sources' }
	];

	const profiles = [
		{
			who: 'Woman, 45, healthy',
			r10: '0.6%',
			r30: '4.7%',
			band: 'Low: lifestyle first',
			p10: '1.4 / 1.7',
			p30: '10'
		},
		{
			who: 'Man, 40, healthy',
			r10: '0.8%',
			r30: '5.6%',
			band: 'Low: lifestyle first',
			p10: '1.6 / 2.0',
			p30: '12'
		},
		{
			who: 'Man, 50, healthy',
			r10: '1.9%',
			r30: '11.6%',
			band: 'Low now, high over 30 years: statin reasonable',
			p10: '4.0 / 5.0',
			p30: '24'
		},
		{
			who: 'Man, 45, smoker',
			r10: '2.2%',
			r30: '12.1%',
			band: 'Statin reasonable; quitting matters more',
			p10: '4.6 / 5.7',
			p30: '26'
		},
		{
			who: 'Man, 55, blood-pressure pills',
			r10: '4.2%',
			r30: '19.4%',
			band: 'Borderline: enhancers can tip it',
			p10: '8.9 / 11.1',
			p30: '41'
		},
		{
			who: 'Man, 65, healthy',
			r10: '5.8%',
			r30: '—',
			band: 'Intermediate: statin recommended',
			p10: '12.3 / 15.3',
			p30: '—'
		}
	];

	let active = $state('bottom-line');
	let progress = $state(0);
	let openEvidence = $state({
		genetics: true,
		trials: false,
		ezetimibe: false,
		safety: false,
		math: false,
		contested: false
	});

	function toggleEvidence(key) {
		openEvidence[key] = !openEvidence[key];
	}

	onMount(() => {
		// This site scrolls <body> rather than the window, so read whichever is scrolling.
		const onScroll = () => {
			const el = [document.body, document.documentElement].reduce((a, b) =>
				b.scrollHeight - b.clientHeight > a.scrollHeight - a.clientHeight ? b : a
			);
			progress = Math.min(1, el.scrollTop / Math.max(1, el.scrollHeight - el.clientHeight));
		};
		window.addEventListener('scroll', onScroll, { passive: true });
		document.body.addEventListener('scroll', onScroll, { passive: true });
		onScroll();
		const io = new IntersectionObserver(
			(entries) => {
				for (const e of entries) if (e.isIntersecting) active = e.target.id;
			},
			{ rootMargin: '-20% 0px -70% 0px' }
		);
		toc.forEach((t) => {
			const el = document.getElementById(t.id);
			if (el) io.observe(el);
		});
		return () => {
			window.removeEventListener('scroll', onScroll);
			document.body.removeEventListener('scroll', onScroll);
			io.disconnect();
		};
	});

	const articleLd = JSON.stringify({
		'@context': 'https://schema.org',
		'@type': 'Article',
		headline: post.title,
		description: post.dek,
		datePublished: post.date,
		author: { '@type': 'Person', name: 'Steven Gerner' }
	}).replaceAll('<', '\\u003c');
</script>

<Seo title={post.title} description={post.dek} />
<svelte:head>
	<!-- eslint-disable-next-line svelte/no-at-html-tags -- static JSON-LD built from our own constants -->
	{@html '<script type="application/ld+json">' + articleLd + '</' + 'script>'}
</svelte:head>

<!-- Reading progress bar -->
<div
	class="fixed inset-x-0 top-0 z-[70] h-[3px] origin-left bg-gradient-to-r from-primary-500 to-secondary-500 print:hidden"
	style="transform:scaleX({progress})"
	aria-hidden="true"
></div>

<!-- Hero -->
<div class="bg-gradient-to-b from-black/60 via-black/35 to-transparent">
	<div
		class="mx-auto grid max-w-7xl px-4 pt-12 pb-8 sm:px-8 lg:grid-cols-[minmax(0,1fr)_13.5rem] lg:gap-10 lg:pt-16 lg:pb-10"
	>
		<header class="min-w-0">
			<a
				href="/blog"
				class="inline-flex items-center gap-1.5 text-xs font-bold tracking-[0.25em] text-secondary-300 uppercase hover:underline"
			>
				<ArrowLeft size={14} aria-hidden="true" />
				Blog
			</a>

			<p class="mt-5 text-xs font-bold tracking-[0.3em] text-white/75 uppercase">
				Evidence review · Heart health
			</p>

			<h1
				class="mt-3 max-w-3xl text-4xl leading-[1.04] font-extrabold tracking-tight text-balance text-white drop-shadow-lg sm:text-5xl lg:text-6xl"
			>
				Lowering already-good cholesterol:
				<span class="text-secondary-300">is a low-dose statin worth it?</span>
			</h1>

			<p class="mt-4 max-w-2xl text-base leading-relaxed text-white/90 sm:text-lg">{post.dek}</p>

			<div class="mt-6 flex flex-wrap items-center gap-3">
				<a href="#calculator" class="btn preset-filled-secondary-500 font-bold">
					<Calculator size={17} aria-hidden="true" />
					Estimate your risk
				</a>
				<a
					href={post.pdf}
					download
					class="btn preset-outlined-surface-200-800 bg-black/25 text-white backdrop-blur-sm"
				>
					<FileDown size={17} aria-hidden="true" />
					Download the PDF report
				</a>
			</div>

			<div class="mt-6 flex flex-wrap items-center gap-x-5 gap-y-2 text-sm text-white/80">
				<span>By Steven Gerner</span>
				<time datetime={post.date}>{formatDate(post.date)}</time>
				<span class="inline-flex items-center gap-1.5">
					<Clock size={14} aria-hidden="true" />
					{post.readingMinutes} min read
				</span>
				<span class="inline-flex items-center gap-1.5">
					<BookOpen size={14} aria-hidden="true" />
					{SOURCE_GROUPS.reduce((n, g) => n + g.items.length, 0)} cited sources
				</span>
			</div>
		</header>
	</div>
</div>

<!-- Mobile quick-jump strip -->
<nav
	class="sticky top-0 z-30 mx-auto max-w-7xl px-4 pb-4 sm:px-8 lg:hidden print:hidden"
	aria-label="On this page"
>
	<div class="editorial-surface flex gap-1.5 overflow-x-auto rounded-xl p-2">
		{#each toc as t (t.id)}
			<a
				href="#{t.id}"
				class="chip shrink-0 text-xs font-semibold {active === t.id
					? 'preset-filled-primary-500'
					: 'preset-tonal-surface'}"
				aria-current={active === t.id ? 'location' : undefined}
			>
				{t.label}
			</a>
		{/each}
	</div>
</nav>

<div class="mx-auto grid max-w-7xl gap-10 px-4 pb-24 sm:px-8 lg:grid-cols-[minmax(0,1fr)_13.5rem]">
	<!-- Unified Editorial Reading Canvas (aligned flush with hero) -->
	<article
		class="editorial-surface min-w-0 divide-y divide-surface-500/20 rounded-2xl px-6 sm:px-10 lg:px-12"
	>
		<!-- 1. Bottom line -->
		<section id="bottom-line" class="scroll-mt-20 py-10 sm:py-12">
			<p
				class="text-xs font-bold tracking-[0.25em] text-secondary-700 uppercase dark:text-secondary-300"
			>
				The short answer
			</p>
			<h2 class="mt-1 text-3xl font-extrabold tracking-tight text-balance sm:text-4xl">
				Bottom line
			</h2>
			<p class="mt-4 max-w-[68ch] text-lg leading-relaxed sm:text-xl">
				For a healthy adult whose untreated LDL is 70–99 mg/dL, rosuvastatin 5 mg would prevent
				roughly <strong>1 to 12</strong> heart attacks, strokes or coronary deaths per 1,000 people over
				10 years. Where you fall depends on your risk, not your cholesterol: about 1–2 for a healthy 40-something,
				4 for a healthy 50-year-old man, 12 for a healthy 65-year-old man. Adding ezetimibe prevents about
				a quarter more.
			</p>

			<dl
				class="mt-8 grid grid-cols-2 gap-x-6 gap-y-6 border-y border-surface-500/20 py-6 sm:grid-cols-4"
			>
				<div class="flex flex-col-reverse justify-end">
					<dt class="mt-1.5 text-xs leading-snug opacity-75">
						Events prevented per 1,000 over 10 years
					</dt>
					<dd
						class="text-3xl font-black tracking-tight text-primary-600 tabular-nums sm:text-4xl dark:text-secondary-300"
					>
						1–12
					</dd>
				</div>
				<div class="flex flex-col-reverse justify-end">
					<dt class="mt-1.5 text-xs leading-snug opacity-75">LDL drop on rosuvastatin 5 mg</dt>
					<dd class="text-3xl font-black tracking-tight tabular-nums sm:text-4xl">~41%</dd>
				</div>
				<div class="flex flex-col-reverse justify-end">
					<dt class="mt-1.5 text-xs leading-snug opacity-75">
						Muscle symptoms caused by the drug, first year
					</dt>
					<dd class="text-3xl font-black tracking-tight tabular-nums sm:text-4xl">~1 in 100</dd>
				</div>
				<div class="flex flex-col-reverse justify-end">
					<dt class="mt-1.5 text-xs leading-snug opacity-75">Cost per month, generic</dt>
					<dd class="text-3xl font-black tracking-tight tabular-nums sm:text-4xl">~$4–12</dd>
				</div>
			</dl>

			<div class="mt-8 grid gap-x-8 gap-y-6 sm:grid-cols-2">
				<div class="border-l-2 border-primary-500 pl-4">
					<h3 class="text-base font-extrabold">Earlier looks better</h3>
					<p class="mt-1.5 text-sm leading-relaxed opacity-85">
						People born with lower LDL have far less heart disease. Each 38.7 mg/dL of lowering cuts
						events 20–30%, even from a low start.
					</p>
				</div>
				<div class="border-l-2 border-primary-500 pl-4">
					<h3 class="text-base font-extrabold">The payoff is small at low risk</h3>
					<p class="mt-1.5 text-sm leading-relaxed opacity-85">
						The same relative cut prevents few events when few were coming. Longer life hasn't been
						shown in low-risk people.
					</p>
				</div>
				<div class="border-l-2 border-primary-500 pl-4">
					<h3 class="text-base font-extrabold">The harms are small too</h3>
					<p class="mt-1.5 text-sm leading-relaxed opacity-85">
						Some muscle symptoms in year one, a slightly earlier diabetes diagnosis if you're near
						the line, and lab-only liver changes.
					</p>
				</div>
				<div class="border-l-2 border-primary-500 pl-4">
					<h3 class="text-base font-extrabold">Risk decides, not LDL alone</h3>
					<p class="mt-1.5 text-sm leading-relaxed opacity-85">
						The 2026 guideline says lifestyle first at low 10-year risk, and calls a statin
						reasonable if your 30-year risk is 10% or more.
					</p>
				</div>
			</div>

			<p class="mt-6 text-xs leading-relaxed opacity-70">
				These are modeled estimates; no trial has tested this exact group, dose and starting LDL.
				This is not medical advice.
			</p>
		</section>

		<!-- 2. Who benefits -->
		<section id="at-a-glance" class="scroll-mt-20 space-y-10 py-10 sm:py-12">
			<div>
				<p
					class="text-xs font-bold tracking-[0.25em] text-secondary-700 uppercase dark:text-secondary-300"
				>
					Who benefits
				</p>
				<h2 class="mt-1 text-3xl font-extrabold tracking-tight text-balance sm:text-4xl">
					Benefit depends on who you are
				</h2>
				<p class="mt-3 max-w-[68ch] text-base leading-relaxed opacity-85">
					Risk comes from the American Heart Association's PREVENT equations. Events prevented
					assume an untreated LDL of about 90 mg/dL. The average US adult aged 30–59 has a 2.0%
					10-year and 9.7% 30-year risk.
				</p>
			</div>

			<div>
				<h3 class="text-xl font-extrabold">Where the example people fall</h3>
				<p class="mt-1 mb-4 text-sm opacity-75">
					The guideline sorts people by 10-year risk. Most healthy people under 60 land in the low
					band.
				</p>
				<RiskBandStrip />
			</div>

			<div>
				<div class="table-wrap">
					<table class="table">
						<caption class="sr-only">Risk and events prevented for six example people</caption>
						<thead>
							<tr>
								<th scope="col">Example person</th>
								<th scope="col">10-yr risk</th>
								<th scope="col">30-yr risk</th>
								<th scope="col">2026 guideline</th>
								<th scope="col">Prevented / 1,000 (10 yrs): statin / +ezetimibe</th>
								<th scope="col">Per 1,000 (30 yrs)</th>
							</tr>
						</thead>
						<tbody>
							{#each profiles as r (r.who)}
								<tr>
									<th scope="row" class="font-bold">{r.who}</th>
									<td class="tabular-nums">{r.r10}</td>
									<td class="tabular-nums">{r.r30}</td>
									<td>{r.band}</td>
									<td class="font-extrabold tabular-nums">{r.p10}</td>
									<td class="font-extrabold tabular-nums">{r.p30}</td>
								</tr>
							{/each}
						</tbody>
					</table>
				</div>
				<p class="mt-3 text-xs leading-relaxed opacity-70">
					"Healthy": no diabetes or kidney disease, non-smoker, total cholesterol 165–175, HDL 45–48
					(men) or 58 (women), systolic pressure 118–130. The 30-year column assumes 30 years on the
					pill.
				</p>
			</div>

			<div>
				<h3 class="text-xl font-extrabold">Seen as people, not percentages</h3>
				<p class="mt-1 text-sm opacity-75">
					1,000 people taking rosuvastatin 5 mg for 10 years. Even at 65, about 940 of 1,000 men
					have no event either way.
				</p>
				<div class="mt-6 grid gap-8 md:grid-cols-3">
					<div>
						<p class="mb-2 font-bold">Man, 40</p>
						<IconArray avoided={2} anyway={6} label="Man, 40" compact />
					</div>
					<div>
						<p class="mb-2 font-bold">Man, 50</p>
						<IconArray avoided={4} anyway={15} label="Man, 50" compact />
					</div>
					<div>
						<p class="mb-2 font-bold">Man, 65</p>
						<IconArray avoided={12} anyway={46} label="Man, 65" compact />
					</div>
				</div>
			</div>

			<div>
				<h3 class="text-xl font-extrabold">What it costs: harms per 1,000 over 10 years</h3>
				<p class="mt-1 text-sm opacity-75">
					These are the same at any risk level, so they weigh more against the benefit when risk is
					low. Most reverse when the pill stops; a prevented heart attack doesn't.
				</p>
				<ul class="mt-5 divide-y divide-surface-500/15">
					<li class="grid grid-cols-[4.5rem_1fr] items-baseline gap-4 py-3">
						<span class="text-2xl font-black text-primary-500 tabular-nums">~11</span>
						<span class="text-sm leading-relaxed sm:text-base">
							<strong>Muscle symptoms caused by the drug</strong>, in year one only. Most aches on a
							statin aren't from the statin.
						</span>
					</li>
					<li class="grid grid-cols-[4.5rem_1fr] items-baseline gap-4 py-3">
						<span class="text-2xl font-black text-primary-500 tabular-nums">+10%</span>
						<span class="text-sm leading-relaxed sm:text-base">
							<strong>New diabetes diagnoses</strong> relative to your own background rate; mostly people
							already near the threshold.
						</span>
					</li>
					<li class="grid grid-cols-[4.5rem_1fr] items-baseline gap-4 py-3">
						<span class="text-2xl font-black text-primary-500 tabular-nums">~13</span>
						<span class="text-sm leading-relaxed sm:text-base">
							<strong>Abnormal liver blood tests</strong>: a lab finding, not liver disease.
						</span>
					</li>
					<li class="grid grid-cols-[4.5rem_1fr] items-baseline gap-4 py-3">
						<span class="text-2xl font-black text-primary-500 tabular-nums">~1</span>
						<span class="text-sm leading-relaxed sm:text-base">
							<strong>True muscle injury</strong> (myopathy).
						</span>
					</li>
					<li class="grid grid-cols-[4.5rem_1fr] items-baseline gap-4 py-3">
						<span class="text-2xl font-black text-primary-500 tabular-nums">0</span>
						<span class="text-sm leading-relaxed sm:text-base">
							<strong>Demonstrated change in deaths</strong> at low risk, in either direction.
						</span>
					</li>
				</ul>
			</div>
		</section>

		<!-- 3. Interactive Risk Calculator -->
		<div id="calculator" class="scroll-mt-20 py-10 sm:py-12">
			<RiskExplorer />
		</div>

		<!-- 4. Making the call -->
		<section id="deciding" class="scroll-mt-20 py-10 sm:py-12">
			<p
				class="text-xs font-bold tracking-[0.25em] text-secondary-700 uppercase dark:text-secondary-300"
			>
				Making the call
			</p>
			<h2 class="mt-1 text-3xl font-extrabold tracking-tight text-balance sm:text-4xl">
				Applying this to one person
			</h2>
			<p class="mt-3 max-w-[68ch] text-base leading-relaxed opacity-85">
				The useful number is not your LDL but your risk. Each step can move you from "lifestyle is
				enough" to "a low-dose statin is reasonable."
			</p>

			<ol class="mt-6 space-y-4">
				<li class="flex items-start gap-4">
					<span class="mt-0.5 badge-icon shrink-0 preset-filled-primary-500 font-bold">1</span>
					<p class="max-w-[64ch] text-base leading-relaxed">
						<strong>Get your PREVENT scores.</strong> Use the calculator above or the
						<a
							href="https://professional.heart.org/en/guidelines-and-statements/prevent-calculator"
							target="_blank"
							rel="noopener"
							class="anchor">AHA PREVENT calculator</a
						> for 10-year and, if you're 30–59, 30-year risk.
					</p>
				</li>
				<li class="flex items-start gap-4">
					<span class="mt-0.5 badge-icon shrink-0 preset-filled-primary-500 font-bold">2</span>
					<p class="max-w-[64ch] text-base leading-relaxed">
						<strong>Find your guideline band.</strong> Under 3% and under 10% over 30 years: lifestyle
						first. Under 3% but 10% or more over 30 years: a moderate-intensity statin is reasonable after
						trying lifestyle changes. 3–5%: risk enhancers can tip it. Untreated LDL under 70 with no
						risk factors: a drug is unlikely to help.
					</p>
				</li>
				<li class="flex items-start gap-4">
					<span class="mt-0.5 badge-icon shrink-0 preset-filled-primary-500 font-bold">3</span>
					<p class="max-w-[64ch] text-base leading-relaxed">
						<strong>Check what calculators miss.</strong> Lp(a), early heart disease in a parent or sibling,
						and a calcium score if you're still on the fence.
					</p>
				</li>
				<li class="flex items-start gap-4">
					<span class="mt-0.5 badge-icon shrink-0 preset-filled-primary-500 font-bold">4</span>
					<p class="max-w-[64ch] text-base leading-relaxed">
						<strong>Decide what the numbers are worth to you.</strong> A daily pill for a few-per-1,000
						reduction, with no proven survival gain at low risk. Some people value that; some don't.
					</p>
				</li>
				<li class="flex items-start gap-4">
					<span class="mt-0.5 badge-icon shrink-0 preset-filled-primary-500 font-bold">5</span>
					<p class="max-w-[64ch] text-base leading-relaxed">
						<strong>If you start, start low and check.</strong> Recheck LDL 4–12 weeks in. If you get
						aches, a blinded stop-and-restart can show whether the pill is the cause.
					</p>
				</li>
				<li class="flex items-start gap-4">
					<span class="mt-0.5 badge-icon shrink-0 preset-filled-primary-500 font-bold">6</span>
					<p class="max-w-[64ch] text-base leading-relaxed">
						<strong>Treat ezetimibe as optional.</strong> About 1 more event avoided per 1,000 over 10
						years at average risk.
					</p>
				</li>
			</ol>

			<h3 class="mt-8 text-lg font-extrabold">Questions to bring to a clinician</h3>
			<ul class="mt-3 max-w-[68ch] list-disc space-y-2 pl-5 text-base leading-relaxed">
				<li>What are my 10-year and 30-year PREVENT estimates?</li>
				<li>Should I measure Lp(a) and apoB, and would a calcium score change your advice?</li>
				<li>Given my blood sugar, what is my own diabetes risk on a statin?</li>
				<li>If we start, what LDL are we aiming for, and when do we reassess?</li>
				<li>Does anything I take interact with a statin?</li>
			</ul>
		</section>

		<!-- 5. Tests that settle it -->
		<section id="tests" class="scroll-mt-20 py-10 sm:py-12">
			<p
				class="text-xs font-bold tracking-[0.25em] text-secondary-700 uppercase dark:text-secondary-300"
			>
				Close calls
			</p>
			<h2 class="mt-1 text-3xl font-extrabold tracking-tight text-balance sm:text-4xl">
				Tests that can settle it
			</h2>
			<p class="mt-3 max-w-[68ch] text-base leading-relaxed opacity-85">
				A coronary calcium (CAC) score is the strongest tiebreaker: it shows whether plaque has
				already started to form. Recommendations are from the 2026 ACC/AHA guideline.
			</p>

			<div class="mt-8 grid gap-8 md:grid-cols-3">
				<div class="space-y-2.5 border-t-2 border-primary-500 pt-4">
					<h3 class="text-lg font-extrabold">Coronary calcium score</h3>
					<p class="text-sm leading-relaxed opacity-75">
						A low-dose CT scan of calcified plaque in the heart arteries.
					</p>
					<p class="text-sm leading-relaxed">
						<span class="mr-1 badge preset-tonal-primary text-[10px] font-bold uppercase">
							Leans toward a statin
						</span>
						Any score above 0 at borderline or intermediate risk, especially 100+ or the 75th percentile
						for your age and sex.
					</p>
					<p class="text-sm leading-relaxed">
						<span class="mr-1 badge preset-tonal-success text-[10px] font-bold uppercase">
							Supports waiting
						</span>
						A score of 0, if you'd rather avoid medication: rescan in 3–7 years. Less reassuring if you
						smoke, have diabetes or a strong family history.
					</p>
					<p class="text-xs leading-relaxed opacity-70">
						About 0.9 mSv of radiation, similar to a mammogram. 4–8% of scans find something
						incidental. Often self-pay, commonly $50–200.
					</p>
				</div>

				<div class="space-y-2.5 border-t-2 border-primary-500 pt-4">
					<h3 class="text-lg font-extrabold">Lp(a)</h3>
					<p class="text-sm leading-relaxed opacity-75">
						An inherited cholesterol particle that standard tests miss.
					</p>
					<p class="text-sm leading-relaxed">
						<span class="mr-1 badge preset-tonal-primary text-[10px] font-bold uppercase">
							Leans toward a statin
						</span>
						125 nmol/L (50 mg/dL) or higher: about 1.4 times the risk.
					</p>
					<p class="text-xs leading-relaxed opacity-70">
						Recommended once in every adult. It's mostly genetic, so one test is usually enough.
					</p>
				</div>

				<div class="space-y-2.5 border-t-2 border-primary-500 pt-4">
					<h3 class="text-lg font-extrabold">apoB</h3>
					<p class="text-sm leading-relaxed opacity-75">
						A count of artery-clogging particles, which LDL can understate.
					</p>
					<p class="text-sm leading-relaxed">
						<span class="mr-1 badge preset-tonal-primary text-[10px] font-bold uppercase">
							Leans toward a statin
						</span>
						120 mg/dL or higher counts as a risk enhancer.
					</p>
					<p class="text-xs leading-relaxed opacity-70">
						Most useful when triglycerides are high. Non-HDL cholesterol (total minus HDL) is a free
						stand-in.
					</p>
				</div>
			</div>
		</section>

		<!-- 6. Lifestyle & supplements -->
		<section id="lifestyle" class="scroll-mt-20 py-10 sm:py-12">
			<p
				class="text-xs font-bold tracking-[0.25em] text-secondary-700 uppercase dark:text-secondary-300"
			>
				Alternatives
			</p>
			<h2 class="mt-1 text-3xl font-extrabold tracking-tight text-balance sm:text-4xl">
				Lifestyle and supplements, in numbers
			</h2>
			<p class="mt-3 max-w-[68ch] text-base leading-relaxed opacity-85">
				Diet can lower LDL, but usually by less than a low-dose statin. The best-studied diet
				package removes about 26 mg/dL; single changes remove 5–15. Diet also lowers blood pressure
				and weight, and it adds to a statin rather than competing with it.
			</p>

			<LifestyleChart />

			<p class="mt-4 max-w-[68ch] text-base leading-relaxed">
				<strong>Supplements don't substitute.</strong> In the SPORT trial, rosuvastatin 5 mg lowered LDL
				35% more than placebo in 28 days; fish oil, cinnamon, garlic, turmeric, plant-sterol capsules
				and red yeast rice did no better than placebo, and garlic raised LDL 7.8%. The 2026 guideline
				advises against supplements for lowering LDL. Plant sterols eaten in fortified foods are the one
				exception with consistent evidence.
			</p>
		</section>

		<!-- 7. If you start -->
		<section id="starting" class="scroll-mt-20 py-10 sm:py-12">
			<p
				class="text-xs font-bold tracking-[0.25em] text-secondary-700 uppercase dark:text-secondary-300"
			>
				Practicalities
			</p>
			<h2 class="mt-1 text-3xl font-extrabold tracking-tight text-balance sm:text-4xl">
				If you start
			</h2>
			<dl class="mt-6 grid gap-x-8 gap-y-5 sm:grid-cols-2 lg:grid-cols-3">
				<div>
					<dt class="font-extrabold">Cost</dt>
					<dd class="mt-1 text-sm leading-relaxed opacity-85">
						Generic rosuvastatin 5 mg is about $8–12 for 30–90 tablets with discount prices.
						Ezetimibe is also generic.
					</dd>
				</div>
				<div>
					<dt class="font-extrabold">Timing</dt>
					<dd class="mt-1 text-sm leading-relaxed opacity-85">
						Rosuvastatin lasts long enough to take at any time of day.
					</dd>
				</div>
				<div>
					<dt class="font-extrabold">Follow-up</dt>
					<dd class="mt-1 text-sm leading-relaxed opacity-85">
						A lipid panel 4–12 weeks after starting, then every 6–12 months. Routine liver and
						muscle tests aren't needed unless symptoms appear.
					</dd>
				</div>
				<div>
					<dt class="font-extrabold">Interactions</dt>
					<dd class="mt-1 text-sm leading-relaxed opacity-85">
						Avoid with cyclosporine or gemfibrozil; dose limits apply with some HIV, hepatitis C and
						cancer drugs. Rosuvastatin has fewer interactions than simvastatin.
					</dd>
				</div>
				<div>
					<dt class="font-extrabold">Pregnancy</dt>
					<dd class="mt-1 text-sm leading-relaxed opacity-85">
						The FDA advises most people to stop if they become pregnant, and not to breastfeed on a
						statin.
					</dd>
				</div>
				<div>
					<dt class="font-extrabold">Stopping</dt>
					<dd class="mt-1 text-sm leading-relaxed opacity-85">
						LDL goes back up. Some benefit seems to persist after trials end, but it mostly depends
						on years of lower LDL.
					</dd>
				</div>
			</dl>
		</section>

		<!-- 8. The evidence -->
		<section id="evidence" class="scroll-mt-20 space-y-10 py-10 sm:py-12">
			<div>
				<p
					class="text-xs font-bold tracking-[0.25em] text-secondary-700 uppercase dark:text-secondary-300"
				>
					Where the numbers come from
				</p>
				<h2 class="mt-1 text-3xl font-extrabold tracking-tight text-balance sm:text-4xl">
					The evidence
				</h2>
				<p class="mt-3 max-w-[68ch] text-base leading-relaxed opacity-85">
					Everything above is what you need to decide. Below is the evidence behind it, each part
					ending with what it means for a healthy person. Open any section to read more.
				</p>
			</div>

			<ArteryExposure />

			<div class="divide-y divide-surface-500/20 border-y border-surface-500/20">
				<div class="py-5">
					<button
						type="button"
						class="flex w-full cursor-pointer items-center justify-between gap-4 text-left text-lg font-extrabold sm:text-xl"
						aria-expanded={openEvidence.genetics}
						aria-controls="ev-genetics"
						onclick={() => toggleEvidence('genetics')}
					>
						<span>Why lower LDL before risk rises</span>
						<ChevronDown
							size={20}
							class="shrink-0 opacity-60 transition-transform duration-200 {openEvidence.genetics
								? 'rotate-180'
								: ''}"
							aria-hidden="true"
						/>
					</button>
					{#if openEvidence.genetics}
						<div
							id="ev-genetics"
							class="mt-4 space-y-4"
							transition:slide={{ duration: 240, easing: cubicOut }}
						>
							<p class="max-w-[68ch] text-base leading-relaxed">
								People born with lower LDL have far less coronary disease than a few years of
								statins would predict. In 312,321 people, genetic variants that lower LDL by 38.7
								mg/dL for life were linked to <strong>54.5% lower</strong> coronary risk, about three
								times the per-unit effect in statin trials. Rare variants that lower LDL by 45–49 mg/dL
								cut coronary risk by 49%, and carriers of a variant in ezetimibe's own target (NPC1L1)
								also had less heart disease. In young adults, cumulative LDL exposure predicted later
								heart disease.
							</p>
							<LifelongVsTrials />
							<p class="max-w-[68ch] text-base leading-relaxed">
								Some clinicians, such as Peter Attia, weigh lifetime apoB exposure heavily and favor
								early lowering; that position rests on this genetic evidence.
							</p>
							<p
								class="max-w-[68ch] border-l-2 border-secondary-500 pl-4 text-base leading-relaxed"
							>
								<strong>What this means:</strong> less LDL over a lifetime clearly means less heart disease.
								Genetics can't say how much a pill started in midlife adds; that comes from the trials.
							</p>
						</div>
					{/if}
				</div>

				<div class="py-5">
					<button
						type="button"
						class="flex w-full cursor-pointer items-center justify-between gap-4 text-left text-lg font-extrabold sm:text-xl"
						aria-expanded={openEvidence.trials}
						aria-controls="ev-trials"
						onclick={() => toggleEvidence('trials')}
					>
						<span>What statin trials show, and where they stop</span>
						<ChevronDown
							size={20}
							class="shrink-0 opacity-60 transition-transform duration-200 {openEvidence.trials
								? 'rotate-180'
								: ''}"
							aria-hidden="true"
						/>
					</button>
					{#if openEvidence.trials}
						<div
							id="ev-trials"
							class="mt-4 space-y-5"
							transition:slide={{ duration: 240, easing: cubicOut }}
						>
							<div class="table-wrap">
								<table class="table">
									<caption class="sr-only">Primary-prevention statin trials</caption>
									<thead>
										<tr>
											<th scope="col">Trial</th>
											<th scope="col">Who</th>
											<th scope="col">Result</th>
											<th scope="col">Why it doesn't fully transfer</th>
										</tr>
									</thead>
									<tbody>
										<tr>
											<th scope="row" class="font-bold">JUPITER (2008)</th>
											<td
												>17,802 adults, LDL under 130, raised inflammation marker; rosuvastatin 20
												mg</td
											>
											<td>44% fewer major events; 95 treated for 2 years to prevent one</td>
											<td>Selected for inflammation; 4× the dose; stopped early</td>
										</tr>
										<tr>
											<th scope="row" class="font-bold">HOPE-3 (2016)</th>
											<td>12,705 intermediate-risk adults; rosuvastatin 10 mg</td>
											<td
												>24% fewer heart attacks, strokes and CV deaths over 5.6 years; 91 treated
												to prevent one</td
											>
											<td>Older, higher risk; 2× the dose</td>
										</tr>
										<tr>
											<th scope="row" class="font-bold">STAREE (2026)</th>
											<td>9,971 adults 70+; atorvastatin 40 mg</td>
											<td
												>30% fewer cardiovascular events; no clear change in death, dementia or
												disability</td
											>
											<td>Age 70+; high dose</td>
										</tr>
									</tbody>
								</table>
							</div>
							<ul class="max-w-[68ch] list-disc space-y-2.5 pl-5 text-base leading-relaxed">
								<li>
									<strong>At low risk:</strong> across 27 trials, each 38.7 mg/dL of lowering cut major
									events 21%, and even more in the lowest-risk group. But those trials started at higher
									LDL, about 133–143 mg/dL.
								</li>
								<li>
									<strong>At low LDL:</strong> the benefit per unit held in patients who all started below
									80 mg/dL (17% fewer events), with larger relative cuts at lower risk and younger age;
									most already had heart disease.
								</li>
								<li>
									<strong>In people without heart disease:</strong> 30% fewer events per 38.7 mg/dL; the
									USPSTF review found 33% fewer heart attacks, 22% fewer strokes and 8% fewer deaths in
									people with risk factors and higher LDL.
								</li>
								<li>
									<strong>The honest gap:</strong> no trial enrolled healthy people already at 70–99 mg/dL,
									and none tested 5 mg. The 2026 guideline rates starting a drug as unlikely to help below
									LDL 70 with no risk factors.
								</li>
							</ul>
							<p
								class="max-w-[68ch] border-l-2 border-secondary-500 pl-4 text-base leading-relaxed"
							>
								<strong>What this means:</strong> statins reliably cut heart attacks and strokes at every
								risk level tested, but for healthy people with already-low LDL the benefit is extrapolated,
								and survival gains are shown only in higher-risk groups.
							</p>
						</div>
					{/if}
				</div>

				<div class="py-5">
					<button
						type="button"
						class="flex w-full cursor-pointer items-center justify-between gap-4 text-left text-lg font-extrabold sm:text-xl"
						aria-expanded={openEvidence.ezetimibe}
						aria-controls="ev-ezetimibe"
						onclick={() => toggleEvidence('ezetimibe')}
					>
						<span>What ezetimibe adds</span>
						<ChevronDown
							size={20}
							class="shrink-0 opacity-60 transition-transform duration-200 {openEvidence.ezetimibe
								? 'rotate-180'
								: ''}"
							aria-hidden="true"
						/>
					</button>
					{#if openEvidence.ezetimibe}
						<div
							id="ev-ezetimibe"
							class="mt-4 space-y-4"
							transition:slide={{ duration: 240, easing: cubicOut }}
						>
							<p class="max-w-[68ch] text-base leading-relaxed">
								Ezetimibe blocks cholesterol absorption in the gut. It lowers LDL about 19% alone
								and a further 17–23% on top of a statin (rosuvastatin 5 mg plus ezetimibe: about
								−50% vs −40%). Because these are percentages, it removes fewer mg/dL when you start
								low.
							</p>
							<p class="max-w-[68ch] text-base leading-relaxed">
								Its outcome trials enrolled high-risk people. In IMPROVE-IT (18,144 heart-attack
								patients), adding it cut events from 34.7% to 32.7% over 7 years, with no effect on
								deaths; low- and moderate-risk patients without diabetes saw no benefit. The only
								primary-prevention trial, EWTOPIA 75, was in Japanese adults over 75 with high LDL
								(34% fewer events, open-label).
							</p>
							<p
								class="max-w-[68ch] border-l-2 border-secondary-500 pl-4 text-base leading-relaxed"
							>
								<strong>What this means:</strong> ezetimibe adds a smaller effect through the same pathway.
								For a healthy person it's optional, worth about 1 more event avoided per 1,000 over 10
								years for a typical 50-year-old man.
							</p>
						</div>
					{/if}
				</div>

				<div class="py-5">
					<button
						type="button"
						class="flex w-full cursor-pointer items-center justify-between gap-4 text-left text-lg font-extrabold sm:text-xl"
						aria-expanded={openEvidence.safety}
						aria-controls="ev-safety"
						onclick={() => toggleEvidence('safety')}
					>
						<span>Safety, including very low LDL</span>
						<ChevronDown
							size={20}
							class="shrink-0 opacity-60 transition-transform duration-200 {openEvidence.safety
								? 'rotate-180'
								: ''}"
							aria-hidden="true"
						/>
					</button>
					{#if openEvidence.safety}
						<div
							id="ev-safety"
							class="mt-4 space-y-4"
							transition:slide={{ duration: 240, easing: cubicOut }}
						>
							<ul class="max-w-[68ch] list-disc space-y-2.5 pl-5 text-base leading-relaxed">
								<li>
									<strong>Muscle:</strong> 27.1% on statin vs 26.6% on placebo reported muscle symptoms;
									only 1 in 15 reports on a statin was caused by it, almost all in year one.
								</li>
								<li>
									<strong>Diabetes:</strong> 1.3% vs 1.2% per year at low or moderate doses; most new
									cases were people already near the threshold.
								</li>
								<li>
									<strong>Other label effects:</strong> across 19 blinded trials, memory loss, depression,
									sleep problems and neuropathy were no more common than on placebo.
								</li>
								<li>
									<strong>Cancer:</strong> no difference across 175,000 people (1.4% per year in both
									groups).
								</li>
								<li>
									<strong>Bleeding stroke:</strong> a small relative rise, about 0.3 per 1,000 over 6.7
									years; matters mainly after a previous stroke.
								</li>
								<li>
									<strong>Very low LDL:</strong> patients kept below 20–30 mg/dL for 6–8 years showed
									no rise in safety problems, including memory.
								</li>
							</ul>
							<p
								class="max-w-[68ch] border-l-2 border-secondary-500 pl-4 text-base leading-relaxed"
							>
								<strong>What this means:</strong> serious harm is rare. The real unknown is 30 or more
								years of use, which no trial has covered.
							</p>
						</div>
					{/if}
				</div>

				<div class="py-5">
					<button
						type="button"
						class="flex w-full cursor-pointer items-center justify-between gap-4 text-left text-lg font-extrabold sm:text-xl"
						aria-expanded={openEvidence.math}
						aria-controls="ev-math"
						onclick={() => toggleEvidence('math')}
					>
						<span>How the benefit numbers are calculated</span>
						<ChevronDown
							size={20}
							class="shrink-0 opacity-60 transition-transform duration-200 {openEvidence.math
								? 'rotate-180'
								: ''}"
							aria-hidden="true"
						/>
					</button>
					{#if openEvidence.math}
						<div
							id="ev-math"
							class="mt-4 space-y-4"
							transition:slide={{ duration: 240, easing: cubicOut }}
						>
							<p class="max-w-[68ch] text-base leading-relaxed">
								Every 38.7 mg/dL of LDL lowering multiplies event risk by 0.78 (CTT). Events
								prevented = your untreated risk × (1 − 0.78<sup>LDL lowered ÷ 38.7</sup>).
								Rosuvastatin 5 mg lowers LDL 41% on average (Cochrane, 25 trials); ezetimibe 18.6%
								alone.
							</p>
							<p class="max-w-[68ch] text-base leading-relaxed">
								The model counts first heart attacks, strokes and coronary deaths. It assumes the
								trial effect continues for decades and that you keep taking the pill. If real-world
								effect is half of trial effect, halve every number.
							</p>
						</div>
					{/if}
				</div>

				<div class="py-5">
					<button
						type="button"
						class="flex w-full cursor-pointer items-center justify-between gap-4 text-left text-lg font-extrabold sm:text-xl"
						aria-expanded={openEvidence.contested}
						aria-controls="ev-contested"
						onclick={() => toggleEvidence('contested')}
					>
						<span>Contested questions</span>
						<ChevronDown
							size={20}
							class="shrink-0 opacity-60 transition-transform duration-200 {openEvidence.contested
								? 'rotate-180'
								: ''}"
							aria-hidden="true"
						/>
					</button>
					{#if openEvidence.contested}
						<div
							id="ev-contested"
							class="mt-4 max-w-[68ch] space-y-5"
							transition:slide={{ duration: 240, easing: cubicOut }}
						>
							<div>
								<h3 class="text-base font-extrabold">
									Does preventing heart attacks make people live longer?
								</h3>
								<p class="mt-1 text-base leading-relaxed opacity-90">
									Modestly, in higher-risk groups (8% fewer deaths in the USPSTF review); not shown
									in low-risk adults. Across 144 trials of many drugs, effects on nonfatal heart
									attacks didn't predict effects on death.
								</p>
							</div>
							<div>
								<h3 class="text-base font-extrabold">Are the benefits only "soft" endpoints?</h3>
								<p class="mt-1 text-base leading-relaxed opacity-90">
									No. Trials count a heart attack only with a troponin rise plus symptoms, ECG or
									imaging evidence. In STAREE, the benefit held even without counting procedures.
								</p>
							</div>
							<div>
								<h3 class="text-base font-extrabold">Can STAREE's changed endpoint be trusted?</h3>
								<p class="mt-1 text-base leading-relaxed opacity-90">
									Its records say procedures were added in early 2024 after a blinded look at
									overall event rates, which were lower than expected; heart events were already a
									co-primary outcome in its 2023 protocol.
								</p>
							</div>
							<div>
								<h3 class="text-base font-extrabold">
									Do stopping and screening trials show statins don't help?
								</h3>
								<p class="mt-1 text-base leading-relaxed opacity-90">
									No. SAGA/SITE tested stopping in adults over 75 (similar 3-year deaths, but the
									range still allows 26 more per 1,000). DANCAVAS II tested inviting men to
									screening; deaths didn't change, and only 44% vs 30% started lipid drugs. Neither
									tested starting a statin in younger adults.
								</p>
							</div>
						</div>
					{/if}
				</div>
			</div>

			<ModelExplorer />
		</section>

		<!-- 9. Glossary -->
		<section id="glossary" class="scroll-mt-20 py-10 sm:py-12">
			<p
				class="text-xs font-bold tracking-[0.25em] text-secondary-700 uppercase dark:text-secondary-300"
			>
				Plain language
			</p>
			<h2 class="mt-1 text-3xl font-extrabold tracking-tight text-balance sm:text-4xl">Glossary</h2>
			<dl class="mt-6 grid gap-x-8 gap-y-5 sm:grid-cols-2 lg:grid-cols-3">
				<div>
					<dt class="font-extrabold">LDL-C</dt>
					<dd class="mt-1 text-sm leading-relaxed opacity-85">
						"Bad" cholesterol carried in LDL particles, which build up in artery walls.
					</dd>
				</div>
				<div>
					<dt class="font-extrabold">Non-HDL-C</dt>
					<dd class="mt-1 text-sm leading-relaxed opacity-85">
						Total cholesterol minus HDL; captures all artery-clogging particles.
					</dd>
				</div>
				<div>
					<dt class="font-extrabold">apoB</dt>
					<dd class="mt-1 text-sm leading-relaxed opacity-85">
						A count of artery-clogging particles.
					</dd>
				</div>
				<div>
					<dt class="font-extrabold">Lp(a)</dt>
					<dd class="mt-1 text-sm leading-relaxed opacity-85">
						An inherited cholesterol particle that raises risk regardless of LDL.
					</dd>
				</div>
				<div>
					<dt class="font-extrabold">PREVENT</dt>
					<dd class="mt-1 text-sm leading-relaxed opacity-85">
						The American Heart Association's calculator for 10- and 30-year risk.
					</dd>
				</div>
				<div>
					<dt class="font-extrabold">Calcium (CAC) score</dt>
					<dd class="mt-1 text-sm leading-relaxed opacity-85">
						A CT measure of calcified plaque in the heart arteries.
					</dd>
				</div>
				<div>
					<dt class="font-extrabold">Relative vs absolute</dt>
					<dd class="mt-1 text-sm leading-relaxed opacity-85">
						"20% fewer events" is relative; "4 fewer per 1,000" is absolute, and matters most for a
						personal decision.
					</dd>
				</div>
				<div>
					<dt class="font-extrabold">NNT</dt>
					<dd class="mt-1 text-sm leading-relaxed opacity-85">
						Number needed to treat: how many people take the drug for one to avoid an event.
					</dd>
				</div>
				<div>
					<dt class="font-extrabold">mg/dL, mmol/L</dt>
					<dd class="mt-1 text-sm leading-relaxed opacity-85">
						US and international units; 1 mmol/L of LDL = 38.7 mg/dL.
					</dd>
				</div>
			</dl>
		</section>

		<!-- 10. Sources -->
		<section id="sources" class="scroll-mt-20 py-10 sm:py-12">
			<p
				class="text-xs font-bold tracking-[0.25em] text-secondary-700 uppercase dark:text-secondary-300"
			>
				References
			</p>
			<h2 class="mt-1 text-3xl font-extrabold tracking-tight text-balance sm:text-4xl">Sources</h2>
			<p class="mt-3 max-w-[68ch] text-base leading-relaxed opacity-85">
				The full report, with every statistic and confidence interval, is in the
				<a href={post.pdf} download class="anchor">PDF version</a>. Original sources:
			</p>

			<div class="mt-6 grid gap-x-8 gap-y-6 sm:grid-cols-2">
				{#each SOURCE_GROUPS as g (g.group)}
					<div>
						<h3 class="text-xs font-bold tracking-[0.18em] uppercase opacity-70">{g.group}</h3>
						<ul class="mt-2.5 space-y-2 text-sm leading-snug">
							{#each g.items as s (s.url)}
								<li>
									<a href={s.url} target="_blank" rel="noopener noreferrer" class="anchor">
										{s.title}<ArrowUpRight
											size={13}
											aria-hidden="true"
											class="ml-0.5 inline"
										/><span class="sr-only"> (opens in a new tab)</span>
									</a>
								</li>
							{/each}
						</ul>
					</div>
				{/each}
			</div>

			<p class="mt-8 border-t border-surface-500/20 pt-5 text-xs leading-relaxed opacity-70">
				This review summarizes published evidence for general education. It is not medical advice;
				decisions about medication belong with you and a clinician who knows your history.
			</p>
		</section>
	</article>

	<!-- Desktop sticky TOC (right rail, outside reading spine) -->
	<aside class="hidden lg:block print:hidden">
		<nav class="editorial-surface sticky top-8 rounded-2xl p-4" aria-label="On this page">
			<p class="mb-3 text-[11px] font-bold tracking-[0.25em] uppercase opacity-65">On this page</p>
			<ol class="space-y-0.5 border-l border-surface-500/25">
				{#each toc as t (t.id)}
					<li>
						<a
							href="#{t.id}"
							class="-ml-px block border-l-2 py-1.5 pl-3.5 text-sm transition-colors {active ===
							t.id
								? 'border-primary-500 font-semibold opacity-100 dark:border-secondary-400'
								: 'border-transparent opacity-70 hover:opacity-100'}"
							aria-current={active === t.id ? 'location' : undefined}
						>
							{t.label}
						</a>
					</li>
				{/each}
			</ol>
			<a
				href={post.pdf}
				download
				class="mt-5 inline-flex items-center gap-2 text-sm font-semibold text-primary-600 hover:underline dark:text-secondary-300"
			>
				<FileDown size={15} aria-hidden="true" />
				PDF version
			</a>
		</nav>
	</aside>
</div>
