<script>
    import "../app.css";
    import Header from "$lib/components/Header.svelte";
    import favicon from '$lib/assets/favicon.svg';

    let { children } = $props();
</script>

<svelte:head>
    <link rel="icon" href="{favicon}" />
</svelte:head>

<div class="min-h-screen bg-[#2B2B2B] flex flex-col bg-[url(/softneige.webp)]">
    <Header />
    <main class="flex-grow container mx-auto px-4 py-8">
        {@render children()}
    </main>
    <footer class="bg-[#161616] text-white py-6 text-center flex justify-center gap-16">
        <h4>&copy; 2025 Plan Recording. Tous droits réservés.</h4>
        <h4>Mentions Légales</h4>
        <h4>CGU</h4>
    </footer>
</div>
