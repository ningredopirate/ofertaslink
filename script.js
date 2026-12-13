// Base de Dados de Produtos de Afiliado
// Substitua os campos 'link' pelos seus links reais de afiliado
const produtos = [
    {
        id: 1797177761943,
        titulo: "Bundle Nintendo Switch OLED + Super Mario Bros Wonder + 3 Meses de Assinatura Nintendo Switch Online",
        loja: "Amazon",
        categoria: "Consoles",
        precoAntigo: 2699.90,
        precoAtual: 1757.40,
        imagem: "https://m.media-amazon.com/images/W/BW_MEDIAX_AVIF_MEASUREMENT_1306696-T4/images/I/61JwTVae3+L._AC_SL1000_.jpg",
        link: "https://link.amazon/B05i3uqhZ"
    },
    {
        id: 1797177604120,
        titulo: "Apple iPhone 16e de 128 GB — Preto",
        loja: "Amazon",
        categoria: "Smartphones",
        precoAntigo: 5799.00,
        precoAtual: 3035.08,
        imagem: "https://m.media-amazon.com/images/W/BW_MEDIAX_AVIF_MEASUREMENT_1306696-T4/images/I/412RWxKFt8L._AC_SL1000_.jpg",
        link: "https://link.amazon/B0eeqWj0I"
    },
    {
        id: 1797177497016,
        titulo: "PlayStation®5 Slim Disk - Pacote ASTRO BOT e Gran Turismo 7",
        loja: "Amazon",
        categoria: "Consoles",
        precoAntigo: 5099.90,
        precoAtual: 4649.90,
        imagem: "https://m.media-amazon.com/images/W/BW_MEDIAX_AVIF_MEASUREMENT_1306696-T4/images/I/71IkUBtdDGL._AC_SL1500_.jpg",
        link: "https://link.amazon/B08R7prn9"
    },
    {
        id: 4,
        titulo: "Elden Ring - Chave de Ativação Oficial PC (Steam)",
        loja: "Nuuvem",
        categoria: "Games",
        precoAntigo: 229.90,
        precoAtual: 149.90,
        imagem: "https://placehold.co/300x300/f8fafc/1e293b?text=Jogo+PC+Steam",
        link: "https://nuuvem.com"
    },
    {
        id: 5,
        titulo: "Jaqueta Corta-Vento Impermeável Unissex Estilo Urbano",
        loja: "Shein",
        categoria: "Moda",
        precoAntigo: 149.90,
        precoAtual: 89.90,
        imagem: "https://placehold.co/300x300/f8fafc/1e293b?text=Jaqueta+Shein",
        link: "https://br.shein.com"
    },
    {
        id: 6,
        titulo: "Teclado Mecânico Gamer RGB Switch Blue Compacto 60%",
        loja: "AliExpress",
        categoria: "Games",
        precoAntigo: 240.00,
        precoAtual: 135.50,
        imagem: "https://placehold.co/300x300/f8fafc/1e293b?text=Teclado+Mecanico",
        link: "https://pt.aliexpress.com"
    }
];

// ==========================================
// 1. LÓGICA DO CARROSSEL
// ==========================================
const slides = document.querySelectorAll('.carousel-slide');
const prevBtn = document.getElementById('prevBtn');
const nextBtn = document.getElementById('nextBtn');
const dotsContainer = document.getElementById('carouselDots');
let currentSlide = 0;
let slideInterval;

// Criar indicadores (bolinhas)
slides.forEach((_, index) => {
    const dot = document.createElement('div');
    dot.classList.add('dot');
    if (index === 0) dot.classList.add('active');
    dot.addEventListener('click', () => goToSlide(index));
    dotsContainer.appendChild(dot);
});

const dots = document.querySelectorAll('.dot');

function goToSlide(n) {
    slides[currentSlide].classList.remove('active');
    dots[currentSlide].classList.remove('active');
    currentSlide = (n + slides.length) % slides.length;
    slides[currentSlide].classList.add('active');
    dots[currentSlide].classList.add('active');
}

function nextSlide() {
    goToSlide(currentSlide + 1);
}

function prevSlide() {
    goToSlide(currentSlide - 1);
}

nextBtn.addEventListener('click', () => {
    nextSlide();
    resetInterval();
});

prevBtn.addEventListener('click', () => {
    prevSlide();
    resetInterval();
});

