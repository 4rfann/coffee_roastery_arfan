/* ==========================================================================
   Logika Interaktif - Arfan Coffee & Roastery
   ========================================================================== */

const arfanMenuData = [
  {
    id: 1,
    name: "Kopi Susu Gula Aren Arfan",
    category: "coffee",
    categoryLabel: "Kopi & Espresso",
    price: 24000,
    desc: "Perpaduan espresso house blend sangrai medium, susu segar, dan gula aren organik.",
    image: "images/menu-aren-latte.jpg"
  },
  {
    id: 2,
    name: "Kopi Dingin Citrus",
    category: "coffee",
    categoryLabel: "Kopi & Espresso",
    price: 27000,
    desc: "Ekstraksi kopi dingin selama 14 jam dipadukan dengan aroma kulit jeruk segar yang menyegarkan.",
    image: "images/menu-citrus-cold.jpg"
  },
  {
    id: 3,
    name: "Caramel Roastery Macchiato",
    category: "coffee",
    categoryLabel: "Kopi & Espresso",
    price: 29000,
    desc: "Double espresso berpadu dengan susu steamed lembut dan saus karamel buatan dapur kami.",
    image: "images/menu-caramel-macchiato.jpg"
  },
  {
    id: 4,
    name: "Uji Matcha Oat Latte",
    category: "non-coffee",
    categoryLabel: "Non-Kopi",
    price: 30000,
    desc: "Bubuk matcha ceremonial Jepang dikocok hangat bersama susu oat nabati yang creamy.",
    image: "images/menu-matcha-latte.jpg"
  },
  {
    id: 5,
    name: "Butter Croissant Panggang",
    category: "pastry",
    categoryLabel: "Pastry & Camilan",
    price: 22000,
    desc: "Croissant renyah berlapis mentega yang dipanggang segar setiap pagi.",
    image: "images/menu-croissant.jpg"
  },
  {
    id: 6,
    name: "Espresso Tiramisu Cup",
    category: "pastry",
    categoryLabel: "Pastry & Camilan",
    price: 32000,
    desc: "Lapisan krim mascarpone lembut dengan biskuit yang direndam espresso khas Arfan Roastery.",
    image: "images/menu-tiramisu.jpg"
  },
  {
    id: 7,
    name: "Truffle Parmesan Fries",
    category: "pastry",
    categoryLabel: "Pastry & Camilan",
    price: 26000,
    desc: "Kentang goreng renyah berbalut minyak truffle aromatik dan taburan keju parmesan.",
    image: "images/menu-truffle-fries.jpg"
  }
];

const validPages = [
  "arfan_home",
  "arfan_about",
  "arfan_menu",
  "arfan_promo",
  "arfan_gallery",
  "arfan_events",
  "arfan_contact"
];

let arfanCart = [];
let toastTimer = null;

function arfanFormatRupiah(nominal) {
  return "Rp " + nominal.toLocaleString("id-ID");
}

function arfanShowToast(pesan) {
  const toast = document.getElementById("arfan_toast");
  if (!toast) return;

  toast.textContent = pesan;
  toast.classList.add("arfan_show");
  clearTimeout(toastTimer);
  toastTimer = setTimeout(() => {
    toast.classList.remove("arfan_show");
  }, 2800);
}

/* --------------------------------------------------------------------------
   Render & Filter Menu
   -------------------------------------------------------------------------- */
function arfanRenderMenu(filterCategory = "all") {
  const grid = document.getElementById("arfan_menu_grid");
  if (!grid) return;

  const list =
    filterCategory === "all"
      ? arfanMenuData
      : arfanMenuData.filter((item) => item.category === filterCategory);

  grid.innerHTML = list
    .map(
      (item) => `
      <article class="arfan_menu_card">
        <img src="${item.image}" alt="${item.name}" class="arfan_menu_img" />
        <div class="arfan_menu_body">
          <span class="arfan_menu_cat">${item.categoryLabel}</span>
          <h3 class="arfan_menu_title">${item.name}</h3>
          <p class="arfan_menu_desc">${item.desc}</p>
          <div class="arfan_menu_footer">
            <span class="arfan_menu_price">${arfanFormatRupiah(item.price)}</span>
            <button type="button" class="arfan_add_btn" data-add-id="${item.id}">+ Tambah</button>
          </div>
        </div>
      </article>
    `
    )
    .join("");
}

/* --------------------------------------------------------------------------
   Keranjang Pesanan
   -------------------------------------------------------------------------- */
function arfanAddToCart(id) {
  const menuItem = arfanMenuData.find((item) => item.id === id);
  if (!menuItem) return;

  const existing = arfanCart.find((item) => item.id === id);
  if (existing) {
    existing.qty += 1;
  } else {
    arfanCart.push({ ...menuItem, qty: 1 });
  }

  arfanUpdateCartUI();
  arfanShowToast(`${menuItem.name} ditambahkan ke pesanan.`);
}

