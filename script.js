/* =========================
   LUMORA - JAVASCRIPT
========================= */

const languageButton = document.getElementById("languageButton");
const productGrid = document.getElementById("productGrid");
const cartCountElement = document.getElementById("cartCount");
const cartButton = document.getElementById("cartButton");
const toast = document.getElementById("toast");
const menuButton = document.getElementById("menuButton");
const navigation = document.getElementById("navigation");

let currentLanguage = "fa";
let cartCount = 0;
let toastTimer;

/* PRODUCTS */

const products = [
  {
    id: 1,
    nameFa: "لامپ هوشمند RGB",
    nameEn: "Smart RGB Bulb",
    descriptionFa: "کنترل رنگ و شدت نور با موبایل",
    descriptionEn: "Control color and brightness from your phone",
    categoryFa: "نورپردازی",
    categoryEn: "LIGHTING",
    priceFa: "۱,۲۵۰,۰۰۰ تومان",
    priceEn: "$39",
    image: "https://images.unsplash.com/photo-1507473885765-e6ed057f782c?auto=format&fit=crop&w=800&q=85"
  },
  {
    id: 2,
    nameFa: "آینه هوشمند",
    nameEn: "Smart Mirror",
    descriptionFa: "ترکیبی از زیبایی و تکنولوژی مدرن",
    descriptionEn: "A combination of beauty and modern technology",
    categoryFa: "خانه هوشمند",
    categoryEn: "SMART HOME",
    priceFa: "۵,۸۰۰,۰۰۰ تومان",
    priceEn: "$179",
    image: "https://images.unsplash.com/photo-1618221195710-dd6b41faaea6?auto=format&fit=crop&w=800&q=85"
  },
  {
    id: 3,
    nameFa: "ترموستات هوشمند",
    nameEn: "Smart Thermostat",
    descriptionFa: "تنظیم هوشمند دمای خانه",
    descriptionEn: "Intelligent home temperature control",
    categoryFa: "کنترل دما",
    categoryEn: "CLIMATE CONTROL",
    priceFa: "۳,۴۰۰,۰۰۰ تومان",
    priceEn: "$99",
    image: "https://images.unsplash.com/photo-1558002038-1055907df827?auto=format&fit=crop&w=800&q=85"
  },
  {
    id: 4,
    nameFa: "دوربین امنیتی",
    nameEn: "Smart Security Camera",
    descriptionFa: "نظارت هوشمند بر فضای خانه",
    descriptionEn: "Smart monitoring for your home",
    categoryFa: "امنیت",
    categoryEn: "SECURITY",
    priceFa: "۲,۷۵۰,۰۰۰ تومان",
    priceEn: "$85",
    image: "https://images.unsplash.com/photo-1558002038-1055907df827?auto=format&fit=crop&w=800&q=85"
  },
  {
    id: 5,
    nameFa: "اسپیکر هوشمند",
    nameEn: "Smart Speaker",
    descriptionFa: "تجربه صدای هوشمند و باکیفیت",
    descriptionEn: "A premium smart audio experience",
    categoryFa: "صوتی",
    categoryEn: "AUDIO",
    priceFa: "۲,۱۵۰,۰۰۰ تومان",
    priceEn: "$69",
    image: "https://images.unsplash.com/photo-1543512214-318c7553f230?auto=format&fit=crop&w=800&q=85"
  },
  {
    id: 6,
    nameFa: "پرده هوشمند",
    nameEn: "Smart Curtains",
    descriptionFa: "مدیریت نور طبیعی با کنترل هوشمند",
    descriptionEn: "Manage natural light with smart control",
    categoryFa: "خانه هوشمند",
    categoryEn: "SMART HOME",
    priceFa: "۴,۶۰۰,۰۰۰ تومان",
    priceEn: "$139",
    image: "https://images.unsplash.com/photo-1600210492486-724fe5c67fb0?auto=format&fit=crop&w=800&q=85"
  }
];

/* RENDER PRODUCTS */

function renderProducts() {
  productGrid.innerHTML = products.map(product => `
    <article class="product-card">

      <div class="product-image">
        <img
          src="${product.image}"
          alt="${currentLanguage === "fa" ? product.nameFa : product.nameEn}"
          loading="lazy"
          onerror="this.style.display='none'; this.parentElement.classList.add('image-fallback');"
        >
      </div>

      <div class="product-info">

        <span class="product-tag">
          ${currentLanguage === "fa" ? product.categoryFa : product.categoryEn}
        </span>

        <h3>
          ${currentLanguage === "fa" ? product.nameFa : product.nameEn}
        </h3>

        <p class="product-description">
          ${currentLanguage === "fa" ? product.descriptionFa : product.descriptionEn}
        </p>

        <div class="product-bottom">

          <span class="product-price">
            ${currentLanguage === "fa" ? product.priceFa : product.priceEn}
          </span>

          <button
            class="add-button"
            onclick="addToCart(${product.id})"
          >
            ${currentLanguage === "fa" ? "افزودن به سبد" : "Add to Cart"}
          </button>

        </div>
      </div>
    </article>
  `).join("");
}

/* ADD TO CART */

function addToCart(productId) {
  const product = products.find(item => item.id === productId);

  if (!product) return;

  cartCount++;

  cartCountElement.textContent = cartCount;

  showToast(
    currentLanguage === "fa"
      ? "محصول به سبد خرید اضافه شد!"
      : "Product added to your cart!"
  );
}

/* CART BUTTON */

cartButton.addEventListener("click", () => {
  showToast(
    currentLanguage === "fa"
      ? `تعداد محصولات سبد خرید: ${cartCount}`
      : `Products in your cart: ${cartCount}`
  );
});

/* TOAST */

function showToast(message) {
  toast.textContent = message;
  toast.classList.add("show");

  clearTimeout(toastTimer);

  toastTimer = setTimeout(() => {
    toast.classList.remove("show");
  }, 2500);
}

/* LANGUAGE SWITCH */

function changeLanguage() {
  currentLanguage = currentLanguage === "fa" ? "en" : "fa";

  const isEnglish = currentLanguage === "en";

  document.documentElement.lang = currentLanguage;
  document.documentElement.dir = isEnglish ? "ltr" : "rtl";

  document.body.classList.toggle("lang-en", isEnglish);

  languageButton.textContent = isEnglish ? "FA" : "EN";

  document.querySelectorAll("[data-fa][data-en]").forEach(element => {
    element.textContent = isEnglish
      ? element.dataset.en
      : element.dataset.fa;
  });

  renderProducts();

  navigation.classList.remove("open");
}

languageButton.addEventListener("click", changeLanguage);

/* MOBILE MENU */

menuButton.addEventListener("click", () => {
  navigation.classList.toggle("open");
});

navigation.querySelectorAll("a").forEach(link => {
  link.addEventListener("click", () => {
    navigation.classList.remove("open");
  });
});

/* INITIALIZE */

renderProducts();

console.log("LUMORA website initialized successfully!");
