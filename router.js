// =========================================================================
// MÓDULO DE RENDERIZAÇÃO E ROTEAMENTO (router.js)
// =========================================================================

const appContent = document.getElementById('app-content');

// =========================================================================
// HELPER: UNIFICAÇÃO DE DADOS
// =========================================================================

function getAllData() {
    const mainData = (typeof santosData !== 'undefined') ? santosData : {};
    const extraData = (typeof novosCadastros !== 'undefined') ? novosCadastros : {};
    return { ...mainData, ...extraData };
}

// =========================================================================
// LÓGICA DO CARROSSEL (SLIDESHOW)
// =========================================================================

let heroImages = [];
let sliderIntervalId = null;
let currentImageIndex = 0;
const slideDuration = 8000; 

function initializeHeroImages() {
    const imagensDoSlider = [
        './Imagens/brasao.png',
        './Imagens/brasA.png',
        './Imagens/Logo.Oficial.jpg', 
        './Imagens/SantaDulce.png', 
        './Imagens/Santa Paulina do Coraçã.png',
        './Imagens/PadreLeo.png',
        './Imagens/FreiGalvao.png',
        './Imagens/BeatoDonizete.png',
        './Imagens/Infográfico.png',
    ];
    
    if (heroImages.length === 0) {
        heroImages = imagensDoSlider;
    }
}

function startHeroSlider() {
    if (sliderIntervalId) {
        clearInterval(sliderIntervalId);
    }

    const sliderContainer = document.getElementById('hero-slider');
    initializeHeroImages();

    if (!sliderContainer || heroImages.length === 0) return;

    sliderContainer.innerHTML = heroImages.map((url, index) => 
        `<img 
            src="${url}" 
            alt="Imagem de Fundo ${index + 1}" 
            class="slider-image w-full h-full object-contain object-center absolute inset-0" 
            data-index="${index}"
        >`
    ).join('');
    
    const imageElements = Array.from(sliderContainer.querySelectorAll('.slider-image'));
    if (imageElements.length === 0) return;

    currentImageIndex = 0;
    
    function nextSlide() {
        imageElements.forEach(img => img.classList.remove('active'));
        currentImageIndex = (currentImageIndex + 1) % imageElements.length;
        imageElements[currentImageIndex].classList.add('active');
    }

    imageElements[currentImageIndex].classList.add('active');
    sliderIntervalId = setInterval(nextSlide, slideDuration);
}

// =========================================================================
// FUNÇÕES DE RENDERIZAÇÃO
// =========================================================================

function renderHomePage() {
    const allData = getAllData();
    const destaque = allData.freigalvao || Object.values(allData)[0];
    
    if (!destaque) return '<div class="text-center py-20">Carregando dados...</div>';

    return `
        <section id="home" class="hero-background-container h-[70vh] flex items-center justify-center text-center fade-in relative overflow-hidden">
             <div id="hero-slider" class="absolute inset-0 z-0"></div>
             <div class="absolute inset-0 bg-black bg-opacity-40 z-0"></div>

            <div class="relative z-10 max-w-4xl px-4 sm:px-6 lg:px-8">
                <h1 class="text-6xl sm:text-7xl font-extrabold text-white mb-4 leading-tight drop-shadow-lg">
                    A Santidade Inspira o Brasil
                </h1>
                <p class="text-xl sm:text-2xl text-gray-200 mb-10 font-medium max-w-2xl mx-auto drop-shadow-lg">
                    Explore as vidas inspiradoras de Santos, Beatos, Veneráveis e Servos de Deus.
                </p>
                <a href="#saint/freigalvao" class="btn-primary bg-indigo-600 text-white hover:bg-indigo-700 shadow-2xl transition duration-300 transform hover:scale-105 px-8 py-3 rounded-full font-bold">
                    DESCUBRA O SANTO DESTAQUE
                </a>
            </div>
        </section>

        <section class="py-16 bg-white responsive-padding">
            <div class="container mx-auto">
                <h2 class="heading-secondary text-center text-indigo-800 mb-12 text-3xl font-bold">
                    Caminhos da Fé
                </h2>
                <div class="grid grid-cols-1 md:grid-cols-4 gap-6">
                    <div class="card-hover bg-white rounded-xl shadow-xl p-6 text-center border-t-4 border-indigo-500 cursor-pointer transform transition hover:-translate-y-2" onclick="window.location.hash='#santos'">
                        <h3 class="text-xl font-bold mb-2 text-gray-900">Santos</h3>
                        <p class="text-sm text-gray-600 mb-4">Canonizados, exemplo máximo de fé.</p>
                        <span class="text-indigo-600 font-bold text-sm">Ver Lista &rarr;</span>
                    </div>

                    <div class="card-hover bg-white rounded-xl shadow-xl p-6 text-center border-t-4 border-yellow-500 cursor-pointer transform transition hover:-translate-y-2" onclick="window.location.hash='#beatos'">
                        <h3 class="text-xl font-bold mb-2 text-gray-900">Beatos</h3>
                        <p class="text-sm text-gray-600 mb-4">Dignos de veneração em locais específicos.</p>
                        <span class="text-yellow-600 font-bold text-sm">Ver Lista &rarr;</span>
                    </div>

                    <div class="card-hover bg-white rounded-xl shadow-xl p-6 text-center border-t-4 border-gray-500 cursor-pointer transform transition hover:-translate-y-2" onclick="window.location.hash='#veneraveis'">
                        <h3 class="text-xl font-bold mb-2 text-gray-900">Veneráveis</h3>
                        <p class="text-sm text-gray-600 mb-4">Virtudes heroicas reconhecidas.</p>
                        <span class="text-gray-600 font-bold text-sm">Ver Lista &rarr;</span>
                    </div>

                    <div class="card-hover bg-white rounded-xl shadow-xl p-6 text-center border-t-4 border-red-500 cursor-pointer transform transition hover:-translate-y-2" onclick="window.location.hash='#servos'">
                        <h3 class="text-xl font-bold mb-2 text-gray-900">Servos de Deus</h3>
                        <p class="text-sm text-gray-600 mb-4">Início do processo de canonização.</p>
                        <span class="text-red-600 font-bold text-sm">Ver Lista &rarr;</span>
                    </div>
                </div>
            </div>
        </section>
    `;
}

