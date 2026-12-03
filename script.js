// =====================================
// LUMORA - LUXURY SMART HOME STORE
// =====================================

const products = [
  {
    id: 1,
    nameFa: "چراغ هوشمند Aurelia",
    nameEn: "Aurelia Smart Light",
    category: "lighting",
    categoryFa: "نورپردازی",
    categoryEn: "LIGHTING",
    descriptionFa: "نورپردازی مدرن با کنترل هوشمند و طراحی ظریف",
    descriptionEn: "Elegant lighting with intelligent control.",
    priceFa: 3850000,
    priceEn: 89,
    image: "https://images.unsplash.com/photo-1507473885765-e6ed057f782c?auto=format&fit=crop&w=900&q=85",
    tag: "BESTSELLER"
  },
  {
    id: 2,
    nameFa: "آینه هوشمند Élégance",
    nameEn: "Élégance Smart Mirror",
    category: "comfort",
    categoryFa: "آسایش",
    categoryEn: "COMFORT",
    descriptionFa: "ترکیبی از طراحی لوکس و فناوری هوشمند",
    descriptionEn: "A refined blend of luxury and smart technology.",
    priceFa: 12800000,
    priceEn: 299,
    image: "https://images.unsplash.com/photo-1618221195710-dd6b41faaea6?auto=format&fit=crop&w=900&q=85",
    tag: "EXCLUSIVE"
  },
  {
    id: 3,
    nameFa: "دوربین هوشمند Sentinel",
    nameEn: "Sentinel Smart Camera",
    category: "security",
    categoryFa: "امنیت",
    categoryEn: "SECURITY",
    descriptionFa: "امنیت پیشرفته با طراحی مینیمال و مدرن",
    descriptionEn: "Advanced protection in a minimalist design.",
    priceFa: 6450000,
    priceEn: 149,
    image: "https://images.unsplash.com/photo-1558002038-1055907df827?auto=format&fit=crop&w=900&q=85",
    tag: "NEW"
  },
  {
    id: 4,
    nameFa: "اسپیکر هوشمند Noire",
    nameEn: "Noire Smart Speaker",
    category: "comfort",
    categoryFa: "آسایش",
    categoryEn: "COMFORT",
    descriptionFa: "صدایی شفاف در کنار ظاهری چشم‌نواز",
    descriptionEn: "Immersive sound with a beautiful silhouette.",
    priceFa: 7950000,
    priceEn: 185,
    image: "https://images.unsplash.com/photo-1543512214-318c7553f230?auto=format&fit=crop&w=900&q=85",
    tag: "POPULAR"
  },
  {
    id: 5,
    nameFa: "ترموستات هوشمند Maison",
    nameEn: "Maison Smart Thermostat",
    category: "comfort",
    categoryFa: "آسایش",
    categoryEn: "COMFORT",
    descriptionFa: "تنظیم هوشمند دمای خانه با دقت بالا",
    descriptionEn: "Intelligent temperature control for your home.",
    priceFa: 5200000,
    priceEn: 119,
    image: "https://images.unsplash.com/photo-1558002038-1055907df827?auto=format&fit=crop&w=900&q=85",
    tag: "DESIGN"
  },
  {
    id: 6,
    nameFa: "سیستم نورپردازی Lumière",
    nameEn: "Lumière Lighting System",
    category: "lighting",
    categoryFa: "نورپردازی",
    categoryEn: "LIGHTING",
    descriptionFa: "ساخت فضای دلخواه با نورهای قابل تنظیم",
    descriptionEn: "Create your perfect atmosphere with adjustable light.",
    priceFa: 9100000,
    priceEn: 210,
    image: "https://images.unsplash.com/photo-1600210492486-724fe5c67fb0?auto=format&fit=crop&w=900&q=85",
    tag: "PREMIUM"
  }
];

let language = "fa";
let activeFilter = "all";
let searchText = "";

let cart = [];

try {
  cart = JSON.parse(localStorage.getItem("lumoraCart")) || [];
  if (!Array.isArray(cart)) cart = [];
} catch (error) {
  cart = [];
}

