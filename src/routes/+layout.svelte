<script lang="ts">
	import './layout.css';
	import Navbar from '$lib/components/Navbar.svelte';

	let { children } = $props();
</script>

<svelte:head>
  <title>Portfolio - Nguyễn Hòa Bình</title>
</svelte:head>

<div class="min-h-screen flex flex-col bg-lol-dark text-lol-gold-light">
  <Navbar />
  
  <main class="flex-grow">
    {@render children()}
  </main>
</div>
