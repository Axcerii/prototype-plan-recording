<script lang="ts">
    import { page } from '$app/stores';
    import { projects } from '$lib/data';
    import { isLoggedIn } from '$lib/stores/auth';

    let project = $derived(projects.find(p => p.id === parseInt($page.params.id as string)));
    let isRecruiting = $state(false);

    function handleRecruit(applicantName: string) {
        alert(`Candidature pour ${project?.title} envoyée !`);
    }
</script>

<svelte:head>
    <title>Projet {project?.title}</title>
</svelte:head>

<div class="max-w-4xl mx-auto">
    {#if project}
        <div class="bg-[#e5e4e2] rounded-xl shadow-lg overflow-hidden border border-gray-100 mb-8">
            <div class="p-8">
                <div class="flex justify-between items-start mb-6">
                    <div>
                        <h1 class="text-3xl font-bold text-gray-900 mb-2">{project.title}</h1>
                        <span class="inline-block px-3 py-1 text-sm font-semibold text-white bg-[#502A85] rounded-full">
                            {project.genre}
                        </span>
                    </div>
                    {#if $isLoggedIn}
                        <button class="px-6 py-2 bg-gray-900 text-white font-medium rounded-lg hover:bg-gray-800 transition-colors" onclick={() => handleRecruit('John Doe')}>
                            Postuler pour le rôle
                        </button>
                    {/if}
                </div>

                <p class="text-gray-600 text-lg leading-relaxed mb-8">
                    {project.description}
                </p>

                <div class="grid grid-cols-1 md:grid-cols-2 gap-8 border-t border-gray-100 pt-8">
                    <div>
                        <h3 class="text-xl font-bold text-gray-900 mb-4 flex items-center">
                            Matériels recherchés
                        </h3>
                        <ul class="space-y-2">
                            {#each project.needs.equipment as item}
                                <li class="flex items-center text-gray-600">
                                    <span class="w-2 h-2 bg-[#502A85] rounded-full mr-3"></span>
                                    {item}
                                </li>
                            {/each}
                        </ul>
                    </div>

                    <div>
                        <h3 class="text-xl font-bold text-gray-900 mb-4 flex items-center">
                            Talents recherchés
                        </h3>
                        <ul class="space-y-2">
                            {#each project.needs.crew as role}
                                <li class="flex items-center text-gray-600">
                                    <span class="w-2 h-2 bg-[#502A85] rounded-full mr-3"></span>
                                    {role}
                                </li>
                            {/each}
                        </ul>
                    </div>
                </div>
            </div>
        </div>

        <div class="grid grid-cols-1 md:grid-cols-2 gap-8">
            <!-- Recruited Team -->
            <div class="bg-[#e5e4e2] rounded-xl shadow-md p-6 border border-gray-100">
                <h3 class="text-lg font-bold text-gray-900 mb-4">Équipe actuelle</h3>
                <div class="space-y-4">
                    {#each project.recruited as person}
                        <div class="flex items-center justify-between p-3 bg-[#e5e4e2] rounded-lg">
                            <div class="flex items-center">
                                <div class="w-8 h-8 rounded-full bg-[#24A74A] text-white flex items-center justify-center text-xs font-bold mr-3">
                                    {person.name.charAt(0)}
                                </div>
                                <div>
                                    <p class="text-sm font-medium text-gray-900">{person.name}</p>
                                    <p class="text-xs text-gray-500">{person.role}</p>
                                </div>
                            </div>
                            <span class="text-xs font-semibold text-white bg-[#24A74A] px-2 py-1 rounded">Active</span>
                        </div>
                    {/each}
                </div>
            </div>

            <!-- Applicants -->
            <div class="bg-[#e5e4e2] rounded-xl shadow-md p-6 border border-gray-100">
                <h3 class="text-lg font-bold text-gray-900 mb-4">Candidats</h3>
                {#if project.applicants.length > 0}
                    <div class="space-y-4">
                        {#each project.applicants as applicant}
                            <div class="flex items-center justify-between p-3 bg-[#e5e4e2] rounded-lg">
                                <div class="flex items-center">
                                    <div class="w-8 h-8 rounded-full bg-[#ffd800] text-black flex items-center justify-center text-xs font-bold mr-3">
                                        {applicant.name.charAt(0)}
                                    </div>
                                    <div>
                                        <p class="text-sm font-medium text-gray-900">{applicant.name}</p>
                                        <p class="text-xs text-gray-500">{applicant.role}</p>
                                    </div>
                                </div>
<!--                                 <button onclick={() => handleRecruit(applicant.name)} class="text-xs font-semibold text-white bg-gray-900 px-3 py-1 rounded hover:bg-gray-800 transition-colors">
                                    Recruit
                                </button> -->
                            </div>
                        {/each}
                    </div>
                {:else}
                    <p class="text-sm text-gray-500 italic">No applicants yet.</p>
                {/if}
            </div>
        </div>
    {:else}
        <div class="text-center py-20">
            <h2 class="text-2xl font-bold text-gray-900 mb-2">Project Not Found</h2>
            <p class="text-gray-600 mb-6">The project you are looking for does not exist.</p>
            <a href="/" class="text-purple-600 font-medium hover:underline">Return Home</a>
        </div>
    {/if}
</div>