function arfanRemoveFromCart(id) {
  arfanCart = arfanCart.filter((item) => item.id !== id);
  arfanUpdateCartUI();
}

function arfanUpdateCartUI() {
  const countEl = document.getElementById("arfan_cart_count");
  const itemsEl = document.getElementById("arfan_cart_items");
  const totalEl = document.getElementById("arfan_cart_total_price");
  if (!countEl || !itemsEl || !totalEl) return;

  const totalQty = arfanCart.reduce((total, item) => total + item.qty, 0);
  const totalPrice = arfanCart.reduce((total, item) => total + item.price * item.qty, 0);

  countEl.textContent = totalQty;
  totalEl.textContent = arfanFormatRupiah(totalPrice);

  if (arfanCart.length === 0) {
    itemsEl.innerHTML = '<p class="arfan_cart_empty">Belum ada menu yang dipilih.</p>';
    return;
  }

  itemsEl.innerHTML = arfanCart
    .map(
      (item) => `
      <div class="arfan_cart_row">
        <div>
          <strong>${item.name}</strong>
          <div class="arfan_cart_meta">${item.qty}x &bull; ${arfanFormatRupiah(item.price * item.qty)}</div>
        </div>
        <button type="button" class="arfan_add_btn" data-remove-id="${item.id}">Hapus</button>
      </div>
    `
    )
    .join("");
}

/* --------------------------------------------------------------------------
   Navigasi SPA & Indikator Aktif
   -------------------------------------------------------------------------- */
function arfanUpdateNavPosition() {
  const navMenu = document.getElementById("arfan_nav_menu");
  const navWrap = document.querySelector(".arfan_nav_wrap");
  const mobileDock = document.getElementById("arfan_mobile_dock");
  if (!navMenu || !navWrap || !mobileDock) return;

  if (window.innerWidth <= 980) {
    if (navMenu.parentElement !== mobileDock) {
      mobileDock.appendChild(navMenu);
    }
  } else if (navMenu.parentElement !== navWrap) {
    navWrap.appendChild(navMenu);
  }
}

function arfanMovePill(activeLink) {
  const pill = document.getElementById("arfan_liquid_pill");
  const navMenu = document.getElementById("arfan_nav_menu");
  if (!pill || !navMenu || !activeLink) return;

  const leftPos = activeLink.offsetLeft;
  const width = activeLink.offsetWidth;

  pill.style.width = `${width}px`;
  pill.style.transform = `translateX(${leftPos}px)`;

  if (window.innerWidth <= 980) {
    const scrollTarget = leftPos - navMenu.clientWidth / 2 + width / 2;
    navMenu.scrollTo({ left: Math.max(0, scrollTarget), behavior: "smooth" });
  }
}

function arfanSwitchPage(pageId, updateHash = true) {
  const targetId = validPages.includes(pageId) ? pageId : "arfan_home";

  document.querySelectorAll(".arfan_page_view").forEach((section) => {
    section.classList.toggle("arfan_page_active", section.id === targetId);
  });

  let activeLink = null;
  document.querySelectorAll(".arfan_nav_link").forEach((link) => {
    const isMatch = link.dataset.page === targetId;
    link.classList.toggle("arfan_active", isMatch);
    if (isMatch) activeLink = link;
  });

  arfanMovePill(activeLink);
  window.scrollTo({ top: 0, behavior: "smooth" });

  if (updateHash && history.pushState) {
    history.pushState({ page: targetId }, "", "#" + targetId);
  }
}

/* --------------------------------------------------------------------------
   Inisialisasi Event Listener
   -------------------------------------------------------------------------- */
