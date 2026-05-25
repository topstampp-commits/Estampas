const STORAGE_KEY = "atelier-flow-data-v1";
const money = new Intl.NumberFormat("pt-BR", { style: "currency", currency: "BRL" });

let storeData = loadStoreData();
let cart = [];
let searchTerm = "";
let selectedCategory = "Todas";

function loadStoreData() {
  const fallback = {
    store: {
      name: "Atelier Flow Personalizados",
      headline: "Personalizados sob medida para momentos especiais",
      description: "Escolha seus produtos e envie seu pedido pelo WhatsApp.",
      whatsapp: "5511999999999",
      accent: "#1e766f",
      socials: {
        instagram: "",
        facebook: "",
        tiktok: "",
        youtube: "",
        website: "",
      },
    },
    products: [],
  };

  try {
    const saved = JSON.parse(localStorage.getItem(STORAGE_KEY));
    return {
      store: saved?.store || fallback.store,
      products: Array.isArray(saved?.products) ? saved.products : [],
    };
  } catch {
    return fallback;
  }
}

function productImage(product, className = "product-image") {
  if (product.image) return `<img class="${className}" src="${product.image}" alt="${product.name}" />`;
  return `<div class="${className} placeholder">${product.name.slice(0, 2).toUpperCase()}</div>`;
}

function unitPrice(product, quantity = 1) {
  if (quantity >= Number(product.wholesaleQty || 0)) return Number(product.wholesalePrice || product.retailPrice || 0);
  return Number(product.retailPrice || 0);
}

function whatsappLink(message) {
  const phone = String(storeData.store.whatsapp || "").replace(/\D/g, "");
  return `https://wa.me/${phone}?text=${encodeURIComponent(message)}`;
}

function socialLinksMarkup(socials = {}) {
  const links = [
    ["Instagram", socials.instagram],
    ["Facebook", socials.facebook],
    ["TikTok", socials.tiktok],
    ["YouTube", socials.youtube],
    ["Site", socials.website],
  ].filter(([, url]) => Boolean(url));

  return links.length
    ? links.map(([label, url]) => `<a href="${url}" target="_blank" rel="noreferrer">${label}</a>`).join("")
    : `<small>Redes sociais em breve.</small>`;
}

function renderShell() {
  document.documentElement.style.setProperty("--accent", storeData.store.accent || "#1e766f");
  document.title = `${storeData.store.name} | Loja Virtual`;
  document.querySelector("#storeBrand").textContent = storeData.store.name;
  document.querySelector("#storeEyebrow").textContent = storeData.store.name;
  document.querySelector("#storeHeadline").textContent = storeData.store.headline;
  document.querySelector("#storeDescription").textContent = storeData.store.description;
  document.querySelector("#whatsappHero").href = whatsappLink(`Olá! Vim pela loja virtual ${storeData.store.name}.`);
  document.querySelector("#footerStoreName").textContent = storeData.store.name;
  document.querySelector("#footerDescription").textContent = storeData.store.description;
  document.querySelector("#footerWhatsapp").href = whatsappLink(`Olá! Vim pela loja virtual ${storeData.store.name}.`);
  document.querySelector("#footerSocials").innerHTML = socialLinksMarkup(storeData.store.socials);

  const categories = ["Todas", ...new Set(storeData.products.map((product) => product.category).filter(Boolean))];
  document.querySelector("#storeCategory").innerHTML = categories
    .map((category) => `<option value="${category}">${category}</option>`)
    .join("");
}

function filteredProducts() {
  return storeData.products.filter((product) => {
    const matchesSearch = [product.name, product.category, product.description].join(" ").toLowerCase().includes(searchTerm);
    const matchesCategory = selectedCategory === "Todas" || product.category === selectedCategory;
    return matchesSearch && matchesCategory;
  });
}

function renderProducts() {
  const products = filteredProducts();
  document.querySelector("#storeProducts").innerHTML = products.length
    ? products
        .map(
          (product) => `
            <article class="product-card">
              ${productImage(product)}
              <div class="product-body">
                <small>${product.category || "Personalizado"}</small>
                <strong>${product.name}</strong>
                <p>${product.description || "Produto personalizado sob orçamento."}</p>
                <div class="price-line">
                  <small>Varejo</small>
                  <span>${money.format(Number(product.retailPrice || 0))}</span>
                </div>
                <small>Atacado: ${money.format(Number(product.wholesalePrice || 0))} a partir de ${product.wholesaleQty || 1} peças</small>
                <div class="product-actions">
                  <button data-details="${product.id}" type="button">Detalhes</button>
                  <button data-add="${product.id}" type="button">Adicionar</button>
                </div>
              </div>
            </article>
          `,
        )
        .join("")
    : `<div class="product-card"><div class="product-body"><strong>Nenhum produto encontrado</strong><p>Altere a busca ou categoria.</p></div></div>`;
}

