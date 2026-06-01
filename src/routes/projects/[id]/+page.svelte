<script lang="ts">
  import { page } from '$app/state';
  import { exercises } from '$lib/data/exercises';
  import { base } from '$app/paths';

  const exerciseId = page.params.id;
  const exercise = exercises.find(e => e.id === exerciseId);
</script>

{#if exercise}
  <div class="p-10 max-w-4xl mx-auto">
    <a href="{base}/projects" class="inline-flex items-center text-gray-400 hover:text-lol-gold transition-colors mb-8 font-lol tracking-widest text-sm">
      <svg class="w-4 h-4 mr-2" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M10 19l-7-7m0 0l7-7m-7 7h18"></path></svg>
      QUAY LẠI DANH SÁCH
    </a>

    <div class="bg-panel/40 border border-lol-gold/30 p-8 relative overflow-hidden">
      <!-- Decorative corners -->
      <div class="absolute top-0 left-0 w-8 h-8 border-t-2 border-l-2 border-lol-gold"></div>
      <div class="absolute top-0 right-0 w-8 h-8 border-t-2 border-r-2 border-lol-gold"></div>
      
      <div class="mb-8">
        <div class="flex items-center space-x-4 mb-4">
          <span class="bg-lol-dark border border-lol-gold text-lol-gold text-sm px-3 py-1 font-lol tracking-widest">BÀI {exercise.exerciseNumber}</span>
          <span class="text-lol-blue-light font-lol tracking-widest">CHƯƠNG {exercise.lessonNumber}</span>
        </div>
        <h1 class="font-lol text-3xl text-white mb-2">{exercise.title}</h1>
      </div>

      <div class="space-y-8">
        <section>
          <h2 class="font-lol text-xl text-lol-gold mb-3 flex items-center">
            <span class="w-8 h-[1px] bg-lol-gold mr-3"></span>
            Mục tiêu
          </h2>
          <p class="text-gray-300 bg-lol-dark/50 p-4 border-l-2 border-lol-blue">{exercise.goal}</p>
        </section>

        <section>
          <h2 class="font-lol text-xl text-lol-gold mb-4 flex items-center">
            <span class="w-8 h-[1px] bg-lol-gold mr-3"></span>
            Quy trình thực hiện
          </h2>
          <div class="bg-lol-dark/50 p-6 border border-lol-panel-light">
            <ul class="space-y-4">
              {#each exercise.process as step, i}
                <li class="flex items-start">
                  <span class="flex-shrink-0 w-6 h-6 rounded-full bg-lol-panel text-lol-gold border border-lol-gold/50 flex items-center justify-center text-xs font-bold mr-4 mt-0.5">{i + 1}</span>
                  <span class="text-gray-300 leading-relaxed">{step}</span>
                </li>
              {/each}
            </ul>
          </div>
        </section>

        <section class="pt-6 border-t border-lol-panel-light flex space-x-4">
          <a href="{exercise.pdfDownload}" target="_blank" class="px-6 py-3 bg-lol-panel border border-lol-blue hover:border-lol-gold hover:text-lol-gold transition-colors font-lol tracking-widest text-lol-blue-light text-sm flex items-center">
            <svg class="w-5 h-5 mr-2" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M12 10v6m0 0l-3-3m3 3l3-3m2 8H7a2 2 0 01-2-2V5a2 2 0 012-2h5.586a1 1 0 01.707.293l5.414 5.414a1 1 0 01.293.707V19a2 2 0 01-2 2z"></path></svg>
            XEM ĐỀ BÀI
          </a>
          <a href="{exercise.solutionDownload}" download class="px-6 py-3 bg-lol-blue/10 border border-lol-gold text-lol-gold hover:bg-lol-gold hover:text-lol-dark transition-colors font-lol tracking-widest text-sm flex items-center hover-glow shadow-[0_0_10px_rgba(200,155,60,0.2)]">
            <svg class="w-5 h-5 mr-2" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M4 16v1a3 3 0 003 3h10a3 3 0 003-3v-1m-4-4l-4 4m0 0l-4-4m4 4V4"></path></svg>
            TẢI XUỐNG BÀI LÀM (PDF)
          </a>
        </section>
      </div>
    </div>
  </div>
{:else}
  <div class="p-10 text-center">
    <h1 class="text-2xl text-lol-red font-lol mb-4">KHÔNG TÌM THẤY BÀI TẬP</h1>
    <a href="{base}/projects" class="text-lol-gold hover:underline">Quay lại danh sách</a>
  </div>
{/if}
