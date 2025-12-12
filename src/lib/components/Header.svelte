<script lang="ts">
    import { isLoggedIn } from "$lib/stores/auth";
    import { page } from "$app/stores";

    let isMenuOpen = false;

    function toggleMenu() {
        isMenuOpen = !isMenuOpen;
    }

    function closeMenu() {
        isMenuOpen = false;
    }
</script>

<header class="bg-[#2B2B2B] text-white shadow-lg sticky top-0 z-50">
    <div class="container mx-auto px-4 py-4 flex justify-between items-center">
        <!-- Logo -->
        <a
            href="/"
            class="text-2xl font-bold text-transparent bg-clip-text bg-[#ffd800] hover:opacity-80 transition-opacity"
            onclick={closeMenu}
        >
            <img src="/logo_sans_fond.svg" alt="" class="w-24">
        </a>

        <!-- Desktop Navigation -->
        <nav class="hidden md:flex items-center space-x-8">
<!--             <a
                href="/"
                class="hover:[#ffd800] transition-colors {$page.url
                    .pathname === '/'
                    ? 'text-[#ffd800] font-semibold'
                    : ''}">Accueil</a
            > -->
            <a
                href="/post"
                class="text-black bg-[#ffd800] py-2 px-8 rounded-full hover:text-white hover:bg-[#502A85] transition font-bold {$page.url
                    .pathname === '/post'
                    ? 'text-[#ffd800] font-semibold'
                    : ''}">Poster un projet</a
            >

            {#if $isLoggedIn}
                <a
                    href="/profile"
                    class="hover:text-[#ffd800] transition-colors {$page.url
                        .pathname === '/profile'
                        ? 'text-[#ffd800] font-semibold'
                        : ''}">Profil</a
                >
            {:else}
                <a
                    href="/auth"
                    class="hover:text-[#ffd800] transition-colors {$page.url
                        .pathname === '/auth'
                        ? 'text-[#ffd800] font-semibold'
                        : ''}">Se connecter</a
                >
            {/if}
        </nav>

        <!-- Mobile Menu Button -->
        <button
            class="md:hidden focus:outline-none"
            onclick={toggleMenu}
            aria-label="Toggle menu"
        >
            <svg
                class="w-6 h-6"
                fill="none"
                stroke="currentColor"
                viewBox="0 0 24 24"
                xmlns="http://www.w3.org/2000/svg"
            >
                {#if isMenuOpen}
                    <path
                        stroke-linecap="round"
                        stroke-linejoin="round"
                        stroke-width="2"
                        d="M6 18L18 6M6 6l12 12"
                    ></path>
                {:else}
                    <path
                        stroke-linecap="round"
                        stroke-linejoin="round"
                        stroke-width="2"
                        d="M4 6h16M4 12h16M4 18h16"
                    ></path>
                {/if}
            </svg>
        </button>
    </div>

    <!-- Mobile Navigation -->
    {#if isMenuOpen}
        <div class="md:hidden bg-gray-800 pb-4">
            <nav class="flex flex-col space-y-2 px-4 pt-2">
                <a
                    href="/"
                    class="block py-2 hover:text-purple-400 {$page.url
                        .pathname === '/'
                        ? 'text-purple-400 font-semibold'
                        : ''}"
                    onclick={closeMenu}>Home</a
                >
                <a
                    href="/post"
                    class="block py-2 hover:text-purple-400 {$page.url
                        .pathname === '/post'
                        ? 'text-purple-400 font-semibold'
                        : ''}"
                    onclick={closeMenu}>Post a Project</a
                >

                {#if $isLoggedIn}
                    <a
                        href="/profile"
                        class="block py-2 hover:text-purple-400 {$page.url
                            .pathname === '/profile'
                            ? 'text-purple-400 font-semibold'
                            : ''}"
                        onclick={closeMenu}>Profile</a
                    >
                {:else}
                    <a
                        href="/auth"
                        class="block py-2 hover:text-purple-400 {$page.url
                            .pathname === '/auth'
                            ? 'text-purple-400 font-semibold'
                            : ''}"
                        onclick={closeMenu}>Login / Sign Up</a
                    >
                {/if}
            </nav>
        </div>
    {/if}
</header>
