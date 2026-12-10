/* iPhone Brasília Store — configuração e catálogo.
   Edite este arquivo para trocar o WhatsApp, os produtos, preços, opções e fotos. */
const APPLE_IMG = "https://www.apple.com/v/iphone/home/ck/images/overview/select/";

window.DL = {
  STORE: {
    name: "iPhone Brasília Store",
    instagram: "https://www.instagram.com/iphonebrasiliastore/",
    instagramHandle: "@iphonebrasiliastore",
    // Lojas: o pedido do carrinho vai para o WhatsApp da loja escolhida.
    // whatsapp = código do país + DDD + número, só dígitos.
    stores: [
      {
        id: "feira",
        name: "Feira dos Importados do SIA",
        address: "Bloco A, Loja 05",
        city: "Brasília, DF",
        whatsapp: "5561996861978",
        phone: "(61) 99686-1978",
        mapQuery: "Feira dos Importados do SIA Bloco A Loja 05 Brasília DF"
      }
    ],
    priceNote: "Valores de tabela para pagamento no Pix ou dinheiro (aparelhos novos e lacrados com garantia de 12 meses). Cartão em até 18x com juros e aceitação de iPhone na entrada sob avaliação.",
    creditText: "Fotos dos iPhone: Apple",
    creditUrl: "https://www.apple.com/br/iphone/",
    // Opções do carrinho (ajuste ao que a loja realmente oferece)
    paymentOptions: [
      "Pix / Dinheiro (valor da tabela)",
      "Cartão de crédito (até 18x c/ juros)",
      "Troca (iPhone na entrada) + diferença",
      "A combinar"
    ],
    deliveryOptions: ["Retirar na loja", "A combinar"]
  },

  /* images: endereços tentados em ordem (cópia em assets/, depois site da Apple). Sem fotos = quadro com o nome.
     price: valor no Pix/Dinheiro em reais ou null ("Sob consulta").
     variants: configurações com preço próprio (opcional). colors / storage: opções de escolha (opcionais).
     cartable:false = só consulta, sem botão de carrinho. */
  PRODUCTS: [
    {
      id: "iphone-18-pro",
      category: "iphone",
      brand: "apple",
      brandLabel: "Apple",
      name: "iPhone 18 Pro e 18 Pro Max",
      tagline: "256 GB, 512 GB ou 1 TB • Novo, lacrado com garantia de 12 meses.",
      badge: "Novo",
      price: 8899,
      images: ["assets/apple/iphone-18-pro-hero.jpg", APPLE_IMG + "iphone_18_pro__dj48ysc0yagm_large.jpg"],
      variants: [
        { label: "iPhone 18 Pro · 256 GB", price: 8899 },
        { label: "iPhone 18 Pro Max · 256 GB", price: 9249 },
        { label: "iPhone 18 Pro Max · 512 GB", price: 12199 },
        { label: "iPhone 18 Pro Max · 1 TB", price: 15599 }
      ],
      colors: ["Bordô", "Glacial", "Prateado", "Preto"],
      storage: [],
      specs: [
        ["Chip", "A20 Pro (2 nm), CPU de 6 núcleos"],
        ["Câmera", "48 MP Fusion com abertura variável"],
        ["Condição", "Novo, lacrado • Garantia de 12 meses"],
        ["Troca", "Aceitamos seu iPhone na entrada"]
      ]
    },
    {
      id: "iphone-duo",
      category: "iphone",
      brand: "apple",
      brandLabel: "Apple",
      name: "iPhone Duo",
      tagline: "256 GB ou 512 GB • O primeiro iPhone dobrável.",
      badge: "Dobrável",
      price: 16249,
      images: ["assets/apple/iphone-duo.jpg", APPLE_IMG + "iphone_duo__hefmlegzwbmi_large.jpg"],
      variants: [
        { label: "iPhone Duo · 256 GB", price: 16249 },
        { label: "iPhone Duo · 512 GB", price: 17699 }
      ],
      colors: ["Branco-estrela", "Céu noturno"],
      storage: [],
      specs: [
        ["Telas", "7,6\" interna e 5,4\" externa, Super Retina XDR com ProMotion"],
        ["Chip", "A20 Pro (2 nm)"],
        ["Construção", "Titânio grau 5, IP68"],
        ["Condição", "Novo, lacrado • Garantia de 12 meses"]
      ]
    },
    {
      id: "iphone-17-pro",
      category: "iphone",
      brand: "apple",
      brandLabel: "Apple",
      name: "iPhone 17 Pro e 17 Pro Max",
      tagline: "256 GB ou 512 GB • Novo, lacrado com garantia de 12 meses.",
      badge: "Destaque",
      price: 7999,
      images: [],
      variants: [
        { label: "iPhone 17 Pro · 256 GB", price: 7999 },
        { label: "iPhone 17 Pro Max · 256 GB", price: 8249 },
        { label: "iPhone 17 Pro Max · 512 GB", price: 9549 }
      ],
      colors: [],
      storage: [],
      specs: [
        ["Opções", "17 Pro (256 GB) e 17 Pro Max (256 GB / 512 GB)"],
        ["Condição", "Novo, lacrado • Garantia de 12 meses"],
        ["Troca", "Dê seu iPhone na entrada e pague a diferença"]
      ]
    },
    {
      id: "iphone-17",
      category: "iphone",
      brand: "apple",
      brandLabel: "Apple",
      name: "iPhone 17",
      tagline: "256 GB • Novo, lacrado com garantia de 12 meses.",
      price: 5649,
      images: ["assets/apple/iphone-17.jpg", APPLE_IMG + "iphone_17__fb1277oq3eaa_large.jpg"],
      variants: [{ label: "iPhone 17 · 256 GB", price: 5649 }],
      colors: ["Lavanda", "Sálvia", "Azul-névoa", "Branco", "Preto"],
      storage: [],
      specs: [
        ["Armazenamento", "256 GB"],
        ["Condição", "Novo, lacrado • Garantia de 12 meses"],
        ["Troca", "Dê seu iPhone na entrada e pague a diferença"]
      ]
    },
    {
      id: "iphone-17e",
      category: "iphone",
      brand: "apple",
      brandLabel: "Apple",
      name: "iPhone 17e",
      tagline: "256 GB • Melhor custo-benefício da linha.",
      price: 4349,
      images: ["assets/apple/iphone-17e.jpg", APPLE_IMG + "iphone_17e__cq5ygzct314y_large.jpg"],
      variants: [{ label: "iPhone 17e · 256 GB", price: 4349 }],
      colors: ["Rosa-pálido", "Branco", "Preto"],
      storage: [],
      specs: [
        ["Armazenamento", "256 GB"],
        ["Condição", "Novo, lacrado • Garantia de 12 meses"],
        ["Troca", "Dê seu iPhone na entrada e pague a diferença"]
      ]
    },
    {
      id: "ipad-11",
      category: "ipad-mac",
      brand: "apple",
      brandLabel: "Apple",
      name: "iPad 11",
      tagline: "128 GB ou 256 GB • Novo, lacrado com garantia de 12 meses.",
      badge: "iPad",
      price: 3299,
      images: [],
      variants: [
        { label: "iPad 11 · 128 GB", price: 3299 },
        { label: "iPad 11 · 256 GB", price: 4449 }
      ],
      colors: [],
      storage: [],
      specs: [
        ["Capacidades", "128 GB ou 256 GB"],
        ["Condição", "Novo, lacrado • Garantia de 12 meses"],
        ["Pagamento", "Pix/Dinheiro ou até 18x no cartão c/ juros"]
      ]
    },
    {
      id: "ipad-pro-m4",
      category: "ipad-mac",
      brand: "apple",
      brandLabel: "Apple",
      name: "iPad Pro M4",
      tagline: "256 GB • Novo, lacrado com garantia de 12 meses.",
      badge: "M4",
      price: 10149,
      images: [],
      variants: [{ label: "iPad Pro M4 · 256 GB", price: 10149 }],
      colors: [],
      storage: [],
      specs: [
        ["Capacidade", "256 GB"],
        ["Condição", "Novo, lacrado • Garantia de 12 meses"],
        ["Pagamento", "Pix/Dinheiro ou até 18x no cartão c/ juros"]
      ]
    },
    {
      id: "macbook-neo-13",
      category: "ipad-mac",
      brand: "apple",
      brandLabel: "Apple",
      name: "MacBook Neo 13\"",
      tagline: "8 GB RAM • 256 GB ou 512 GB.",
      badge: "MacBook",
      price: 5849,
      images: [],
      variants: [
        { label: "MacBook Neo 13\" · 256 GB | 8 GB RAM", price: 5849 },
        { label: "MacBook Neo 13\" · 512 GB | 8 GB RAM", price: 6649 }
      ],
      colors: [],
      storage: [],
      specs: [
        ["Tela", "13 polegadas"],
        ["Memória", "8 GB RAM"],
        ["Armazenamento", "256 GB ou 512 GB"],
        ["Condição", "Novo, lacrado • Garantia de 12 meses"]
      ]
    },
    {
      id: "macbook-air-m5-13",
      category: "ipad-mac",
      brand: "apple",
      brandLabel: "Apple",
      name: "MacBook Air M5 13\"",
      tagline: "16 GB ou 24 GB RAM • 512 GB ou 1 TB.",
      badge: "Chip M5",
      price: 8799,
      images: [],
      variants: [
        { label: "MacBook Air M5 13\" · 512 GB | 16 GB RAM", price: 8799 },
        { label: "MacBook Air M5 13\" · 1 TB | 16 GB RAM", price: 12199 },
        { label: "MacBook Air M5 13\" · 1 TB | 24 GB RAM", price: 13999 }
      ],
      colors: [],
      storage: [],
      specs: [
        ["Tela", "13 polegadas"],
        ["Opções", "512 GB (16 GB), 1 TB (16 GB) ou 1 TB (24 GB)"],
        ["Condição", "Novo, lacrado • Garantia de 12 meses"]
      ]
    },
    {
      id: "iphone-air",
      category: "iphone",
      brand: "apple",
      brandLabel: "Apple",
      name: "iPhone Air",
      tagline: "Disponível em 4 cores, sob consulta.",
      price: null,
      images: ["assets/apple/iphone-air.jpg", APPLE_IMG + "iphone_air__b5qmgl05ojyq_large.jpg"],
      colors: ["Glacial", "Dourado-claro", "Branco-nuvem", "Preto-espacial"],
      storage: [],
      specs: [["Disponibilidade", "Consulte estoque e valor do dia no WhatsApp"]]
    },
    {
      id: "iphone-16",
      category: "iphone",
      brand: "apple",
      brandLabel: "Apple",
      name: "iPhone 16",
      tagline: "Disponível em 5 cores, sob consulta.",
      price: null,
      images: ["assets/apple/iphone-16.jpg", APPLE_IMG + "iphone_16__b6tkv86m2gc2_large.jpg"],
      colors: ["Ultramarino", "Verde-acinzentado", "Rosa", "Branco", "Preto"],
      storage: [],
      specs: [["Disponibilidade", "Consulte estoque e valor do dia no WhatsApp"]]
    },
    {
      id: "xiaomi",
      category: "xiaomi",
      brand: "xiaomi",
      brandLabel: "Xiaomi",
      name: "Xiaomi",
      tagline: "Smartphones Xiaomi, sob consulta.",
      price: null,
      cartable: false,
      images: [],
      colors: [],
      storage: [],
      specs: [["Disponibilidade", "Diga o que procura e a equipe indica os modelos em estoque"]]
    },
    {
      id: "jbl",
      category: "jbl",
      brand: "jbl",
      brandLabel: "JBL",
      name: "JBL",
      tagline: "Caixas de som e fones JBL, sob consulta.",
      price: null,
      cartable: false,
      images: [],
      colors: [],
      storage: [],
      specs: [["Disponibilidade", "Diga o que procura e a equipe indica os modelos em estoque"]]
    }
  ]
};
