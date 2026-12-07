<script lang="ts">
	import Topics from '#lib/Topics.svelte';
	import { frontend } from '#lib/frontend.js';
</script>

<svelte:head>
	<title>Frontend Stacks | 3B Infrastructure</title>
	<meta
		name="description"
		content="Animated, hand-drawn notes on real frontend stacks, starting with Airbnb: TypeScript, React, Redux, GraphQL, Linaria and more."
	/>
</svelte:head>

<Topics
	title="Frontend Stacks"
	intro="What real companies build their web front ends with, and the job each tool does. First up is Airbnb. Stacks change, so read this as a snapshot of what has been published, not a live inventory."
	topics={frontend}
	source={{
		label: "GreatFrontEnd's overview of Airbnb's stack",
		url: 'https://www.greatfrontend.com'
	}}
/>