const productGrid = document.getElementById("productGrid");
const cartCount = document.getElementById("cartCount");
const cartDrawer = document.getElementById("cartDrawer");
const cartBackdrop = document.getElementById("cartBackdrop");
const cartItems = document.getElementById("cartItems");
const cartTotal = document.getElementById("cartTotal");
const toast = document.getElementById("toast");
const searchInput = document.getElementById("productSearch");

function formatPrice(price) {
  if (language === "fa") {
    return new Intl.NumberFormat("fa-IR").format(price) + " تومان";
  }

  return "$" + new Intl.NumberFormat("en-US").format(price);
}

function getPrice(product) {
  return language === "fa" ? product.priceFa : product.priceEn;
}

function getProductName(product) {
  return language === "fa" ? product.nameFa : product.nameEn;
}

function renderProducts() {
  const filteredProducts = products.filter(product => {
    const matchesCategory =
      activeFilter === "all" || product.category === activeFilter;

    const searchableText = (
      product.nameFa + " " +
      product.nameEn + " " +
      product.categoryFa + " " +
      product.categoryEn
    ).toLowerCase();

    const matchesSearch = searchableText.includes(searchText);

    return matchesCategory && matchesSearch;
  });

  if (filteredProducts.length === 0) {
    productGrid.innerHTML = `
      <div class="no-results">
        ${language === "fa"
          ? "محصولی با این مشخصات پیدا نشد."
          : "No products found."}
      </div>
    `;
    return;
  }

  productGrid.innerHTML = filteredProducts.map(product => `
    <article class="product-card">
      <div class="product-image">
        <img
          src="${product.image}"
          alt="${getProductName(product)}"
          loading="lazy"
          onerror="this.style.display='none'"
        >
        <span class="product-tag">${product.tag}</span>
      </div>

      <div class="product-info">
        <span class="product-category">
          ${language === "fa" ? product.categoryFa : product.categoryEn}
        </span>

        <h3>${getProductName(product)}</h3>

        <p class="product-description">
          ${language === "fa" ? product.descriptionFa : product.descriptionEn}
        </p>

        <div class="product-bottom">
          <span class="product-price">${formatPrice(getPrice(product))}</span>

          <button class="add-button" data-add="${product.id}">
            ${language === "fa" ? "افزودن به سبد +" : "ADD TO BAG +"}
          </button>
        </div>
      </div>
    </article>
  `).join("");
}

function saveCart() {
  localStorage.setItem("lumoraCart", JSON.stringify(cart));
}

function updateCartCount() {
  const totalItems = cart.reduce((sum, item) => sum + item.quantity, 0);
  cartCount.textContent = new Intl.NumberFormat(
    language === "fa" ? "fa-IR" : "en-US"
  ).format(totalItems);
}

function showToast(message) {
  toast.textContent = message;
  toast.classList.add("show");

  clearTimeout(showToast.timer);

  showToast.timer = setTimeout(() => {
    toast.classList.remove("show");
  }, 2300);
}

function addToCart(productId) {
  const existingItem = cart.find(item => item.id === productId);

  if (existingItem) {
    existingItem.quantity++;
  } else {
    cart.push({
      id: productId,
      quantity: 1
    });
  }

  saveCart();
  renderCart();
  updateCartCount();

  showToast(
    language === "fa"
      ? "محصول به سبد خرید اضافه شد."
      : "Added to your bag."
  );
}

function changeQuantity(productId, amount) {
  const item = cart.find(item => item.id === productId);

  if (!item) return;

  item.quantity += amount;

  if (item.quantity <= 0) {
    cart = cart.filter(item => item.id !== productId);
  }

  saveCart();
  renderCart();
  updateCartCount();
}

function removeFromCart(productId) {
  cart = cart.filter(item => item.id !== productId);

  saveCart();
  renderCart();
  updateCartCount();
}

function renderCart() {
  if (cart.length === 0) {
    cartItems.innerHTML = `
      <div class="empty-cart">
        ${language === "fa"
          ? "سبد خرید شما هنوز خالی است."
          : "Your shopping bag is empty."}
      </div>
    `;

    cartTotal.textContent = formatPrice(0);
    return;
  }

  let total = 0;

  cartItems.innerHTML = cart.map(item => {
    const product = products.find(p => p.id === item.id);

    if (!product) return "";

    const price = getPrice(product);
    total += price * item.quantity;

    return `
      <div class="cart-item">
        <img src="${product.image}" alt="${getProductName(product)}">

        <div>
          <h4>${getProductName(product)}</h4>
          <p>${formatPrice(price)}</p>

          <div class="quantity-controls">
            <button data-minus="${product.id}">−</button>
            <span>${item.quantity}</span>
            <button data-plus="${product.id}">+</button>
          </div>
        </div>

        <button
          class="remove-item"
          data-remove="${product.id}"
          aria-label="Remove item"
        >×</button>
      </div>
    `;
  }).join("");

  cartTotal.textContent = formatPrice(total);
}

