// =========================================================================
// MÓDULO PRINCIPAL DE INICIALIZAÇÃO (app.js)
// =========================================================================

document.addEventListener('DOMContentLoaded', () => {

    // 1. INICIALIZA O ROUTER
    // Responsável por carregar as páginas baseadas no #hash da URL
    if (typeof initRouter === 'function') {
        initRouter();
    }

    // 2. LÓGICA DO MENU MOBILE
    const mobileMenuBtn = document.getElementById('mobile-menu-button');
    const mobileMenu = document.getElementById('mobile-menu');

    if (mobileMenuBtn && mobileMenu) {
        const toggleMenu = () => mobileMenu.classList.toggle('hidden');
        const closeMenu = () => mobileMenu.classList.add('hidden');

        mobileMenuBtn.addEventListener('click', (e) => {
            e.stopPropagation();
            toggleMenu();
        });

        // Fecha ao clicar em links, fora do menu ou ao mudar de página
        document.querySelectorAll('#mobile-menu a').forEach(link => {
            link.addEventListener('click', closeMenu);
        });

        document.addEventListener('click', (e) => {
            if (!mobileMenu.contains(e.target) && !mobileMenuBtn.contains(e.target)) {
                closeMenu();
            }
        });

        window.addEventListener('hashchange', closeMenu);
    }

    // 3. LÓGICA DE PESQUISA (BUSCA)
    const searchInput = document.getElementById('search-input');

    if (searchInput) {
        searchInput.addEventListener('keypress', (e) => {
            if (e.key === 'Enter') {
                const query = searchInput.value.toLowerCase().trim();
                if (query) {
                    // Redireciona para a rota de busca definida no router.js
                    window.location.hash = `#search/${encodeURIComponent(query)}`;
                    searchInput.value = ''; // Limpa o campo após a busca
                    // Remove o foco do input para esconder o teclado no mobile
                    searchInput.blur(); 
                }
            }
        });
    }

    // 4. BANNER DE COOKIES
    const cookieBanner = document.getElementById('cookie-banner');
    const acceptBtn = document.getElementById('accept-cookies');

    if (cookieBanner && acceptBtn) {
        // Verifica se o usuário já aceitou os cookies anteriormente
        if (!localStorage.getItem('cookies-aceitos')) {
            cookieBanner.classList.remove('hidden');
        }

        // Ação ao clicar em "Aceitar todos"
        acceptBtn.addEventListener('click', () => {
            localStorage.setItem('cookies-aceitos', 'true');
            cookieBanner.classList.add('hidden');
        });
    }
});