function addToCart(productId) {
  const product = storeData.products.find((item) => item.id === productId);
  if (!product) return;
  const existing = cart.find((item) => item.id === productId);
  if (existing) existing.quantity += 1;
  else cart.push({ id: productId, quantity: 1 });
  renderCart();
}

function renderCart() {
  const total = cart.reduce((sum, item) => {
    const product = storeData.products.find((entry) => entry.id === item.id);
    return sum + unitPrice(product, item.quantity) * item.quantity;
  }, 0);

  document.querySelector("#cartCount").textContent = `${cart.reduce((sum, item) => sum + item.quantity, 0)} itens`;
  document.querySelector("#cartTotal").textContent = money.format(total);
  document.querySelector("#cartItems").innerHTML = cart.length
    ? cart
        .map((item) => {
          const product = storeData.products.find((entry) => entry.id === item.id);
          return `
            <div class="cart-item">
              <div>
                <strong>${product.name}</strong>
                <small>${item.quantity} un · ${money.format(unitPrice(product, item.quantity))}/un</small>
              </div>
              <button data-remove="${item.id}" type="button">−</button>
            </div>
          `;
        })
        .join("")
    : `<div class="cart-item"><small>Seu carrinho está vazio.</small></div>`;

  const lines = cart.map((item) => {
    const product = storeData.products.find((entry) => entry.id === item.id);
    return `- ${product.name}: ${item.quantity} un (${money.format(unitPrice(product, item.quantity))}/un)`;
  });
  document.querySelector("#checkoutWhatsapp").href = whatsappLink(
    `Olá! Quero fazer um orçamento:\n${lines.join("\n")}\nTotal estimado: ${money.format(total)}`,
  );
}

function openProduct(productId) {
  const product = storeData.products.find((item) => item.id === productId);
  if (!product) return;
  const gallery = [product.image, ...(product.gallery || [])].filter(Boolean);
  document.querySelector("#productDialogContent").innerHTML = `
    <div class="sheet-grid">
      <div>
        ${productImage(product)}
        <div class="sheet-gallery">
          ${gallery.map((image) => `<img src="${image}" alt="${product.name}" />`).join("")}
        </div>
      </div>
      <div>
        <small>${product.category || "Personalizado"}</small>
        <h2>${product.name}</h2>
        <p>${product.description || "Produto personalizado sob orçamento."}</p>
        <h3>${money.format(Number(product.retailPrice || 0))}</h3>
        <p>Atacado: ${money.format(Number(product.wholesalePrice || 0))} a partir de ${product.wholesaleQty || 1} peças.</p>
        <div>
          ${(product.variations || [])
            .map(
              (variation) => `
                <div class="variation-row">
                  <span>${variation.name}</span>
                  <strong>${money.format(Number(variation.retailPrice || 0))}</strong>
                </div>
              `,
            )
            .join("")}
        </div>
        <button class="checkout" data-add="${product.id}" type="button">Adicionar ao carrinho</button>
      </div>
    </div>
  `;
  document.querySelector("#productDialog").showModal();
}

document.querySelector("#storeSearch").addEventListener("input", (event) => {
  searchTerm = event.target.value.trim().toLowerCase();
  renderProducts();
});

document.querySelector("#storeCategory").addEventListener("change", (event) => {
  selectedCategory = event.target.value;
  renderProducts();
});

document.body.addEventListener("click", (event) => {
  const addButton = event.target.closest("[data-add]");
  const detailButton = event.target.closest("[data-details]");
  const removeButton = event.target.closest("[data-remove]");
  if (addButton) addToCart(addButton.dataset.add);
  if (detailButton) openProduct(detailButton.dataset.details);
  if (removeButton) {
    cart = cart
      .map((item) => (item.id === removeButton.dataset.remove ? { ...item, quantity: item.quantity - 1 } : item))
      .filter((item) => item.quantity > 0);
    renderCart();
  }
});

document.querySelector("#clearCart").addEventListener("click", () => {
  cart = [];
  renderCart();
});

document.querySelector("#closeProductDialog").addEventListener("click", () => {
  document.querySelector("#productDialog").close();
});

renderShell();
renderProducts();
renderCart();
