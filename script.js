// Banco de Dados Simulado de Produtos Afiliados
// Basta adicionar seus produtos e seus links de afiliado reais no campo "link"
const produtos = [
    {
        id: 740155271225,
        titulo: "Nintendo Switch + Super Mario Bros. Wonder + 3 Meses de Assinatura",
        loja: "Amazon",
        categoria: "Console",
        precoAntigo: 2299.00,
        precoAtual: 1599.00,
        imagem: "https://m.media-amazon.com/images/W/BW_MEDIAX_AVIF_MEASUREMENT_1306696-T4/images/I/61zaf8R7S7L._AC_SL1000_.jpg",
        link: "https://link.amazon/B0e87ZHRv"
    },
    {
        id: 74014271225,
        titulo: "Nintendo Switch 2 + Nintendo Switch Sports Resort + 3 Meses de Assinatura",
        loja: "Amazon",
        categoria: "Console",
        precoAntigo: 4799.90,
        precoAtual: 3999.90,
        imagem: "https://m.media-amazon.com/images/W/BW_MEDIAX_AVIF_MEASUREMENT_1306696-T4/images/I/611mGqPYHAL._AC_SL1000_.jpg",
        link: "https://link.amazon/B0augbBT2"
    },
    {
        id: 599114271225,
        titulo: "Injustice 2 Legendary Edition | Steam PC",
        loja: "Instant Gaming",
        categoria: "Games_PC",
        precoAntigo: 280.00,
        precoAtual: 16.60,
        imagem: "https://gaming-cdn.com/images/products/2757/616x353/injustice-2-legendary-edition-pc-steam-cover.jpg?v=1796982624",
        link: "https://www.instant-gaming.com/br/2757-comprar-injustice-2-legendary-edition-pc-steam/?ig=gamer-57f063a"
    },
    {
        id: 599118771225,
        titulo: "Injustice: Gods Among Us Ultimate Edition | Steam PC",
        loja: "Instant Gaming",
        categoria: "Games_PC",
        precoAntigo: 123.00,
        precoAtual: 7.34,
        imagem: "https://gaming-cdn.com/images/products/369/616x353/injustice-gods-among-us-ultimate-edition-pc-steam-cover.jpg?v=1796982611",
        link: "https://www.instant-gaming.com/br/369-comprar-injustice-gods-among-us-ultimate-edition-pc-steam/?ig=gamer-57f063a"
    },
    {
        id: 599118771185,
        titulo: "Middle-earth: Shadow of War Definitive Edition | Steam PC",
        loja: "Instant Gaming",
        categoria: "Games_PC",
        precoAntigo: 280.00,
        precoAtual: 16.60,
        imagem: "https://gaming-cdn.com/images/products/3155/616x353/middle-earth-shadow-of-war-definitive-edition-pc-steam-cover.jpg?v=1792668944",
        link: "https://www.instant-gaming.com/br/3155-comprar-middle-earth-shadow-of-war-definitive-edition-pc-steam/?ig=gamer-57f063a"
    },
    {
        id: 599118451185,
        titulo: "Dragon's Dogma 2: Dark Arisen | Steam PC",
        loja: "Instant Gaming",
        categoria: "Games_PC",
        precoAntigo: 219.00,
        precoAtual: 160.40,
        imagem: "https://gaming-cdn.com/images/products/23078/616x353/dragon-s-dogma-2-dark-arisen-pc-steam-cover.jpg?v=1792070075",
        link: "https://www.instant-gaming.com/br/23078-comprar-dragon-s-dogma-2-dark-arisen-pc-steam/?ig=gamer-57f063a"
    },
    {
        id: 572118451185,
        titulo: "Legacy of Kain: Defiance Remastered | Nintendo Switch",
        loja: "Instant Gaming",
        categoria: "Switch",
        precoAntigo: 154.00,
        precoAtual: 123.37,
        imagem: "https://gaming-cdn.com/images/products/23711/616x353/legacy-of-kain-defiance-remastered-switch-nintendo-eshop-cover.jpg?v=1787151651",
        link: "https://www.instant-gaming.com/br/23711-comprar-legacy-of-kain-defiance-remastered-switch-nintendo-eshop/?ig=gamer-57f063a"
    },
    {
        id: 572288451185,
        titulo: "Sonic x Shadow Generations | Nintendo Switch",
        loja: "Instant Gaming",
        categoria: "Switch",
        precoAntigo: 309.00,
        precoAtual: 77.70,
        imagem: "https://gaming-cdn.com/images/products/24770/616x353/sonic-x-shadow-generations-switch-nintendo-eshop-cover.jpg?v=1796642548",
        link: "https://www.instant-gaming.com/br/24770-comprar-sonic-x-shadow-generations-switch-nintendo-eshop/?ig=gamer-57f063a"
    },
    {
        id: 5722884579385,
        titulo: "Street Outlaws: The List | Nintendo Switch",
        loja: "Instant Gaming",
        categoria: "Switch",
        precoAntigo: 247.00,
        precoAtual: 31.41,
        imagem: "https://gaming-cdn.com/images/products/24539/616x353/street-outlaws-the-list-switch-nintendo-eshop-cover.jpg?v=1794386650",
        link: "https://www.instant-gaming.com/br/24539-comprar-street-outlaws-the-list-switch-nintendo-eshop/?ig=gamer-57f063a"
    },
    {
        id: 57224579385,
        titulo: "Elden Ring Tarnished Edition | Nintendo Switch 2",
        loja: "Nuuvem",
        categoria: "Switch_2",
        precoAntigo: 480.00,
        precoAtual: 455.90,
        imagem: "https://assets.nuuvem.com/image/upload/t_banner_big/v1/products/6a8c49b78422d252ef5b2689/banners/pgfam3mb2hvcdnn5bmdb.jpg",
        link: "https://click.linksynergy.com/deeplink?id=pPOTPVYLCzM&mid=46796&murl=https%3A%2F%2Fwww.nuuvem.com%2Fbr-pt%2Fbundle%2Felden-ring-tarnished-edition-nintendo-switch-2"
    },
    {
        id: 574579385,
        titulo: "Orbitals | Nintendo Switch 2",
        loja: "Nuuvem",
        categoria: "Switch_2",
        precoAntigo: 180.00,
        precoAtual: 169.00,
        imagem: "https://assets.nuuvem.com/image/upload/t_banner_big/v1/products/6a99796c58564726af65401f/banners/zjxgx6buo5bs421yva4z.jpg",
        link: "https://click.linksynergy.com/deeplink?id=pPOTPVYLCzM&mid=46796&murl=https%3A%2F%2Fwww.nuuvem.com%2Fbr-pt%2Fbundle%2Forbitals-nintendo-switch-2"
    },
    {
        id: 83243088294411,
        titulo: "Minecraft | XBOX Series S/X",
        loja: "Nuuvem",
        categoria: "XBOX_S_X",
        precoAntigo: 70.00,
        precoAtual: 56.21,
        imagem: "https://assets.nuuvem.com/image/upload/t_banner_big/v1/products/6491fd2f6160571286e38989/banners/fjefrr5x41xgufnkywmg.jpg",
        link: "https://click.linksynergy.com/deeplink?id=pPOTPVYLCzM&mid=46796&murl=https%3A%2F%2Fwww.nuuvem.com%2Fbr-pt%2Fitem%2Fminecraft"
    },
    {
        id: 9733088294411,
        titulo: "Call of Duty: Modern Warfare 4 | XBOX Series S/X",
        loja: "Nuuvem",
        categoria: "XBOX_S_X",
        precoAntigo: 349.90,
        precoAtual: 332.40,
        imagem: "https://assets.nuuvem.com/image/upload/t_banner_big/v1/products/6ab6946a84fd9aa50508009f/banner/t7zo8u2s00zva1r6ou82.jpg",
        link: "https://click.linksynergy.com/deeplink?id=pPOTPVYLCzM&mid=46796&murl=https%3A%2F%2Fwww.nuuvem.com%2Fbr-pt%2Fitem%2Fcall-of-duty-modern-warfare-4-xbox"
    },
    {
        id: 9733088299111,
        titulo: "EA SPORTS FC™ 27 | PlayStation 5",
        loja: "Nuuvem",
        categoria: "PS5",
        precoAntigo: 360.00,
        precoAtual: 352.50,
        imagem: "https://assets.nuuvem.com/image/upload/t_banner_big/v1/products/6a2046965b420649019f6e88/banners/ydfafkibi0txafzpdpct.jpg",
        link: "https://click.linksynergy.com/deeplink?id=pPOTPVYLCzM&mid=46796&murl=https%3A%2F%2Fwww.nuuvem.com%2Fbr-pt%2Fbundle%2Fea-sports-fc-27-ps5"
    },
    {
        id: 976388299111,
        titulo: "Phantom Blade Zero | PlayStation 5",
        loja: "Nuuvem",
        categoria: "PS5",
        precoAntigo: 250.00,
        precoAtual: 242.50,
        imagem: "https://assets.nuuvem.com/image/upload/t_banner_big/v1/products/6a7cb0f701e55942c13e8329/banners/sicqzctqvw2l50pju4k2.jpg",
        link: "https://click.linksynergy.com/deeplink?id=pPOTPVYLCzM&mid=46796&murl=https%3A%2F%2Fwww.nuuvem.com%2Fbr-pt%2Fbundle%2Fphantom-blade-zero-ps5"
    },
    {
        id: 976314299111,
        titulo: "Far Cry 3 | Ubisoft Connect PC",
        loja: "Nuuvem",
        categoria: "Games_PC",
        precoAntigo: 59.99,
        precoAtual: 11.99,
        imagem: "https://assets.nuuvem.com/image/upload/t_banner_big/v1/products/557dba4769702d0a9c4e1100/banners/nmsyv3r0zp66seeg5g69.jpg",
        link: "https://click.linksynergy.com/deeplink?id=pPOTPVYLCzM&mid=46796&murl=https%3A%2F%2Fwww.nuuvem.com%2Fbr-pt%2Fitem%2Ffar-cry-3"
    },
    {
        id: 976314299885,
        titulo: "Smartphone Samsung Galaxy A17 8GB 256GB 50MP 6.7",
        loja: "Mercado Livre",
        categoria: "Ferramenta",
        precoAntigo: 2099.00,
        precoAtual: 1264.00,
        imagem: "https://http2.mlstatic.com/D_NQ_NP_2X_781103-MLA99983064831_112025-F.webp",
        link: "https://meli.la/2U1DgqC"
    },
    {
        id: 976314299925,
        titulo: "Parafusadeira Com 2 Baterias e Maleta de Acessórios Mackie Sem Fio Recarregável Com Luz De Led Uso Doméstico",
        loja: "Mercado Livre",
        categoria: "Ferramenta",
        precoAntigo: 219.90,
        precoAtual: 99.88,
        imagem: "https://http2.mlstatic.com/D_NQ_NP_2X_610931-MLA121520695252_122026-F.webp",
        link: "https://meli.la/1LxkCkg"
    },
    {
        id: 976314292225,
        titulo: "Parafusadeira Furadeira The Black Tools TB12A 3/8 a Bateria Cor Amarelo Frequência 60Hz",
        loja: "Mercado Livre",
        categoria: "Ferramenta",
        precoAntigo: 119.90,
        precoAtual: 69.90,
        imagem: "https://http2.mlstatic.com/D_NQ_NP_2X_648315-MLA113252989356_072026-F.webp",
        link: "https://meli.la/2MmGAdQ"
    },
    {
        id: 9314292225,
        titulo: "Kit Pistola de Fixação Finca Pino Manual",
        loja: "TikTok",
        categoria: "Ferramenta",
        precoAntigo: 100.00,
        precoAtual: 52.99,
        imagem: "https://p16-oec-sg.ibyteimg.com/tos-alisg-i-aphluv4xwc-sg/d6caeae1104340c296a1f64e357a9689~tplv-aphluv4xwc-resize-jpeg:800:800.jpeg?dr=15584&t=555f072d&ps=933b5bde&shp=c940a200&shcp=9b759fb9&idc=my2&from=3376456192",
        link: "https://vt.tiktok.com/ZS9aF5P2YRVsA-mIafx/"
    },
    {
        id: 14292225,
        titulo: "Kit de Parafusadeira Bateria 18V 24 Acessórios",
        loja: "TikTok",
        categoria: "Ferramenta",
        precoAntigo: 216.00,
        precoAtual: 86.40,
        imagem: "https://p16-oec-sg.ibyteimg.com/tos-alisg-i-aphluv4xwc-sg/82c1482e5ed243e48d9d3dea65602d34~tplv-aphluv4xwc-resize-jpeg:800:800.jpeg?dr=15584&t=555f072d&ps=933b5bde&shp=c940a200&shcp=9b759fb9&idc=my2&from=3376456192",
        link: "https://vt.tiktok.com/ZS9aFPgKre22q-YGHxk/"
    },
    {
        id: 92225,
        titulo: "Kit Furadeira e Parafusadeira Sem Fio 21V Com 2 Baterias, Maleta e Acessórios",
        loja: "TikTok",
        categoria: "Ferramenta",
        precoAntigo: 199.00,
        precoAtual: 129.99,
        imagem: "https://p16-oec-sg.ibyteimg.com/tos-alisg-i-aphluv4xwc-sg/9616cac5957048ba9d819d9020cd9086~tplv-aphluv4xwc-resize-webp:800:800.webp?dr=15582&t=555f072d&ps=933b5bde&shp=c940a200&shcp=9b759fb9&idc=my2&from=3376456192",
        link: "https://vt.tiktok.com/ZS9aFP5m24kLq-y1Q69/"
    },
    {
        id: 922254491947,
        titulo: "Kit de Ferramentas 46 Peças Completo Profissional - Chave Catraca Reversível, Soquetes e Maleta Compacta",
        loja: "TikTok",
        categoria: "Ferramenta",
        precoAntigo: 79.90,
        precoAtual: 41.90,
        imagem: "https://p16-oec-sg.ibyteimg.com/tos-alisg-i-aphluv4xwc-sg/fd21289658294a10995d36dd402fd709~tplv-aphluv4xwc-resize-jpeg:800:800.jpeg?dr=15584&t=555f072d&ps=933b5bde&shp=c940a200&shcp=9b759fb9&idc=my2&from=3376456192",
        link: "https://vt.tiktok.com/ZS9aFLe1GfJdf-UeAE7/"
    },
    {
        id: 922255291947,
        titulo: "Helicóptero de Indução Infantil Vermelho com Controle Remoto",
        loja: "TikTok",
        categoria: "Brinquedo",
        precoAntigo: 40.87,
        precoAtual: 20.43,
        imagem: "https://p16-oec-sg.ibyteimg.com/tos-alisg-i-aphluv4xwc-sg/f51e50b3ccc64f80bd319040c05fb395~tplv-aphluv4xwc-resize-webp:800:800.webp?dr=15582&t=555f072d&ps=933b5bde&shp=c940a200&shcp=9b759fb9&idc=my2&from=3376456192",
        link: "https://vt.tiktok.com/ZS9aFejmxQagu-bDgIj/"
    },
    {
        id: 997655291947,
        titulo: "DEVIL MAY CRY 5 + VERGIL | Steam PC",
        loja: "Nuuvem",
        categoria: "Games_PC",
        precoAntigo: 129.00,
        precoAtual: 24.90,
        imagem: "https://assets.nuuvem.com/image/upload/t_banner_big/v1/products/61e1eaf7e07ed3001783b28f/banners/hrmvpkz8skkqpykayktn.jpg",
        link: "https://click.linksynergy.com/deeplink?id=pPOTPVYLCzM&mid=46796&murl=https%3A%2F%2Fwww.nuuvem.com%2Fbr-pt%2Fitem%2Fdevil-may-cry-5-vergil"
    },
    {
        id: 687655291947,
        titulo: "Mortal Kombat 11 | Steam PC",
        loja: "Nuuvem",
        categoria: "Games_PC",
        precoAntigo: 229.00,
        precoAtual: 11.49,
        imagem: "https://assets.nuuvem.com/image/upload/t_banner_big/v1/products/5c5093428810242173c0bb5c/banners/d2m04tkhgphzxvcskrwk.jpg",
        link: "https://click.linksynergy.com/deeplink?id=pPOTPVYLCzM&mid=46796&murl=https%3A%2F%2Fwww.nuuvem.com%2Fbr-pt%2Fitem%2Fmortal-kombat-11"
    },
    {
        id: 68734291947,
        titulo: "Resident Evil 4 Remake | Steam PC",
        loja: "Nuuvem",
        categoria: "Games_PC",
        precoAntigo: 169.00,
        precoAtual: 32.99,
        imagem: "https://assets.nuuvem.com/image/upload/t_banner_big/v1/products/635951f2bdc65c2b68ecb095/banners/etxq8vej3ebm0pz0s5rs.jpg",
        link: "https://click.linksynergy.com/deeplink?id=pPOTPVYLCzM&mid=46796&murl=https%3A%2F%2Fwww.nuuvem.com%2Fbr-pt%2Fitem%2Fresident-evil-4-remake"
    },
    {
        id: 58734291947,
        titulo: "PRAGMATA | Steam PC",
        loja: "Nuuvem",
        categoria: "Games_PC",
        precoAntigo: 259.00,
        precoAtual: 154.90,
        imagem: "https://assets.nuuvem.com/image/upload/t_banner_big/v1/products/693c6d2a391f1d56c4bd4500/banners/ogxwcdgtuedi5uu75ig7.jpg",
        link: "https://click.linksynergy.com/deeplink?id=pPOTPVYLCzM&mid=46796&murl=https%3A%2F%2Fwww.nuuvem.com%2Fbr-pt%2Fitem%2Fpragmata"
    },
    {
        id: 92734291947,
        titulo: "Fable PRÉ-VENDA | XBOX Series S/X",
        loja: "Instant Gaming",
        categoria: "XBOX_S_X",
        precoAntigo: 432.00,
        precoAtual: 302.35,
        imagem: "https://gaming-cdn.com/images/products/22985/616x353/fable-pc-xbox-series-x-s-microsoft-store-cover.jpg?v=1782831857",
        link: "https://www.instant-gaming.com/br/22985-comprar-fable-pc-xbox-series-x-s-microsoft-store/?ig=gamer-57f063a"
    },
    {
        id: 929544291947,
        titulo: "Attack on Titan 3 - A.O.T.3 | Steam PC",
        loja: "Instant Gaming",
        categoria: "Games_PC",
        precoAntigo: 349.00,
        precoAtual: 283.84,
        imagem: "https://gaming-cdn.com/images/products/23947/616x353/attack-on-titan-3-a-o-t-3-pc-steam-cover.jpg?v=1796641720",
        link: "https://www.instant-gaming.com/br/23947-comprar-attack-on-titan-3-a-o-t-3-pc-steam/?ig=gamer-57f063a"
    },
    {
        id: 129544291947,
        titulo: "Grand Theft Auto V Enhanced | Rockstar PC",
        loja: "Instant Gaming",
        categoria: "Games_PC",
        precoAntigo: 150.00,
        precoAtual: 60.42,
        imagem: "https://gaming-cdn.com/images/products/4211/616x353/grand-theft-auto-v-enhanced-pc-rockstar-cover.jpg?v=1768236372",
        link: "https://www.instant-gaming.com/br/4211-comprar-grand-theft-auto-v-enhanced-pc-rockstar/?ig=gamer-57f063a"
    },
    {
        id: 109544291947,
        titulo: "Warhammer 40,000: Dawn of War IV Commander Edition | Steam PC",
        loja: "Instant Gaming",
        categoria: "Games_PC",
        precoAntigo: 449.00,
        precoAtual: 228.29,
        imagem: "https://gaming-cdn.com/images/products/22689/616x353/warhammer-40-000-dawn-of-war-iv-commander-edition-pc-steam-cover.jpg?v=1796384614",
        link: "https://www.instant-gaming.com/br/22689-comprar-warhammer-40-000-dawn-of-war-iv-commander-edition-pc-steam/?ig=gamer-57f063a"
    },
    {
        id: 9544291947,
        titulo: "Conjunto LEGO Marvel Homem-Aranha vs. Motocicleta Fantasma",
        loja: "Amazon",
        categoria: "Brinquedo",
        precoAntigo: 99.71,
        precoAtual: 85.40,
        imagem: "https://m.media-amazon.com/images/W/BW_MEDIAX_AVIF_MEASUREMENT_1306696-T4/images/I/81d1wGnQBXL._AC_SL1500_.jpg",
        link: "https://link.amazon/B0bUiUySj"
    },
    {
        id: 544291947,
        titulo: "Play-Doh, Massinha de Modelar Infantil Conjunto de Brinquedo com Liquidificador de Brinquedo, Acessórios e 5 Potes",
        loja: "Amazon",
        categoria: "Brinquedo",
        precoAntigo: 59.99,
        precoAtual: 42.20,
        imagem: "https://m.media-amazon.com/images/W/BW_MEDIAX_AVIF_MEASUREMENT_1306696-T4/images/I/71HyVqL3MRL._AC_SL1500_.jpg",
        link: "https://link.amazon/B05wrR4bm"
    },
    {
        id: 44291947,
        titulo: "Boneca Barbie Vestido Surpresa, Rosa Estampado",
        loja: "Amazon",
        categoria: "Brinquedo",
        precoAntigo: 38.50,
        precoAtual: 24.24,
        imagem: "https://m.media-amazon.com/images/W/BW_MEDIAX_AVIF_MEASUREMENT_1306696-T4/images/I/61FpU0Mz+gL._AC_SL1000_.jpg",
        link: "https://link.amazon/B03plee8y"
    },
    {
        id: 1271291947,
        titulo: "Helicóptero Voador com Controle Remoto Sensor Recarregável Brinquedo Infantil Dia das Criancas",
        loja: "Shopee",
        categoria: "Brinquedo",
        precoAntigo: 37.90,
        precoAtual: 36.90,
        imagem: "https://down-br.img.susercontent.com/file/sg-11134201-8259t-mt00eknhdssge5@resize_w450_nl.webp",
        link: "https://s.shopee.com.br/8KrqrDcsXQ"
    },
    {
        id: 271291947,
        titulo: "Jogo Barril Pirata Pula Pula 16 adagas - Tamanho Médio 13x9cm",
        loja: "Shopee",
        categoria: "Brinquedo",
        precoAntigo: 29.99,
        precoAtual: 15.99,
        imagem: "https://down-br.img.susercontent.com/file/br-11134207-7r98o-ls09f5x0f77f4d@resize_w450_nl.webp",
        link: "https://s.shopee.com.br/30qKSGfVAI"
    },
    {
        id: 71291947,
        titulo: "Barraca Infantil Menina Tenda Castelo Rosa Com LED",
        loja: "Shopee",
        categoria: "Brinquedo",
        precoAntigo: 80.97,
        precoAtual: 76.93,
        imagem: "https://down-br.img.susercontent.com/file/sg-11134201-7rdx3-mbpmzatdgoc9b3@resize_w450_nl.webp",
        link: "https://s.shopee.com.br/80F0PIUyW2"
    },
    {
        id: 1291947,
        titulo: "K500 MAX RC Fighter Jet Brinquedo com Giro 360°, Avião de Controle Remoto Inteligente com Suspensão Automática",
        loja: "Shopee",
        categoria: "Brinquedo",
        precoAntigo: 99.89,
        precoAtual: 94.90,
        imagem: "https://down-br.img.susercontent.com/file/br-11134207-820mh-mvlhzcc4zk0088@resize_w450_nl.webp",
        link: "https://s.shopee.com.br/2Vu3qtjZaE"
    },
    {
        id: 291947,
        titulo: "Carrinho Controle Remoto Recarregável 4x4 Off Road Recarregável USB 1:18 Brinquedo Infantil Menino",
        loja: "Shopee",
        categoria: "Brinquedo",
        precoAntigo: 75.98,
        precoAtual: 73.70,
        imagem: "https://down-br.img.susercontent.com/file/br-11134207-820l4-mqcj347f1ji82a@resize_w450_nl.webp",
        link: "https://s.shopee.com.br/7VIjnk0EeY"
    },
    {
        id: 91947,
        titulo: "Memória RAM DDR4 8G HYPERX FURY 2666MHZ UDIMM HX426C16FB3/8",
        loja: "Shopee",
        categoria: "Hardware",
        precoAntigo: 366.00,
        precoAtual: 347.70,
        imagem: "https://down-br.img.susercontent.com/file/br-11134207-7r98o-mbdw44pn0exb7a@resize_w450_nl.webp",
        link: "https://s.shopee.com.br/3LTApl2FPW"
    },
    {
        id: 29133437,
        titulo: "Kit Upgrade Processador I5 3470 + Placa Mãe H61 1155 + Memória RAM 8GB DDR3 1600Mhz",
        loja: "Shopee",
        categoria: "Hardware",
        precoAntigo: 464.90,
        precoAtual: 432.82,
        imagem: "https://down-br.img.susercontent.com/file/sg-11134201-7rd5t-lwoo8lba64jzb5@resize_w450_nl.webp",
        link: "https://s.shopee.com.br/80F0Nxxgtf"
    },
    {
        id: 2913437,
        titulo: "Bicicleta Motorizada Spitfire 80CC ARO 29 MODELO CAICARA KIT BANCO XR COMPLETA",
        loja: "Shopee",
        categoria: "Lazer",
        precoAntigo: 1604.55,
        precoAtual: 1402.38,
        imagem: "https://down-br.img.susercontent.com/file/br-11134207-81z1k-mi3chl7xqznl84@resize_w450_nl.webp",
        link: "https://s.shopee.com.br/W8yXpq4Ey"
    },
    {
        id: 213437,
        titulo: "Bluetooth + 2.4G Mouse de modo duplo recarregável luz colorida 800-1200-1600 DPI clique silencioso design ergonômico",
        loja: "AliExpress",
        categoria: "Eletronicos",
        precoAntigo: 59.80,
        precoAtual: 20.04,
        imagem: "https://ae-pic-a1.aliexpress-media.com/kf/S638bd3201b064bee8895b14301b60475D.jpg_220x220q75.jpg_.avif",
        link: "https://s.click.aliexpress.com/e/_c4enbKLT"
    },
    {
        id: 13437,
        titulo: "12 Pares, Meias Masculinas de Algodão, Respiráveis, Meias Esportivas de Cano Médio, Verão, Secagem Rápida",
        loja: "AliExpress",
        categoria: "Moda",
        precoAntigo: 56.67,
        precoAtual: 31.96,
        imagem: "https://ae-pic-a1.aliexpress-media.com/kf/Sd4dfd1c9b6f944d5aec83015b575af5f7.jpg_220x220q75.jpg_.avif",
        link: "https://s.click.aliexpress.com/e/_c4k0vT7P"
    },
    {
        id: 1347,
        titulo: "Caixa de Som Portátil Bluetooth com LED Rádio FM USB e SD Musica",
        loja: "AliExpress",
        categoria: "Eletronicos",
        precoAntigo: 119.99,
        precoAtual: 36.76,
        imagem: "https://ae-pic-a1.aliexpress-media.com/kf/A74574ed401ff47fabeba6a8e7e6b10fbg.png_220x220.png_.avif",
        link: "https://s.click.aliexpress.com/e/_c4aWAxVx"
    },
    {
        id: 1947,
        titulo: "Caixa de Som Torre Aiwa AWS-T2W-02 Bluetooth 2300W RMS Amplificada - Bivolt",
        loja: "AliExpress",
        categoria: "Eletronicos",
        precoAntigo: 1899.00,
        precoAtual: 1590.16,
        imagem: "https://ae-pic-a1.aliexpress-media.com/kf/S7565eed0ec074bedbe4337fbf21eeea0e.jpg_220x220q75.jpg_.avif",
        link: "https://s.click.aliexpress.com/e/_c39WHgat"
    },
    {
        id: 1337,
        titulo: "Grand Theft Auto VI | XBOX Series S/X",
        loja: "Instant Gaming",
        categoria: "XBOX_S_X",
        precoAntigo: 494.00,
        precoAtual: 388.75,
        imagem: "https://gaming-cdn.com/images/products/23244/616x353/grand-theft-auto-vi-xbox-series-x-s-microsoft-store-cover.jpg?v=1794968691",
        link: "https://www.instant-gaming.com/br/23244-comprar-grand-theft-auto-vi-xbox-series-x-s-microsoft-store/?ig=gamer-57f063a"
    },
    {
        id: 3337,
        titulo: "Phantom Blade Zero | Steam PC",
        loja: "Instant Gaming",
        categoria: "Games_PC",
        precoAntigo: 230.00,
        precoAtual: 203.60,
        imagem: "https://gaming-cdn.com/images/products/23616/616x353/phantom-blade-zero-pc-steam-cover.jpg?v=1793261362",
        link: "https://www.instant-gaming.com/br/23616-comprar-phantom-blade-zero-pc-steam/?ig=gamer-57f063a"
    },
    {
        id: 337,
        titulo: "Lavadora Portátil Alta Pressão Pistola 1000W 48V 2 Baterias",
        loja: "Mercado Livre",
        categoria: "Ferramenta",
        precoAntigo: 219.90,
        precoAtual: 96.90,
        imagem: "https://http2.mlstatic.com/D_NQ_NP_2X_879681-MLA95980486738_102025-F.webp",
        link: "https://meli.la/1zouQr5"
    },
    {
        id: 847,
        titulo: "Nintendo Switch 2 + EA Sports FC 27",
        loja: "Mercado Livre",
        categoria: "Console",
        precoAntigo: 4699.90,
        precoAtual: 3989.05,
        imagem: "https://http2.mlstatic.com/D_NQ_NP_2X_752647-MLA118763433664_102026-F.webp",
        link: "https://meli.la/2zxzKYQ"
    },
    {
        id: 841,
        titulo: "Microsoft Xbox Series S 512gb Standard Cor Branco",
        loja: "Mercado Livre",
        categoria: "Console",
        precoAntigo: 5061.00,
        precoAtual: 5061.00,
        imagem: "https://http2.mlstatic.com/D_NQ_NP_2X_632101-MLA110165481061_042026-F.webp",
        link: "https://meli.la/2nyDyv1"
    },
    {
        id: 41,
        titulo: "Resident Evil Requiem | Steam PC",
        loja: "Nuuvem",
        categoria: "Games_PC",
        precoAntigo: 299.00,
        precoAtual: 148.90,
        imagem: "https://assets.nuuvem.com/image/upload/t_banner_big/v1/products/68eff7497168d2d3767fb964/banners/qrfzy94igjzcvgmidlbs.jpg",
        link: "https://click.linksynergy.com/deeplink?id=pPOTPVYLCzM&mid=46796&murl=https%3A%2F%2Fwww.nuuvem.com%2Fbr-pt%2Fitem%2Fresident-evil-requiem"
    },
    {
        id: 52,
        titulo: "Assassin's Creed Valhalla | Ubisoft Connect PC",
        loja: "Nuuvem",
        categoria: "Games_PC",
        precoAntigo: 199.99,
        precoAtual: 19.99,
        imagem: "https://assets.nuuvem.com/image/upload/t_banner_big/v1/products/618bc9cae127655db9dc19d4/banners/ie4k27rcpytepvqfhtoz.jpg",
        link: "https://click.linksynergy.com/deeplink?id=pPOTPVYLCzM&mid=46796&murl=https%3A%2F%2Fwww.nuuvem.com%2Fbr-pt%2Fitem%2Fassassins-creed-valhalla"
    },
    {
        id: 63,
        titulo: "Grand Theft Auto VI | PlayStation 5",
        loja: "Nuuvem",
        categoria: "PS5",
        precoAntigo: 449.90,
        precoAtual: 449.90,
        imagem: "https://assets.nuuvem.com/image/upload/t_banner_big/v1/products/5a5fc7f4881024760a00008b/banners/wvy4d3l9rxnv1zyaks1n.jpg",
        link: "https://click.linksynergy.com/deeplink?id=pPOTPVYLCzM&mid=46796&murl=https%3A%2F%2Fwww.nuuvem.com%2Fbr-pt%2Fbundle%2Fgrand-theft-auto-6-playstation"
    },
    {
        id: 94,
        titulo: "Grand Theft Auto VI | XBOX Series S/X",
        loja: "Nuuvem",
        categoria: "XBOX_S_X",
        precoAntigo: 449.90,
        precoAtual: 449.90,
        imagem: "https://assets.nuuvem.com/image/upload/t_banner_big/v1/products/5a5fc7f4881024760a00008b/banners/wvy4d3l9rxnv1zyaks1n.jpg",
        link: "https://click.linksynergy.com/deeplink?id=pPOTPVYLCzM&mid=46796&murl=https%3A%2F%2Fwww.nuuvem.com%2Fbr-pt%2Fitem%2Fgrand-theft-auto-6-xbox-console"
    },
    {
        id: 85,
        titulo: "The Legend of Zelda™: Ocarina of Time + Nintendo Switch Online 12M | Nintendo Switch 2",
        loja: "Nuuvem",
        categoria: "Switch_2",
        precoAntigo: 439.80,
        precoAtual: 395.82,
        imagem: "https://assets.nuuvem.com/image/upload/t_banner_big/v1/products/63c1c0ba0a6ad0001664e135/banners/komwu7bqz7kyojegpou6.jpg",
        link: "https://click.linksynergy.com/deeplink?id=pPOTPVYLCzM&mid=46796&murl=https%3A%2F%2Fwww.nuuvem.com%2Fbr-pt%2Fitem%2Fthe-legend-of-zelda-fans-nintendo-switch-online"
    },
    {
        id: 76,
        titulo: "Bundle Nintendo Switch OLED + Super Mario Bros Wonder + 3 Meses de Assinatura Nintendo Switch Online",
        loja: "Amazon",
        categoria: "Console",
        precoAntigo: 2699.90,
        precoAtual: 1849.90,
        imagem: "https://m.media-amazon.com/images/W/BW_MEDIAX_AVIF_MEASUREMENT_1306696-T4/images/I/61JwTVae3+L._AC_SL1000_.jpg",
        link: "https://link.amazon/B05i3uqhZ"
    },
    {
        id: 17,
        titulo: "Apple iPhone 16e de 128 GB — Preto",
        loja: "Amazon",
        categoria: "Smartphone",
        precoAntigo: 5799.00,
        precoAtual: 3035.08,
        imagem: "https://m.media-amazon.com/images/W/BW_MEDIAX_AVIF_MEASUREMENT_1306696-T4/images/I/412RWxKFt8L._AC_SL1000_.jpg",
        link: "https://link.amazon/B0eeqWj0I"
    },
    {
        id: 28,
        titulo: "PlayStation®5 Slim Digital 825GB – Pacote ASTRO BOT e Gran Turismo 7",
        loja: "Amazon",
        categoria: "Console",
        precoAntigo: 4399.90,
        precoAtual: 4399.90,
        imagem: "https://m.media-amazon.com/images/W/BW_MEDIAX_AVIF_MEASUREMENT_1306696-T4/images/I/71IkUBtdDGL._AC_SL1500_.jpg",
        link: "https://link.amazon/B0gPpmpVM"
    },
    {
        id: 39,
        titulo: "Fone de Ouvido Bluetooth X8 Sem Fio – 1 Unidade (Somente Lado Direito), Gancho de Orelha, Controle por Toque, Microfone Integrado",
        loja: "Shein",
        categoria: "Eletronicos",
        precoAntigo: 96.00,
        precoAtual: 19.22,
        imagem: "https://img.ltwebstatic.com/v4/p/spmp/2026/10/26/42/1792984230a9de7de3e42122be1ee2832890206634.webp",
        link: "https://onelink.shein.com/64/6b5aww792lwc?ismg_ol=KwjrU2x95gb_01_KOC-C"
    },
    {
        id: 140,
        titulo: "Conjunto Infantil Menino Verão Kit Duas Peças Com Short E Camiseta Premium",
        loja: "Shein",
        categoria: "Moda",
        precoAntigo: 47.90,
        precoAtual: 39.96,
        imagem: "https://img.ltwebstatic.com/v4/p/spmp/2026/12/02/bc/1796214561008cd82e47e0d5232791c9a3097cf9d5_thumbnail_220x293.webp",
        link: "https://onelink.shein.com/64/6b5amjadtto2?ismg_ol=Hk2m6P5kg5a_01_KOC-C"
    },
    {
        id: 151,
        titulo: "Kit 2 Body Femininos Careca Manga Curta | Suplex Confortável | Moda Verão Casual",
        loja: "Shein",
        categoria: "Moda",
        precoAntigo: 36.99,
        precoAtual: 20.90,
        imagem: "https://img.ltwebstatic.com/v4/p/spmp/2025/07/25/e2/1753380470127a8be6fa8c187648f2456621b5d532_thumbnail_220x293.webp",
        link: "https://onelink.shein.com/64/6b5a0q03g4yr?ismg_ol=FXeZBPBDieZ_01_KOC-C"
    },
    {
        id: 169,
        titulo: "Lavadora de Alta Pressão Compacta WAP WL 1800 1400W 1500PSI 360L/h 110/220V",
        loja: "Mercado Livre",
        categoria: "Ferramenta",
        precoAntigo: 299.00,
        precoAtual: 257.00,
        imagem: "https://http2.mlstatic.com/D_NQ_NP_2X_969245-MLA99639655414_122025-F.webp",
        link: "https://meli.la/2ZZVQfH"
    },
    {
        id: 162,
        titulo: "kit 2 Calças jeans Feminina Flare",
        loja: "Shein",
        categoria: "Moda",
        precoAntigo: 84.90,
        precoAtual: 80.65,
        imagem: "https://img.ltwebstatic.com/images3_spmp/2024/11/16/85/17316943609a9b8962c6af13942cdd143e6c7d8a61_thumbnail_220x293.webp",
        link: "https://onelink.shein.com/64/6b59uuvse9ll?ismg_ol=4oEBnoBnboR_01_KOC-C"
    },
    {
        id: 173,
        titulo: "Macaquinho Feminino Moda Verao Duna",
        loja: "Shein",
        categoria: "Moda",
        precoAntigo: 44.99,
        precoAtual: 25.20,
        imagem: "https://img.ltwebstatic.com/v4/j/spmp/2026/11/29/a7/179588716348af4292b321a97523b9300eaf409f9f_thumbnail_220x293.webp",
        link: "https://onelink.shein.com/64/6b4w32e7hwxs?ismg_ol=27QNAs5zJM3_01_KOC-C"
    },
    {
        id: 194,
        titulo: "Vestido Multicolorido Infantil e Adolescente com Babados nas Mangas Menina 4 a 16 Anos",
        loja: "Shein",
        categoria: "Moda",
        precoAntigo: 85.99,
        precoAtual: 35.99,
        imagem: "https://img.ltwebstatic.com/v4/j/spmp/2026/09/16/e2/1789521872e1b3c6a340ae5c1aae97ee99f28d57e9_thumbnail_220x293.webp",
        link: "https://onelink.shein.com/64/6b5afqmktfkp?ismg_ol=7URtYCaNOIg_01_KOC-C"
    },
    {
        id: 185,
        titulo: "PlayStation® 5 Slim Edição Digital 825 GB Branco - Sony",
        loja: "Mercado Livre",
        categoria: "Console",
        precoAntigo: 5350.00,
        precoAtual: 5350.00,
        imagem: "https://http2.mlstatic.com/D_NQ_NP_2X_850278-MLA99917137505_112025-F.webp",
        link: "https://meli.la/1nsuAbE"
    },
    {
        id: 9185,
        titulo: "Hogwarts Legacy | Steam PC",
        loja: "Green Man Gaming",
        categoria: "Games_PC",
        precoAntigo: 249.99,
        precoAtual: 24.50,
        imagem: "https://images.greenmangaming.com/435b5d2449bd441fa29c0e4191a7af13/eeac939959f84170b92fe1949f3bcdf1.jpg",
        link: "https://www.greenmangaming.com/pt/games/hogwarts-legacy-pc/"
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