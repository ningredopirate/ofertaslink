// Base de Dados de Produtos de Afiliado
// Substitua os campos 'link' pelos seus links reais de afiliado
const produtos = [
    {
        id: 1,
        titulo: "Resident Evil Requiem | Steam PC",
        loja: "Nuuvem",
        categoria: "Games_PC",
        precoAntigo: 299.00,
        precoAtual: 148.90,
        imagem: "https://assets.nuuvem.com/image/upload/t_banner_big/v1/products/68eff7497168d2d3767fb964/banners/qrfzy94igjzcvgmidlbs.jpg",
        link: "https://click.linksynergy.com/deeplink?id=pPOTPVYLCzM&mid=46796&murl=https%3A%2F%2Fwww.nuuvem.com%2Fbr-pt%2Fitem%2Fresident-evil-requiem"
    },
    {
        id: 2,
        titulo: "Assassin's Creed Valhalla | Ubisoft Connect PC",
        loja: "Nuuvem",
        categoria: "Games_PC",
        precoAntigo: 199.99,
        precoAtual: 19.99,
        imagem: "https://assets.nuuvem.com/image/upload/t_banner_big/v1/products/618bc9cae127655db9dc19d4/banners/ie4k27rcpytepvqfhtoz.jpg",
        link: "https://click.linksynergy.com/deeplink?id=pPOTPVYLCzM&mid=46796&murl=https%3A%2F%2Fwww.nuuvem.com%2Fbr-pt%2Fitem%2Fassassins-creed-valhalla"
    },
    {
        id: 3,
        titulo: "Grand Theft Auto VI | PlayStation 5",
        loja: "Nuuvem",
        categoria: "Playstation_5",
        precoAntigo: 449.90,
        precoAtual: 449.90,
        imagem: "https://assets.nuuvem.com/image/upload/t_banner_big/v1/products/5a5fc7f4881024760a00008b/banners/wvy4d3l9rxnv1zyaks1n.jpg",
        link: "https://click.linksynergy.com/deeplink?id=pPOTPVYLCzM&mid=46796&murl=https%3A%2F%2Fwww.nuuvem.com%2Fbr-pt%2Fbundle%2Fgrand-theft-auto-6-playstation"
    },
    {
        id: 4,
        titulo: "Grand Theft Auto VI | XBOX Series S/X",
        loja: "Nuuvem",
        categoria: "XBOX_S-X",
        precoAntigo: 449.90,
        precoAtual: 449.90,
        imagem: "https://assets.nuuvem.com/image/upload/t_banner_big/v1/products/5a5fc7f4881024760a00008b/banners/wvy4d3l9rxnv1zyaks1n.jpg",
        link: "https://click.linksynergy.com/deeplink?id=pPOTPVYLCzM&mid=46796&murl=https%3A%2F%2Fwww.nuuvem.com%2Fbr-pt%2Fitem%2Fgrand-theft-auto-6-xbox-console"
    },
    {
        id: 5,
        titulo: "The Legend of Zelda™: Ocarina of Time + Nintendo Switch Online 12M | Nintendo Switch 2",
        loja: "Nuuvem",
        categoria: "Nintendo_Switch_2",
        precoAntigo: 439.80,
        precoAtual: 395.82,
        imagem: "https://assets.nuuvem.com/image/upload/t_banner_big/v1/products/63c1c0ba0a6ad0001664e135/banners/komwu7bqz7kyojegpou6.jpg",
        link: "https://click.linksynergy.com/deeplink?id=pPOTPVYLCzM&mid=46796&murl=https%3A%2F%2Fwww.nuuvem.com%2Fbr-pt%2Fitem%2Fthe-legend-of-zelda-fans-nintendo-switch-online"
    },
    {
        id: 1797177761943,
        titulo: "Bundle Nintendo Switch OLED + Super Mario Bros Wonder + 3 Meses de Assinatura Nintendo Switch Online",
        loja: "Amazon",
        categoria: "Console",
        precoAntigo: 2699.90,
        precoAtual: 1757.40,
        imagem: "https://m.media-amazon.com/images/W/BW_MEDIAX_AVIF_MEASUREMENT_1306696-T4/images/I/61JwTVae3+L._AC_SL1000_.jpg",
        link: "https://link.amazon/B05i3uqhZ"
    },
    {
        id: 1797177604120,
        titulo: "Apple iPhone 16e de 128 GB — Preto",
        loja: "Amazon",
        categoria: "Smartphone",
        precoAntigo: 5799.00,
        precoAtual: 3035.08,
        imagem: "https://m.media-amazon.com/images/W/BW_MEDIAX_AVIF_MEASUREMENT_1306696-T4/images/I/412RWxKFt8L._AC_SL1000_.jpg",
        link: "https://link.amazon/B0eeqWj0I"
    },
    {
        id: 1797177497016,
        titulo: "PlayStation®5 Slim Disk - Pacote ASTRO BOT e Gran Turismo 7",
        loja: "Amazon",
        categoria: "Console",
        precoAntigo: 5099.90,
        precoAtual: 4649.90,
        imagem: "https://m.media-amazon.com/images/W/BW_MEDIAX_AVIF_MEASUREMENT_1306696-T4/images/I/71IkUBtdDGL._AC_SL1500_.jpg",
        link: "https://link.amazon/B08R7prn9"
    },
    {
        id: 1797177321033,
        titulo: "Fone de Ouvido Bluetooth X8 Sem Fio – 1 Unidade (Somente Lado Direito), Gancho de Orelha, Controle por Toque, Microfone Integrado",
        loja: "Shein",
        categoria: "Eletrônicos",
        precoAntigo: 96.00,
        precoAtual: 19.22,
        imagem: "https://img.ltwebstatic.com/v4/p/spmp/2026/10/26/42/1792984230a9de7de3e42122be1ee2832890206634.webp",
        link: "https://onelink.shein.com/64/6b5aww792lwc?ismg_ol=KwjrU2x95gb_01_KOC-C"
    },
    {
        id: 1797177021192,
        titulo: "Conjunto Infantil Menino Verão Kit Duas Peças Com Short E Camiseta Premium",
        loja: "Shein",
        categoria: "Moda",
        precoAntigo: 47.90,
        precoAtual: 39.96,
        imagem: "https://img.ltwebstatic.com/v4/p/spmp/2026/12/02/bc/1796214561008cd82e47e0d5232791c9a3097cf9d5_thumbnail_220x293.webp",
        link: "https://onelink.shein.com/64/6b5amjadtto2?ismg_ol=Hk2m6P5kg5a_01_KOC-C"
    },
    {
        id: 1797176693345,
        titulo: "Kit 2 Body Femininos Careca Manga Curta | Suplex Confortável | Moda Verão Casual",
        loja: "Shein",
        categoria: "Moda",
        precoAntigo: 36.99,
        precoAtual: 20.90,
        imagem: "https://img.ltwebstatic.com/v4/p/spmp/2025/07/25/e2/1753380470127a8be6fa8c187648f2456621b5d532_thumbnail_220x293.webp",
        link: "https://onelink.shein.com/64/6b5a0q03g4yr?ismg_ol=FXeZBPBDieZ_01_KOC-C"
    },
    {
        id: 1797176475626,
        titulo: "kit 2 Calças jeans Feminina Flare",
        loja: "Shein",
        categoria: "Moda",
        precoAntigo: 84.90,
        precoAtual: 80.65,
        imagem: "https://img.ltwebstatic.com/images3_spmp/2024/11/16/85/17316943609a9b8962c6af13942cdd143e6c7d8a61_thumbnail_220x293.webp",
        link: "https://onelink.shein.com/64/6b59uuvse9ll?ismg_ol=4oEBnoBnboR_01_KOC-C"
    },
    {
        id: 1797167568596,
        titulo: "Macaquinho Feminino Moda Verao Duna",
        loja: "Shein",
        categoria: "Moda",
        precoAntigo: 44.99,
        precoAtual: 25.20,
        imagem: "https://img.ltwebstatic.com/v4/j/spmp/2026/11/29/a7/179588716348af4292b321a97523b9300eaf409f9f_thumbnail_220x293.webp",
        link: "https://onelink.shein.com/64/6b4w32e7hwxs?ismg_ol=27QNAs5zJM3_01_KOC-C"
    },
    {
        id: 1797176875209,
        titulo: "Vestido Multicolorido Infantil e Adolescente com Babados nas Mangas Menina 4 a 16 Anos",
        loja: "Shein",
        categoria: "Moda",
        precoAntigo: 85.99,
        precoAtual: 35.99,
        imagem: "https://img.ltwebstatic.com/v4/j/spmp/2026/09/16/e2/1789521872e1b3c6a340ae5c1aae97ee99f28d57e9_thumbnail_220x293.webp",
        link: "https://onelink.shein.com/64/6b5afqmktfkp?ismg_ol=7URtYCaNOIg_01_KOC-C"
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