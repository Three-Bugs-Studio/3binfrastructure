<script lang="ts">
	import Topics from '#lib/Topics.svelte';
	import { frontend } from '#lib/frontend.js';
</script>

<svelte:head>
	<title>Frontend | 3B Infrastructure</title>
	<meta
		name="description"
		content="Animated, hand-drawn notes on frontend engineering: Airbnb's stack, and how to design feeds, chat, video, editors and reusable UI components."
	/>
</svelte:head>

<Topics
	title="Frontend"
	intro="First, what Airbnb builds its web front end with. Then design exercises: one sensible way to build apps and components you know, not a description of those companies' real code."
	topics={frontend}
	source={{
		label: "GreatFrontEnd's stack overview and system design exercises",
		url: 'https://www.greatfrontend.com'
	}}
/>
