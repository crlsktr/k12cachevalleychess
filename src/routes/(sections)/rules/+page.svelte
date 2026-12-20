<script lang="ts">
	import { currentTournament } from '$lib/currentTournament';

	const rules = currentTournament.rules;
	const timeControl = currentTournament.format.time_control;
</script>

<article>
	<header>
		<h2 class="h2 text-primary-400-600 text-center">Rules for this tournament</h2>
		<p class="text-center">
			{#if timeControl.chess_clocks_required}
				All games use chess clocks with {timeControl.minutes_per_game} minutes per game.
			{:else}
				Chess clocks may be used at the tournament director's discretion.
			{/if}
		</p>
	</header>
	<div class="card">
		<section class="space-y-4">
			<div class="text-token card w-full space-y-4 p-4">
				<dl class="list-dl">
					{#each rules as rule, index (index)}
						<div class="flex p-4">
							<span class="badge-icon preset-filled-primary-200-800 p-4">{index + 1}</span>
							<span class="flex-auto">
								<dt class="text-sm">{rule}</dt>
							</span>
						</div>
					{/each}
				</dl>
			</div>
		</section>
	</div>
</article>
