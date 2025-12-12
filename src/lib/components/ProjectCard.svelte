<script lang="ts">
    let { project } = $props();
</script>

<div class="bg-[#2B2B2B] rounded-xl shadow-md overflow-hidden hover:shadow-xl transition-shadow duration-300 border border-gray-100">
    <div class="p-6">
        <div class="flex justify-between items-start mb-4">
            <div>
                <h3 class="text-xl font-bold text-[#ffd800] mb-1">{project.title}</h3>
                <span class="inline-block px-3 py-1 text-xs font-semibold text-[#502A85] bg-purple-100 rounded-full">
                    {project.genre}
                </span>
            </div>
        </div>
        
        <p class="text-white mb-6 line-clamp-3">
            {project.description}
        </p>

        <div class="flex justify-between items-center border-t border-gray-100 pt-4">
            <div class="text-sm text-white">
                <h4> <span class="font-medium text-[#ffd800]">{project.needs.crew.length}</span> membre(s) recherché.e.s :</h4>
            </div>
            <a href="/project/{project.id}" class="inline-flex items-center px-4 py-2 bg-[#ffd800] text-black text-sm font-medium rounded-lg hover:bg-[#502A85] hover:text-white transition-colors">
                Détails du projet
                <svg class="w-4 h-4 ml-2" fill="none" stroke="currentColor" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg">
                    <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M9 5l7 7-7 7"></path>
                </svg>
            </a>
        </div>
    </div>
</div>
