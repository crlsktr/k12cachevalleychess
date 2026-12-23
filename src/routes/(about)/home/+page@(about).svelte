<script lang="ts">
	import { currentTournament } from '$lib/currentTournament';
	import { assets, base } from '$app/paths';
	import Socialfeed from '$lib/socialfeed.svelte';
	import Brucebohmsguide from '$lib/brucebohmsguide.svelte';
	import cover from '$lib/assets/hand.jpg';
	const event = currentTournament.tournament;
</script>

<svelte:head>
	<link rel="preload" as="image" href={cover} fetchpriority="high" />
</svelte:head>

<article>
	<header class="flex justify-center">
		<div class="place-content-center p-12 md:inline-block">
			<h2 class="h1 text-primary-500 md:align-middle">Cache Chess</h2>
			<span>Home of the Warren Pugh Chess Tournament</span>
		</div>
	</header>
	<section class="bg-surface-950 relative isolate min-h-[32rem] overflow-hidden md:min-h-[28rem]">
		<img
			class="absolute inset-0 h-full w-full object-cover object-left-top"
			alt="Child playing chess"
			src={cover}
			fetchpriority="high"
			loading="eager"
		/>
		<div
			class="from-surface-950/95 via-surface-950/75 to-surface-950/20 absolute inset-0 bg-gradient-to-r"
		></div>
		<div
			class="relative flex min-h-[32rem] items-center px-6 py-12 md:min-h-[28rem] md:px-12 lg:px-16"
		>
			<div
				class="bg-surface-950/80 text-surface-50 max-w-xl rounded-2xl border border-white/10 p-6 shadow-xl backdrop-blur-sm md:p-8"
			>
				<h2 class="h2 mb-4">We're ready for the 2027 Tournament!</h2>
				<p class="mb-3">
					It's been a great year, and we hope you're excited about the 10th Warren Pugh Memorial
					Tournament as much as we are.
				</p>
				<p class="mb-5">
					This year's tournament will be filled with exciting opportunities, fun new friends, and
					amazing prizes.
				</p>
				<div class="bg-surface-50/10 rounded-lg p-4">
					<p class="mb-3 text-lg">
						Join us on {event.date_label} at Logan Public Library starting at 1:00 PM.
					</p>
					<a class="btn preset-filled-primary-50-950" href={`${base}/register`}> Register Here! </a>
				</div>
			</div>
		</div>
	</section>

	<div class="flex flex-col gap-4 md:flex-row-reverse md:justify-center md:justify-items-start">
		<Socialfeed></Socialfeed>
		<Brucebohmsguide></Brucebohmsguide>
	</div>
</article>