// NOVA FUNÇÃO: Renderizar Resultados de Busca
function renderSearchPage(query) {
    const allData = getAllData();
    const term = query.toLowerCase();

    const results = Object.entries(allData)
        .filter(([slug, data]) => 
            data.nome.toLowerCase().includes(term) || 
            data.categoria.toLowerCase().includes(term) ||
            data.titulo.toLowerCase().includes(term)
        )
        .map(([slug, data]) => ({ slug, ...data }));

    if (results.length === 0) {
        return `
            <section class="py-20 bg-gray-50 min-h-[60vh] flex flex-col items-center justify-center fade-in">
                <h2 class="text-3xl font-bold text-gray-800 mb-4">Nenhum resultado para "${query}"</h2>
                <p class="text-gray-600 mb-8">Tente buscar por outro nome ou categoria.</p>
                <a href="#home" class="px-6 py-3 bg-indigo-600 text-white rounded-full font-bold transition">Voltar ao Início</a>
            </section>
        `;
    }

    const cardsHtml = results.map(item => `
        <div class="card-hover bg-white rounded-xl shadow-lg border-t-4 border-${item.cor || 'indigo'}-500 p-6 text-center flex flex-col items-center">
            <img src="${item.imagem}" class="w-24 h-24 rounded-full object-cover mb-4 border-2 border-gray-100 shadow-sm">
            <h3 class="text-lg font-bold text-gray-900">${item.nome}</h3>
            <p class="text-xs text-gray-500 uppercase mb-4">${item.categoria}</p>
            <a href="#saint/${item.slug}" class="mt-auto px-4 py-2 bg-indigo-600 text-white text-sm rounded-full font-bold">Ver História</a>
        </div>
    `).join('');

    return `
        <section class="py-16 bg-gray-50 min-h-[80vh] fade-in">
            <div class="container mx-auto px-4">
                <h1 class="text-3xl font-black mb-10 text-gray-900 border-b pb-4">Resultados para: <span class="text-indigo-600 italic">"${query}"</span></h1>
                <div class="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
                    ${cardsHtml}
                </div>
            </div>
        </section>
    `;
}

function renderListPage(title, color, categorySlug) {
    const allData = getAllData();
    const items = Object.entries(allData)
        .filter(([slug, data]) => data.categoria === categorySlug)
        .map(([slug, data]) => ({ slug, ...data }));

    if (items.length === 0) {
        return `<section class="py-20 text-center"><h1>${title} não encontrado.</h1></section>`;
    }

    const cardsHtml = items.map(item => `
        <div class="card-hover bg-white rounded-xl shadow-lg border-t-4 border-${item.cor}-500 overflow-hidden flex flex-col h-full">
            <div class="p-6 text-center flex-grow flex flex-col items-center">
                <div class="w-32 h-32 mb-4 relative">
                    <img src="${item.imagem}" alt="${item.nome}" class="w-32 h-32 rounded-full object-cover border-4 border-${item.cor}-100 shadow-md">
                </div>
                <h3 class="text-xl font-bold text-gray-900 mb-1 leading-tight">${item.nome}</h3>
                <p class="text-sm text-${item.cor}-600 font-medium mb-4 uppercase tracking-wide">${item.titulo}</p>
                <div class="mt-auto">
                    <a href="#saint/${item.slug}" class="inline-block px-5 py-2 text-sm font-semibold text-white bg-${item.cor}-600 rounded-full hover:bg-${item.cor}-700 transition duration-300 shadow-md transform hover:-translate-y-0.5">
                        Ler História
                    </a>
                </div>
            </div>
        </div>
    `).join('');

    return `
        <section class="py-12 md:py-20 bg-gray-50 min-h-[80vh] fade-in">
            <div class="container mx-auto px-4">
                <div class="text-center mb-12">
                    <h1 class="text-4xl md:text-5xl font-extrabold text-${color}-800 mb-4">${title}</h1>
                    <div class="w-24 h-1 bg-${color}-500 mx-auto rounded"></div>
                </div>
                <div class="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-8">
                    ${cardsHtml}
                </div>
            </div>
        </section>
    `;
}