function startInterval() {
    slideInterval = setInterval(nextSlide, 5000);
}

function resetInterval() {
    clearInterval(slideInterval);
    startInterval();
}

startInterval();

// ==========================================
// 2. BUSCA AVANÇADA E RENDERIZAÇÃO DE PRODUTOS
// ==========================================
const productsGrid = document.getElementById('productsGrid');
const noResults = document.getElementById('noResults');
const resultsCount = document.getElementById('resultsCount');

const searchInput = document.getElementById('searchInput');
const storeFilter = document.getElementById('storeFilter');
const categoryFilter = document.getElementById('categoryFilter');
const sortFilter = document.getElementById('sortFilter');
const clearFiltersBtn = document.getElementById('clearFiltersBtn');

// Formata valor para Real (R$)
function formatarMoeda(valor) {
    return valor.toLocaleString('pt-BR', { style: 'currency', currency: 'BRL' });
}

// Gera a classe CSS correta para a etiqueta da loja
function getStoreClass(loja) {
    return 'store-' + loja.toLowerCase().replace(/\s+/g, '-');
}

// Renderiza os cards na tela
function renderizarProdutos(lista) {
    productsGrid.innerHTML = '';
    resultsCount.textContent = `Mostrando ${lista.length} ${lista.length === 1 ? 'oferta' : 'ofertas'}`;

    if (lista.length === 0) {
        noResults.classList.remove('hidden');
        return;
    }

    noResults.classList.add('hidden');

    lista.forEach(produto => {
        const card = document.createElement('article');
        card.className = 'product-card';

        card.innerHTML = `
            <div class="product-img-wrapper">
                <span class="store-badge ${getStoreClass(produto.loja)}">${produto.loja}</span>
                <img src="${produto.imagem}" alt="${produto.titulo}" loading="lazy">
            </div>
            <div class="product-info">
                <span class="product-category">${produto.categoria}</span>
                <h4 class="product-title" title="${produto.titulo}">${produto.titulo}</h4>
                <div class="product-pricing">
                    <span class="old-price">De: ${formatarMoeda(produto.precoAntigo)}</span>
                    <span class="current-price">${formatarMoeda(produto.precoAtual)}</span>
                </div>
                <a href="${produto.link}" target="_blank" rel="nofollow noopener noreferrer" class="btn-buy">
                    Ver na ${produto.loja} <i class="fa-solid fa-arrow-up-right-from-square"></i>
                </a>
            </div>
        `;

        productsGrid.appendChild(card);
    });
}

// Aplica todos os filtros e ordenação
function aplicarFiltros() {
    const termo = searchInput.value.toLowerCase().trim();
    const lojaSelecionada = storeFilter.value;
    const categoriaSelecionada = categoryFilter.value;
    const ordenacao = sortFilter.value;

    let filtrados = produtos.filter(produto => {
        const matchTexto = produto.titulo.toLowerCase().includes(termo) || 
                           produto.loja.toLowerCase().includes(termo) ||
                           produto.categoria.toLowerCase().includes(termo);
        const matchLoja = lojaSelecionada === 'todas' || produto.loja === lojaSelecionada;
        const matchCategoria = categoriaSelecionada === 'todas' || produto.categoria === categoriaSelecionada;

        return matchTexto && matchLoja && matchCategoria;
    });

    if (ordenacao === 'menor-preco') {
        filtrados.sort((a, b) => a.precoAtual - b.precoAtual);
    } else if (ordenacao === 'maior-preco') {
        filtrados.sort((a, b) => b.precoAtual - a.precoAtual);
    }

    renderizarProdutos(filtrados);
}

// Função auxiliar chamada pelos botões do carrossel e rodapé
function filtrarPorLoja(nomeLoja) {
    storeFilter.value = nomeLoja;
    aplicarFiltros();
}

// Event Listeners dos Filtros
searchInput.addEventListener('input', aplicarFiltros);
storeFilter.addEventListener('change', aplicarFiltros);
categoryFilter.addEventListener('change', aplicarFiltros);
sortFilter.addEventListener('change', aplicarFiltros);

clearFiltersBtn.addEventListener('click', () => {
    searchInput.value = '';
    storeFilter.value = 'todas';
    categoryFilter.value = 'todas';
    sortFilter.value = 'relevancia';
    aplicarFiltros();
});

// Inicializa a vitrine ao carregar a página
renderizarProdutos(produtos);