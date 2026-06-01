<script lang="ts">
	import { profile } from '$lib/data/profile';
</script>

<div
	class="bg-panel-light relative flex w-[320px] shrink-0 flex-col items-center overflow-hidden rounded-sm border border-lol-panel border-r-lol-gold-light/20 pt-10 pb-8 shadow-xl"
>
	<!-- Subtle Banner Background Overlay -->
	<div
		class="absolute top-0 left-0 h-40 w-full bg-cover bg-center opacity-20"
		style="background-image: url('{profile.banner}')"
	></div>

	<!-- Avatar & Frame -->
	<div class="relative z-10 mb-4 flex h-40 w-40 items-center justify-center">
		<!-- Frame -->
		<img
			src={profile.frame}
			alt="Avatar Frame"
			class="pointer-events-none absolute z-20 h-full w-full drop-shadow-[0_0_15px_rgba(200,155,60,0.4)]"
		/>
		<!-- Avatar -->
		<img src={profile.avatar} alt="Avatar" class="z-10 h-28 w-28 rounded-full object-cover" />

		<!-- Level Badge -->
		<div
			class="absolute -bottom-2 z-30 rounded-full border border-lol-gold bg-lol-dark px-3 py-0.5 text-xs font-bold text-lol-gold shadow-md"
		>
			271
		</div>
	</div>

	<h2 class="font-lol z-10 mt-2 text-2xl tracking-widest text-white">{profile.nickname}</h2>
	<p class="z-10 mt-1 text-sm text-gray-400">{profile.goal}</p>

	<div class="z-10 mt-8 w-full px-6">
		<div
			class="mb-6 h-[1px] w-full bg-gradient-to-r from-transparent via-lol-gold/50 to-transparent"
		></div>

		<div class="flex flex-col space-y-4 text-sm text-gray-300">
			<div class="flex items-center justify-between">
				<span class="font-semibold text-gray-400">HỌ TÊN</span>
				<span>{profile.fullName}</span>
			</div>
			<div class="flex items-center justify-between">
				<span class="font-semibold text-gray-400">TRƯỜNG</span>
				<span>{profile.university}</span>
			</div>
			<div class="flex items-center justify-between">
				<span class="font-semibold text-gray-400">BÀI TẬP</span>
				<span class="text-lol-gold">6 / 6</span>
			</div>
		</div>
	</div>

	<!-- Bottom Decor -->
	<div
		class="absolute bottom-0 left-0 h-2 w-full bg-gradient-to-r from-transparent via-lol-blue to-transparent opacity-60"
	></div>
</div>