function openCart() {
  cartDrawer.classList.add("open");
  cartBackdrop.classList.add("open");
  document.body.style.overflow = "hidden";
}

function closeCart() {
  cartDrawer.classList.remove("open");
  cartBackdrop.classList.remove("open");
  document.body.style.overflow = "";
}

function changeLanguage() {
  language = language === "fa" ? "en" : "fa";

  document.documentElement.lang = language;
  document.documentElement.dir = language === "fa" ? "rtl" : "ltr";
  document.body.classList.toggle("lang-en", language === "en");

  document.querySelectorAll("[data-fa][data-en]").forEach(element => {
    element.innerHTML = language === "fa"
      ? element.dataset.fa
      : element.dataset.en;
  });

  document.querySelectorAll("[data-placeholder-fa]").forEach(element => {
    element.placeholder = language === "fa"
      ? element.dataset.placeholderFa
      : element.dataset.placeholderEn;
  });

  document.getElementById("languageToggle").textContent =
    language === "fa" ? "EN" : "FA";

  searchInput.value = "";
  searchText = "";

  renderProducts();
  renderCart();
  updateCartCount();
}

function setFilter(filter) {
  activeFilter = filter;

  document.querySelectorAll(".filter-button").forEach(button => {
    button.classList.toggle(
      "active",
      button.dataset.filter === filter
    );
  });

  renderProducts();
}

// =====================================
// EVENT LISTENERS
// =====================================

document.getElementById("languageToggle").addEventListener("click", changeLanguage);

document.getElementById("cartToggle").addEventListener("click", openCart);
document.getElementById("cartClose").addEventListener("click", closeCart);
cartBackdrop.addEventListener("click", closeCart);

document.getElementById("menuToggle").addEventListener("click", () => {
  document.getElementById("mainNav").classList.toggle("open");
});

document.querySelectorAll(".main-nav a").forEach(link => {
  link.addEventListener("click", () => {
    document.getElementById("mainNav").classList.remove("open");
  });
});

document.querySelectorAll(".filter-button").forEach(button => {
  button.addEventListener("click", () => {
    setFilter(button.dataset.filter);
  });
});

document.querySelectorAll("[data-filter-link]").forEach(link => {
  link.addEventListener("click", () => {
    setFilter(link.dataset.filterLink);
  });
});

searchInput.addEventListener("input", event => {
  searchText = event.target.value.trim().toLowerCase();
  renderProducts();
});

productGrid.addEventListener("click", event => {
  const button = event.target.closest("[data-add]");

  if (!button) return;

  addToCart(Number(button.dataset.add));
});

cartItems.addEventListener("click", event => {
  const plusButton = event.target.closest("[data-plus]");
  const minusButton = event.target.closest("[data-minus]");
  const removeButton = event.target.closest("[data-remove]");

  if (plusButton) {
    changeQuantity(Number(plusButton.dataset.plus), 1);
  }

  if (minusButton) {
    changeQuantity(Number(minusButton.dataset.minus), -1);
  }

  if (removeButton) {
    removeFromCart(Number(removeButton.dataset.remove));
  }
});

document.getElementById("checkoutButton").addEventListener("click", () => {
  if (cart.length === 0) {
    showToast(
      language === "fa"
        ? "سبد خرید شما خالی است."
        : "Your bag is empty."
    );
    return;
  }

  showToast(
    language === "fa"
      ? "این بخش در نسخه نمایشی فعال است."
      : "Checkout is a demo feature."
  );
});

document.addEventListener("keydown", event => {
  if (event.key === "Escape") {
    closeCart();
  }
});

// =====================================
// INITIALIZE
// =====================================

renderProducts();
renderCart();
updateCartCount();
