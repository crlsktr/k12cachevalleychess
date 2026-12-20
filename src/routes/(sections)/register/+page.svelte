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
	<div class="items-top container mx-auto flex h-full justify-center">
		<div class="flex flex-col items-center space-y-10">
			<h2 class="h2 text-center">Register Now!</h2>
			<div class="card card-hover overflow-hidden p-4 text-center">
				<header class="flex flex-col items-center">
					<!-- <img {src} class="bg-black/50 aspect-[21/9]" alt="kids/playing" /> -->
				</header>
				<div class="space-y-4 p-4">
					<h6 class="h6" data-toc-ignore>{ordinal} {event.name}</h6>

					<article class="text-center">
						<p class="text-primary-400">{event.date_label}</p>
						<p>{status}</p>
						<p>
							{event.location.name}
							{event.location.address}, {event.location.city},
							{event.location.state}
							{event.location.postal_code}
						</p>
						<p><small>not a library sponsored activity</small></p>
					</article>
					<article>
						<p>
							Registration is {event.entry_fee.label.toLowerCase()} and closes {deadline}.
						</p>
						<p>
							Pre-register for {currentTournament.format.sections
								.map((section) => section.name)
								.join(' and ')}:
						</p>
						<p>
							<script>(function(t,e,s,n){var o,a,c;t.SMCX=t.SMCX||[],e.getElementById(n)||(o=e.getElementsByTagName(s),a=o[o.length-1],c=e.createElement(s),c.type="text/javascript",c.async=!0,c.id=n,c.src="https://widget.surveymonkey.com/collect/website/js/tRaiETqnLgj758hTBazgdxT9uz_2FKrv8w41BdXiBiZ1s3DglLrPIOF7QvcMUdeEGa.js",a.parentNode.insertBefore(c,a))})(window,document,"script","smcx-sdk");</script><a style="font: 12px Helvetica, sans-serif; color: #999; text-decoration: none;" href=www.surveymonkey.com> Create your own user feedback survey </a>
						</p>
						or by emailing
						<a class="text-primary-500" href={emailHref}>{registration.email}</a>.

						{#if !registration.onsite_registration_available}
							<p>There will <strong>not</strong> be on-site registration.</p>
						{/if}
					</article>
					<article>
						This event is generously sponsored by
						{#each sponsors as sponsor, index (index)}
							{#if index > 0}{index === sponsors.length - 1 ? ' and ' : ', '}{/if}
							{#if sponsor === 'CVMR'}
								<a class="text-primary-500" href="https://www.cvmrotary.org/">{sponsor}</a>
							{:else}
								{sponsor}
							{/if}
						{/each}
					</article>
					<p>
						Please arrive at {event.schedule.arrival_label} and bring {event.schedule.required_donation.toLowerCase()}.
					</p>
				</div>

				<hr class="opacity-50" />
				<footer class="flex items-center justify-start space-x-4 p-4">
					<div class="flex items-center justify-between">
						<p>
							<small
								>We strongly suggest that you donate to <a
									class="text-primary-500"
									href="https://cachefood.org/">{foodPantry}</a
								>.</small
							>
						</p>
						&nbsp;
						<p>
							<small
								>You can also <a class="text-primary-500" href="https://cachefood.org/donate"
									>donate directly.</a
								></small
							>
						</p>
					</div>
				</footer>
			</div>
		</div>
	</div>
{:else}
	<h2 class="h2 text-center">Look for new tournaments in our announcements!</h2>
{/if}

<style lang="postcss">
	* {
		max-width: 100%;
		white-space: unset;
	}
</style>
