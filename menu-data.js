// =====================================================================
// VITRINE AMARENA SORVETES PASSOS — 7 Categorias Completas com Fotos Reais
// Sem preços fixos (valores sempre atualizados no App: amarenapassos.com.br)
// =====================================================================

window.AMARENA_CONFIG = {
  appUrl: "https://amarenapassos.com.br",
  whatsappNumber: "5535998471089",
  instagramUrl: "https://www.instagram.com/amarenapassos/",
  mapsUrl: "https://www.google.com/maps/search/?api=1&query=Amarena+Sorvetes+Passos+Rua+Dois+de+Novembro+59",
  openHour: 12,
  closeHour: 22,
  deliveryCloseHour: 21
};

window.AMARENA_CATEGORIES = [
  {
    id: "sorvetes",
    label: "Sorvetes de Massa",
    shortLabel: "Sorvetes",
    eyebrow: "+60 sabores artesanais",
    cover: "assets/images/vitrine/sorvete-ferrero.jpg",
    summary: "Textura ultra cremosa feita com ingredientes selecionados, servida no copo, casquinha ou pote para levar.",
    ctaLabel: "Ver valores e pedir no App",
    ctaType: "app",
    appHash: "#sorvete",
    items: [
      {
        name: "Ferrero Rocher",
        tag: "Favorito",
        desc: "Chocolate cremoso com avelã torrada e pedaços generosos de bombom.",
        image: "assets/images/vitrine/sorvete-ferrero.jpg"
      },
      {
        name: "Ninho Trufado",
        tag: "Mais pedido",
        desc: "Base aveludada de leite Ninho mesclada com trufa cremosa de chocolate.",
        image: "assets/images/vitrine/sorvete-ninho-branco.jpg"
      },
      {
        name: "Maracutaya (Pitaya + Maracujá)",
        tag: "Zero Lactose",
        desc: "Sorvete vibrante e cremoso feito com pitaya rosa e maracujá fresco.",
        image: "assets/images/vitrine/zero-maracutaya-limpo.jpg"
      },
      {
        name: "Chocolate Trufado",
        tag: "Clássico",
        desc: "Cacau nobre intenso com calda trufada que derrete na boca.",
        image: "assets/images/vitrine/sorvete-chocolate.jpg"
      },
      {
        name: "Cookies & Cream",
        tag: "Crocante",
        desc: "Creme suave repleto de pedaços de biscoito de chocolate.",
        image: "assets/images/vitrine/sorvete-cookies.jpg"
      },
      {
        name: "Bombom & Chocolate Ralado",
        tag: "Especial",
        desc: "Combinação irresistível de creme branco, raspas de chocolate e bombom.",
        image: "assets/images/vitrine/sorvete-bombom-tabua.jpg"
      }
    ],
    extraFlavors: [
      "Pistache Siciliano", "Morango com Ninho", "Brigadeiro Gourmet", "Torta de Limão", "Danoninho",
      "Doce de Leite", "Queijo com Goiabada", "Flocos", "Coco Queimado",
      "Abacaxi ao Vinho", "Maracujá Trufado", "Chocomaltine"
    ]
  },
  {
    id: "acai",
    label: "Açaí: Copo, Barca & Especiais",
    shortLabel: "Açaí & Barca",
    eyebrow: "Cremoso & bem recheado",
    cover: "assets/images/vitrine/acai-barca.jpg",
    summary: "Do copo oficial Amarena com sorvete grátis às montagens especiais na loja: Barca, Vulcão e Banheirinha de Açaí.",
    ctaLabel: "Pedir Açaí no App",
    ctaType: "app",
    appHash: "#acai",
    items: [
      {
        name: "Barca de Açaí",
        tag: "Para compartilhar",
        desc: "Barca caprichada (P 550ml ou G 1,2L) com frutas frescas, cremes, adicionais e sorvete.",
        image: "assets/images/vitrine/acai-barca.jpg",
        studio: true
      },
      {
        name: "Vulcão de Açaí",
        tag: "Na loja",
        desc: "Montagem especial rodeada de morango, uva verde, manga e adicionais à sua escolha.",
        image: "assets/images/vitrine/acai-vulcao.jpg",
        studio: true
      },
      {
        name: "Banheirinha de Açaí",
        tag: "Ninho ou Nutella",
        desc: "Açaí cremoso na banheirinha com mousse de chocolate ou Ninho, frutas e adicionais.",
        image: "assets/images/vitrine/acai-banheirinha-nutella.jpg",
        studio: true
      },
      {
        name: "Açaí Pistache & Morango",
        tag: "Premium",
        desc: "Tigela de açaí puro finalizada com creme de pistache aveludado e morangos frescos.",
        image: "assets/images/vitrine/acai-tigela-pistache.jpg",
        studio: true
      },
      {
        name: "Açaí no Copo Amarena",
        tag: "Delivery & Loja",
        desc: "Copos de 300ml, 400ml, 500ml e 700ml montados do seu jeito com sorvete grátis.",
        image: "assets/images/vitrine/acai-trio-maos.jpg"
      },
      {
        name: "Açaí de Frutas Frescas",
        tag: "Refrescante",
        desc: "Copo oficial com morango fresco, uva verde sem caroço, granola crocante e chocolate.",
        image: "assets/images/vitrine/acai-copo-frutas.jpg"
      }
    ],
    extraFlavors: [
      "Banheirinha Ninho & Banheirinha Nutella",
      "Açaí do Dono & Açaí da Dona",
      "Copos 300/400/500/700ml · Tigelas 500/800ml",
      "Mais de 20 adicionais no App"
    ]
  },
  {
    id: "tacas",
    label: "Taças Tradicionais & Especiais",
    shortLabel: "Taças",
    eyebrow: "Montadas na hora",
    cover: "assets/images/vitrine/taca-ursinho.jpg",
    summary: "Nossas taças famosas montadas na hora com sorvete artesanal, cremes nobres, frutas frescas e chocolates.",
    ctaLabel: "Perguntar no WhatsApp",
    ctaType: "whatsapp",
    items: [
      {
        name: "Taça Kinder Bueno",
        tag: "Campeã na loja",
        desc: "Sorvete artesanal, creme de avelã, chantilly, morangos frescos e Kinder Bueno.",
        image: "assets/images/vitrine/taca-kinder-limpa.jpg"
      },
      {
        name: "Taça Laka Oreo",
        tag: "Cremosa",
        desc: "Chocolate branco cremoso com biscoito Oreo triturado, morangos e sorvete artesanal.",
        image: "assets/images/vitrine/taca-laka-limpa.jpg"
      },
      {
        name: "Taça Ursinho",
        tag: "Sucesso kids",
        desc: "Taça divertida decorada com orelhinhas de Oreo, chantilly, chocolate e confetes.",
        image: "assets/images/vitrine/taca-ursinho.jpg",
        studio: true
      },
      {
        name: "Banana Split",
        tag: "Tradicional",
        desc: "Três bolas de sorvete artesanal, banana fresca, caldas, chantilly, cerejas e biju.",
        image: "assets/images/vitrine/taca-banana-split.jpg",
        studio: true
      },
      {
        name: "Sundae Clássico",
        tag: "Clássico",
        desc: "Sorvete cremoso com calda generosa, chantilly, cereja e tubinho crocante.",
        image: "assets/images/vitrine/taca-sundae.jpg"
      },
      {
        name: "Vaca Preta",
        tag: "Refrescante",
        desc: "A clássica combinação de sorvete cremoso de creme com refrigerante gelado.",
        image: "assets/images/vitrine/taca-vaca-preta.jpg"
      }
    ],
    extraFlavors: [
      "Servimos todas as taças todos os dias na loja (12h às 22h)",
      "Escolha os sabores de sorvete da pista"
    ]
  },
  {
    id: "cafes",
    label: "Amarena Café, Frapês & Croissants",
    shortLabel: "Frapês & Café",
    eyebrow: "Gelados & quentes",
    cover: "assets/images/vitrine/cafe-frapes-trio.jpg",
    summary: "Cafés gelados batidos com nosso sorvete artesanal, croissants recheados com sorvete e cafés especiais na loja.",
    ctaLabel: "Conferir no WhatsApp",
    ctaType: "whatsapp",
    items: [
      {
        name: "Trio de Cafés Gelados",
        tag: "Refrescantes",
        desc: "Frapê de Café, Café com Chocolate e Capuccino Gelado batidos com sorvete e chantilly.",
        image: "assets/images/vitrine/cafe-frapes-trio.jpg",
        studio: true
      },
      {
        name: "Frapê de Café c/ Caramelo",
        tag: "Mais pedido",
        desc: "Sorvete de creme batido com café, cobertura de caramelo, chantilly e castanhas.",
        image: "assets/images/vitrine/cafe-frape-caramelo.jpg",
        studio: true
      },
      {
        name: "Café Gelado c/ Chocolate",
        tag: "Cremoso",
        desc: "Sorvete de chocolate batido com café, calda de chocolate, chantilly e raspas.",
        image: "assets/images/vitrine/cafe-gelado-choc.jpg",
        studio: true
      },
      {
        name: "Croissant Especial Pistache",
        tag: "Monte do seu jeito",
        desc: "Croissant quentinho recheado com sorvete, ganache de pistache e morangos frescos.",
        image: "assets/images/vitrine/cafe-croissant-pistache.jpg",
        studio: true
      },
      {
        name: "Croissant Especial Nutella",
        tag: "Irresistível",
        desc: "Croissant artesanal com creme de avelã, banana fresca e sorvete à sua escolha.",
        image: "assets/images/vitrine/cafe-croissant-nutella.jpg",
        studio: true
      },
      {
        name: "Expresso c/ Mini Sorvete",
        tag: "Amarena Café",
        desc: "Café expresso curto ou longo servido com uma mini casquinha do nosso sorvete.",
        image: "assets/images/vitrine/cafe-expresso-sorvete.jpg",
        studio: true
      }
    ],
    extraFlavors: [
      "Capuccino Gelado",
      "Capuccino com borda de Doce de Leite ou Nutella",
      "Afogatto (expresso + sorvete)",
      "Croissant c/ Requeijão e Geleia de Morango"
    ]
  },
  {
    id: "sobremesas",
    label: "Sobremesas Especiais & Quentes",
    shortLabel: "Sobremesas",
    eyebrow: "Experiência na loja",
    cover: "assets/images/vitrine/brownie-chapa-limpo.jpg",
    summary: "O contraste perfeito entre sobremesas quentes preparadas na hora e a cremosidade do nosso sorvete artesanal.",
    ctaLabel: "Perguntar no WhatsApp",
    ctaType: "whatsapp",
    items: [
      {
        name: "Brownie na Chapa",
        tag: "Servido quente",
        desc: "Brownie artesanal na chapa quente com calda borbulhando, castanha e sorvete.",
        image: "assets/images/vitrine/brownie-chapa-limpo.jpg",
        studio: true
      },
      {
        name: "Grand Gâteau",
        tag: "Exclusivo",
        desc: "Bolo quente recheado com sorvete, ganache de chocolate e frutas selecionadas.",
        image: "assets/images/vitrine/sobremesa-grand-gateau.jpg"
      },
      {
        name: "Petit Gâteau Clássico",
        tag: "Clássico",
        desc: "Bolinho de chocolate assado na hora com centro cremoso e bola de sorvete artesanal.",
        image: "assets/images/vitrine/sobremesa-petit-gateau.jpg",
        studio: true
      },
      {
        name: "Strogonoff de Frutas",
        tag: "Diferente",
        desc: "Escolha 2 frutas frescas com calda cremosa, chocolate e bola de sorvete.",
        image: "assets/images/vitrine/sobremesa-strogonoff.jpg",
        studio: true
      },
      {
        name: "Waffle com Frutas",
        tag: "Caprichado",
        desc: "Waffle quentinho servido com sorvete, morango, banana, ganache e chantilly.",
        image: "assets/images/vitrine/sobremesa-waffle.jpg",
        studio: true
      },
      {
        name: "Fondue Amarena",
        tag: "Para dividir",
        desc: "Ganache de chocolate quente acompanhado de frutas, waffle, brownie, biju e marshmallow.",
        image: "assets/images/vitrine/sobremesa-fondue.jpg",
        studio: true
      }
    ],
    extraFlavors: [
      "Tortas de Sorvete sob encomenda (3 dias de antecedência)",
      "Chocolate Quente & Matilda Cake na temporada fria"
    ]
  },
  {
    id: "milkshakes",
    label: "Milkshakes Artesanais",
    shortLabel: "Milkshakes",
    eyebrow: "Batidos na hora",
    cover: "assets/images/vitrine/milkshake-trio.jpg",
    summary: "Ultra cremosos, preparados na hora com nosso próprio sorvete artesanal, caldas nobres e chantilly.",
    ctaLabel: "Pedir Milkshake no App",
    ctaType: "app",
    appHash: "#milkshake",
    items: [
      {
        name: "Milkshakes no Copo Amarena",
        tag: "300 a 700ml",
        desc: "Morango, Chocolate, Pistache, Ninho Trufado e Nutella batidos na hora.",
        image: "assets/images/vitrine/milkshake-trio.jpg",
        studio: true
      },
      {
        name: "Milkshake Unicórnio",
        tag: "Sucesso visual",
        desc: "Cremoso, colorido e finalizado com chantilly fresco e confeitos crocantes.",
        image: "assets/images/vitrine/milkshake-unicornio.jpg"
      },
      {
        name: "Milkshake Chocolate Belga",
        tag: "Clássico",
        desc: "Sorvete de chocolate cremoso batido com calda intensa e chantilly.",
        image: "assets/images/vitrine/milkshake-choc-limpo.jpg"
      },
      {
        name: "Milkshake Ninho Trufado",
        tag: "Favorito",
        desc: "Feito com nosso sorvete de Ninho Trufado e borda cremosa de chocolate.",
        image: "assets/images/vitrine/sorvete-ninho-branco.jpg"
      }
    ],
    extraFlavors: [
      "Tamanhos 300ml, 400ml, 500ml e 700ml",
      "Adicionais: Chantilly, Creme de Ninho, Nutella e Ovomaltine"
    ]
  },
  {
    id: "zero",
    label: "Picolés & Linha Zero Lactose",
    shortLabel: "Picolés & Zero",
    eyebrow: "Fruta de verdade & leves",
    cover: "assets/images/vitrine/picole-morango.jpg",
    summary: "Picolés artesanais de frutas e ao leite, além da linha Zero Lactose refrescante feita com frutas naturais.",
    ctaLabel: "Ver opções no App",
    ctaType: "app",
    appHash: "#picole",
    items: [
      {
        name: "Picolé Cremoso de Morango",
        tag: "Favorito",
        desc: "Feito com morangos selecionados e textura cremosa na medida certa.",
        image: "assets/images/vitrine/picole-morango.jpg"
      },
      {
        name: "Picolé de Uva Natural",
        tag: "Zero Lactose",
        desc: "Refrescante, intenso e feito com a fruta de verdade.",
        image: "assets/images/vitrine/picole-uva.jpg",
        studio: true
      },
      {
        name: "Maracutaya (Pitaya + Maracujá)",
        tag: "Zero Lactose",
        desc: "Combinação tropical vibrante de pitaya rosa e maracujá fresco.",
        image: "assets/images/vitrine/zero-maracutaya-limpo.jpg",
        studio: true
      },
      {
        name: "Linha Frutas Embalada",
        tag: "Prático",
        desc: "Embalagens seladas para levar para casa ou curtir na hora.",
        image: "assets/images/vitrine/picole-uva-embalagem.jpg"
      }
    ],
    extraFlavors: [
      "Zero Lactose: Limão, Morango, Abacaxi c/ Hortelã, Uva, Pink Lemonade, Mirtilo, Tangerina c/ Manjericão, Melão c/ Água de Coco, Maracujá c/ Gengibre",
      "Picolés ao Leite, Especiais & Gourmet na loja e no App"
    ]
  },
  {
    id: "potes",
    label: "Potes de 1,5 L para Casa",
    shortLabel: "Potes 1,5L",
    eyebrow: "Prontos para levar",
    cover: "assets/images/vitrine/pote-ninho-trufado.jpg",
    summary: "Potes artesanais de 1,5 L montados e cremosos para dividir com a família em casa — peça direto no App.",
    ctaLabel: "Pedir Potes no App",
    ctaType: "app",
    appHash: "#potes",
    items: [
      {
        name: "Pote Ninho Trufado 1,5 L",
        tag: "Mais pedido",
        desc: "Sorvete cremoso de leite Ninho mesclado com trufa de chocolate.",
        image: "assets/images/vitrine/pote-ninho-trufado.jpg",
        studio: true
      },
      {
        name: "Pote Chocotella 1,5 L",
        tag: "Favorito",
        desc: "Chocolate cremoso intenso com creme de avelã irresistível.",
        image: "assets/images/vitrine/pote-chocotella.jpg",
        studio: true
      },
      {
        name: "Pote Maracujá 1,5 L",
        tag: "Refrescante",
        desc: "Sabor marcante da fruta natural com polpa cremosa de maracujá.",
        image: "assets/images/vitrine/pote-maracuja.jpg",
        studio: true
      },
      {
        name: "Pote Flocos 1,5 L",
        tag: "Clássico",
        desc: "Creme suave de nata repleto de flocos crocantes de chocolate.",
        image: "assets/images/vitrine/pote-flocos.jpg",
        studio: true
      },
      {
        name: "Pote Morango Ninho 1,5 L",
        tag: "Especial",
        desc: "Combinação equilibrada de morango cremoso com toque de leite Ninho.",
        image: "assets/images/vitrine/pote-morango-ninho.jpg",
        studio: true
      },
      {
        name: "Pote Açaí Amarena 1,5 L",
        tag: "Energia",
        desc: "Açaí cremoso de verdade em pote família para montar como quiser em casa.",
        image: "assets/images/vitrine/pote-acai.jpg",
        studio: true
      }
    ],
    extraFlavors: [
      "Também temos Potes Personalizados no App — escolha até 3 sabores da nossa vitrine!"
    ]
  },
  {
    id: "tortas",
    label: "Tortas & Mini Tortas de Sorvete",
    shortLabel: "Tortas & Mini",
    eyebrow: "Festas & individuais",
    cover: "assets/images/vitrine/torta-redonda-morango-chocolate.jpg",
    summary: "Tortas grandes sob encomenda (mínimo 3 dias de antecedência) e Mini Tortas individuais perfeitas para matar a vontade na hora!",
    ctaLabel: "Pedir / Encomendar no WhatsApp",
    ctaType: "whatsapp",
    cardCtaLabel: "Pedir / Encomendar",
    items: [
      {
        name: "Mini Torta Morango & Ganache",
        tag: "Individual",
        desc: "Mini torta de sorvete individual com ganache de chocolate, calda de morango, chantilly e cerejas.",
        image: "assets/images/vitrine/mini-torta-morango-ganache.jpg"
      },
      {
        name: "Mini Torta Oreo & Chocolate",
        tag: "Individual",
        desc: "Mini torta cremosa em camadas de chocolate e Ninho com Oreo, chantilly e cerejas.",
        image: "assets/images/vitrine/mini-torta-oreo-chocolate.jpg"
      },
      {
        name: "Torta Redonda Morango & Ganache",
        tag: "Sob encomenda",
        desc: "Torta de sorvete decorada com chantilly, calda de chocolate e cerejas — escolha seu sabor e recheio.",
        image: "assets/images/vitrine/torta-redonda-morango-chocolate.jpg"
      },
      {
        name: "Tortas na Travessa — Oreo & Chocolate",
        tag: "Favorita",
        desc: "Camadas generosas de sorvete cremoso com cobertura de ganache, chantilly, Oreo e cerejas.",
        image: "assets/images/vitrine/torta-travessa-oreo-chocolate.jpg"
      },
      {
        name: "Torta Especial de Festa",
        tag: "Personalizada",
        desc: "Feita sob medida para aniversários e celebrações em Passos — encomende com 3 dias de antecedência.",
        image: "assets/images/vitrine/torta-sorvete-limpa.jpg"
      }
    ],
    extraFlavors: [
      "Tortas grandes: encomendas com no mínimo 3 dias de antecedência pelo WhatsApp (35) 99847-1089",
      "Mini Tortas individuais: consulte os sabores disponíveis do dia!"
    ]
  }
];
