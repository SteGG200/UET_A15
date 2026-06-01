<script lang="ts">
	import { page } from '$app/state';
	import { resolve } from '$app/paths';
	import type { Pathname } from '$app/types';

	type NavItem = {
		name: string;
		path: Pathname;
	};

	const navItems: NavItem[] = [
		{ name: 'GIỚI THIỆU', path: '/' },
		{ name: 'DỰ ÁN', path: '/projects' },
		{ name: 'TỔNG KẾT', path: '/summary' }
	];
</script>

<nav class="relative z-10 flex space-x-8 border-b border-lol-panel-light bg-lol-dark px-8 py-6">
	{#each navItems as item, index (index)}
		{@const isActive =
			item.path === '/' ? page.url.pathname === item.path : page.url.pathname.startsWith(item.path)}
		<a
			href={resolve(item.path)}
			class="font-lol relative pb-2 text-sm tracking-widest transition-colors duration-300
			{isActive ? 'text-lol-gold-light' : 'text-gray-400 hover:text-lol-gold-light'}"
		>
			{item.name}
			{#if isActive}
				<div
					class="absolute bottom-0 left-0 h-[2px] w-full bg-lol-gold shadow-[0_0_10px_var(--color-lol-gold)]"
				></div>
			{/if}
		</a>
	{/each}
</nav>
