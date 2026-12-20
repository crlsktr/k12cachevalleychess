<script lang="ts">
	import { currentTournament } from '$lib/currentTournament';

	const rules = currentTournament.rules;
	const timeControl = currentTournament.format.time_control;
</script>

<article class="container mx-auto space-y-6 px-4 py-8 sm:space-y-8 sm:py-12">
	<header class="mx-auto max-w-2xl space-y-3 text-center">
		<h2 class="h2 text-primary-400-600">Rules for this tournament</h2>
		<p class="text-lg">
			{#if timeControl.chess_clocks_required}
				All games use chess clocks with {timeControl.minutes_per_game} minutes per game.
			{:else}
				Chess clocks may be used at the tournament director's discretion.
			{/if}
		</p>
	</header>
	<div class="card mx-auto w-full max-w-4xl p-3 sm:p-6">
		<ol class="divide-surface-200-800 divide-y">
			{#each rules as rule, index (index)}
				<li class="flex items-start gap-3 py-4 sm:gap-5 sm:py-5">
					<span
						class="preset-filled-primary-200-800 flex size-9 shrink-0 items-center justify-center rounded-full font-semibold sm:size-10"
						aria-hidden="true">{index + 1}</span
					>
					<p class="min-w-0 pt-1 leading-relaxed">{rule}</p>
				</li>
			{/each}
		</ol>
	</div>
</article>
