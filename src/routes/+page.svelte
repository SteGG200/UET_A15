<script lang="ts">
	import ProfileCard from '$lib/components/ProfileCard.svelte';
</script>

<div class="flex h-full min-h-[calc(100vh-80px)]">
	<!-- Left Sidebar: Profile -->
	<ProfileCard />

	<!-- Right Content: Overview Details -->
	<div class="relative flex flex-grow flex-col overflow-hidden p-10">
		<div class="relative z-10 mx-auto mt-10 w-full max-w-4xl">
			<!-- Intro Section -->
			<div class="mb-16 text-center">
				<h1
					class="font-lol mb-4 text-4xl tracking-[0.2em] text-lol-gold-light uppercase drop-shadow-md"
				>
					Giới thiệu bản thân
				</h1>
				<div
					class="mx-auto mb-8 h-[2px] w-32 bg-lol-gold shadow-[0_0_10px_var(--color-lol-gold)]"
				></div>
				<p class="mx-auto max-w-2xl text-lg leading-relaxed text-gray-300">
					Chào mừng đến với Digital Portfolio của tôi. Đây là nơi lưu trữ và trưng bày các sản phẩm
					cá nhân, minh chứng cho những kiến thức và kỹ năng số tôi đã rèn luyện được qua môn học <span
						class="text-lol-gold">"Nhập môn Công nghệ số và Ứng dụng Trí tuệ nhân tạo"</span
					>.
				</p>
			</div>

			<!-- Stats / Goals Row -->
			<div class="mt-12 grid grid-cols-1 gap-8 md:grid-cols-3">
				<!-- Goal 1 -->
				<div
					class="hover-glow group flex flex-col items-center rounded-sm border border-lol-panel-light bg-lol-panel/40 p-6 text-center transition-colors hover:border-lol-gold/50"
				>
					<div
						class="mb-4 flex h-16 w-16 items-center justify-center rounded-full border-2 border-lol-gold text-lol-gold transition-transform group-hover:scale-110"
					>
						<svg class="h-8 w-8" fill="none" stroke="currentColor" viewBox="0 0 24 24"
							><path
								stroke-linecap="round"
								stroke-linejoin="round"
								stroke-width="2"
								d="M13 10V3L4 14h7v7l9-11h-7z"
							></path></svg
						>
					</div>
					<h3 class="font-lol mb-2 text-lg tracking-wider text-white uppercase">
						Mục tiêu học tập
					</h3>
					<p class="text-sm text-gray-400">
						Nắm vững các kỹ năng công nghệ số cơ bản và ứng dụng AI để hỗ trợ cho công việc và học
						tập hiệu quả.
					</p>
				</div>

				<!-- Goal 2 -->
				<div
					class="hover-glow group flex flex-col items-center rounded-sm border border-lol-panel-light bg-lol-panel/40 p-6 text-center transition-colors hover:border-lol-gold/50"
				>
					<div
						class="mb-4 flex h-16 w-16 items-center justify-center rounded-full border-2 border-lol-gold text-lol-blue transition-transform group-hover:scale-110"
					>
						<svg class="h-8 w-8" fill="none" stroke="currentColor" viewBox="0 0 24 24"
							><path
								stroke-linecap="round"
								stroke-linejoin="round"
								stroke-width="2"
								d="M9.663 17h4.673M12 3v1m6.364 1.636l-.707.707M21 12h-1M4 12H3m3.343-5.657l-.707-.707m2.828 9.9a5 5 0 117.072 0l-.548.547A3.374 3.374 0 0014 18.469V19a2 2 0 11-4 0v-.531c0-.895-.356-1.754-.988-2.386l-.548-.547z"
							></path></svg
						>
					</div>
					<h3 class="font-lol mb-2 text-lg tracking-wider text-white uppercase">Định hướng</h3>
					<p class="text-sm text-gray-400">
						Trở thành một Software Developer chuyên nghiệp, ứng dụng tốt công cụ AI vào lập trình và
						phát triển phần mềm.
					</p>
				</div>

				<!-- Goal 3 -->
				<div
					class="hover-glow group flex flex-col items-center rounded-sm border border-lol-panel-light bg-lol-panel/40 p-6 text-center transition-colors hover:border-lol-gold/50"
				>
					<div
						class="mb-4 flex h-16 w-16 items-center justify-center rounded-full border-2 border-lol-gold text-lol-red transition-transform group-hover:scale-110"
					>
						<svg class="h-8 w-8" fill="none" stroke="currentColor" viewBox="0 0 24 24"
							><path
								stroke-linecap="round"
								stroke-linejoin="round"
								stroke-width="2"
								d="M19 11H5m14 0a2 2 0 012 2v6a2 2 0 01-2 2H5a2 2 0 01-2-2v-6a2 2 0 012-2m14 0V9a2 2 0 00-2-2M5 11V9a2 2 0 012-2m0 0V5a2 2 0 012-2h6a2 2 0 012 2v2M7 7h10"
							></path></svg
						>
					</div>
					<h3 class="font-lol mb-2 text-lg tracking-wider text-white uppercase">
						Mục tiêu Portfolio
					</h3>
					<p class="text-sm text-gray-400">
						Thể hiện các kỹ năng số đã học, lưu trữ sản phẩm cá nhân để dễ dàng truy cập, ôn tập và
						chia sẻ.
					</p>
				</div>
			</div>
		</div>
	</div>
</div>
