<script lang="ts">
  import { page } from '$app/state';
  import { base } from '$app/paths';

  const navItems = [
    { name: 'GIỚI THIỆU', path: '/' },
    { name: 'DỰ ÁN', path: '/projects' },
    { name: 'TỔNG KẾT', path: '/summary' }
  ];
</script>

<nav class="flex space-x-8 px-8 py-6 border-b border-lol-panel-light relative z-10 bg-lol-dark">
  {#each navItems as item}
    {@const isActive = item.path === '/' ? page.url.pathname === item.path : page.url.pathname.startsWith(item.path)}
    <a
      href="{base}{item.path}"
      class="font-lol tracking-widest text-sm transition-colors duration-300 pb-2 relative
      {isActive ? 'text-lol-gold-light' : 'text-gray-400 hover:text-lol-gold-light'}"
    >
      {item.name}
      {#if isActive}
        <div class="absolute bottom-0 left-0 w-full h-[2px] bg-lol-gold shadow-[0_0_10px_var(--color-lol-gold)]"></div>
      {/if}
    </a>
  {/each}
</nav>
