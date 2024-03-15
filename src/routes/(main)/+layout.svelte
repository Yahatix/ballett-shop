<script>
	import Navigation from '$lib/navigation.svelte';
	import Footer from './Footer.svelte';
	import Header from './Header.svelte';
</script>

<Navigation />
<Header />
<main class="min-h-[calc(100vh-52px-64px)] max-w-7xl px-6 w-full py-4">
	<slot />
</main>
<Footer />
