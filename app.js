const STORAGE_KEY = "atelier-flow-data-v1";

const stages = ["Orcamento", "Arte", "Producao", "Embalagem", "Entregue"];
const stageLabels = {
  Orcamento: "Orçamento",
  Arte: "Arte aprovada",
  Producao: "Produção",
  Embalagem: "Embalagem",
  Entregue: "Entregue",
};

const sampleData = {
  store: {
    name: "Atelier Flow Personalizados",
    headline: "Personalizados sob medida para momentos especiais",
    description: "Escolha seus produtos, monte seu orçamento e fale direto pelo WhatsApp para finalizar o pedido.",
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
  customers: [
    { id: "c1", name: "Marina Alves", phone: "(11) 98888-1402", email: "marina@email.com" },
    { id: "c2", name: "Studio Bella Festa", phone: "(21) 97777-2201", email: "contato@bellafesta.com" },
    { id: "c3", name: "Rafael Souza", phone: "(31) 96666-8731", email: "rafael@email.com" },
  ],
  products: [
    {
      id: "p1",
      name: "Caneca personalizada",
      category: "Sublimação",
      basePrice: 39.9,
      retailPrice: 39.9,
      wholesalePrice: 31.9,
      wholesaleQty: 12,
      baseCost: 16,
      image: "",
      gallery: [],
      description: "Caneca de cerâmica personalizada com nome, tema, frase ou arte exclusiva.",
      variations: [
        { name: "Branca 325ml", retailPrice: 39.9, wholesalePrice: 31.9 },
        { name: "Alça e interior colorido", retailPrice: 49.9, wholesalePrice: 39.9 },
      ],
    },
    {
      id: "p2",
      name: "Topo de bolo",
      category: "Papelaria",
      basePrice: 65,
      retailPrice: 65,
      wholesalePrice: 52,
      wholesaleQty: 6,
      baseCost: 24,
      image: "",
      gallery: [],
      description: "Topo de bolo em camadas, com nome, idade, tema e acabamento personalizado.",
      variations: [
        { name: "Simples", retailPrice: 65, wholesalePrice: 52 },
        { name: "3D com shaker", retailPrice: 95, wholesalePrice: 78 },
      ],
    },
    {
      id: "p3",
      name: "Camiseta estampada",
      category: "Vestuário",
      basePrice: 59.9,
      retailPrice: 59.9,
      wholesalePrice: 47.9,
      wholesaleQty: 10,
      baseCost: 28,
      image: "",
      gallery: [],
      description: "Camiseta personalizada com estampa frontal, costas ou aplicação especial.",
      variations: [
        { name: "Infantil", retailPrice: 54.9, wholesalePrice: 43.9 },
        { name: "Adulto", retailPrice: 59.9, wholesalePrice: 47.9 },
        { name: "Plus size", retailPrice: 69.9, wholesalePrice: 55.9 },
      ],
    },
    {
      id: "p4",
      name: "Kit festa",
      category: "Festa",
      basePrice: 180,
      retailPrice: 180,
      wholesalePrice: 145,
      wholesaleQty: 3,
      baseCost: 82,
      image: "",
      gallery: [],
      description: "Kit com personalizados para festa, incluindo caixas, toppers e tags no tema escolhido.",
      variations: [
        { name: "Kit 30 peças", retailPrice: 180, wholesalePrice: 145 },
        { name: "Kit 60 peças", retailPrice: 320, wholesalePrice: 270 },
      ],
    },
  ],
  orders: [
    {
      id: "o1",
      customerId: "c1",
      productId: "p1",
      quantity: 12,
      price: 478.8,
      cost: 192,
      dueDate: "2026-05-21",
      status: "Producao",
      payment: "Parcial",
      notes: "Arte floral com nomes individuais.",
      serviceOrder: {
        number: "OS-2026-001",
        status: "Produção",
        priority: "Alta",
        owner: "Equipe de sublimação",
        art: "Arte floral com nomes individuais, fundo branco e detalhe dourado.",
        materials: "12 canecas brancas, papel sublimático, caixas individuais.",
        instructions: "Conferir nomes antes da prensa. Embalar cada caneca com etiqueta do cliente.",
        checklist: {
          artwork: true,
          material: true,
          production: false,
          quality: false,
          packed: false,
        },
      },
    },
    {
      id: "o2",
      customerId: "c2",
      productId: "p4",
      quantity: 2,
      price: 420,
      cost: 172,
      dueDate: "2026-05-24",
      status: "Arte",
      payment: "Pendente",
      notes: "Tema astronauta, paleta azul e prata.",
      serviceOrder: {
        number: "OS-2026-002",
        status: "Arte",
        priority: "Normal",
        owner: "Design",
        art: "Tema astronauta, paleta azul e prata, nome Miguel em destaque.",
        materials: "Papéis 180g e 240g, topper, tubetes e caixas milk.",
        instructions: "Enviar prévia para aprovação antes do corte.",
        checklist: {
          artwork: false,
          material: false,
          production: false,
          quality: false,
          packed: false,
        },
      },
    },
    {
      id: "o3",
      customerId: "c3",
      productId: "p3",
      quantity: 8,
      price: 479.2,
      cost: 224,
      dueDate: "2026-05-19",
      status: "Embalagem",
      payment: "Pago",
      notes: "Retirada no balcão pela manhã.",
      serviceOrder: {
        number: "OS-2026-003",
        status: "Conferência",
        priority: "Urgente",
        owner: "Acabamento",
        art: "Logo frontal pequeno e frase nas costas.",
        materials: "8 camisetas, filme de recorte preto, embalagem transparente.",
        instructions: "Conferir tamanhos e alinhar estampa a 8 cm da gola.",
        checklist: {
          artwork: true,
          material: true,
          production: true,
          quality: true,
          packed: false,
        },
      },
    },
  ],
};

let state = loadData();
let currentView = "dashboard";
let searchTerm = "";
let quickMode = null;
let onlyCritical = false;

const money = new Intl.NumberFormat("pt-BR", { style: "currency", currency: "BRL" });
const dateFormatter = new Intl.DateTimeFormat("pt-BR", { timeZone: "UTC" });

const $ = (selector) => document.querySelector(selector);
const stageColors = ["#1e766f", "#2f5fa8", "#b8542f", "#8a6f23", "#2f7d4f"];
const flashMessages = [
  "Conectando ao banco de pedidos...",
  "Calculando prazos críticos...",
  "Lendo fluxo de produção...",
  "Projetando financeiro e margem...",
  "Montando insights inteligentes...",
];

function loadData() {
  const saved = localStorage.getItem(STORAGE_KEY);
  if (!saved) return normalizeData(structuredClone(sampleData));

  try {
    return normalizeData(JSON.parse(saved));
  } catch {
    return normalizeData(structuredClone(sampleData));
  }
}

function normalizeData(data) {
  const safeData = {
    store: normalizeStore(data.store),
    customers: Array.isArray(data.customers) ? data.customers : [],
    products: Array.isArray(data.products) ? data.products : [],
    orders: Array.isArray(data.orders) ? data.orders : [],
  };

  safeData.products = safeData.products.map((product) => normalizeProduct(product));
  safeData.orders = safeData.orders.map((order, index) => ({
    ...order,
    serviceOrder: normalizeServiceOrder(order, index),
  }));

  return safeData;
}

function normalizeStore(store = {}) {
  return {
    name: store.name || "Atelier Flow Personalizados",
    headline: store.headline || "Personalizados sob medida para momentos especiais",
    description:
      store.description ||
      "Escolha seus produtos, monte seu orçamento e fale direto pelo WhatsApp para finalizar o pedido.",
    whatsapp: store.whatsapp || "5511999999999",
    accent: store.accent || "#1e766f",
    socials: {
      instagram: store.socials?.instagram || store.instagram || "",
      facebook: store.socials?.facebook || store.facebook || "",
      tiktok: store.socials?.tiktok || store.tiktok || "",
      youtube: store.socials?.youtube || store.youtube || "",
      website: store.socials?.website || store.website || "",
    },
  };
}

function normalizeProduct(product) {
  const retailPrice = Number(product.retailPrice ?? product.basePrice ?? 0);
  const wholesalePrice = Number(product.wholesalePrice ?? product.basePrice ?? retailPrice);
  const gallery = Array.isArray(product.gallery)
    ? product.gallery
    : String(product.gallery || "")
        .split(/\n|,/)
        .map((item) => item.trim())
        .filter(Boolean);

  return {
    ...product,
    basePrice: retailPrice,
    retailPrice,
    wholesalePrice,
    wholesaleQty: Number(product.wholesaleQty ?? 10),
    baseCost: Number(product.baseCost ?? 0),
    image: product.image || "",
    gallery,
    description: product.description || "",
    variations: Array.isArray(product.variations) ? product.variations : [],
  };
}

function normalizeServiceOrder(order, index = 0) {
  const existing = order.serviceOrder || {};
  return {
    number: existing.number || `OS-${String(index + 1).padStart(3, "0")}`,
    status: existing.status || statusToServiceStatus(order.status),
    priority: existing.priority || (daysUntil(order.dueDate) <= 3 ? "Alta" : "Normal"),
    owner: existing.owner || "Produção",
    art: existing.art || order.notes || "",
    materials: existing.materials || "",
    instructions: existing.instructions || "",
    checklist: {
      artwork: Boolean(existing.checklist?.artwork),
      material: Boolean(existing.checklist?.material),
      production: Boolean(existing.checklist?.production),
      quality: Boolean(existing.checklist?.quality),
      packed: Boolean(existing.checklist?.packed),
    },
  };
}

function statusToServiceStatus(status) {
  return {
    Orcamento: "Planejamento",
    Arte: "Arte",
    Producao: "Produção",
    Embalagem: "Conferência",
    Entregue: "Finalizada",
  }[status] || "Planejamento";
}

function saveData() {
  localStorage.setItem(STORAGE_KEY, JSON.stringify(state));
}

function uid(prefix) {
  return `${prefix}${Date.now().toString(36)}${Math.random().toString(36).slice(2, 6)}`;
}

function getCustomer(id) {
  return state.customers.find((customer) => customer.id === id);
}

function getProduct(id) {
  return state.products.find((product) => product.id === id);
}

function filteredOrders() {
  const term = searchTerm.trim().toLowerCase();
  const baseOrders = onlyCritical
    ? state.orders.filter((order) => order.status !== "Entregue" && daysUntil(order.dueDate) <= 3)
    : state.orders;
  if (!term) return baseOrders;

  return baseOrders.filter((order) => {
    const customer = getCustomer(order.customerId)?.name ?? "";
    const product = getProduct(order.productId)?.name ?? "";
    const serviceOrder = order.serviceOrder || {};
    return [
      order.id,
      serviceOrder.number,
      serviceOrder.status,
      serviceOrder.priority,
      serviceOrder.owner,
      serviceOrder.art,
      serviceOrder.materials,
      customer,
      product,
      order.status,
      order.payment,
      order.notes,
    ]
      .join(" ")
      .toLowerCase()
      .includes(term);
  });
}

function setView(view) {
  currentView = view;
  document.querySelectorAll(".view").forEach((element) => {
    element.classList.toggle("active-view", element.id === view);
  });
  document.querySelectorAll(".nav-item").forEach((button) => {
    button.classList.toggle("active", button.dataset.view === view);
  });
  $("#pageTitle").textContent = {
    dashboard: "Dashboard",
    orders: "Pedidos",
    production: "Produção",
    customers: "Clientes",
    catalog: "Catálogo",
    store: "Loja Virtual",
    finance: "Financeiro",
  }[view];
  render();
}

function daysUntil(dateString) {
  const today = new Date();
  today.setHours(0, 0, 0, 0);
  const due = new Date(`${dateString}T00:00:00`);
  return Math.ceil((due - today) / 86400000);
}

function dueBadge(order) {
  const days = daysUntil(order.dueDate);
  if (order.status === "Entregue") return `<span class="badge">Concluído</span>`;
  if (days < 0) return `<span class="badge danger">Atrasado</span>`;
  if (days <= 3) return `<span class="badge warn">${days === 0 ? "Hoje" : `${days} dias`}</span>`;
  return `<span class="badge">${dateFormatter.format(new Date(`${order.dueDate}T00:00:00`))}</span>`;
}

function serviceChecklistProgress(order) {
  const checklist = order.serviceOrder?.checklist || {};
  const items = ["artwork", "material", "production", "quality", "packed"];
  const completed = items.filter((item) => checklist[item]).length;
  return {
    completed,
    total: items.length,
    percent: Math.round((completed / items.length) * 100),
  };
}

function servicePriorityBadge(priority) {
  const tone = priority === "Urgente" ? "danger" : priority === "Alta" ? "warn" : "";
  return `<span class="badge ${tone}">${priority || "Normal"}</span>`;
}

function getProductUnitPrice(product, quantity = 1) {
  if (!product) return 0;
  const qty = Number(quantity || 1);
  if (qty >= Number(product.wholesaleQty || 0)) return Number(product.wholesalePrice || product.retailPrice || product.basePrice || 0);
  return Number(product.retailPrice || product.basePrice || 0);
}

function productImageMarkup(product, className = "product-image") {
  if (product.image) {
    return `<img class="${className}" src="${product.image}" alt="${product.name}" />`;
  }

  return `
    <div class="${className} product-image-placeholder">
      <span>${product.name.slice(0, 2).toUpperCase()}</span>
    </div>
  `;
}

function parseGallery(value) {
  return String(value || "")
    .split(/\n|,/)
    .map((item) => item.trim())
    .filter(Boolean);
}

function readFileAsDataUrl(file) {
  return new Promise((resolve, reject) => {
    const reader = new FileReader();
    reader.onload = () => resolve(reader.result);
    reader.onerror = () => reject(reader.error);
    reader.readAsDataURL(file);
  });
}

async function readFilesAsDataUrls(files) {
  return Promise.all([...files].filter((file) => file.type.startsWith("image/")).map(readFileAsDataUrl));
}

function setProductImagePreview(image) {
  const preview = $("#quickImagePreview");
  if (!preview) return;
  preview.innerHTML = image
    ? `<img src="${image}" alt="Prévia da imagem principal" />`
    : `<span>Nenhuma imagem principal carregada</span>`;
}

function setProductGalleryPreview(images) {
  const preview = $("#quickGalleryPreview");
  if (!preview) return;
  preview.innerHTML = images.length
    ? images.map((image) => `<img src="${image}" alt="Prévia da galeria" />`).join("")
    : `<span>Nenhuma imagem na galeria</span>`;
}

function variationsToText(variations) {
  return (variations || [])
    .map((variation) => `${variation.name} | ${variation.retailPrice} | ${variation.wholesalePrice}`)
    .join("\n");
}

function parseVariations(value) {
  return String(value || "")
    .split("\n")
    .map((line) => line.trim())
    .filter(Boolean)
    .map((line) => {
      const [name, retailPrice, wholesalePrice] = line.split("|").map((part) => part.trim());
      return {
        name: name || "Variação",
        retailPrice: Number(String(retailPrice || "0").replace(",", ".")),
        wholesalePrice: Number(String(wholesalePrice || retailPrice || "0").replace(",", ".")),
      };
    });
}

function renderDashboard() {
  const orders = state.orders;
  const activeOrders = orders.filter((order) => order.status !== "Entregue");
  const revenue = orders.reduce((sum, order) => sum + Number(order.price), 0);
  const costs = orders.reduce((sum, order) => sum + Number(order.cost), 0);
  const dueSoon = activeOrders.filter((order) => daysUntil(order.dueDate) <= 3).length;
  const pendingPayment = orders.filter((order) => order.payment !== "Pago").reduce((sum, order) => sum + Number(order.price), 0);
  const margin = revenue > 0 ? Math.round(((revenue - costs) / revenue) * 100) : 0;

  $("#metricRevenue").textContent = money.format(revenue);
  $("#metricActiveOrders").textContent = activeOrders.length;
  $("#metricProfit").textContent = money.format(revenue - costs);
  $("#metricDueSoon").textContent = dueSoon;
  $("#smartSummary").textContent =
    activeOrders.length > 0
      ? `Você tem ${activeOrders.length} pedidos ativos, margem estimada de ${margin}% e ${money.format(pendingPayment)} ainda a receber.`
      : "Operação limpa no momento. Cadastre novos pedidos para acompanhar produção, entregas e caixa.";

  renderSmartInsights({ activeOrders, dueSoon, pendingPayment, margin });

  const deliveries = [...activeOrders].sort((a, b) => a.dueDate.localeCompare(b.dueDate)).slice(0, 6);
  $("#deliveryCount").textContent = `${deliveries.length} pedidos`;
  $("#deliveryList").innerHTML = deliveries.length
    ? deliveries
        .map((order) => {
          const customer = getCustomer(order.customerId);
          const product = getProduct(order.productId);
          return `
            <article class="list-item">
              <div>
                <strong>${customer?.name ?? "Cliente removido"}</strong>
                <small>${product?.name ?? "Produto removido"} · ${order.quantity} un · ${stageLabels[order.status]}</small>
              </div>
              ${dueBadge(order)}
            </article>
          `;
        })
        .join("")
    : `<div class="empty">Nenhuma entrega ativa.</div>`;

  const max = Math.max(1, ...stages.map((stage) => orders.filter((order) => order.status === stage).length));
  $("#stageBars").innerHTML = stages
    .map((stage) => {
      const total = orders.filter((order) => order.status === stage).length;
      return `
        <div class="stage-row">
          <div class="stage-label"><span>${stageLabels[stage]}</span><span>${total}</span></div>
          <div class="bar"><span style="width: ${(total / max) * 100}%"></span></div>
        </div>
      `;
    })
    .join("");

  renderDonutChart(orders);
}

function renderSmartInsights({ activeOrders, dueSoon, pendingPayment, margin }) {
  const productionOrders = activeOrders.filter((order) => ["Arte", "Producao", "Embalagem"].includes(order.status)).length;
  const insights = [
    {
      title: dueSoon > 0 ? "Prioridade de entrega" : "Prazos sob controle",
      text:
        dueSoon > 0
          ? `${dueSoon} pedido(s) precisam de atenção nos próximos 3 dias.`
          : "Nenhuma entrega crítica detectada para os próximos dias.",
      tone: dueSoon > 0 ? "warn" : "ok",
    },
    {
      title: "Fluxo de produção",
      text:
        productionOrders > 0
          ? `${productionOrders} pedido(s) estão entre arte, produção e embalagem.`
          : "Não há gargalo produtivo ativo neste momento.",
      tone: productionOrders > 2 ? "warn" : "ok",
    },
    {
      title: "Saúde financeira",
      text: `${money.format(pendingPayment)} em pagamentos pendentes. Margem estimada em ${margin}%.`,
      tone: pendingPayment > 0 ? "warn" : "ok",
    },
  ];

  $("#smartInsights").innerHTML = insights
    .map(
      (insight) => `
        <div class="insight-item ${insight.tone}">
          <span class="insight-dot"></span>
          <div>
            <strong>${insight.title}</strong>
            <small>${insight.text}</small>
          </div>
        </div>
      `,
    )
    .join("");
}

function renderDonutChart(orders) {
  const total = Math.max(orders.length, 1);
  let cursor = 0;
  const segments = stages.map((stage, index) => {
    const count = orders.filter((order) => order.status === stage).length;
    const start = cursor;
    const end = cursor + (count / total) * 360;
    cursor = end;
    return `${stageColors[index]} ${start}deg ${end}deg`;
  });

  $("#donutTotal").textContent = orders.length;
  $("#donutChart").style.background = `conic-gradient(${segments.join(", ")})`;
  $("#donutLegend").innerHTML = stages
    .map((stage, index) => {
      const count = orders.filter((order) => order.status === stage).length;
      return `
        <div class="legend-item">
          <span class="legend-color" style="background:${stageColors[index]}"></span>
          <span>${stageLabels[stage]}: ${count}</span>
        </div>
      `;
    })
    .join("");
}

function renderOrders() {
  const orders = filteredOrders();
  renderServiceOrders(orders);
  $("#ordersTable").innerHTML = orders.length
    ? `
      <table>
        <thead>
          <tr>
            <th>OS</th>
            <th>Cliente</th>
            <th>Produto</th>
            <th>Status</th>
            <th>Entrega</th>
            <th>Pagamento</th>
            <th>Total</th>
            <th>Ações</th>
          </tr>
        </thead>
        <tbody>
          ${orders
            .map((order) => {
              const customer = getCustomer(order.customerId);
              const product = getProduct(order.productId);
              const progress = serviceChecklistProgress(order);
              return `
                <tr>
                  <td><strong>${order.serviceOrder.number}</strong><br /><small>${order.serviceOrder.status} · ${progress.percent}%</small></td>
                  <td><strong>${customer?.name ?? "Cliente removido"}</strong><br /><small>${order.notes || "Sem observações"}</small></td>
                  <td>${product?.name ?? "Produto removido"}<br /><small>${order.quantity} unidades</small></td>
                  <td><span class="badge">${stageLabels[order.status]}</span></td>
                  <td>${dueBadge(order)}</td>
                  <td>${order.payment}</td>
                  <td>${money.format(Number(order.price))}</td>
                  <td>
                    <span class="row-actions">
                      <button class="small-button" data-view-service-order="${order.id}" type="button">OS</button>
                      <button class="small-button" data-edit-order="${order.id}" type="button">Editar</button>
                      <button class="small-button" data-delete-order="${order.id}" type="button">Excluir</button>
                    </span>
                  </td>
                </tr>
              `;
            })
            .join("")}
        </tbody>
      </table>
    `
    : `<div class="empty">Nenhum pedido encontrado.</div>`;
}

function renderServiceOrders(orders) {
  const openOrders = state.orders.filter((order) => order.serviceOrder?.status !== "Finalizada");
  const highPriority = state.orders.filter((order) => ["Alta", "Urgente"].includes(order.serviceOrder?.priority));
  const average =
    state.orders.length > 0
      ? Math.round(state.orders.reduce((sum, order) => sum + serviceChecklistProgress(order).percent, 0) / state.orders.length)
      : 0;

  $("#serviceOpenCount").textContent = openOrders.length;
  $("#serviceHighPriorityCount").textContent = highPriority.length;
  $("#serviceChecklistAverage").textContent = `${average}%`;

  $("#serviceOrdersBoard").innerHTML = orders.length
    ? orders
        .map((order) => {
          const customer = getCustomer(order.customerId);
          const product = getProduct(order.productId);
          const progress = serviceChecklistProgress(order);
          return `
            <article class="service-card">
              <div class="service-card-header">
                <div>
                  <strong>${order.serviceOrder.number}</strong>
                  <small>${customer?.name ?? "Cliente removido"} · ${product?.name ?? "Produto removido"}</small>
                </div>
                ${servicePriorityBadge(order.serviceOrder.priority)}
              </div>
              <div class="service-card-body">
                <span>Status: <strong>${order.serviceOrder.status}</strong></span>
                <span>Responsável: <strong>${order.serviceOrder.owner}</strong></span>
              </div>
              <div class="service-progress" aria-label="Checklist ${progress.percent}% completo">
                <span style="width: ${progress.percent}%"></span>
              </div>
              <footer>
                <small>${progress.completed}/${progress.total} itens concluídos</small>
                <button class="small-button" data-view-service-order="${order.id}" type="button">Abrir OS</button>
              </footer>
            </article>
          `;
        })
        .join("")
    : `<div class="empty">Nenhuma ordem de serviço encontrada.</div>`;
}

function renderProduction() {
  const orders = filteredOrders();
  $("#kanban").innerHTML = stages
    .map((stage) => {
      const stageOrders = orders.filter((order) => order.status === stage);
      return `
        <section class="kanban-column">
          <h3>${stageLabels[stage]} <span class="badge">${stageOrders.length}</span></h3>
          <div class="kanban-list">
            ${
              stageOrders.length
                ? stageOrders
                    .map((order) => {
                      const customer = getCustomer(order.customerId);
                      const product = getProduct(order.productId);
                      return `
                        <article class="kanban-card">
                          <strong>${product?.name ?? "Produto removido"}</strong>
                          <small>${customer?.name ?? "Cliente removido"} · ${order.quantity} un</small>
                          <footer>
                            ${dueBadge(order)}
                            <button class="small-button" data-advance-order="${order.id}" type="button">
                              ${stage === "Entregue" ? "Reabrir" : "Avançar"}
                            </button>
                          </footer>
                        </article>
                      `;
                    })
                    .join("")
                : `<div class="empty">Sem itens.</div>`
            }
          </div>
        </section>
      `;
    })
    .join("");
}

function renderCustomers() {
  $("#customerGrid").innerHTML = state.customers
    .map((customer) => {
      const orders = state.orders.filter((order) => order.customerId === customer.id);
      const spent = orders.reduce((sum, order) => sum + Number(order.price), 0);
      return `
        <article class="item-card">
          <div>
            <strong>${customer.name}</strong>
            <small>${customer.phone}</small>
          </div>
          <small>${customer.email || "Sem e-mail"}</small>
          <div class="meta">
            <span class="badge">${orders.length} pedidos</span>
            <strong>${money.format(spent)}</strong>
          </div>
        </article>
      `;
    })
    .join("");
}

function renderCatalog() {
  const products = state.products;
  const retailAverage = products.length
    ? products.reduce((sum, product) => sum + Number(product.retailPrice), 0) / products.length
    : 0;
  const wholesaleSaving = products.length
    ? Math.round(
        products.reduce((sum, product) => {
          const retail = Number(product.retailPrice || 0);
          if (!retail) return sum;
          return sum + ((retail - Number(product.wholesalePrice || retail)) / retail) * 100;
        }, 0) / products.length,
      )
    : 0;

  $("#catalogProductCount").textContent = products.length;
  $("#catalogRetailAverage").textContent = money.format(retailAverage);
  $("#catalogWholesaleSaving").textContent = `${Math.max(0, wholesaleSaving)}%`;

  $("#catalogGrid").innerHTML = state.products
    .map((product) => {
      const margin = product.retailPrice - product.baseCost;
      const galleryPreview = [product.image, ...product.gallery].filter(Boolean).slice(0, 4);
      return `
        <article class="item-card product-card">
          ${productImageMarkup(product)}
          <div class="product-content">
            <div>
              <strong>${product.name}</strong>
              <small>${product.category}</small>
            </div>
            <p>${product.description || "Produto sem descrição cadastrada."}</p>
            <div class="product-gallery">
              ${
                galleryPreview.length
                  ? galleryPreview.map((image) => `<img src="${image}" alt="Imagem de ${product.name}" />`).join("")
                  : `<span>Galeria vazia</span>`
              }
            </div>
            <div class="price-grid">
              <div>
                <span>Varejo</span>
                <strong>${money.format(Number(product.retailPrice))}</strong>
              </div>
              <div>
                <span>Atacado</span>
                <strong>${money.format(Number(product.wholesalePrice))}</strong>
              </div>
              <div>
                <span>Mínimo atacado</span>
                <strong>${product.wholesaleQty} peças</strong>
              </div>
              <div>
                <span>Custo</span>
                <strong>${money.format(Number(product.baseCost))}</strong>
              </div>
            </div>
            <div class="variation-list">
              ${
                product.variations.length
                  ? product.variations
                      .map(
                        (variation) => `
                          <span>
                            ${variation.name}
                            <strong>${money.format(Number(variation.retailPrice))} / ${money.format(Number(variation.wholesalePrice))}</strong>
                          </span>
                        `,
                      )
                      .join("")
                  : `<span>Sem variações cadastradas</span>`
              }
            </div>
            <div class="product-actions">
              <span class="badge">Margem varejo ${money.format(margin)}</span>
              <span>
                <button class="small-button" data-edit-product="${product.id}" type="button">Editar</button>
                <button class="small-button" data-delete-product="${product.id}" type="button">Excluir</button>
              </span>
            </div>
          </div>
        </article>
      `;
    })
    .join("");
}

function renderStoreAdmin() {
  $("#storeName").value = state.store.name;
  $("#storeHeadline").value = state.store.headline;
  $("#storeWhatsapp").value = state.store.whatsapp;
  $("#storeInstagram").value = state.store.socials.instagram;
  $("#storeFacebook").value = state.store.socials.facebook;
  $("#storeTiktok").value = state.store.socials.tiktok;
  $("#storeYoutube").value = state.store.socials.youtube;
  $("#storeWebsite").value = state.store.socials.website;
  $("#storeAccent").value = state.store.accent;
  $("#storeDescription").value = state.store.description;
  $("#storePreviewCount").textContent = `${state.products.length} produtos`;
  $("#storePreview").innerHTML = `
    <div class="store-public-hero" style="--store-accent:${state.store.accent}">
      <p>${state.store.name}</p>
      <h3>${state.store.headline}</h3>
      <span>${state.store.description}</span>
      <div class="store-public-socials">
        ${storeSocialLinks(state.store.socials)}
      </div>
    </div>
    <div class="store-public-grid">
      ${
        state.products.length
          ? state.products
              .slice(0, 6)
              .map(
                (product) => `
                  <article class="store-public-card">
                    ${productImageMarkup(product, "store-public-image")}
                    <div>
                      <strong>${product.name}</strong>
                      <small>${product.category}</small>
                      <p>${product.description || "Produto personalizado sob orçamento."}</p>
                      <span>${money.format(Number(product.retailPrice))}</span>
                    </div>
                  </article>
                `,
              )
              .join("")
          : `<div class="empty">Cadastre produtos no catálogo para montar a loja.</div>`
      }
    </div>
  `;
}

function saveStoreSettings() {
  state.store = normalizeStore({
    name: $("#storeName").value.trim(),
    headline: $("#storeHeadline").value.trim(),
    whatsapp: $("#storeWhatsapp").value.trim(),
    accent: $("#storeAccent").value,
    description: $("#storeDescription").value.trim(),
    socials: {
      instagram: $("#storeInstagram").value.trim(),
      facebook: $("#storeFacebook").value.trim(),
      tiktok: $("#storeTiktok").value.trim(),
      youtube: $("#storeYoutube").value.trim(),
      website: $("#storeWebsite").value.trim(),
    },
  });
  saveData();
  renderStoreAdmin();
  toast("Loja virtual salva.");
}

function storeSocialLinks(socials = {}) {
  const links = [
    ["Instagram", socials.instagram],
    ["Facebook", socials.facebook],
    ["TikTok", socials.tiktok],
    ["YouTube", socials.youtube],
    ["Site", socials.website],
  ].filter(([, url]) => Boolean(url));

  return links.length
    ? links.map(([label, url]) => `<a href="${url}" target="_blank" rel="noreferrer">${label}</a>`).join("")
    : `<small>Cadastre links de redes sociais para aparecerem no rodapé da loja.</small>`;
}

function exportStoreData() {
  const data = {
    store: state.store,
    products: state.products,
    exportedAt: new Date().toISOString(),
  };
  const blob = new Blob([JSON.stringify(data, null, 2)], { type: "application/json" });
  const url = URL.createObjectURL(blob);
  const link = document.createElement("a");
  link.href = url;
  link.download = "loja-data.json";
  link.click();
  URL.revokeObjectURL(url);
  toast("Base da loja exportada.");
}

function renderFinance() {
  const orders = state.orders;
  const paid = orders.filter((order) => order.payment === "Pago").reduce((sum, order) => sum + Number(order.price), 0);
  const pending = orders.filter((order) => order.payment !== "Pago").reduce((sum, order) => sum + Number(order.price), 0);
  const costs = orders.reduce((sum, order) => sum + Number(order.cost), 0);
  const profit = orders.reduce((sum, order) => sum + Number(order.price) - Number(order.cost), 0);

  $("#financeSummary").innerHTML = [
    ["Recebido", paid],
    ["A receber", pending],
    ["Custos", costs],
    ["Margem", profit],
  ]
    .map(
      ([label, value]) => `
        <article class="metric">
          <span>${label}</span>
          <strong>${money.format(value)}</strong>
          <small>${label === "Margem" ? "estimativa operacional" : "baseado nos pedidos"}</small>
        </article>
      `,
    )
    .join("");

  $("#financeTable").innerHTML = orders.length
    ? `
      <table>
        <thead>
          <tr>
            <th>Pedido</th>
            <th>Status</th>
            <th>Pagamento</th>
            <th>Custo</th>
            <th>Lucro</th>
            <th>Total</th>
          </tr>
        </thead>
        <tbody>
          ${orders
            .map((order) => {
              const customer = getCustomer(order.customerId);
              const product = getProduct(order.productId);
              return `
                <tr>
                  <td><strong>${customer?.name ?? "Cliente removido"}</strong><br /><small>${product?.name ?? "Produto removido"}</small></td>
                  <td>${stageLabels[order.status]}</td>
                  <td>${order.payment}</td>
                  <td>${money.format(Number(order.cost))}</td>
                  <td>${money.format(Number(order.price) - Number(order.cost))}</td>
                  <td>${money.format(Number(order.price))}</td>
                </tr>
              `;
            })
            .join("")}
        </tbody>
      </table>
    `
    : `<div class="empty">Nenhum lançamento financeiro.</div>`;
}

function renderSelects() {
  $("#orderCustomer").innerHTML = state.customers
    .map((customer) => `<option value="${customer.id}">${customer.name}</option>`)
    .join("");
  $("#orderProduct").innerHTML = state.products
    .map((product) => `<option value="${product.id}">${product.name}</option>`)
    .join("");
  $("#orderStatus").innerHTML = stages
    .map((stage) => `<option value="${stage}">${stageLabels[stage]}</option>`)
    .join("");
}

function render() {
  renderSelects();
  renderDashboard();
  if (currentView === "orders") renderOrders();
  if (currentView === "production") renderProduction();
  if (currentView === "customers") renderCustomers();
  if (currentView === "catalog") renderCatalog();
  if (currentView === "store") renderStoreAdmin();
  if (currentView === "finance") renderFinance();
}

function nextServiceOrderNumber() {
  const year = new Date().getFullYear();
  const numbers = state.orders
    .map((order) => order.serviceOrder?.number || "")
    .map((number) => Number(number.match(/(\d+)$/)?.[1] || 0));
  const next = Math.max(0, ...numbers) + 1;
  return `OS-${year}-${String(next).padStart(3, "0")}`;
}

function openOrderModal(orderId = null) {
  const order = state.orders.find((item) => item.id === orderId);
  const serviceOrder = order?.serviceOrder || {};
  const checklist = serviceOrder.checklist || {};
  $("#orderModalTitle").textContent = order ? "Editar pedido" : "Novo pedido";
  $("#orderId").value = order?.id ?? "";
  $("#serviceOrderNumber").value = serviceOrder.number ?? nextServiceOrderNumber();
  $("#serviceOrderStatus").value = serviceOrder.status ?? "Planejamento";
  $("#orderCustomer").value = order?.customerId ?? state.customers[0]?.id ?? "";
  $("#orderProduct").value = order?.productId ?? state.products[0]?.id ?? "";
  $("#orderQuantity").value = order?.quantity ?? 1;
  $("#orderPrice").value =
    order?.price ?? (state.products[0] ? getProductUnitPrice(state.products[0], Number($("#orderQuantity").value || 1)) : 0);
  $("#orderCost").value = order?.cost ?? state.products[0]?.baseCost ?? 0;
  $("#orderDueDate").value = order?.dueDate ?? new Date().toISOString().slice(0, 10);
  $("#orderStatus").value = order?.status ?? "Orcamento";
  $("#orderPayment").value = order?.payment ?? "Pendente";
  $("#servicePriority").value = serviceOrder.priority ?? "Normal";
  $("#serviceOwner").value = serviceOrder.owner ?? "Produção";
  $("#serviceArt").value = serviceOrder.art ?? "";
  $("#serviceMaterials").value = serviceOrder.materials ?? "";
  $("#serviceInstructions").value = serviceOrder.instructions ?? "";
  $("#checkArtwork").checked = Boolean(checklist.artwork);
  $("#checkMaterial").checked = Boolean(checklist.material);
  $("#checkProduction").checked = Boolean(checklist.production);
  $("#checkQuality").checked = Boolean(checklist.quality);
  $("#checkPacked").checked = Boolean(checklist.packed);
  $("#orderNotes").value = order?.notes ?? "";
  $("#orderModal").showModal();
}

function saveOrder() {
  const id = $("#orderId").value || uid("o");
  const payload = {
    id,
    customerId: $("#orderCustomer").value,
    productId: $("#orderProduct").value,
    quantity: Number($("#orderQuantity").value),
    price: Number($("#orderPrice").value),
    cost: Number($("#orderCost").value),
    dueDate: $("#orderDueDate").value,
    status: $("#orderStatus").value,
    payment: $("#orderPayment").value,
    notes: $("#orderNotes").value.trim(),
    serviceOrder: {
      number: $("#serviceOrderNumber").value.trim(),
      status: $("#serviceOrderStatus").value,
      priority: $("#servicePriority").value,
      owner: $("#serviceOwner").value.trim(),
      art: $("#serviceArt").value.trim(),
      materials: $("#serviceMaterials").value.trim(),
      instructions: $("#serviceInstructions").value.trim(),
      checklist: {
        artwork: $("#checkArtwork").checked,
        material: $("#checkMaterial").checked,
        production: $("#checkProduction").checked,
        quality: $("#checkQuality").checked,
        packed: $("#checkPacked").checked,
      },
    },
  };

  const existingIndex = state.orders.findIndex((order) => order.id === id);
  if (existingIndex >= 0) state.orders[existingIndex] = payload;
  else state.orders.unshift(payload);

  saveData();
  render();
  toast("Pedido salvo.");
}

function deleteOrder(id) {
  state.orders = state.orders.filter((order) => order.id !== id);
  saveData();
  render();
  toast("Pedido excluído.");
}

function deleteProduct(id) {
  const inUse = state.orders.some((order) => order.productId === id);
  if (inUse) {
    toast("Produto vinculado a pedidos não pode ser excluído.");
    return;
  }

  state.products = state.products.filter((product) => product.id !== id);
  saveData();
  render();
  toast("Produto excluído.");
}

function advanceOrder(id) {
  const order = state.orders.find((item) => item.id === id);
  if (!order) return;
  const index = stages.indexOf(order.status);
  order.status = index === stages.length - 1 ? stages[0] : stages[index + 1];
  order.serviceOrder.status = statusToServiceStatus(order.status);
  saveData();
  render();
}

function openServiceOrderSheet(id) {
  const order = state.orders.find((item) => item.id === id);
  if (!order) return;

  const customer = getCustomer(order.customerId);
  const product = getProduct(order.productId);
  const progress = serviceChecklistProgress(order);
  const checklist = order.serviceOrder.checklist;
  $("#serviceSheetTitle").textContent = order.serviceOrder.number;
  $("#serviceOrderModal").dataset.orderId = id;
  $("#serviceOrderSheetContent").innerHTML = `
    <div class="service-sheet-grid">
      <section>
        <span>Cliente</span>
        <strong>${customer?.name ?? "Cliente removido"}</strong>
        <small>${customer?.phone ?? ""} ${customer?.email ? `· ${customer.email}` : ""}</small>
      </section>
      <section>
        <span>Produto</span>
        <strong>${product?.name ?? "Produto removido"}</strong>
        <small>${order.quantity} unidades · entrega ${dateFormatter.format(new Date(`${order.dueDate}T00:00:00`))}</small>
      </section>
      <section>
        <span>Status da OS</span>
        <strong>${order.serviceOrder.status}</strong>
        <small>Pedido: ${stageLabels[order.status]}</small>
      </section>
      <section>
        <span>Prioridade</span>
        <strong>${order.serviceOrder.priority}</strong>
        <small>Responsável: ${order.serviceOrder.owner}</small>
      </section>
    </div>
    <div class="service-sheet-block">
      <span>Descrição da arte</span>
      <p>${order.serviceOrder.art || "Sem descrição cadastrada."}</p>
    </div>
    <div class="service-sheet-block">
      <span>Materiais e insumos</span>
      <p>${order.serviceOrder.materials || "Sem materiais cadastrados."}</p>
    </div>
    <div class="service-sheet-block">
      <span>Instruções de produção</span>
      <p>${order.serviceOrder.instructions || "Sem instruções cadastradas."}</p>
    </div>
    <div class="service-sheet-block">
      <span>Checklist técnico · ${progress.percent}%</span>
      <div class="service-checklist-view">
        ${renderChecklistItem("Arte conferida", checklist.artwork)}
        ${renderChecklistItem("Material separado", checklist.material)}
        ${renderChecklistItem("Produção executada", checklist.production)}
        ${renderChecklistItem("Qualidade conferida", checklist.quality)}
        ${renderChecklistItem("Embalado", checklist.packed)}
      </div>
    </div>
    <div class="service-signature">
      <span>Assinatura produção</span>
      <span>Assinatura conferência</span>
      <span>Assinatura entrega</span>
    </div>
  `;
  $("#serviceOrderModal").showModal();
}

function renderChecklistItem(label, checked) {
  return `<span class="${checked ? "done" : ""}">${checked ? "✓" : "○"} ${label}</span>`;
}

function printServiceOrderSheet() {
  const content = $("#serviceOrderSheetContent").innerHTML;
  const title = $("#serviceSheetTitle").textContent;
  const printWindow = window.open("", "_blank", "width=900,height=700");
  if (!printWindow) {
    toast("O navegador bloqueou a janela de impressão.");
    return;
  }

  printWindow.document.write(`
    <!doctype html>
    <html lang="pt-BR">
      <head>
        <meta charset="UTF-8" />
        <title>${title}</title>
        <style>
          body { font-family: Arial, sans-serif; color: #202124; padding: 28px; }
          h1 { margin: 0 0 20px; }
          section, .service-sheet-block { border: 1px solid #ccc; padding: 12px; margin-bottom: 12px; }
          span { display: block; color: #666; font-size: 12px; text-transform: uppercase; font-weight: 700; }
          strong { display: block; margin: 6px 0; font-size: 18px; }
          .service-sheet-grid { display: grid; grid-template-columns: 1fr 1fr; gap: 12px; }
          .service-checklist-view { display: grid; gap: 8px; margin-top: 10px; }
          .service-checklist-view span { color: #202124; font-size: 14px; text-transform: none; }
          .service-signature { display: grid; grid-template-columns: repeat(3, 1fr); gap: 16px; margin-top: 50px; }
          .service-signature span { border-top: 1px solid #333; padding-top: 8px; text-align: center; }
        </style>
      </head>
      <body>
        <h1>${title}</h1>
        ${content}
      </body>
    </html>
  `);
  printWindow.document.close();
  printWindow.focus();
  printWindow.print();
}

function openQuickModal(mode) {
  quickMode = mode;
  const isCustomer = mode === "customer";
  $("#quickForm").classList.toggle("narrow", isCustomer);
  $("#quickEyebrow").textContent = isCustomer ? "Cliente" : "Produto";
  $("#quickTitle").textContent = isCustomer ? "Adicionar cliente" : "Adicionar produto";
  $("#quickFields").innerHTML = isCustomer
    ? `
      <label>Nome<input id="quickName" required /></label>
      <label>Telefone<input id="quickPhone" required /></label>
      <label>E-mail<input id="quickEmail" type="email" /></label>
    `
    : `
      <input id="quickProductId" type="hidden" />
      <input id="quickImageData" type="hidden" />
      <input id="quickGalleryData" type="hidden" value="[]" />
      <label>Produto<input id="quickName" required /></label>
      <label>Categoria<input id="quickCategory" required /></label>
      <label>Imagem principal<input id="quickImage" placeholder="URL da imagem principal" /></label>
      <label class="file-upload full">
        Carregar imagem principal do computador ou celular
        <input id="quickImageFile" type="file" accept="image/*" />
      </label>
      <div id="quickImagePreview" class="image-preview full"><span>Nenhuma imagem principal carregada</span></div>
      <label>Preço varejo<input id="quickRetailPrice" type="number" min="0" step="0.01" required /></label>
      <label>Preço atacado<input id="quickWholesalePrice" type="number" min="0" step="0.01" required /></label>
      <label>Quantidade mínima atacado<input id="quickWholesaleQty" type="number" min="1" step="1" required /></label>
      <label>Custo base<input id="quickCost" type="number" min="0" step="0.01" required /></label>
      <label class="full">Descrição<textarea id="quickDescription" rows="3" placeholder="Descrição comercial do produto, materiais, uso e diferenciais."></textarea></label>
      <label class="full">Galeria de imagens<textarea id="quickGallery" rows="3" placeholder="Cole URLs separadas por vírgula ou uma por linha."></textarea></label>
      <label class="file-upload full">
        Carregar galeria do computador ou celular
        <input id="quickGalleryFiles" type="file" accept="image/*" multiple />
      </label>
      <div id="quickGalleryPreview" class="gallery-preview full"><span>Nenhuma imagem na galeria</span></div>
      <label class="full">Variações de preço<textarea id="quickVariations" rows="4" placeholder="Uma por linha: Nome da variação | preço varejo | preço atacado"></textarea></label>
    `;
  $("#quickModal").showModal();
}

function openProductModal(productId = null) {
  openQuickModal("product");
  const product = state.products.find((item) => item.id === productId);
  $("#quickTitle").textContent = product ? "Editar produto" : "Adicionar produto";
  $("#quickProductId").value = product?.id ?? "";
  $("#quickName").value = product?.name ?? "";
  $("#quickCategory").value = product?.category ?? "";
  $("#quickImage").value = product?.image ?? "";
  $("#quickImageData").value = product?.image?.startsWith("data:image/") ? product.image : "";
  $("#quickRetailPrice").value = product?.retailPrice ?? "";
  $("#quickWholesalePrice").value = product?.wholesalePrice ?? "";
  $("#quickWholesaleQty").value = product?.wholesaleQty ?? 10;
  $("#quickCost").value = product?.baseCost ?? "";
  $("#quickDescription").value = product?.description ?? "";
  $("#quickGallery").value = product?.gallery?.join("\n") ?? "";
  $("#quickGalleryData").value = JSON.stringify((product?.gallery ?? []).filter((image) => image.startsWith("data:image/")));
  $("#quickVariations").value = variationsToText(product?.variations ?? []);
  setProductImagePreview(product?.image ?? "");
  setProductGalleryPreview(product?.gallery ?? []);
}

function saveQuick() {
  if (quickMode === "customer") {
    state.customers.push({
      id: uid("c"),
      name: $("#quickName").value.trim(),
      phone: $("#quickPhone").value.trim(),
      email: $("#quickEmail").value.trim(),
    });
    toast("Cliente adicionado.");
  }

  if (quickMode === "product") {
    const id = $("#quickProductId").value || uid("p");
    const uploadedImage = $("#quickImageData").value.trim();
    const urlImage = $("#quickImage").value.trim();
    const uploadedGallery = JSON.parse($("#quickGalleryData").value || "[]");
    const urlGallery = parseGallery($("#quickGallery").value);
    const payload = normalizeProduct({
      id,
      name: $("#quickName").value.trim(),
      category: $("#quickCategory").value.trim(),
      image: uploadedImage || urlImage,
      retailPrice: Number($("#quickRetailPrice").value),
      wholesalePrice: Number($("#quickWholesalePrice").value),
      wholesaleQty: Number($("#quickWholesaleQty").value),
      baseCost: Number($("#quickCost").value),
      description: $("#quickDescription").value.trim(),
      gallery: [...uploadedGallery, ...urlGallery],
      variations: parseVariations($("#quickVariations").value),
    });
    const productIndex = state.products.findIndex((product) => product.id === id);
    if (productIndex >= 0) state.products[productIndex] = payload;
    else state.products.push(payload);
    toast(productIndex >= 0 ? "Produto atualizado." : "Produto adicionado.");
  }

  saveData();
  render();
}

function toast(message) {
  const element = $("#toast");
  element.textContent = message;
  element.classList.add("show");
  window.setTimeout(() => element.classList.remove("show"), 2200);
}

function initFlashScreen() {
  const flashScreen = $("#flashScreen");
  const progress = $("#flashProgress");
  const message = $("#flashMessage");
  const appShell = $("#appShell");
  const steps = document.querySelectorAll(".flash-steps span");
  let elapsed = 0;
  const duration = 5000;
  const interval = 200;

  const timer = window.setInterval(() => {
    elapsed += interval;
    const ratio = Math.min(elapsed / duration, 1);
    const messageIndex = Math.min(Math.floor(ratio * flashMessages.length), flashMessages.length - 1);
    const stepIndex = Math.min(Math.floor(ratio * steps.length), steps.length - 1);

    progress.style.width = `${Math.round(ratio * 100)}%`;
    message.textContent = flashMessages[messageIndex];
    steps.forEach((step, index) => step.classList.toggle("active", index <= stepIndex));

    if (ratio >= 1) {
      window.clearInterval(timer);
      flashScreen.classList.add("is-hidden");
      document.body.classList.remove("is-loading");
      appShell.setAttribute("aria-hidden", "false");
      window.setTimeout(() => flashScreen.remove(), 650);
    }
  }, interval);
}

document.querySelectorAll(".nav-item").forEach((button) => {
  button.addEventListener("click", () => setView(button.dataset.view));
});

document.querySelectorAll("[data-open-order-modal], #newOrderButton").forEach((button) => {
  button.addEventListener("click", () => openOrderModal());
});

$("#newCustomerButton").addEventListener("click", () => openQuickModal("customer"));
$("#newProductButton").addEventListener("click", () => openProductModal());

$("#orderProduct").addEventListener("change", (event) => {
  const product = getProduct(event.target.value);
  if (!product) return;
  const quantity = Number($("#orderQuantity").value || 1);
  $("#orderPrice").value = (getProductUnitPrice(product, quantity) * quantity).toFixed(2);
  $("#orderCost").value = (product.baseCost * quantity).toFixed(2);
});

$("#orderQuantity").addEventListener("input", () => {
  const product = getProduct($("#orderProduct").value);
  if (!product) return;
  const quantity = Number($("#orderQuantity").value || 1);
  $("#orderPrice").value = (getProductUnitPrice(product, quantity) * quantity).toFixed(2);
  $("#orderCost").value = (product.baseCost * quantity).toFixed(2);
});

$("#orderForm").addEventListener("submit", (event) => {
  if (event.submitter?.value === "cancel") return;
  event.preventDefault();
  saveOrder();
  $("#orderModal").close();
});

$("#quickForm").addEventListener("submit", (event) => {
  if (event.submitter?.value === "cancel") return;
  event.preventDefault();
  saveQuick();
  $("#quickModal").close();
});

$("#quickFields").addEventListener("input", (event) => {
  if (event.target?.id === "quickImage") {
    setProductImagePreview($("#quickImageData").value || event.target.value.trim());
  }

  if (event.target?.id === "quickGallery") {
    const uploadedGallery = JSON.parse($("#quickGalleryData")?.value || "[]");
    setProductGalleryPreview([...uploadedGallery, ...parseGallery(event.target.value)]);
  }
});

$("#quickFields").addEventListener("change", async (event) => {
  if (event.target?.id === "quickImageFile") {
    const file = event.target.files?.[0];
    if (!file) return;
    const dataUrl = await readFileAsDataUrl(file);
    $("#quickImageData").value = dataUrl;
    $("#quickImage").value = "";
    setProductImagePreview(dataUrl);
    toast("Imagem principal carregada.");
  }

  if (event.target?.id === "quickGalleryFiles") {
    const files = event.target.files;
    if (!files?.length) return;
    const existing = JSON.parse($("#quickGalleryData").value || "[]");
    const loaded = await readFilesAsDataUrls(files);
    const nextGallery = [...existing, ...loaded];
    $("#quickGalleryData").value = JSON.stringify(nextGallery);
    setProductGalleryPreview([...nextGallery, ...parseGallery($("#quickGallery").value)]);
    toast("Imagens adicionadas à galeria.");
  }
});

document.body.addEventListener("click", (event) => {
  const editButton = event.target.closest("[data-edit-order]");
  const deleteButton = event.target.closest("[data-delete-order]");
  const advanceButton = event.target.closest("[data-advance-order]");
  const serviceButton = event.target.closest("[data-view-service-order]");
  const editProductButton = event.target.closest("[data-edit-product]");
  const deleteProductButton = event.target.closest("[data-delete-product]");

  if (editButton) openOrderModal(editButton.dataset.editOrder);
  if (deleteButton && confirm("Excluir este pedido?")) deleteOrder(deleteButton.dataset.deleteOrder);
  if (advanceButton) advanceOrder(advanceButton.dataset.advanceOrder);
  if (serviceButton) openServiceOrderSheet(serviceButton.dataset.viewServiceOrder);
  if (editProductButton) openProductModal(editProductButton.dataset.editProduct);
  if (deleteProductButton && confirm("Excluir este produto do catálogo?")) deleteProduct(deleteProductButton.dataset.deleteProduct);
});

$("#globalSearch").addEventListener("input", (event) => {
  searchTerm = event.target.value;
  onlyCritical = false;
  render();
});

$("#resetData").addEventListener("click", () => {
  if (!confirm("Restaurar os dados de exemplo? Isso substitui os dados atuais deste navegador.")) return;
  state = structuredClone(sampleData);
  saveData();
  render();
  toast("Dados de exemplo restaurados.");
});

$("#focusCriticalButton").addEventListener("click", () => {
  onlyCritical = true;
  searchTerm = "";
  $("#globalSearch").value = "";
  setView("orders");
  toast("Mostrando apenas pedidos urgentes.");
});

$("#closeServiceOrder").addEventListener("click", () => {
  $("#serviceOrderModal").close();
});

$("#printServiceOrder").addEventListener("click", printServiceOrderSheet);

$("#editServiceOrder").addEventListener("click", () => {
  const id = $("#serviceOrderModal").dataset.orderId;
  $("#serviceOrderModal").close();
  openOrderModal(id);
});

$("#storeSettingsForm").addEventListener("submit", (event) => {
  event.preventDefault();
  saveStoreSettings();
});

$("#exportStoreData").addEventListener("click", exportStoreData);

saveData();
render();
initFlashScreen();
