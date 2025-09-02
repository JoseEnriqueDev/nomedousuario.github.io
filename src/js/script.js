document.addEventListener("DOMContentLoaded", function () {
  // PRELOADER
  const preloader = document.getElementById("preloader");
  window.addEventListener("load", () => {
    setTimeout(() => preloader.classList.add("hidden"), 500);
  });

  // ===================================================
  //  1. BASE DE DADOS E VARIÁVEIS GLOBAIS
  // ===================================================
  const products = [
    {
      id: 1,
      name: "Volante Esportivo Camurça Racing Drift Arrancada Circuito",
      price: 479.9,
      rating: 4,
      reviews: 88,
      freeShipping: true,
      affiliateLink:
        "https://www.mercadolivre.com.br/SEU-LINK-DE-AFILIADO-AQUI",
      images: [
        "https://http2.mlstatic.com/D_NQ_NP_2X_858099-MLB81959850369_012025-F-volante-esportivo-camurca-racing-drift-arrancada-circuito.webp",
        "https://http2.mlstatic.com/D_NQ_NP_917075-MLB81686626748_012025-O-volante-esportivo-camurca-racing-drift-arrancada-circuito.webp",
        "https://http2.mlstatic.com/D_NQ_NP_633934-MLB81686391130_012025-O-volante-esportivo-camurca-racing-drift-arrancada-circuito.webp",
        "https://http2.mlstatic.com/D_NQ_NP_646236-MLB81959040067_012025-O-volante-esportivo-camurca-racing-drift-arrancada-circuito.webp",
        "https://http2.mlstatic.com/D_NQ_NP_977903-MLB81540715404_012025-O-volante-esportivo-camurca-racing-drift-arrancada-circuito.webp",
        "https://http2.mlstatic.com/D_NQ_NP_664475-MLB81811186653_012025-O-volante-esportivo-camurca-racing-drift-arrancada-circuito.webp",
        "https://http2.mlstatic.com/D_NQ_NP_708706-MLB83018147586_032025-O-volante-esportivo-camurca-racing-drift-arrancada-circuito.webp",
      ],
      specs: {
        Material: "Aço e Camurça",
        Diâmetro: "350mm",
        "Offset (Profundidade)": "90mm (Deep Dish)",
        Compatibilidade: "Universal com cubo de 6 furos",
        "Cubo Recomendado": "70mm, 6 furos",
      },
      reviewsData: [
        {
          userName: "Carlos F.",
          rating: 5,
          comment: "Pegada excelente, muito firme. Recomendo!",
        },
        {
          userName: "Juliana P.",
          rating: 4,
          comment: "Lindo volante, mas a camurça suja fácil. Tem que cuidar.",
        },
        {
          userName: "Carlos F.",
          rating: 5,
          comment: "Pegada excelente, muito firme. Recomendo!",
        },
        {
          userName: "Juliana P.",
          rating: 4,
          comment: "Lindo volante, mas a camurça suja fácil. Tem que cuidar.",
        },
      ],
    },
    {
      id: 2,
      name: "Manopla de Câmbio Billet Alumínio",
      price: 129.5,
      affiliateLink:
        "https://www.mercadolivre.com.br/SEU-LINK-DE-AFILIADO-AQUI",
      images: [
        "https://http2.mlstatic.com/D_NQ_NP_2X_841444-MLB53026217462_122022-F.webp",
        "https://http2.mlstatic.com/D_NQ_NP_2X_910408-MLB53026284025_122022-F.webp",
      ],
      specs: {
        Material: "Alumínio Billet",
        Acabamento: "Anodizado Azul",
        Instalação: "Rosca M12",
      },
      reviewsData: [
        {
          userName: "Ricardo M.",
          rating: 5,
          comment:
            "Qualidade absurda, deixou o interior do carro muito mais bonito.",
        },
      ],
    },
    {
      id: 3,
      name: "Kit Suspensão de Rosca Slim",
      price: 989.0,
      affiliateLink:
        "https://www.mercadolivre.com.br/SEU-LINK-DE-AFILIADO-AQUI",
      images: [
        "https://http2.mlstatic.com/D_NQ_NP_2X_618683-MLB50036109312_052022-F.webp",
        "https://http2.mlstatic.com/D_NQ_NP_2X_925938-MLB72983797825_112023-F.webp",
      ],
      specs: {
        Tipo: "Rosca (Coilover)",
        "Ajuste de Altura": "Até -10cm",
        Conteúdo: "4 amortecedores, 4 molas",
      },
      reviewsData: [],
    },
    {
      id: 4,
      name: "Spoiler Dianteiro 'Ducktail' Chevette",
      price: 249.9,
      affiliateLink:
        "https://www.mercadolivre.com.br/SEU-LINK-DE-AFILIADO-AQUI",
      images: [
        "https://http2.mlstatic.com/D_NQ_NP_2X_666874-MLB46535547630_062021-F.webp",
        "https://http2.mlstatic.com/D_NQ_NP_2X_913867-MLB46535547625_062021-F.webp",
      ],
      specs: {
        Material: "Fibra de Vidro",
        Acabamento: "Preto fosco (primer)",
        Fixação: "Parafusos",
      },
      reviewsData: [
        {
          userName: "Bruno A.",
          rating: 4,
          comment:
            "Encaixe ficou bom, precisei fazer pequenos ajustes mas nada demais. Visual ficou agressivo.",
        },
      ],
    },
    {
      id: 5,
      name: "Kit Rodas Aro 15 Tala 7",
      price: 2350.0,
      affiliateLink:
        "https://www.mercadolivre.com.br/SEU-LINK-DE-AFILIADO-AQUI",
      images: [
        "https://http2.mlstatic.com/D_NQ_NP_2X_813206-MLB49800169274_042022-F.webp",
        "https://http2.mlstatic.com/D_NQ_NP_2X_876644-MLB49800201382_042022-F.webp",
      ],
      specs: {
        Aro: "15",
        Tala: "7",
        Furação: "4x100",
        Material: "Liga de Alumínio",
      },
      reviewsData: [],
    },
    {
      id: 6,
      name: "Bomba Elétrica de Combustível 12 Bar",
      price: 320.0,
      affiliateLink:
        "https://www.mercadolivre.com.br/SEU-LINK-DE-AFILIADO-AQUI",
      images: [
        "https://http2.mlstatic.com/D_NQ_NP_2X_836636-MLB50017122171_052022-F.webp",
        "https://http2.mlstatic.com/D_NQ_NP_2X_752136-MLB50017188734_052022-F.webp",
      ],
      specs: {
        Pressão: "12 Bar",
        Vazão: "150 L/H",
        Tipo: "Externa",
        Aplicação: "Carros a álcool/gasolina",
      },
      reviewsData: [
        {
          userName: "Lucas T.",
          rating: 5,
          comment:
            "Bomba forte, aguentando meu projeto turbo com folga. Recomendo!",
        },
        {
          userName: "Fernando G.",
          rating: 5,
          comment:
            "Excelente custo-benefício. Instalada e funcionando perfeitamente.",
        },
        {
          userName: "Ana Clara",
          rating: 4,
          comment: "Faz um pouco de barulho, mas a pressão é ótima.",
        },
      ],
    },
    {
      id: 7,
      name: "Bomba Elétrica de Combustível 12 Bar",
      price: 320.0,
      affiliateLink:
        "https://www.mercadolivre.com.br/SEU-LINK-DE-AFILIADO-AQUI",
      images: [
        "https://http2.mlstatic.com/D_NQ_NP_2X_836636-MLB50017122171_052022-F.webp",
        "https://http2.mlstatic.com/D_NQ_NP_2X_752136-MLB50017188734_052022-F.webp",
      ],
      specs: {
        Pressão: "12 Bar",
        Vazão: "150 L/H",
        Tipo: "Externa",
        Aplicação: "Carros a álcool/gasolina",
      },
      reviewsData: [
        {
          userName: "Lucas T.",
          rating: 5,
          comment:
            "Bomba forte, aguentando meu projeto turbo com folga. Recomendo!",
        },
        {
          userName: "Fernando G.",
          rating: 5,
          comment:
            "Excelente custo-benefício. Instalada e funcionando perfeitamente.",
        },
        {
          userName: "Ana Clara",
          rating: 4,
          comment: "Faz um pouco de barulho, mas a pressão é ótima.",
        },
      ],
    },
    {
      id: 8,
      name: "Bomba Elétrica de Combustível 12 Bar",
      price: 320.0,
      affiliateLink:
        "https://www.mercadolivre.com.br/SEU-LINK-DE-AFILIADO-AQUI",
      images: [
        "https://http2.mlstatic.com/D_NQ_NP_2X_836636-MLB50017122171_052022-F.webp",
        "https://http2.mlstatic.com/D_NQ_NP_2X_752136-MLB50017188734_052022-F.webp",
      ],
      specs: {
        Pressão: "12 Bar",
        Vazão: "150 L/H",
        Tipo: "Externa",
        Aplicação: "Carros a álcool/gasolina",
      },
      reviewsData: [
        {
          userName: "Lucas T.",
          rating: 5,
          comment:
            "Bomba forte, aguentando meu projeto turbo com folga. Recomendo!",
        },
        {
          userName: "Fernando G.",
          rating: 5,
          comment:
            "Excelente custo-benefício. Instalada e funcionando perfeitamente.",
        },
        {
          userName: "Ana Clara",
          rating: 4,
          comment: "Faz um pouco de barulho, mas a pressão é ótima.",
        },
      ],
    },
    {
      id: 9,
      name: "Bomba Elétrica de Combustível 12 Bar",
      price: 320.0,
      affiliateLink:
        "https://www.mercadolivre.com.br/SEU-LINK-DE-AFILIADO-AQUI",
      images: [
        "https://http2.mlstatic.com/D_NQ_NP_2X_836636-MLB50017122171_052022-F.webp",
        "https://http2.mlstatic.com/D_NQ_NP_2X_752136-MLB50017188734_052022-F.webp",
      ],
      specs: {
        Pressão: "12 Bar",
        Vazão: "150 L/H",
        Tipo: "Externa",
        Aplicação: "Carros a álcool/gasolina",
      },
      reviewsData: [
        {
          userName: "Lucas T.",
          rating: 5,
          comment:
            "Bomba forte, aguentando meu projeto turbo com folga. Recomendo!",
        },
        {
          userName: "Fernando G.",
          rating: 5,
          comment:
            "Excelente custo-benefício. Instalada e funcionando perfeitamente.",
        },
        {
          userName: "Ana Clara",
          rating: 4,
          comment: "Faz um pouco de barulho, mas a pressão é ótima.",
        },
      ],
    },
    {
      id: 10,
      name: "Bomba Elétrica de Combustível 12 Bar",
      price: 320.0,
      affiliateLink:
        "https://www.mercadolivre.com.br/SEU-LINK-DE-AFILIADO-AQUI",
      images: [
        "https://http2.mlstatic.com/D_NQ_NP_2X_836636-MLB50017122171_052022-F.webp",
        "https://http2.mlstatic.com/D_NQ_NP_2X_752136-MLB50017188734_052022-F.webp",
      ],
      specs: {
        Pressão: "12 Bar",
        Vazão: "150 L/H",
        Tipo: "Externa",
        Aplicação: "Carros a álcool/gasolina",
      },
      reviewsData: [
        {
          userName: "Lucas T.",
          rating: 5,
          comment:
            "Bomba forte, aguentando meu projeto turbo com folga. Recomendo!",
        },
        {
          userName: "Fernando G.",
          rating: 5,
          comment:
            "Excelente custo-benefício. Instalada e funcionando perfeitamente.",
        },
        {
          userName: "Ana Clara",
          rating: 4,
          comment: "Faz um pouco de barulho, mas a pressão é ótima.",
        },
      ],
    },
    {
      id: 11,
      name: "Bomba Elétrica de Combustível 12 Bar",
      price: 320.0,
      rating: 4.8,
      reviews: 88,
      freeShipping: true,
      affiliateLink:
        "https://www.mercadolivre.com.br/SEU-LINK-DE-AFILIADO-AQUI",
      images: [
        "https://http2.mlstatic.com/D_NQ_NP_2X_836636-MLB50017122171_052022-F.webp",
        "https://http2.mlstatic.com/D_NQ_NP_2X_752136-MLB50017188734_052022-F.webp",
      ],
      specs: {
        Pressão: "12 Bar",
        Vazão: "150 L/H",
        Tipo: "Externa",
        Aplicação: "Carros a álcool/gasolina",
      },
      reviewsData: [
        {
          userName: "Lucas T.",
          rating: 5,
          comment:
            "Bomba forte, aguentando meu projeto turbo com folga. Recomendo!",
        },
        {
          userName: "Fernando G.",
          rating: 5,
          comment:
            "Excelente custo-benefício. Instalada e funcionando perfeitamente.",
        },
        {
          userName: "Ana Clara",
          rating: 4,
          comment: "Faz um pouco de barulho, mas a pressão é ótima.",
        },
      ],
    },
    {
      id: 12,
      name: "Bomba Elétrica de Combustível 12 Bar",
      price: 320.0,
      rating: 4.8,
      reviews: 88,
      freeShipping: true,
      affiliateLink:
        "https://www.mercadolivre.com.br/SEU-LINK-DE-AFILIADO-AQUI",
      images: [
        "https://http2.mlstatic.com/D_NQ_NP_2X_836636-MLB50017122171_052022-F.webp",
        "https://http2.mlstatic.com/D_NQ_NP_2X_752136-MLB50017188734_052022-F.webp",
      ],
      specs: {
        Pressão: "12 Bar",
        Vazão: "150 L/H",
        Tipo: "Externa",
        Aplicação: "Carros a álcool/gasolina",
      },
      reviewsData: [
        {
          userName: "Lucas T.",
          rating: 5,
          comment:
            "Bomba forte, aguentando meu projeto turbo com folga. Recomendo!",
        },
        {
          userName: "Fernando G.",
          rating: 5,
          comment:
            "Excelente custo-benefício. Instalada e funcionando perfeitamente.",
        },
        {
          userName: "Ana Clara",
          rating: 4,
          comment: "Faz um pouco de barulho, mas a pressão é ótima.",
        },
      ],
    },
    {
      id: 13,
      name: "Bomba Elétrica de Combustível 12 Bar",
      price: 320.0,
      affiliateLink:
        "https://www.mercadolivre.com.br/SEU-LINK-DE-AFILIADO-AQUI",
      images: [
        "https://http2.mlstatic.com/D_NQ_NP_2X_836636-MLB50017122171_052022-F.webp",
        "https://http2.mlstatic.com/D_NQ_NP_2X_752136-MLB50017188734_052022-F.webp",
      ],
      specs: {
        Pressão: "12 Bar",
        Vazão: "150 L/H",
        Tipo: "Externa",
        Aplicação: "Carros a álcool/gasolina",
      },
      reviewsData: [
        {
          userName: "Lucas T.",
          rating: 5,
          comment:
            "Bomba forte, aguentando meu projeto turbo com folga. Recomendo!",
        },
        {
          userName: "Fernando G.",
          rating: 5,
          comment:
            "Excelente custo-benefício. Instalada e funcionando perfeitamente.",
        },
        {
          userName: "Ana Clara",
          rating: 4,
          comment: "Faz um pouco de barulho, mas a pressão é ótima.",
        },
      ],
    },
    {
      id: 14,
      name: "Bomba Elétrica de Combustível 12 Bar",
      price: 320.0,
      affiliateLink:
        "https://www.mercadolivre.com.br/SEU-LINK-DE-AFILIADO-AQUI",
      images: [
        "https://http2.mlstatic.com/D_NQ_NP_2X_836636-MLB50017122171_052022-F.webp",
        "https://http2.mlstatic.com/D_NQ_NP_2X_752136-MLB50017188734_052022-F.webp",
      ],
      specs: {
        Pressão: "12 Bar",
        Vazão: "150 L/H",
        Tipo: "Externa",
        Aplicação: "Carros a álcool/gasolina",
      },
      reviewsData: [
        {
          userName: "Lucas T.",
          rating: 5,
          comment:
            "Bomba forte, aguentando meu projeto turbo com folga. Recomendo!",
        },
        {
          userName: "Fernando G.",
          rating: 5,
          comment:
            "Excelente custo-benefício. Instalada e funcionando perfeitamente.",
        },
        {
          userName: "Ana Clara",
          rating: 4,
          comment: "Faz um pouco de barulho, mas a pressão é ótima.",
        },
      ],
    },
    {
      id: 15,
      name: "Bomba Elétrica de Combustível 12 Bar",
      price: 320.0,
      affiliateLink:
        "https://www.mercadolivre.com.br/SEU-LINK-DE-AFILIADO-AQUI",
      images: [
        "https://http2.mlstatic.com/D_NQ_NP_2X_836636-MLB50017122171_052022-F.webp",
        "https://http2.mlstatic.com/D_NQ_NP_2X_752136-MLB50017188734_052022-F.webp",
      ],
      specs: {
        Pressão: "12 Bar",
        Vazão: "150 L/H",
        Tipo: "Externa",
        Aplicação: "Carros a álcool/gasolina",
      },
      reviewsData: [
        {
          userName: "Lucas T.",
          rating: 5,
          comment:
            "Bomba forte, aguentando meu projeto turbo com folga. Recomendo!",
        },
        {
          userName: "Fernando G.",
          rating: 5,
          comment:
            "Excelente custo-benefício. Instalada e funcionando perfeitamente.",
        },
        {
          userName: "Ana Clara",
          rating: 4,
          comment: "Faz um pouco de barulho, mas a pressão é ótima.",
        },
      ],
    },
    {
      id: 16,
      name: "Bomba Elétrica de Combustível 12 Bar",
      price: 320.0,
      affiliateLink:
        "https://www.mercadolivre.com.br/SEU-LINK-DE-AFILIADO-AQUI",
      images: [
        "https://http2.mlstatic.com/D_NQ_NP_2X_836636-MLB50017122171_052022-F.webp",
        "https://http2.mlstatic.com/D_NQ_NP_2X_752136-MLB50017188734_052022-F.webp",
      ],
      specs: {
        Pressão: "12 Bar",
        Vazão: "150 L/H",
        Tipo: "Externa",
        Aplicação: "Carros a álcool/gasolina",
      },
      reviewsData: [
        {
          userName: "Lucas T.",
          rating: 5,
          comment:
            "Bomba forte, aguentando meu projeto turbo com folga. Recomendo!",
        },
        {
          userName: "Fernando G.",
          rating: 5,
          comment:
            "Excelente custo-benefício. Instalada e funcionando perfeitamente.",
        },
        {
          userName: "Ana Clara",
          rating: 4,
          comment: "Faz um pouco de barulho, mas a pressão é ótima.",
        },
      ],
    },
  ];

  let cart = JSON.parse(localStorage.getItem("subzero_cart")) || [];
  let currentPage = 1;
  const productsPerPage = 8;
  let currentFilteredProducts = [...products];

  // Seletores de elementos DOM
  const mainContent = document.getElementById("main-content");
  const productPage = document.getElementById("product-page");
  const productContainer = document.getElementById("productContainer");
  const noResultsMessage = document.getElementById("no-results-message");
  const searchInput = document.getElementById("searchInput");
  const cartIcon = document.getElementById("cartIcon");
  const cartModalOverlay = document.getElementById("cartModalOverlay");
  const closeCartBtn = document.getElementById("closeCartBtn");
  const cartItemsContainer = document.getElementById("cartItemsContainer");
  const cartCount = document.getElementById("cart-count");
  const cartTotalEl = document.getElementById("cartTotal");
  const checkoutBtn = document.getElementById("checkoutBtn");
  const checkoutModalOverlay = document.getElementById("checkoutModalOverlay");
  const closeCheckoutBtn = document.getElementById("closeCheckoutBtn");
  const notificationEl = document.getElementById("notification");
  const paginationControls = document.getElementById("paginationControls");
  const prevPageBtn = document.getElementById("prevPageBtn");
  const nextPageBtn = document.getElementById("nextPageBtn");
  const pageInfo = document.getElementById("page-info");

  // ===================================================
  //  2. FUNÇÕES DE RENDERIZAÇÃO E UI
  // ===================================================

  const formatCurrency = (value) =>
    new Intl.NumberFormat("pt-BR", {
      style: "currency",
      currency: "BRL",
    }).format(value);

  const renderProducts = () => {
    productContainer.innerHTML = "";
    if (currentFilteredProducts.length === 0) {
      noResultsMessage.style.display = "block";
      paginationControls.style.display = "none";
      return;
    }
    noResultsMessage.style.display = "none";

    const startIndex = (currentPage - 1) * productsPerPage;
    const endIndex = startIndex + productsPerPage;
    const paginatedProducts = currentFilteredProducts.slice(
      startIndex,
      endIndex
    );

    paginatedProducts.forEach((product) => {
      const productCard = document.createElement("div");
      productCard.className = "product";
      productCard.dataset.productId = product.id;

      productCard.innerHTML = `
                <img src="${product.images[0]}" alt="${product.name}">
                <h3>${product.name}</h3>
                <div class="product-rating"><i class="fas fa-star"></i><i class="fas fa-star"></i><i class="fas fa-star"></i><i class="fas fa-star"></i><i class="fas fa-star-half-alt"></i> (88)</div>
                <div class="price">${formatCurrency(product.price)}</div>
                <div class="free-shipping"><i class="fas fa-truck"></i> Frete Grátis</div>
                <button class="add-to-cart-btn" data-id="${
                  product.id
                }"><i class="fas fa-cart-plus"></i> Adicionar ao Carrinho</button>`;
      productContainer.appendChild(productCard);

      // Adiciona os eventos de mouseover para trocar a imagem
      if (product.images && product.images.length > 1) {
        const productImage = productCard.querySelector("img");

        productCard.addEventListener("mouseenter", () => {
          productImage.src = product.images[1];
        });

        productCard.addEventListener("mouseleave", () => {
          productImage.src = product.images[0];
        });
      }
    });
    setupPagination();
  };

  const setupPagination = () => {
    const totalPages = Math.ceil(
      currentFilteredProducts.length / productsPerPage
    );
    if (totalPages <= 1) {
      paginationControls.style.display = "none";
      return;
    }
    paginationControls.style.display = "flex";
    pageInfo.textContent = `Página ${currentPage} de ${totalPages}`;
    prevPageBtn.disabled = currentPage === 1;
    nextPageBtn.disabled = currentPage === totalPages;
  };

  const renderSingleProduct = (productId) => {
    const product = products.find((p) => p.id == productId);
    if (!product) return;

    mainContent.style.display = "none";
    productPage.style.display = "block";
    window.scrollTo(0, 0);

    let thumbnailsHTML = product.images
      .map(
        (img, index) =>
          `<img src="${img}" alt="Thumbnail ${
            index + 1
          }" class="thumbnail-img ${
            index === 0 ? "active" : ""
          }" data-full-image="${img}">`
      )
      .join("");

    let specsHTML = Object.entries(product.specs)
      .map(
        ([key, value]) => `
            <tr><th>${key}</th><td>${value}</td></tr>
        `
      )
      .join("");

    productPage.innerHTML = `
            <a href="#" id="backToProductsBtn" class="back-to-products">&larr; Voltar para Início</a>
            <div class="product-detail-container">
                <div class="product-detail-images">
                    <div class="thumbnails">${thumbnailsHTML}</div>
                    <div class="main-image-wrapper">
                        <img src="${product.images[0]}" alt="${
      product.name
    }" id="main-product-image">
                    </div>
                </div>
                <div class="product-detail-info">
                    <h2 class="product-detail-title">${product.name}</h2>
                    <div class="product-rating"><i class="fas fa-star"></i><i class="fas fa-star"></i><i class="fas fa-star"></i><i class="fas fa-star"></i><i class="fas fa-star-half-alt"></i> +1000 Vendidos</div>
                    <div class="product-detail-price">${formatCurrency(
                      product.price
                    )}</div>
                    <div class="free-shipping"><i class="fas fa-truck"></i> Frete Grátis</div>
                    <button class="add-to-cart-btn" data-id="${
                      product.id
                    }"><i class="fas fa-cart-plus"></i> Adicionar ao Carrinho</button>
                    <div class="product-specifications">
                        <h3>Especificações Técnicas</h3>
                        <table class="spec-table">${specsHTML}</table>
                    </div>
                </div>
            </div>
            <div class="reviews-section" data-product-id="${product.id}">
                <h3>Avaliações de Clientes</h3>
                <h4>Veja as opniões sobre o produto</h4>
                <div id="reviews-list"></div>
                <form id="review-form">
                    <h4>Deixe sua avaliação</h4>
                    <div class="form-group">
                        <label for="review-user-name">Seu Nome</label>
                        <input type="text" id="review-user-name" required>
                    </div>
                    <div class="form-group rating-input">
                        <label>Sua Nota</label>
                        <div class="stars" data-rating="0">
                            <i class="far fa-star" data-value="1"></i>
                            <i class="far fa-star" data-value="2"></i>
                            <i class="far fa-star" data-value="3"></i>
                            <i class="far fa-star" data-value="4"></i>
                            <i class="far fa-star" data-value="5"></i>
                        </div>
                    </div>
                    <div class="form-group">
                        <label for="review-comment">Seu Comentário</label>
                        <textarea id="review-comment" rows="4" required></textarea>
                    </div>
                    <button type="submit" id="submit-review-btn">Enviar Avaliação</button>
                </form>
            </div>
        `;

    renderReviews(productId);
    addSingleProductEventListeners(productId);
  };

  const renderReviews = (productId) => {
    const product = products.find((p) => p.id == productId);
    const reviewsList = document.getElementById("reviews-list");
    reviewsList.innerHTML = "";

    if (!product.reviewsData || product.reviewsData.length === 0) {
      reviewsList.innerHTML =
        "<p>Este produto ainda não tem avaliações. Seja o primeiro a avaliar!</p>";
      return;
    }

    product.reviewsData.forEach((review) => {
      let starsHTML = "";
      for (let i = 1; i <= 5; i++) {
        starsHTML += `<i class="fa${
          i <= review.rating ? "s" : "r"
        } fa-star"></i>`;
      }
      const reviewHTML = `
                <div class="review">
                    <div class="review-header">
                        <span class="user-name">${review.userName}</span>
                        <span class="rating">${starsHTML}</span>
                    </div>
                    <p class="review-comment">${review.comment}</p>
                </div>
            `;
      reviewsList.innerHTML += reviewHTML;
    });
  };

  const showNotification = (message) => {
    notificationEl.textContent = message;
    notificationEl.classList.add("show");
    setTimeout(() => notificationEl.classList.remove("show"), 3000);
  };

  // ===================================================
  //  3. LÓGICA DO CARRINHO
  // ===================================================
  const updateCart = () => {
    renderCartItems();
    updateCartTotals();
    localStorage.setItem("subzero_cart", JSON.stringify(cart));
  };

  const addToCart = (productId) => {
    const product = products.find((p) => p.id == productId);
    const itemInCart = cart.find((item) => item.id == productId);
    cartModalOverlay.classList.add("active");

    if (itemInCart) {
      itemInCart.quantity++;
    } else {
      cart.push({
        id: product.id,
        name: product.name,
        price: product.price,
        images: product.images,
        affiliateLink: product.affiliateLink,
        quantity: 1,
      });
    }
    showNotification(`${product.name} adicionado ao carrinho!`);
    updateCart();
  };

  const changeQuantity = (productId, change) => {
    const itemInCart = cart.find((item) => item.id == productId);
    if (itemInCart) {
      itemInCart.quantity += change;
      if (itemInCart.quantity <= 0) {
        removeFromCart(productId);
      } else {
        updateCart();
      }
    }
  };

  const removeFromCart = (productId) => {
    cart = cart.filter((item) => item.id != productId);
    updateCart();
  };

  const renderCartItems = () => {
    cartItemsContainer.innerHTML = "";
    if (cart.length === 0) {
      cartItemsContainer.innerHTML = `<div class="cart-empty-msg"><i class="fas fa-shopping-cart"></i><p>Seu carrinho está vazio.</p></div>`;
      return;
    }
    cart.forEach((item) => {
      const cartItem = document.createElement("div");
      cartItem.className = "cart-item";
      cartItem.innerHTML = `
                <img src="${item.images[0]}" alt="${item.name}">
                <div class="cart-item-info">
                    <h4>${item.name}</h4>
                    <span class="price">${formatCurrency(item.price)}</span>
                </div>
                <div class="cart-item-controls">
                    <div class="quantity-controls">
                        <button class="quantity-btn" data-id="${
                          item.id
                        }" data-action="decrease">-</button>
                        <span class="item-quantity">${item.quantity}</span>
                        <button class="quantity-btn" data-id="${
                          item.id
                        }" data-action="increase">+</button>
                    </div>
                    <button class="remove-item-btn" data-id="${
                      item.id
                    }"><i class="fas fa-trash-alt"></i> Remover</button>
                </div>
            `;
      cartItemsContainer.appendChild(cartItem);
    });
  };

  const updateCartTotals = () => {
    const total = cart.reduce(
      (sum, item) => sum + item.price * item.quantity,
      0
    );
    const itemsCount = cart.reduce((sum, item) => sum + item.quantity, 0);
    cartTotalEl.textContent = formatCurrency(total);
    cartCount.textContent = itemsCount;
    checkoutBtn.disabled = cart.length === 0;
  };

  // ===================================================
  //  4. LÓGICA DO CHECKOUT DE AFILIADO (REFORMULADO)
  // ===================================================
  const renderAffiliateCheckout = () => {
    const container = document.getElementById("affiliate-checkout-items");
    container.innerHTML = "";
    if (cart.length === 0) return;

    cart.forEach((item) => {
      const li = document.createElement("li");
      li.innerHTML = `
                <span>${item.quantity}x ${item.name}</span>
                <a href="${item.affiliateLink}" target="_blank" class="buy-on-ml-btn">
                    Comprar <i class="fas fa-external-link-alt"></i>
                </a>
            `;
      container.appendChild(li);
    });
  };

  // ===================================================
  //  5. EVENT LISTENERS
  // ===================================================

  const addSingleProductEventListeners = (productId) => {
    document
      .getElementById("backToProductsBtn")
      .addEventListener("click", (e) => {
        e.preventDefault();
        productPage.style.display = "none";
        mainContent.style.display = "block";
      });

    document.querySelectorAll(".thumbnail-img").forEach((thumb) => {
      thumb.addEventListener("click", (e) => {
        document.getElementById("main-product-image").src =
          e.target.dataset.fullImage;
        document
          .querySelectorAll(".thumbnail-img")
          .forEach((t) => t.classList.remove("active"));
        e.target.classList.add("active");
      });
    });

    productPage
      .querySelector(".add-to-cart-btn")
      .addEventListener("click", (e) => {
        addToCart(e.target.dataset.id);
      });

    // Event Listeners para o formulário de avaliação
    const starsContainer = document.querySelector(".rating-input .stars");
    const allStars = starsContainer.querySelectorAll(".fa-star");

    allStars.forEach((star) => {
      star.addEventListener("mouseover", (e) => {
        const rating = e.target.dataset.value;
        allStars.forEach((s) => {
          s.classList.toggle("fas", s.dataset.value <= rating);
          s.classList.toggle("far", s.dataset.value > rating);
        });
      });
      star.addEventListener("mouseout", () => {
        const currentRating = starsContainer.dataset.rating;
        allStars.forEach((s) => {
          s.classList.toggle("fas", s.dataset.value <= currentRating);
          s.classList.toggle("far", s.dataset.value > currentRating);
        });
      });
      star.addEventListener("click", (e) => {
        starsContainer.dataset.rating = e.target.dataset.value;
      });
    });

    document.getElementById("review-form").addEventListener("submit", (e) => {
      e.preventDefault();
      const userName = document.getElementById("review-user-name").value;
      const comment = document.getElementById("review-comment").value;
      const rating = starsContainer.dataset.rating;

      if (!userName.trim() || !comment.trim() || rating == 0) {
        showNotification("Por favor, preencha todos os campos da avaliação.");
        return;
      }

      // Simula o salvamento no "banco de dados"
      const product = products.find((p) => p.id == productId);
      product.reviewsData.push({ userName, rating: parseInt(rating), comment });

      showNotification("Obrigado pela sua avaliação!");
      renderReviews(productId); // Re-renderiza a lista de reviews para incluir a nova

      // Limpa o formulário
      document.getElementById("review-user-name").value = "";
      document.getElementById("review-comment").value = "";
      starsContainer.dataset.rating = 0;
      allStars.forEach((s) => {
        s.classList.remove("fas");
        s.classList.add("far");
      });
    });
  };

  // --- Pesquisa ---
  searchInput.addEventListener("input", (e) => {
    const searchTerm = e.target.value.toLowerCase();
    currentFilteredProducts = products.filter((p) =>
      p.name.toLowerCase().includes(searchTerm)
    );
    currentPage = 1;
    renderProducts();
  });

  // --- Cliques nos Produtos ---
  productContainer.addEventListener("click", (e) => {
    if (e.target.classList.contains("add-to-cart-btn")) {
      addToCart(e.target.dataset.id);
    } else if (e.target.closest(".product")) {
      const productId = e.target.closest(".product").dataset.productId;
      renderSingleProduct(productId);
    }
  });

  // --- Cliques na Paginação ---
  prevPageBtn.addEventListener("click", () => {
    if (currentPage > 1) {
      currentPage--;
      renderProducts();
    }
  });
  nextPageBtn.addEventListener("click", () => {
    if (
      currentPage < Math.ceil(currentFilteredProducts.length / productsPerPage)
    ) {
      currentPage++;
      renderProducts();
    }
  });

  // --- Modal do Carrinho ---
  cartIcon.addEventListener("click", () =>
    cartModalOverlay.classList.add("active")
  );
  closeCartBtn.addEventListener("click", () =>
    cartModalOverlay.classList.remove("active")
  );
  cartModalOverlay.addEventListener("click", (e) => {
    if (e.target === cartModalOverlay)
      cartModalOverlay.classList.remove("active");
  });

  // --- Controles dos Itens no Carrinho ---
  cartItemsContainer.addEventListener("click", (e) => {
    const target = e.target;
    const id = target.dataset.id || target.closest("[data-id]")?.dataset.id;
    if (!id) return;
    if (target.matches(".quantity-btn")) {
      changeQuantity(id, target.dataset.action === "increase" ? 1 : -1);
    } else if (target.closest(".remove-item-btn")) {
      removeFromCart(id);
    }
  });

  // --- Modal de Checkout ---
  checkoutBtn.addEventListener("click", () => {
    cartModalOverlay.classList.remove("active");
    renderAffiliateCheckout();
    checkoutModalOverlay.classList.add("active");
  });
  closeCheckoutBtn.addEventListener("click", () =>
    checkoutModalOverlay.classList.remove("active")
  );
  checkoutModalOverlay.addEventListener("click", (e) => {
    if (e.target === checkoutModalOverlay)
      checkoutModalOverlay.classList.remove("active");
  });

  // --- Menu Mobile ---
  document
    .getElementById("menuToggle")
    .addEventListener("click", () =>
      document.getElementById("navLinks").classList.toggle("active")
    );
  document.querySelectorAll("#navLinks a").forEach((link) => {
    link.addEventListener("click", () => {
      if (window.innerWidth <= 768)
        document.getElementById("navLinks").classList.remove("active");
    });
  });

  // ===================================================
  //  6. INICIALIZAÇÃO
  // ===================================================
  renderProducts();
  updateCart();
});
O;