document.addEventListener("DOMContentLoaded", () => {
  arfanRenderMenu("all");
  arfanUpdateCartUI();

  // Delegasi klik tambah & hapus item keranjang
  const menuGrid = document.getElementById("arfan_menu_grid");
  if (menuGrid) {
    menuGrid.addEventListener("click", (e) => {
      const addBtn = e.target.closest("[data-add-id]");
      if (addBtn) {
        arfanAddToCart(Number(addBtn.dataset.addId));
      }
    });
  }

  const cartItemsContainer = document.getElementById("arfan_cart_items");
  if (cartItemsContainer) {
    cartItemsContainer.addEventListener("click", (e) => {
      const removeBtn = e.target.closest("[data-remove-id]");
      if (removeBtn) {
        arfanRemoveFromCart(Number(removeBtn.dataset.removeId));
      }
    });
  }

  // Navigasi SPA
  document.querySelectorAll("[data-page]").forEach((el) => {
    el.addEventListener("click", (e) => {
      e.preventDefault();
      arfanSwitchPage(el.dataset.page, true);
    });
  });

  const syncLayout = () => {
    arfanUpdateNavPosition();
    const currentNav = document.querySelector(".arfan_nav_link.arfan_active");
    arfanMovePill(currentNav);
  };

  arfanUpdateNavPosition();
  const initialPage = window.location.hash.replace("#", "") || "arfan_home";
  arfanSwitchPage(initialPage, false);

  window.addEventListener("popstate", () => {
    const pageFromHash = window.location.hash.replace("#", "") || "arfan_home";
    arfanSwitchPage(pageFromHash, false);
  });

  window.addEventListener("resize", syncLayout);
  if (document.fonts && document.fonts.ready) {
    document.fonts.ready.then(syncLayout);
  }

  // Filter kategori menu
  document.querySelectorAll(".arfan_filter_btn").forEach((btn) => {
    btn.addEventListener("click", () => {
      document.querySelectorAll(".arfan_filter_btn").forEach((b) => b.classList.remove("arfan_active"));
      btn.classList.add("arfan_active");
      arfanRenderMenu(btn.dataset.category);
    });
  });

  // Salin kode promo
  document.querySelectorAll(".arfan_copy_btn").forEach((btn) => {
    btn.addEventListener("click", () => {
      const code = btn.dataset.code;
      if (navigator.clipboard && navigator.clipboard.writeText) {
        navigator.clipboard.writeText(code).catch(() => {});
      }
      arfanShowToast(`Kode promo "${code}" berhasil disalin!`);
    });
  });

  // Modal Lightbox Galeri
  const lightbox = document.getElementById("arfan_lightbox");
  const lightboxImg = document.getElementById("arfan_lightbox_img");
  const lightboxCaption = document.getElementById("arfan_lightbox_caption");

  const closeLightbox = () => {
    if (!lightbox) return;
    lightbox.classList.remove("arfan_open");
    lightbox.setAttribute("aria-hidden", "true");
  };

  document.querySelectorAll(".arfan_gallery_item").forEach((item) => {
    item.addEventListener("click", () => {
      const img = item.querySelector("img");
      const caption = item.querySelector("figcaption");
      if (!img || !caption || !lightbox || !lightboxImg || !lightboxCaption) return;

      lightboxImg.src = img.src;
      lightboxCaption.textContent = caption.textContent;
      lightbox.classList.add("arfan_open");
      lightbox.setAttribute("aria-hidden", "false");
    });
  });

  document.getElementById("arfan_close_lightbox")?.addEventListener("click", closeLightbox);
  lightbox?.addEventListener("click", (e) => {
    if (e.target === lightbox) closeLightbox();
  });

  // Modal Keranjang Pesanan
  const cartModal = document.getElementById("arfan_cart_modal");
  const closeCart = () => {
    if (!cartModal) return;
    cartModal.classList.remove("arfan_open");
    cartModal.setAttribute("aria-hidden", "true");
  };

  document.getElementById("arfan_cart_btn")?.addEventListener("click", () => {
    if (!cartModal) return;
    cartModal.classList.add("arfan_open");
    cartModal.setAttribute("aria-hidden", "false");
  });

  document.getElementById("arfan_close_cart")?.addEventListener("click", closeCart);
  cartModal?.addEventListener("click", (e) => {
    if (e.target === cartModal) closeCart();
  });

  document.addEventListener("keydown", (e) => {
    if (e.key === "Escape") {
      if (lightbox?.classList.contains("arfan_open")) closeLightbox();
      if (cartModal?.classList.contains("arfan_open")) closeCart();
    }
  });

  document.getElementById("arfan_checkout_btn")?.addEventListener("click", () => {
    if (arfanCart.length === 0) {
      arfanShowToast("Silakan pilih minimal 1 menu terlebih dahulu.");
      return;
    }
    arfanCart = [];
    arfanUpdateCartUI();
    closeCart();
    arfanShowToast("Pesanan berhasil dikirim ke meja barista!");
  });

  // Form Reservasi Meja
  document.getElementById("arfan_booking_form")?.addEventListener("submit", (e) => {
    e.preventDefault();
    const nama = document.getElementById("arfan_book_name")?.value || "";
    const tanggal = document.getElementById("arfan_book_date")?.value || "";
    const tamu = document.getElementById("arfan_book_guests")?.value || "";
    const feedback = document.getElementById("arfan_booking_feedback");

    if (feedback) {
      feedback.textContent = `Terima kasih ${nama}! Reservasi meja untuk ${tamu} pada tanggal ${tanggal} telah tercatat.`;
    }
    e.target.reset();
    arfanShowToast("Reservasi meja berhasil dikonfirmasi!");
  });

  // Form Kontak Pengunjung
  document.getElementById("arfan_contact_form")?.addEventListener("submit", (e) => {
    e.preventDefault();
    const nama = document.getElementById("arfan_contact_name")?.value || "";
    const feedback = document.getElementById("arfan_contact_feedback");

    if (feedback) {
      feedback.textContent = `Pesan dari ${nama} berhasil terkirim kepada pemilik Arfan Coffee & Roastery. Terima kasih!`;
    }
    e.target.reset();
    arfanShowToast("Pesan Anda telah terkirim ke pemilik kafe!");
  });
});
