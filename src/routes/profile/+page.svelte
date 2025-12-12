<script lang="ts">
    import { isLoggedIn } from '$lib/stores/auth';
    import { goto } from '$app/navigation';
    import { onMount } from 'svelte';

    onMount(() => {
        if (!$isLoggedIn) {
            goto('/auth');
        }
    });

    function handleLogout() {
        isLoggedIn.set(false);
        goto('/');
    }
</script>

<svelte:head>
    <title>Mon profil</title>
</svelte:head>

<div class="max-w-4xl mx-auto">
    <div class="bg-white rounded-xl shadow-lg overflow-hidden border border-[#ffd800]">
        <!-- Cover Image -->
        <div class="h-48 bg-[#502A85]"></div>
        
        <div class="px-8 pb-8">
            <div class="relative flex justify-between items-end -mt-16 mb-6">
                <div class="flex items-end">
                    <div class="w-32 h-32 rounded-full bg-[#ffd800] p-1 shadow-lg">
                        <div class="w-full h-full rounded-full bg-[#502A85] flex items-center justify-center text-4xl text-gray-400">
                            <img src="/logo_sans_nom.svg" alt="">
                        </div>
                    </div>
                    <div class="ml-6">
                        <h1 class="text-3xl font-bold text-gray-900">Horie Shota</h1>
                        <p class="text-[#502A85] font-medium">Producteur</p>
                    </div>
                </div>
                <button onclick={handleLogout} class="mb-2 px-6 py-2 bg-gray-700 text-gray-100 font-semibold rounded-lg hover:bg-gray-200 hover:text-gray-900 transition-colors">
                    Se déconnecter
                </button>
            </div>

            <div class="grid grid-cols-1 md:grid-cols-3 gap-8">
                <div class="md:col-span-2 space-y-8">
                    <section>
                        <h2 class="text-xl font-bold text-gray-900 mb-4">Bio</h2>
                        <p class="text-gray-600 leading-relaxed">
                            Producteur de film, passioné avec 5 ans d'expérience en freelance. Spécialiste des documentaires et enquêtes urbaines. Toujours à la recherche de collaborateurs créatifs afin de donner vie à de nouvelles histoires.
                        </p>
                    </section>

                    <section>
                        <h2 class="text-xl font-bold text-gray-900 mb-4">Portfolio</h2>
                        <div class="grid grid-cols-2 gap-4">
                            <div class="aspect-video bg-gray-100 rounded-lg flex items-center justify-center text-gray-400">Projet Vide</div>
                            <div class="aspect-video bg-gray-100 rounded-lg flex items-center justify-center text-gray-400">Projet Vide</div>
                        </div>
                    </section>
                </div>

                <div class="space-y-6">
                    <section class="bg-gray-50 p-6 rounded-xl">
                        <h3 class="font-bold text-gray-900 mb-4">Compétences</h3>
                        <div class="flex flex-wrap gap-2">
                            <span class="px-3 py-1 bg-white border border-gray-200 rounded-full text-sm text-gray-600">Direction</span>
                            <span class="px-3 py-1 bg-white border border-gray-200 rounded-full text-sm text-gray-600">Production</span>
                            <span class="px-3 py-1 bg-white border border-gray-200 rounded-full text-sm text-gray-600">Écriture</span>
                            <span class="px-3 py-1 bg-white border border-gray-200 rounded-full text-sm text-gray-600">Montage</span>
                        </div>
                    </section>

                    <section class="bg-gray-50 p-6 rounded-xl">
                        <h3 class="font-bold text-gray-900 mb-4">Contact</h3>
                        <ul class="space-y-3 text-sm text-gray-600">
                            <li class="flex items-center">
                                <svg class="w-4 h-4 mr-2" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M3 8l7.89 5.26a2 2 0 002.22 0L21 8M5 19h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z"></path></svg>
                                kemu8888@gmail.com
                            </li>
                            <li class="flex items-center">
                                <svg class="w-4 h-4 mr-2" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M21 12a9 9 0 01-9 9m9-9a9 9 0 00-9-9m9 9H3m9 9a9 9 0 01-9-9m9 9c1.657 0 3-4.03 3-9s-1.343-9-3-9m0 18c-1.657 0-3-4.03-3-9s1.343-9 3-9m-9 9a9 9 0 019-9"></path></svg>
                                https://kemu-voxx.com/
                            </li>
                        </ul>
                    </section>
                </div>
            </div>
        </div>
    </div>
</div>
