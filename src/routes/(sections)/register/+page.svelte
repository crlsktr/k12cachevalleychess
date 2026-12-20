<script lang="ts">
	import { currentTournament } from '$lib/currentTournament';

	const event = currentTournament.tournament;
	const registration = currentTournament.registration;
	const ordinalSuffix = (value: number) => {
		const lastTwoDigits = value % 100;
		if (lastTwoDigits >= 11 && lastTwoDigits <= 13) return 'th';
		return ['th', 'st', 'nd', 'rd'][value % 10] ?? 'th';
	};
	const ordinal = `${event.ordinal}${ordinalSuffix(event.ordinal)}`;
	const status = event.status.charAt(0).toUpperCase() + event.status.slice(1);
	const deadline = new Intl.DateTimeFormat('en-US', {
		dateStyle: 'long',
		timeZone: 'UTC'
	}).format(new Date(`${registration.deadline}T00:00:00Z`));
	const registrationUrl = new URL(registration.website);
	const emailHref = `mailto:${registration.email}?subject=${encodeURIComponent(
		event.name
	)}&body=${encodeURIComponent(registration.fields.map((field) => `${field}:`).join('\n'))}`;
	const sponsors = event.sponsor;
	const foodPantry = sponsors.find((sponsor) => sponsor.toLowerCase().includes('food pantry'));
</script>

{#if registration.required}
	<div class="container mx-auto flex w-full justify-center px-4 py-8 sm:py-12">
		<div class="flex w-full max-w-3xl flex-col items-center gap-6 sm:gap-8">
			<h2 class="h2 text-center">Register Now!</h2>
			<div class="card card-hover w-full overflow-hidden p-4 text-center sm:p-6">
				<div class="space-y-6">
					<header class="space-y-2">
						<h3 class="h6" data-toc-ignore>{ordinal} {event.name}</h3>

						<p class="text-primary-400">{event.date_label}</p>
						<p>{status}</p>
						<p class="break-words">
							{event.location.name}
							{event.location.address}, {event.location.city},
							{event.location.state}
							{event.location.postal_code}
						</p>
						<p><small>not a library sponsored activity</small></p>
					</header>
					<section class="space-y-3">
						<p>
							Registration is {event.entry_fee.label.toLowerCase()} and closes {deadline}.
						</p>
						<p>
							Pre-register for {currentTournament.format.sections
								.map((section) => section.name)
								.join(' and ')}:
						</p>
						<p>
							<a
								class="btn btn-sm preset-outlined-primary-200-800 variant-filled-primary"
								href={registration.website}>Register</a
							>
						</p>
						<div class="body-background-color overflow-hidden rounded-lg">
							<iframe
								data-tally-src="https://tally.so/embed/RW49op?alignLeft=1&hideTitle=1&transparentBackground=1&dynamicHeight=1"
								loading="lazy"
								class="min-h-[41rem] w-full border-0"
								title="Warren Pugh 10th Annual Tournament"
							></iframe>
							<script>
								var d = document,
									w = 'https://tally.so/widgets/embed.js',
									v = function () {
										'undefined' != typeof Tally
											? Tally.loadEmbeds()
											: d
													.querySelectorAll('iframe[data-tally-src]:not([src])')
													.forEach(function (e) {
														try {
															/^https?:$/.test(new URL(e.dataset.tallySrc, d.baseURI).protocol) &&
																(e.src = e.dataset.tallySrc);
														} catch (r) {}
													});
									};
								if ('undefined' != typeof Tally) v();
								else if (d.querySelector('script[src="' + w + '"]') == null) {
									var s = d.createElement('script');
									(s.src = w), (s.onload = v), (s.onerror = v), d.body.appendChild(s);
								}
							</script>
						</div>
						or by emailing
						<a class="text-primary-500" href={emailHref}>{registration.email}</a>.

						{#if !registration.onsite_registration_available}
							<p>There will <strong>not</strong> be on-site registration.</p>
						{/if}
					</section>
					<section>
						This event is generously sponsored by
						{#each sponsors as sponsor, index (index)}
							{#if index > 0}{index === sponsors.length - 1 ? ' and ' : ', '}{/if}
							{#if sponsor === 'CVMR'}
								<a class="text-primary-500" href="https://www.cvmrotary.org/">{sponsor}</a>
							{:else}
								{sponsor}
							{/if}
						{/each}
					</section>
					<p class="leading-relaxed">
						Please arrive at {event.schedule.arrival_label} and bring {event.schedule.required_donation.toLowerCase()}.
					</p>
				</div>

				<hr class="opacity-50" />
				<footer class="flex flex-col items-center justify-center gap-2 pt-4 sm:flex-row sm:gap-6">
					<p>
						<small
							>We strongly suggest that you donate to <a
								class="text-primary-500"
								href="https://cachefood.org/">{foodPantry}</a
							>.</small
						>
					</p>
					<p>
						<small
							>You can also <a class="text-primary-500" href="https://cachefood.org/donate"
								>donate directly.</a
							></small
						>
					</p>
				</footer>
			</div>
		</div>
	</div>
{:else}
	<h2 class="h2 px-4 py-12 text-center">Look for new tournaments in our announcements!</h2>
{/if}
