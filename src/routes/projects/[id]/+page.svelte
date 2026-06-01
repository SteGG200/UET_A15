<script lang="ts">
	import { asset, resolve } from '$app/paths';
	import { page } from '$app/state';
	import { exercises } from '$lib/data/exercises';

	const exerciseId = page.params.id;
	const exercise = exercises.find((e) => e.id === exerciseId);
</script>

{#if exercise}
	<div class="mx-auto max-w-4xl p-10">
		<a
			href={resolve('/projects')}
			class="font-lol mb-8 inline-flex items-center text-sm tracking-widest text-gray-400 transition-colors hover:text-lol-gold"
		>
			<svg class="mr-2 h-4 w-4" fill="none" stroke="currentColor" viewBox="0 0 24 24"
				><path
					stroke-linecap="round"
					stroke-linejoin="round"
					stroke-width="2"
					d="M10 19l-7-7m0 0l7-7m-7 7h18"
				></path></svg
			>
			QUAY LẠI DANH SÁCH
		</a>

		<div class="bg-panel/40 relative overflow-hidden border border-lol-gold/30 p-8">
			<!-- Decorative corners -->
			<div class="absolute top-0 left-0 h-8 w-8 border-t-2 border-l-2 border-lol-gold"></div>
			<div class="absolute top-0 right-0 h-8 w-8 border-t-2 border-r-2 border-lol-gold"></div>

			<div class="mb-8">
				<div class="mb-4 flex items-center space-x-4">
					<span
						class="font-lol border border-lol-gold bg-lol-dark px-3 py-1 text-sm tracking-widest text-lol-gold"
						>BÀI {exercise.exerciseNumber}</span
					>
					<span class="font-lol tracking-widest text-lol-blue-light"
						>CHƯƠNG {exercise.lessonNumber}</span
					>
				</div>
				<h1 class="font-lol mb-2 text-3xl text-white">{exercise.title}</h1>
			</div>

			<div class="space-y-8">
				<section>
					<h2 class="font-lol mb-3 flex items-center text-xl text-lol-gold">
						<span class="mr-3 h-[1px] w-8 bg-lol-gold"></span>
						Mục tiêu
					</h2>
					<p class="border-l-2 border-lol-blue bg-lol-dark/50 p-4 text-gray-300">{exercise.goal}</p>
				</section>

				<section>
					<h2 class="font-lol mb-4 flex items-center text-xl text-lol-gold">
						<span class="mr-3 h-[1px] w-8 bg-lol-gold"></span>
						Quy trình thực hiện
					</h2>
					<div class="border border-lol-panel-light bg-lol-dark/50 p-6">
						<ul class="space-y-4">
							{#each exercise.process as step, index (index)}
								<li class="flex items-start">
									<span
										class="mt-0.5 mr-4 flex h-6 w-6 flex-shrink-0 items-center justify-center rounded-full border border-lol-gold/50 bg-lol-panel text-xs font-bold text-lol-gold"
										>{index + 1}</span
									>
									<span class="leading-relaxed text-gray-300">{step}</span>
								</li>
							{/each}
						</ul>
					</div>
				</section>

				<section class="flex space-x-4 border-t border-lol-panel-light pt-6">
					<a
						href={asset(exercise.pdfDownload)}
						target="_blank"
						class="font-lol flex items-center border border-lol-blue bg-lol-panel px-6 py-3 text-sm tracking-widest text-lol-blue-light transition-colors hover:border-lol-gold hover:text-lol-gold"
					>
						<svg class="mr-2 h-5 w-5" fill="none" stroke="currentColor" viewBox="0 0 24 24"
							><path
								stroke-linecap="round"
								stroke-linejoin="round"
								stroke-width="2"
								d="M12 10v6m0 0l-3-3m3 3l3-3m2 8H7a2 2 0 01-2-2V5a2 2 0 012-2h5.586a1 1 0 01.707.293l5.414 5.414a1 1 0 01.293.707V19a2 2 0 01-2 2z"
							></path></svg
						>
						XEM ĐỀ BÀI
					</a>
					<a
						href={asset(exercise.solutionDownload)}
						download
						class="font-lol hover-glow flex items-center border border-lol-gold bg-lol-blue/10 px-6 py-3 text-sm tracking-widest text-lol-gold shadow-[0_0_10px_rgba(200,155,60,0.2)] transition-colors hover:bg-lol-gold hover:text-lol-dark"
					>
						<svg class="mr-2 h-5 w-5" fill="none" stroke="currentColor" viewBox="0 0 24 24"
							><path
								stroke-linecap="round"
								stroke-linejoin="round"
								stroke-width="2"
								d="M4 16v1a3 3 0 003 3h10a3 3 0 003-3v-1m-4-4l-4 4m0 0l-4-4m4 4V4"
							></path></svg
						>
						TẢI XUỐNG BÀI LÀM (PDF)
					</a>
				</section>
			</div>
		</div>
	</div>
{:else}
	<div class="p-10 text-center">
		<h1 class="font-lol mb-4 text-2xl text-lol-red">KHÔNG TÌM THẤY BÀI TẬP</h1>
		<a href={resolve('/projects')} class="text-lol-gold hover:underline">Quay lại danh sách</a>a>
	</div>
{/if}
