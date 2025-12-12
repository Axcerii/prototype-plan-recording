<script lang="ts">
    import { projects } from '$lib/data';
    import ProjectCard from '$lib/components/ProjectCard.svelte';
</script>

<svelte:head>
    <title>Plan Recording</title>
</svelte:head>

<div class="space-y-12">
    <!-- Hero Section -->
    <section class="text-center py-16 px-4">
        <h1 class="text-5xl md:text-6xl font-extrabold text-transparent bg-clip-text bg-[#ffd800] mb-6">
            Un plan pour tous les records.
        </h1>
        <p class="text-xl text-white max-w-2xl mx-auto mb-10">
            Une plateforme pour rassembler tous les créateurs de films.
        </p>
        <div class="flex justify-center gap-4">
            <a href="/post" class="px-8 py-3 bg-[#ffd800] text-black font-bold rounded-full hover:bg-[#502a85] transition-colors shadow-lg hover:text-white hover:shadow-purple-500/30">
                Lancer un projet
            </a>
            <a href="#projects" class="px-8 py-3 bg-white text-gray-900 font-bold rounded-full border border-gray-200 hover:border-gray-400 transition-colors shadow-sm">
                Parcourir les projets
            </a>
        </div>
    </section>

    <!-- Projects Grid -->
    <section id="projects" class="container mx-auto px-4">
        <h2 class="text-3xl font-bold text-white mb-8 text-center">Les derniers projets :</h2>
        <div class="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {#each projects as project}
                <ProjectCard {project} />
            {/each}
        </div>
    </section>
</div>
