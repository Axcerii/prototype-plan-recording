<script lang="ts">
    import { isLoggedIn } from '$lib/stores/auth';
    import { goto } from '$app/navigation';

    let isLogin = $state(true);
    let email = $state('');
    let password = $state('');
    let name = $state('');

    function toggleMode() {
        isLogin = !isLogin;
    }

    function handleSubmit(e: Event) {
        e.preventDefault();
        // Mock authentication
        isLoggedIn.set(true);
        goto('/post');
    }
</script>

<svelte:head>
    <title>{isLogin ? 'Log In' : 'Sign Up'}</title>
</svelte:head>

<div class="max-w-md mx-auto bg-[#e5e4e2] rounded-xl shadow-lg overflow-hidden border border-gray-100 mt-10">
    <div class="p-8">
        <h2 class="text-3xl font-bold text-center text-gray-900 mb-8">
            {isLogin ? 'Vous revoilà !' : 'Faites votre entrée !'}
        </h2>

        <form onsubmit={handleSubmit} class="space-y-6">
            {#if !isLogin}
                <div>
                    <label for="name" class="block text-sm font-medium text-gray-700 mb-1">Nom & Prénom</label>
                    <input type="text" id="name" bind:value={name} required class="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-purple-500 focus:border-transparent outline-none transition-all" placeholder="Kévin Durand" />
                </div>
            {/if}

            <div>
                <label for="email" class="block text-sm font-medium text-gray-700 mb-1">Email</label>
                <input type="email" id="email" bind:value={email} required class="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-purple-500 focus:border-transparent outline-none transition-all" placeholder="fan2williams@gmail.com" />
            </div>

            <div>
                <label for="password" class="block text-sm font-medium text-gray-700 mb-1">Mot de passe</label>
                <input type="password" id="password" bind:value={password} required class="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-purple-500 focus:border-transparent outline-none transition-all" placeholder="••••••••" />
            </div>

            <button type="submit" class="w-full py-3 px-4 bg-[#FFD800] text-black font-bold rounded-lg hover:bg-[#502a85] hover:text-white transition shadow-md">
                {isLogin ? 'Se connecter' : 'S\'inscrire'}
            </button>
        </form>

        <div class="mt-6 text-center">
            <p class="text-sm text-gray-600">
                {isLogin ? "Première venue ?" : "Déjà inscrit ?"}
                <button onclick={toggleMode} class="font-medium text-[#502A85] hover:text-purple-500 ml-1 focus:outline-none">
                    {isLogin ? 'S\'inscrire' : 'Se connecter'}
                </button>
            </p>
        </div>
    </div>
</div>
