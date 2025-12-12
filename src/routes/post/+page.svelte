<script lang="ts">
    import { isLoggedIn } from '$lib/stores/auth';
    import { goto } from '$app/navigation';
    import { onMount } from 'svelte';

    let title = $state('');
    let genre = $state('');
    let description = $state('');
    let equipment = $state('');
    let crew = $state('');
    let submitted = $state(false);

    onMount(() => {
        if (!$isLoggedIn) {
            goto('/auth');
        }
    });

    function handleSubmit(e: Event) {
        e.preventDefault();
        // Mock submission
        submitted = true;
        
        // Reset form after delay
        setTimeout(() => {
            submitted = false;
            title = '';
            genre = '';
            description = '';
            equipment = '';
            crew = '';
            goto('/');
        }, 2000);
    }
</script>

<div class="max-w-2xl mx-auto">
    {#if submitted}
        <div class="bg-green-50 border border-green-200 rounded-xl p-8 text-center animate-fade-in">
            <div class="w-16 h-16 bg-green-100 text-green-600 rounded-full flex items-center justify-center mx-auto mb-4">
                <svg class="w-8 h-8" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M5 13l4 4L19 7"></path></svg>
            </div>
            <h2 class="text-2xl font-bold text-gray-900 mb-2">Projet Publié!</h2>
            <p class="text-gray-600">Votre projet a bien été publié et partagé avec notre communauté !</p>
        </div>
    {:else}
        <div class="bg-[#e5e4e2] rounded-xl shadow-lg overflow-hidden border border-gray-100 p-8">
            <h1 class="text-3xl font-bold text-gray-900 mb-2">Lancer un nouveau projet</h1>
            <p class="text-gray-600 mb-8">Partagez vos inspirations pour trouver l'équipe qui les réalisera</p>

            <form onsubmit={handleSubmit} class="space-y-6">
                <div>
                    <label for="title" class="block text-sm font-medium text-gray-700 mb-1">Nom du projet</label>
                    <input type="text" id="title" bind:value={title} required class="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-[#502a85] focus:border-transparent outline-none transition-all" placeholder="Ex: La fille qui a perdu la voix." />
                </div>

                <div>
                    <label for="genre" class="block text-sm font-medium text-gray-700 mb-1">Durée</label>
                    <select id="genre" bind:value={genre} required class="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-[#502a85] focus:border-transparent outline-none transition-all">
                        <option value="">Choisir une durée</option>
                        <option value="Insert">Insert (1~10s)</option>
                        <option value="Micro-contenu">Micro-contenu (5~60s)</option>
                        <option value="Capsule">Capsule (1~5min)</option>
                        <option value="Court Métrage">Court Métrage (~40min)</option>
                        <option value="Moyen Métrage">Moyen Métrage (~1h)</option>
                        <option value="Long Métrage">Long Métrage (+1h)</option>
                    </select>
                </div>

                <div>
                    <label for="description" class="block text-sm font-medium text-gray-700 mb-1">Description</label>
                    <textarea id="description" bind:value={description} required rows="4" class="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-[#502a85] focus:border-transparent outline-none transition-all" placeholder="C'est l'histoire d'une légende de la musique qui à perdu la voix à cause de..."></textarea>
                </div>

                <div class="grid grid-cols-1 md:grid-cols-2 gap-6">
                    <div>
                        <label for="equipment" class="block text-sm font-medium text-gray-700 mb-1">Équipements recherchés</label>
                        <textarea id="equipment" bind:value={equipment} rows="3" class="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-[#502a85] focus:border-transparent outline-none transition-all" placeholder="Ex: RED Camera, Perches..."></textarea>
                        <p class="text-xs text-gray-500 mt-1">Séparez chaque équipement par une virgule</p>
                    </div>
                    <div>
                        <label for="crew" class="block text-sm font-medium text-gray-700 mb-1">Talents recherchés</label>
                        <textarea id="crew" bind:value={crew} rows="3" class="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-[#502a85] focus:border-transparent outline-none transition-all" placeholder="Ex: Monteur, Cameraman, Ingénieur du son..."></textarea>
                        <p class="text-xs text-gray-500 mt-1">Séparez chaque personne par une virgule</p>
                    </div>
                </div>

                <div class="pt-4">
                    <button type="submit" class="w-full py-3 px-4 bg-[#ffd800] text-black font-bold rounded-lg hover:bg-[#502a85] hover:text-white transition shadow-md">
                        Lancez le projet !
                    </button>
                </div>
            </form>
        </div>
    {/if}
</div>
