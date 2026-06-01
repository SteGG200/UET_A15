<script lang="ts">
  import { profile } from '$lib/data/profile';
</script>

<div class="relative w-[320px] bg-panel-light border border-lol-panel border-r-lol-gold-light/20 flex flex-col items-center pt-10 pb-8 rounded-sm shadow-xl shrink-0 overflow-hidden">
  
  <!-- Subtle Banner Background Overlay -->
  <div class="absolute top-0 left-0 w-full h-40 opacity-20 bg-cover bg-center" style="background-image: url('{profile.banner}')"></div>

  <!-- Avatar & Frame -->
  <div class="relative w-40 h-40 flex justify-center items-center z-10 mb-4">
    <!-- Frame -->
    <img src="{profile.frame}" alt="Avatar Frame" class="absolute w-full h-full z-20 pointer-events-none drop-shadow-[0_0_15px_rgba(200,155,60,0.4)]" />
    <!-- Avatar -->
    <img src="{profile.avatar}" alt="Avatar" class="w-28 h-28 rounded-full object-cover z-10" />
    
    <!-- Level Badge -->
    <div class="absolute -bottom-2 z-30 bg-lol-dark border border-lol-gold text-lol-gold text-xs px-3 py-0.5 rounded-full font-bold shadow-md">
      271
    </div>
  </div>

  <h2 class="font-lol text-2xl tracking-widest text-white mt-2 z-10">{profile.nickname}</h2>
  <p class="text-gray-400 text-sm mt-1 z-10">{profile.goal}</p>

  <div class="w-full px-6 mt-8 z-10">
    <div class="h-[1px] w-full bg-gradient-to-r from-transparent via-lol-gold/50 to-transparent mb-6"></div>
    
    <div class="flex flex-col space-y-4 text-sm text-gray-300">
      <div class="flex justify-between items-center">
        <span class="font-semibold text-gray-400">HỌ TÊN</span>
        <span>{profile.fullName}</span>
      </div>
      <div class="flex justify-between items-center">
        <span class="font-semibold text-gray-400">TRƯỜNG</span>
        <span>{profile.university}</span>
      </div>
      <div class="flex justify-between items-center">
        <span class="font-semibold text-gray-400">BÀI TẬP</span>
        <span class="text-lol-gold">6 / 6</span>
      </div>
    </div>
  </div>

  <!-- Bottom Decor -->
  <div class="absolute bottom-0 left-0 w-full h-2 bg-gradient-to-r from-transparent via-lol-blue to-transparent opacity-60"></div>
</div>