function renderSaintDetailPage(slug) {
    const allData = getAllData();
    const santo = allData[slug];

    if (!santo) return `<section class="py-20 text-center"><h2>Registro Não Encontrado</h2></section>`;

    const milagresHtml = (santo.milagres && santo.milagres.length > 0) ? `
        <div class="mb-10">
            <h2 class="text-2xl font-bold text-gray-800 mb-4 flex items-center"><span class="w-2 h-8 bg-${santo.cor}-500 mr-3 rounded-full"></span>Milagres</h2>
            <ul class="bg-white p-6 rounded-xl shadow-sm border border-gray-100 space-y-3">
                ${santo.milagres.map(m => `<li class="flex items-start text-gray-700"><span>${m}</span></li>`).join('')}
            </ul>
        </div>
    ` : '';

    return `
        <section class="py-12 md:py-20 bg-white min-h-[80vh] fade-in">
            <div class="container mx-auto px-4 max-w-5xl">
                <nav class="text-sm mb-8">
                    <a href="#home" class="text-gray-500">Início</a> / 
                    <a href="#${santo.categoria}" class="text-gray-500 capitalize">${santo.categoria}</a> / 
                    <span class="text-${santo.cor}-600 font-bold">${santo.nome}</span>
                </nav>
                <div class="flex flex-col md:flex-row gap-10">
                    <div class="md:w-1/3"><img src="${santo.imagem}" class="w-full rounded-xl shadow-2xl"></div>
                    <div class="md:w-2/3">
                        <h1 class="text-4xl font-extrabold mb-4">${santo.nome}</h1>
                        <p class="text-xl text-${santo.cor}-600 font-semibold mb-6">${santo.titulo}</p>
                        <div class="prose text-gray-700 text-lg">${santo.bio}</div>
                        ${milagresHtml}
                    </div>
                </div>
            </div>
        </section>
    `;
}

// =========================================================================
// FUNÇÕES DE ROTEAMENTO E INICIALIZAÇÃO
// =========================================================================

function stopHeroSlider() {
    if (sliderIntervalId) {
        clearInterval(sliderIntervalId);
        sliderIntervalId = null;
    }
}

function handleRouteChange() {
    const hash = window.location.hash || '#home';
    const contentDiv = document.getElementById('app-content');
    if (!contentDiv) return;

    window.scrollTo({ top: 0, behavior: 'smooth' });
    stopHeroSlider(); 

    if (hash === '#home') {
        contentDiv.innerHTML = renderHomePage();
        startHeroSlider(); 
    } 
    else if (hash === '#santos') {
        contentDiv.innerHTML = renderListPage('Santos', 'indigo', 'santos');
    } 
    else if (hash === '#beatos') {
        contentDiv.innerHTML = renderListPage('Beatos', 'yellow', 'beatos');
    } 
    else if (hash === '#veneraveis') {
        contentDiv.innerHTML = renderListPage('Veneráveis', 'gray', 'veneraveis');
    }
    else if (hash === '#servos') {
        contentDiv.innerHTML = renderListPage('Servos de Deus', 'red', 'servos');
    } 
    else if (hash.startsWith('#search/')) {
        const query = decodeURIComponent(hash.substring(8));
        contentDiv.innerHTML = renderSearchPage(query);
    }
    else if (hash.startsWith('#saint/')) {
        const slug = hash.substring(7);
        contentDiv.innerHTML = renderSaintDetailPage(slug);
    } 
    else {
        contentDiv.innerHTML = renderHomePage();
        startHeroSlider();
    }
    
    updateNavActiveState(hash);
}

function updateNavActiveState(hash) {
    const links = document.querySelectorAll('.nav-link, .nav-link-mobile');
    const allData = getAllData();
    let activeHash = hash;

    if (hash.startsWith('#saint/')) {
        const slug = hash.substring(7);
        const item = allData[slug];
        if (item) activeHash = `#${item.categoria}`; 
    }

    links.forEach(link => {
        const href = link.getAttribute('href');
        if (href === activeHash) {
            link.classList.add('text-indigo-600', 'font-bold');
            link.classList.remove('text-gray-600');
        } else {
            link.classList.remove('text-indigo-600', 'font-bold');
            link.classList.add('text-gray-600');
        }
    });
}

function initRouter() {
    window.addEventListener('hashchange', handleRouteChange);
    handleRouteChange();
}

// Inicializa o roteador ao carregar o script
initRouter();

