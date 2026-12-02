<script>
	import Seo from '$lib/components/meta/Seo.svelte';
	import { POSTS, formatDate } from '$lib/blog/posts.js';
	import { ArrowRight, Clock, FileDown } from '@lucide/svelte';
</script>

<Seo title="Blog" description="Long-form writing and evidence reviews by Steven Gerner." />

<div class="mx-auto max-w-5xl px-4 pt-16 pb-24 sm:px-8 lg:pt-24">
	<header class="mb-12 sm:mb-16">
		<div class="mb-5 h-1 w-14 bg-secondary-500"></div>
		<p class="text-xs font-bold tracking-[0.3em] text-secondary-300 uppercase">Writing</p>
		<h1
			class="mt-3 text-5xl leading-[0.95] font-extrabold tracking-tight text-white drop-shadow-xl sm:text-7xl"
		>
			Blog
		</h1>
		<p class="mt-4 max-w-xl text-lg leading-relaxed text-white/80">
			Long reads, evidence reviews, and interactive deep dives—written to be useful.
		</p>
	</header>

	<section aria-label="Posts">
		<ul class="grid gap-6">
			{#each POSTS as post (post.slug)}
				<li>
					<article
						class="editorial-surface group relative overflow-hidden rounded-2xl p-6 transition duration-200 hover:-translate-y-0.5 sm:p-10"
					>
						<div class="flex flex-wrap items-center gap-2">
							{#each post.tags as tag (tag)}
								<span
									class="badge preset-tonal-primary text-[11px] font-bold tracking-wider uppercase"
								>
									{tag}
								</span>
							{/each}
						</div>

						<h2
							class="mt-5 max-w-3xl text-3xl leading-tight font-extrabold tracking-tight sm:text-4xl"
						>
							<a
								href="/blog/{post.slug}"
								class="after:absolute after:inset-0 hover:underline focus-visible:underline"
							>
								{post.title}
							</a>
						</h2>

						<p class="mt-3 max-w-2xl text-base leading-relaxed opacity-80 sm:text-lg">
							{post.dek}
						</p>

						<div
							class="mt-8 flex flex-wrap items-center justify-between gap-4 border-t border-surface-500/20 pt-6"
						>
							<div class="flex flex-wrap items-center gap-x-5 gap-y-2 text-sm opacity-75">
								<time datetime={post.date}>{formatDate(post.date)}</time>
								<span class="inline-flex items-center gap-1.5">
									<Clock size={15} aria-hidden="true" />
									{post.readingMinutes} min read
								</span>
								{#if post.pdf}
									<span class="inline-flex items-center gap-1.5">
										<FileDown size={15} aria-hidden="true" />
										PDF report
									</span>
								{/if}
							</div>

							<span
								class="pointer-events-none btn preset-filled-secondary-500 text-sm font-bold"
								aria-hidden="true"
							>
								Read the review
								<ArrowRight size={16} class="transition group-hover:translate-x-1" />
							</span>
						</div>
					</article>
				</li>
			{/each}
		</ul>
	</section>
</div>
