<script lang="ts">
	import { resolve } from '$app/paths';
	import { exercises } from '$lib/data/exercises';
</script>

<div class="mx-auto max-w-6xl p-10">
	<div class="mb-12 flex items-end justify-between border-b border-lol-panel pb-6">
		<div>
			<h1 class="font-lol mb-2 text-3xl tracking-widest text-lol-gold uppercase">
				Danh sách Bài tập
			</h1>
			<p class="text-gray-400">Các bài tập thành phần thuộc môn học Nhập môn Công nghệ số</p>
		</div>
		<div
			class="font-lol border border-lol-panel-light bg-lol-panel px-4 py-2 tracking-widest text-lol-blue-light"
		>
			HOÀN THÀNH: {exercises.length} / {exercises.length}
		</div>
	</div>

	<div class="grid grid-cols-1 gap-6 md:grid-cols-2 lg:grid-cols-3">
		{#each exercises as exercise (exercise.id)}
			<a
				href={resolve(`/projects/${exercise.id}`)}
				class="group hover-glow flex flex-col overflow-hidden border border-lol-panel-light bg-lol-panel/40 transition-all duration-300 hover:-translate-y-1 hover:border-lol-gold"
			>
				<div class="flex flex-grow flex-col p-6">
					<div class="mb-4 flex items-start justify-between">
						<span
							class="font-lol border border-lol-gold bg-lol-dark px-2 py-1 text-xs tracking-wider text-lol-gold"
							>BÀI {exercise.exerciseNumber}</span
						>
						<span class="text-xs tracking-wider text-gray-500 uppercase"
							>Chương {exercise.lessonNumber}</span
						>
					</div>
					<h3
						class="font-lol mb-4 text-xl text-white transition-colors group-hover:text-lol-gold-hover"
					>
						{exercise.title}
					</h3>
					<p class="mb-6 line-clamp-3 flex-grow text-sm text-gray-400">{exercise.goal}</p>
				</div>

				<div
					class="flex items-center justify-between border-t border-lol-panel-light p-4 text-sm text-lol-blue transition-colors group-hover:text-lol-gold"
				>
					<span class="font-lol tracking-wider">XEM CHI TIẾT</span>
					<svg
						class="h-5 w-5 transition-transform group-hover:translate-x-2"
						fill="none"
						stroke="currentColor"
						viewBox="0 0 24 24"
						><path
							stroke-linecap="round"
							stroke-linejoin="round"
							stroke-width="2"
							d="M17 8l4 4m0 0l-4 4m4-4H3"
						></path></svg
					>
				</div>
			</a>
		{/each}
	</div>
</div>
