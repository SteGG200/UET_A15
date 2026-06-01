<script lang="ts">
  import { exercises } from '$lib/data/exercises';
  import { base } from '$app/paths';
</script>

<div class="p-10 max-w-6xl mx-auto">
  <div class="mb-12 border-b border-lol-panel pb-6 flex justify-between items-end">
    <div>
      <h1 class="font-lol text-3xl text-lol-gold tracking-widest uppercase mb-2">Danh sách Bài tập</h1>
      <p class="text-gray-400">Các bài tập thành phần thuộc môn học Nhập môn Công nghệ số</p>
    </div>
    <div class="text-lol-blue-light font-lol tracking-widest bg-lol-panel px-4 py-2 border border-lol-panel-light">
      HOÀN THÀNH: {exercises.length} / {exercises.length}
    </div>
  </div>

  <div class="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
    {#each exercises as exercise}
      <a 
        href="{base}/projects/{exercise.id}" 
        class="group flex flex-col bg-lol-panel/40 border border-lol-panel-light hover:border-lol-gold transition-all duration-300 hover:-translate-y-1 hover-glow overflow-hidden"
      >
        <div class="p-6 flex-grow flex flex-col">
          <div class="flex justify-between items-start mb-4">
            <span class="bg-lol-dark border border-lol-gold text-lol-gold text-xs px-2 py-1 font-lol tracking-wider">BÀI {exercise.exerciseNumber}</span>
            <span class="text-gray-500 text-xs uppercase tracking-wider">Chương {exercise.lessonNumber}</span>
          </div>
          <h3 class="font-lol text-xl text-white group-hover:text-lol-gold-hover transition-colors mb-4">{exercise.title}</h3>
          <p class="text-gray-400 text-sm line-clamp-3 mb-6 flex-grow">{exercise.goal}</p>
        </div>
        
        <div class="border-t border-lol-panel-light p-4 flex items-center justify-between text-sm text-lol-blue group-hover:text-lol-gold transition-colors">
          <span class="font-lol tracking-wider">XEM CHI TIẾT</span>
          <svg class="w-5 h-5 group-hover:translate-x-2 transition-transform" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M17 8l4 4m0 0l-4 4m4-4H3"></path></svg>
        </div>
      </a>
    {/each}
  </div>
</div>
