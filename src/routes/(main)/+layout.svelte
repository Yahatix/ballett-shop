<script>
	import Navigation from '$lib/Navigation.svelte';
	import Footer from './Footer.svelte';
	import Header from './Header.svelte';
</script>

<Navigation />
<Header />
<slot />
<Footer />
