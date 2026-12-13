// Banco de Dados Simulado de Produtos Afiliados
// Basta adicionar seus produtos e seus links de afiliado reais no campo "link"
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
        categoria: "PS5",
        precoAntigo: 449.90,
        precoAtual: 449.90,
        imagem: "https://assets.nuuvem.com/image/upload/t_banner_big/v1/products/5a5fc7f4881024760a00008b/banners/wvy4d3l9rxnv1zyaks1n.jpg",
        link: "https://click.linksynergy.com/deeplink?id=pPOTPVYLCzM&mid=46796&murl=https%3A%2F%2Fwww.nuuvem.com%2Fbr-pt%2Fbundle%2Fgrand-theft-auto-6-playstation"
    },
    {
        id: 4,
        titulo: "Grand Theft Auto VI | XBOX Series S/X",
        loja: "Nuuvem",
        categoria: "XBOX_S_X",
        precoAntigo: 449.90,
        precoAtual: 449.90,
        imagem: "https://assets.nuuvem.com/image/upload/t_banner_big/v1/products/5a5fc7f4881024760a00008b/banners/wvy4d3l9rxnv1zyaks1n.jpg",
        link: "https://click.linksynergy.com/deeplink?id=pPOTPVYLCzM&mid=46796&murl=https%3A%2F%2Fwww.nuuvem.com%2Fbr-pt%2Fitem%2Fgrand-theft-auto-6-xbox-console"
    },
    {
        id: 5,
        titulo: "The Legend of Zelda™: Ocarina of Time + Nintendo Switch Online 12M | Nintendo Switch 2",
        loja: "Nuuvem",
        categoria: "Switch_2",
        precoAntigo: 439.80,
        precoAtual: 395.82,
        imagem: "https://assets.nuuvem.com/image/upload/t_banner_big/v1/products/63c1c0ba0a6ad0001664e135/banners/komwu7bqz7kyojegpou6.jpg",
        link: "https://click.linksynergy.com/deeplink?id=pPOTPVYLCzM&mid=46796&murl=https%3A%2F%2Fwww.nuuvem.com%2Fbr-pt%2Fitem%2Fthe-legend-of-zelda-fans-nintendo-switch-online"
    },
    {
        id: 6,
        titulo: "Bundle Nintendo Switch OLED + Super Mario Bros Wonder + 3 Meses de Assinatura Nintendo Switch Online",
        loja: "Amazon",
        categoria: "Console",
        precoAntigo: 2699.90,
        precoAtual: 1757.40,
        imagem: "https://m.media-amazon.com/images/W/BW_MEDIAX_AVIF_MEASUREMENT_1306696-T4/images/I/61JwTVae3+L._AC_SL1000_.jpg",
        link: "https://link.amazon/B05i3uqhZ"
    },
    {
        id: 7,
        titulo: "Apple iPhone 16e de 128 GB — Preto",
        loja: "Amazon",
        categoria: "Smartphone",
        precoAntigo: 5799.00,
        precoAtual: 3035.08,
        imagem: "https://m.media-amazon.com/images/W/BW_MEDIAX_AVIF_MEASUREMENT_1306696-T4/images/I/412RWxKFt8L._AC_SL1000_.jpg",
        link: "https://link.amazon/B0eeqWj0I"
    },
    {
        id: 8,
        titulo: "PlayStation®5 Slim Disk - Pacote ASTRO BOT e Gran Turismo 7",
        loja: "Amazon",
        categoria: "Console",
        precoAntigo: 5099.90,
        precoAtual: 4649.90,
        imagem: "https://m.media-amazon.com/images/W/BW_MEDIAX_AVIF_MEASUREMENT_1306696-T4/images/I/71IkUBtdDGL._AC_SL1500_.jpg",
        link: "https://link.amazon/B08R7prn9"
    },
    {
        id: 9,
        titulo: "Fone de Ouvido Bluetooth X8 Sem Fio – 1 Unidade (Somente Lado Direito), Gancho de Orelha, Controle por Toque, Microfone Integrado",
        loja: "Shein",
        categoria: "Eletronicos",
        precoAntigo: 96.00,
        precoAtual: 19.22,
        imagem: "https://img.ltwebstatic.com/v4/p/spmp/2026/10/26/42/1792984230a9de7de3e42122be1ee2832890206634.webp",
        link: "https://onelink.shein.com/64/6b5aww792lwc?ismg_ol=KwjrU2x95gb_01_KOC-C"
    },
    {
        id: 10,
        titulo: "Conjunto Infantil Menino Verão Kit Duas Peças Com Short E Camiseta Premium",
        loja: "Shein",
        categoria: "Moda",
        precoAntigo: 47.90,
        precoAtual: 39.96,
        imagem: "https://img.ltwebstatic.com/v4/p/spmp/2026/12/02/bc/1796214561008cd82e47e0d5232791c9a3097cf9d5_thumbnail_220x293.webp",
        link: "https://onelink.shein.com/64/6b5amjadtto2?ismg_ol=Hk2m6P5kg5a_01_KOC-C"
    },
    {
        id: 11,
        titulo: "Kit 2 Body Femininos Careca Manga Curta | Suplex Confortável | Moda Verão Casual",
        loja: "Shein",
        categoria: "Moda",
        precoAntigo: 36.99,
        precoAtual: 20.90,
        imagem: "https://img.ltwebstatic.com/v4/p/spmp/2025/07/25/e2/1753380470127a8be6fa8c187648f2456621b5d532_thumbnail_220x293.webp",
        link: "https://onelink.shein.com/64/6b5a0q03g4yr?ismg_ol=FXeZBPBDieZ_01_KOC-C"
    },
    {
        id: 12,
        titulo: "kit 2 Calças jeans Feminina Flare",
        loja: "Shein",
        categoria: "Moda",
        precoAntigo: 84.90,
        precoAtual: 80.65,
        imagem: "https://img.ltwebstatic.com/images3_spmp/2024/11/16/85/17316943609a9b8962c6af13942cdd143e6c7d8a61_thumbnail_220x293.webp",
        link: "https://onelink.shein.com/64/6b59uuvse9ll?ismg_ol=4oEBnoBnboR_01_KOC-C"
    },
    {
        id: 13,
        titulo: "Macaquinho Feminino Moda Verao Duna",
        loja: "Shein",
        categoria: "Moda",
        precoAntigo: 44.99,
        precoAtual: 25.20,
        imagem: "https://img.ltwebstatic.com/v4/j/spmp/2026/11/29/a7/179588716348af4292b321a97523b9300eaf409f9f_thumbnail_220x293.webp",
        link: "https://onelink.shein.com/64/6b4w32e7hwxs?ismg_ol=27QNAs5zJM3_01_KOC-C"
    },
    {
        id: 14,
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
// 1. CONTROLE DO CARROSSEL
// ==========================================
const slides = document.querySelectorAll('.slide');
const prevBtn = document.getElementById('prevSlide');
const nextBtn = document.getElementById('nextSlide');
const dotsContainer = document.getElementById('carouselDots');
let currentSlide = 0;
let slideInterval;

// Criar bolinhas (dots) dinamicamente
slides.forEach((_, index) => {
    const dot = document.createElement('div');
    dot.classList.add('dot');
    if (index === 0) dot.classList.add('active');
    dot.addEventListener('click', () => goToSlide(index));
    dotsContainer.appendChild(dot);
});

const dots = document.querySelectorAll('.dot');

function goToSlide(index) {
    slides[currentSlide].classList.remove('active');
    dots[currentSlide].classList.remove('active');
    currentSlide = (index + slides.length) % slides.length;
    slides[currentSlide].classList.add('active');
    dots[currentSlide].classList.add('active');
}

function nextSlide() {
    goToSlide(currentSlide + 1);
}

function prevSlide() {
    goToSlide(currentSlide - 1);
}

function startCarousel() {
    slideInterval = setInterval(nextSlide, 5000);
}

function resetCarouselTimer() {
    clearInterval(slideInterval);
    startCarousel();
}

nextBtn.addEventListener('click', () => { nextSlide(); resetCarouselTimer(); });
prevBtn.addEventListener('click', () => { prevSlide(); resetCarouselTimer(); });
startCarousel();

// ==========================================
// 2. MENU DE BUSCA AVANÇADA E FILTROS
// ==========================================
const toggleAdvancedBtn = document.getElementById('toggleAdvancedBtn');
const advancedSearchMenu = document.getElementById('advancedSearchMenu');
const searchInput = document.getElementById('searchInput');
const searchBtn = document.getElementById('searchBtn');
const storeFilter = document.getElementById('storeFilter');
const categoryFilter = document.getElementById('categoryFilter');
const maxPriceFilter = document.getElementById('maxPriceFilter');
const sortFilter = document.getElementById('sortFilter');
const resetFiltersBtn = document.getElementById('resetFiltersBtn');
const storePills = document.querySelectorAll('.pill');

// Abrir/Fechar menu avançado
toggleAdvancedBtn.addEventListener('click', () => {
    advancedSearchMenu.classList.toggle('open');
    toggleAdvancedBtn.classList.toggle('active');
});

// Formatar moeda para Real (BRL)
function formatarMoeda(valor) {
    return valor.toLocaleString('pt-BR', { style: 'currency', currency: 'BRL' });
}

// Gerar classe CSS de cor para cada loja
function getStoreClass(loja) {
    return 'store-' + loja.toLowerCase().replace(/\s+/g, '');
}

// Calcular porcentagem de desconto
function calcularDesconto(antigo, atual) {
    return Math.round(((antigo - atual) / antigo) * 100);
}

// Renderizar cards de produtos na tela
function renderizarProdutos(lista) {
    const grid = document.getElementById('productsGrid');
    const countLabel = document.getElementById('resultsCount');
    grid.innerHTML = '';

    countLabel.textContent = `Mostrando ${lista.length} ${lista.length === 1 ? 'oferta' : 'ofertas'}`;

    if (lista.length === 0) {
        grid.innerHTML = `
            <div class="empty-state">
                <h3>Nenhuma oferta encontrada</h3>
                <p>Tente ajustar os filtros ou buscar por outro termo.</p>
            </div>
        `;
        return;
    }

    lista.forEach(produto => {
        const desconto = calcularDesconto(produto.precoAntigo, produto.precoAtual);
        const card = document.createElement('article');
        card.className = 'product-card';

        card.innerHTML = `
            <div class="card-img-wrapper">
                <span class="store-badge ${getStoreClass(produto.loja)}">${produto.loja}</span>
                <span class="discount-badge">-${desconto}%</span>
                <img src="${produto.imagem}" alt="${produto.titulo}" loading="lazy">
            </div>
            <div class="card-body">
                <span class="card-category">${produto.categoria}</span>
                <h3 class="card-title" title="${produto.titulo}">${produto.titulo}</h3>
                <div class="card-prices">
                    <span class="old-price">De ${formatarMoeda(produto.precoAntigo)}</span>
                    <span class="current-price">${formatarMoeda(produto.precoAtual)}</span>
                </div>
                <a href="${produto.link}" target="_blank" rel="noopener noreferrer nofollow" class="btn-buy">
                    Pegar Oferta <i class="fa-solid fa-arrow-up-right-from-square"></i>
                </a>
            </div>
        `;
        grid.appendChild(card);
    });
}

// Aplicar todos os filtros combinados
function aplicarFiltros() {
    const termo = searchInput.value.toLowerCase().trim();
    const lojaSelecionada = storeFilter.value;
    const categoriaSelecionada = categoryFilter.value;
    const precoMaximo = parseFloat(maxPriceFilter.value);
    const ordenacao = sortFilter.value;

    // Sincronizar pílulas de loja
    storePills.forEach(pill => {
        pill.classList.toggle('active', pill.dataset.store === lojaSelecionada);
    });

    let filtrados = produtos.filter(item => {
        const matchTexto = item.titulo.toLowerCase().includes(termo) || 
                           item.loja.toLowerCase().includes(termo) ||
                           item.categoria.toLowerCase().includes(termo);
        const matchLoja = lojaSelecionada === 'all' || item.loja === lojaSelecionada;
        const matchCategoria = categoriaSelecionada === 'all' || item.categoria === categoriaSelecionada;
        const matchPreco = isNaN(precoMaximo) || item.precoAtual <= precoMaximo;

        return matchTexto && matchLoja && matchCategoria && matchPreco;
    });

    // Ordenação
    if (ordenacao === 'price-asc') {
        filtrados.sort((a, b) => a.precoAtual - b.precoAtual);
    } else if (ordenacao === 'price-desc') {
        filtrados.sort((a, b) => b.precoAtual - a.precoAtual);
    } else if (ordenacao === 'discount') {
        filtrados.sort((a, b) => calcularDesconto(b.precoAntigo, b.precoAtual) - calcularDesconto(a.precoAntigo, a.precoAtual));
    }

    renderizarProdutos(filtrados);
}

// Eventos de filtro em tempo real
searchInput.addEventListener('input', aplicarFiltros);
searchBtn.addEventListener('click', aplicarFiltros);
storeFilter.addEventListener('change', aplicarFiltros);
categoryFilter.addEventListener('change', aplicarFiltros);
maxPriceFilter.addEventListener('input', aplicarFiltros);
sortFilter.addEventListener('change', aplicarFiltros);

// Clique nas pílulas de loja
storePills.forEach(pill => {
    pill.addEventListener('click', () => {
        storeFilter.value = pill.dataset.store;
        aplicarFiltros();
    });
});

// Resetar filtros
resetFiltersBtn.addEventListener('click', () => {
    searchInput.value = '';
    storeFilter.value = 'all';
    categoryFilter.value = 'all';
    maxPriceFilter.value = '';
    sortFilter.value = 'featured';
    aplicarFiltros();
});

// Funções auxiliares para botões do Carrossel e Rodapé
function filtrarPorCategoriaRapida(categoria) {
    categoryFilter.value = categoria;
    aplicarFiltros();
}

function selecionarLojaRodape(loja) {
    storeFilter.value = loja;
    aplicarFiltros();
}

// Inicializar vitrine ao carregar a página
document.addEventListener('DOMContentLoaded', () => {
    renderizarProdutos(produtos);
});