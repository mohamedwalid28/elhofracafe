/**
 * ElHofra Cafe — Interactive Frontend Logic
 * - Scroll progress & sticky header
 * - Reveal animations (IntersectionObserver)
 * - Subtle gold dust particles on hero canvas
 * - Mobile drawer navigation
 * - Animated stat counters
 * - Interactive bilingual menu (search, category tabs, signature toggle, order tray)
 * - Original menu lightbox viewer
 * - WhatsApp reservation & order checkout integration
 * - Toast notifications
 */

const ELHOFRA_CONFIG = {
  whatsappNumber: "201024217823", // +20 10 24217823
  social: {
    facebook: "https://www.facebook.com/share/1dTAvgtu6z/",
    instagram: "https://www.instagram.com/elhofra_cafe.eg?cnvx=MTRkcmE1bGhoZGNocg==",
    tiktok: "https://www.tiktok.com/@elhofracafe0?_r=1&_t=ZS-9COhynNUW72"
  }
};

document.addEventListener("DOMContentLoaded", () => {
  initScrollEffects();
  initRevealAnimations();
  initHeroParticles();
  initMobileDrawer();
  initCounters();
  initMenuExplorer();
  initOrderTray();
  initMenuLightbox();
  initReservationForm();
  initBackToTop();
  initYearStamp();
});

/* ---------------- Toast Helper ---------------- */
let toastTimer = null;
function showToast(message, icon = "check_circle") {
  const toast = document.getElementById("toast");
  if (!toast) return;
  const textEl = document.getElementById("toast-text");
  const iconEl = document.getElementById("toast-icon");
  if (textEl) textEl.textContent = message;
  if (iconEl) iconEl.textContent = icon;
  toast.classList.add("show");
  clearTimeout(toastTimer);
  toastTimer = setTimeout(() => toast.classList.remove("show"), 3200);
}

/* ---------------- Scroll Progress & Navbar ---------------- */
function initScrollEffects() {
  const nav = document.getElementById("main-nav");
  const progress = document.getElementById("scroll-progress");
  const navLinks = document.querySelectorAll(".nav-link[href^='#']");
  const sections = Array.from(document.querySelectorAll("section[id]"));

  const onScroll = () => {
    const y = window.scrollY;
    const docHeight = document.documentElement.scrollHeight - window.innerHeight;
    if (progress && docHeight > 0) {
      progress.style.width = `${Math.min(100, (y / docHeight) * 100)}%`;
    }
    if (nav) {
      if (y > 40) {
        nav.classList.add("glass-strong", "py-2.5");
        nav.classList.remove("py-4", "bg-transparent");
      } else {
        nav.classList.remove("glass-strong", "py-2.5");
        nav.classList.add("py-4");
      }
    }

    // Active section highlighting
    let current = "";
    sections.forEach((sec) => {
      const top = sec.offsetTop - 160;
      if (y >= top) current = sec.getAttribute("id");
    });
    navLinks.forEach((link) => {
      const target = link.getAttribute("href").slice(1);
      link.classList.toggle("active", target === current);
    });
  };

  window.addEventListener("scroll", onScroll, { passive: true });
  onScroll();
}

/* ---------------- Reveal on Scroll ---------------- */
function initRevealAnimations() {
  const els = document.querySelectorAll(".reveal");
  if (!els.length) return;
  const observer = new IntersectionObserver(
    (entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          entry.target.classList.add("is-visible");
          observer.unobserve(entry.target);
        }
      });
    },
    { threshold: 0.12, rootMargin: "0px 0px -40px 0px" }
  );
  els.forEach((el) => observer.observe(el));
}

/* ---------------- Subtle Gold Dust Particles ---------------- */
function initHeroParticles() {
  const canvas = document.getElementById("hero-particles");
  if (!canvas || window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
  const ctx = canvas.getContext("2d");
  let w = 0, h = 0;
  let particles = [];

  const resize = () => {
    w = canvas.width = canvas.offsetWidth;
    h = canvas.height = canvas.offsetHeight;
    const count = Math.min(48, Math.floor((w * h) / 28000));
    particles = Array.from({ length: count }, () => ({
      x: Math.random() * w,
      y: Math.random() * h,
      r: Math.random() * 1.9 + 0.5,
      vx: (Math.random() - 0.5) * 0.25,
      vy: -(Math.random() * 0.35 + 0.12),
      alpha: Math.random() * 0.55 + 0.15
    }));
  };

  const draw = () => {
    ctx.clearRect(0, 0, w, h);
    for (const p of particles) {
      p.x += p.vx;
      p.y += p.vy;
      if (p.y < -10) {
        p.y = h + 10;
        p.x = Math.random() * w;
      }
      if (p.x < -10) p.x = w + 10;
      if (p.x > w + 10) p.x = -10;

      ctx.beginPath();
      ctx.arc(p.x, p.y, p.r, 0, Math.PI * 2);
      ctx.fillStyle = `rgba(212, 175, 55, ${p.alpha})`;
      ctx.fill();
    }
    requestAnimationFrame(draw);
  };

  resize();
  window.addEventListener("resize", resize);
  draw();
}

/* ---------------- Mobile Drawer ---------------- */
function initMobileDrawer() {
  const openBtn = document.getElementById("mobile-menu-btn");
  const closeBtn = document.getElementById("mobile-drawer-close");
  const drawer = document.getElementById("mobile-drawer");
  const overlay = document.getElementById("mobile-drawer-overlay");
  if (!drawer || !openBtn) return;

  const open = () => {
    drawer.classList.add("open");
    overlay?.classList.add("open");
    document.body.style.overflow = "hidden";
  };
  const close = () => {
    drawer.classList.remove("open");
    overlay?.classList.remove("open");
    document.body.style.overflow = "";
  };

  openBtn.addEventListener("click", open);
  closeBtn?.addEventListener("click", close);
  overlay?.addEventListener("click", close);
  drawer.querySelectorAll("a").forEach((a) => a.addEventListener("click", close));
}

/* ---------------- Animated Counters ---------------- */
function initCounters() {
  const counters = document.querySelectorAll("[data-counter]");
  if (!counters.length) return;
  const observer = new IntersectionObserver(
    (entries) => {
      entries.forEach((entry) => {
        if (!entry.isIntersecting) return;
        const el = entry.target;
        const target = parseInt(el.dataset.counter, 10);
        const suffix = el.dataset.suffix || "";
        const duration = 1300;
        const start = performance.now();
        const tick = (now) => {
          const p = Math.min(1, (now - start) / duration);
          const eased = 1 - Math.pow(1 - p, 3);
          el.textContent = Math.floor(eased * target) + suffix;
          if (p < 1) requestAnimationFrame(tick);
        };
        requestAnimationFrame(tick);
        observer.unobserve(el);
      });
    },
    { threshold: 0.4 }
  );
  counters.forEach((c) => observer.observe(c));
}

/* ---------------- Interactive Menu Explorer ---------------- */
const menuState = {
  activeCategory: "all",
  search: "",
  signatureOnly: false
};

function initMenuExplorer() {
  const container = document.getElementById("menu-grid");
  const tabsContainer = document.getElementById("menu-tabs");
  const searchInput = document.getElementById("menu-search");
  const sigToggle = document.getElementById("menu-sig-toggle");
  const clearBtn = document.getElementById("menu-search-clear");
  if (!container || !tabsContainer || typeof ELHOFRA_MENU === "undefined") return;

  // Build category tabs
  const totalItems = ELHOFRA_MENU.reduce((acc, c) => acc + c.items.length, 0);
  const allTab = `
    <button class="menu-tab active px-4 py-2.5 rounded-full text-xs sm:text-sm font-medium inline-flex items-center gap-2" data-cat="all">
      <span class="material-icons-outlined text-base">restaurant_menu</span>
      <span>All (${totalItems})</span>
    </button>
  `;
  const catTabs = ELHOFRA_MENU.map(
    (cat) => `
    <button class="menu-tab px-4 py-2.5 rounded-full text-xs sm:text-sm font-medium inline-flex items-center gap-2" data-cat="${cat.id}">
      <span class="material-icons-outlined text-base">${cat.icon}</span>
      <span>${cat.nameEn}</span>
      <span class="font-arabic opacity-80 hidden sm:inline">• ${cat.nameAr}</span>
    </button>
  `
  ).join("");
  tabsContainer.innerHTML = allTab + catTabs;

  // Tab click events
  tabsContainer.querySelectorAll(".menu-tab").forEach((btn) => {
    btn.addEventListener("click", () => {
      tabsContainer.querySelectorAll(".menu-tab").forEach((b) => b.classList.remove("active"));
      btn.classList.add("active");
      menuState.activeCategory = btn.dataset.cat;
      renderMenu();
    });
  });

  // Search events
  searchInput?.addEventListener("input", (e) => {
    menuState.search = e.target.value.trim().toLowerCase();
    clearBtn?.classList.toggle("hidden", !menuState.search);
    renderMenu();
  });

  clearBtn?.addEventListener("click", () => {
    if (searchInput) searchInput.value = "";
    menuState.search = "";
    clearBtn.classList.add("hidden");
    renderMenu();
  });

  // Signature toggle
  sigToggle?.addEventListener("click", () => {
    menuState.signatureOnly = !menuState.signatureOnly;
    sigToggle.classList.toggle("bg-primary", menuState.signatureOnly);
    sigToggle.classList.toggle("text-espresso", menuState.signatureOnly);
    sigToggle.classList.toggle("border-primary", menuState.signatureOnly);
    sigToggle.classList.toggle("font-bold", menuState.signatureOnly);
    renderMenu();
  });

  renderMenu();
}

function renderMenu() {
  const container = document.getElementById("menu-grid");
  const countEl = document.getElementById("menu-result-count");
  if (!container) return;

  const q = menuState.search;
  let visibleCount = 0;

  const sectionsHtml = ELHOFRA_MENU.map((cat) => {
    if (menuState.activeCategory !== "all" && cat.id !== menuState.activeCategory) return "";

    const filteredItems = cat.items.filter((item) => {
      if (menuState.signatureOnly && !item.signature) return false;
      if (!q) return true;
      return (
        item.en.toLowerCase().includes(q) ||
        item.ar.includes(q) ||
        (item.noteEn && item.noteEn.toLowerCase().includes(q)) ||
        (item.noteAr && item.noteAr.includes(q)) ||
        cat.nameEn.toLowerCase().includes(q) ||
        cat.nameAr.includes(q)
      );
    });

    if (!filteredItems.length) return "";
    visibleCount += filteredItems.length;

    const cards = filteredItems
      .map((item) => {
        const key = `${cat.id}::${item.en}`;
        const sigBadge = item.signature
          ? `<span class="inline-flex items-center gap-1 text-[10px] font-bold uppercase tracking-wider px-2 py-0.5 rounded-full bg-primary/20 text-primary border border-primary/30">
               <span class="material-icons-outlined text-[12px]">star</span>
               ${item.noteEn === "Best Seller" || item.noteEn === "Gamer's Choice" || item.noteEn === "Winter Favorite" || item.noteEn === "House Signature" ? item.noteEn : "Signature"}
             </span>`
          : "";
        const subDescEn = item.noteEn && !["Best Seller", "Gamer's Choice", "Winter Favorite", "House Signature"].includes(item.noteEn) ? item.noteEn : "";
        const subDescAr = item.noteAr || "";
        return `
          <div class="menu-item-card ${item.signature ? "is-signature" : ""} p-4 sm:p-5 flex flex-col justify-between gap-3">
            <div>
              <div class="flex items-start justify-between gap-2 mb-1">
                <div class="min-w-0">
                  <h4 class="text-white font-semibold text-sm sm:text-base leading-snug">${item.en}</h4>
                  <p class="font-arabic text-primary/90 text-sm sm:text-base leading-snug mt-0.5" dir="rtl">${item.ar}</p>
                </div>
                <div class="shrink-0 text-right">
                  <span class="text-primary font-bold text-base sm:text-lg tabular-nums">${item.price}</span>
                  <span class="block text-[10px] uppercase tracking-wider text-gray-400">EGP</span>
                </div>
              </div>
              ${sigBadge ? `<div class="mt-2">${sigBadge}</div>` : ""}
              ${subDescEn || subDescAr ? `
                <div class="mt-2 pt-2 border-t border-white/5 text-xs text-gray-400 space-y-0.5">
                  ${subDescEn ? `<p>${subDescEn}</p>` : ""}
                  ${subDescAr ? `<p class="font-arabic text-gray-400/90" dir="rtl">${subDescAr}</p>` : ""}
                </div>
              ` : ""}
            </div>
            <div class="flex items-center justify-between pt-2 border-t border-white/5">
              <span class="text-[11px] text-gray-500 uppercase tracking-wider">${cat.nameEn}</span>
              <button
                type="button"
                data-add-key="${encodeURIComponent(key)}"
                data-add-en="${encodeURIComponent(item.en)}"
                data-add-ar="${encodeURIComponent(item.ar)}"
                data-add-price="${item.price}"
                class="add-to-order inline-flex items-center gap-1.5 px-3 py-1.5 rounded-full text-xs font-semibold bg-white/5 border border-white/10 text-gray-200 hover:bg-primary hover:text-espresso hover:border-primary transition-all active:scale-95">
                <span class="material-icons-outlined text-sm">add</span>
                <span>Add</span>
              </button>
            </div>
          </div>
        `;
      })
      .join("");

    return `
      <div class="mb-12 last:mb-0">
        <div class="flex flex-col sm:flex-row sm:items-end justify-between gap-2 pb-4 mb-6 border-b border-primary/20">
          <div class="flex items-center gap-3">
            <div class="w-11 h-11 rounded-xl bg-primary/10 border border-primary/25 flex items-center justify-center text-primary">
              <span class="material-icons-outlined">${cat.icon}</span>
            </div>
            <div>
              <div class="flex items-center gap-3 flex-wrap">
                <h3 class="font-display text-2xl text-white tracking-wide">${cat.nameEn}</h3>
                <span class="font-arabic text-xl text-primary font-bold" dir="rtl">${cat.nameAr}</span>
              </div>
              <p class="text-xs text-gray-400 mt-0.5">${cat.taglineEn}</p>
            </div>
          </div>
          <span class="text-xs text-gray-500 uppercase tracking-widest">${filteredItems.length} item${filteredItems.length > 1 ? "s" : ""}</span>
        </div>
        <div class="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
          ${cards}
        </div>
      </div>
    `;
  }).join("");

  if (countEl) {
    countEl.textContent = `${visibleCount} item${visibleCount === 1 ? "" : "s"} shown`;
  }

  if (!sectionsHtml.trim()) {
    container.innerHTML = `
      <div class="glass rounded-2xl p-12 text-center border border-white/10">
        <span class="material-icons-outlined text-5xl text-primary/60 mb-3">search_off</span>
        <h3 class="font-display text-xl text-white mb-2">No menu items found</h3>
        <p class="text-sm text-gray-400 mb-6">Try clearing your search or disabling the Signature filter.</p>
        <button type="button" id="reset-menu-filters" class="px-6 py-2.5 rounded-full btn-gold text-sm font-bold">
          Show Full Menu
        </button>
      </div>
    `;
    document.getElementById("reset-menu-filters")?.addEventListener("click", () => {
      menuState.activeCategory = "all";
      menuState.search = "";
      menuState.signatureOnly = false;
      const searchInput = document.getElementById("menu-search");
      if (searchInput) searchInput.value = "";
      document.getElementById("menu-search-clear")?.classList.add("hidden");
      document.getElementById("menu-sig-toggle")?.classList.remove("bg-primary", "text-espresso", "border-primary", "font-bold");
      document.querySelectorAll("#menu-tabs .menu-tab").forEach((b) => {
        b.classList.toggle("active", b.dataset.cat === "all");
      });
      renderMenu();
    });
    return;
  }

  container.innerHTML = sectionsHtml;

  // Bind add-to-order buttons
  container.querySelectorAll(".add-to-order").forEach((btn) => {
    btn.addEventListener("click", () => {
      addOrderItem({
        key: decodeURIComponent(btn.dataset.addKey),
        en: decodeURIComponent(btn.dataset.addEn),
        ar: decodeURIComponent(btn.dataset.addAr),
        price: parseFloat(btn.dataset.addPrice)
      });
    });
  });
}

/* ---------------- Interactive Order Tray ---------------- */
const orderCart = new Map();

function initOrderTray() {
  const openBtns = document.querySelectorAll("[data-open-tray]");
  const closeBtn = document.getElementById("order-drawer-close");
  const overlay = document.getElementById("order-drawer-overlay");
  const drawer = document.getElementById("order-drawer");
  const clearBtn = document.getElementById("order-clear-btn");
  const waBtn = document.getElementById("order-whatsapp-btn");

  const open = () => {
    drawer?.classList.add("open");
    overlay?.classList.add("open");
    document.body.style.overflow = "hidden";
  };
  const close = () => {
    drawer?.classList.remove("open");
    overlay?.classList.remove("open");
    document.body.style.overflow = "";
  };

  openBtns.forEach((b) => b.addEventListener("click", open));
  closeBtn?.addEventListener("click", close);
  overlay?.addEventListener("click", close);

  clearBtn?.addEventListener("click", () => {
    orderCart.clear();
    renderOrderTray();
    showToast("Order list cleared", "delete_outline");
  });

  waBtn?.addEventListener("click", () => {
    if (!orderCart.size) {
      showToast("Add items from the menu first", "info");
      return;
    }
    let total = 0;
    const lines = ["Hello ElHofra Cafe! I'd like to order:"];
    orderCart.forEach((entry) => {
      const sub = entry.price * entry.qty;
      total += sub;
      lines.push(`• ${entry.qty}x ${entry.en} (${entry.ar}) — ${sub} EGP`);
    });
    lines.push("", `Estimated Total: ${total} EGP`);
    const url = `https://wa.me/${ELHOFRA_CONFIG.whatsappNumber}?text=${encodeURIComponent(lines.join("\n"))}`;
    window.open(url, "_blank", "noopener,noreferrer");
  });

  renderOrderTray();
}

function addOrderItem(item) {
  const existing = orderCart.get(item.key);
  if (existing) {
    existing.qty += 1;
  } else {
    orderCart.set(item.key, { ...item, qty: 1 });
  }
  renderOrderTray();
  showToast(`Added ${item.en} to your order`, "shopping_bag");
}

function updateOrderQty(key, delta) {
  const existing = orderCart.get(key);
  if (!existing) return;
  existing.qty += delta;
  if (existing.qty <= 0) orderCart.delete(key);
  renderOrderTray();
}

function renderOrderTray() {
  const listEl = document.getElementById("order-items-list");
  const totalEl = document.getElementById("order-total-amount");
  const badges = document.querySelectorAll("[data-tray-count]");
  const fab = document.getElementById("floating-tray-btn");

  let count = 0;
  let total = 0;
  orderCart.forEach((entry) => {
    count += entry.qty;
    total += entry.qty * entry.price;
  });

  badges.forEach((b) => {
    b.textContent = count;
    b.classList.toggle("hidden", count === 0);
  });
  if (fab) fab.classList.toggle("hidden", count === 0);
  if (totalEl) totalEl.textContent = `${total} EGP`;
  if (!listEl) return;

  if (!orderCart.size) {
    listEl.innerHTML = `
      <div class="text-center py-12 px-4">
        <span class="material-icons-outlined text-5xl text-white/15 mb-3">local_cafe</span>
        <p class="text-sm text-gray-400">Your order list is empty.</p>
        <p class="text-xs text-gray-500 mt-1">Tap <strong class="text-primary">+ Add</strong> on any menu item to build your order and send it via WhatsApp.</p>
      </div>
    `;
    return;
  }

  const rows = [];
  orderCart.forEach((entry, key) => {
    rows.push(`
      <div class="flex items-center justify-between gap-3 p-3.5 rounded-xl bg-white/5 border border-white/10">
        <div class="min-w-0">
          <p class="text-sm font-semibold text-white truncate">${entry.en}</p>
          <p class="text-xs font-arabic text-primary/90 truncate" dir="rtl">${entry.ar}</p>
          <p class="text-xs text-gray-400 mt-1 tabular-nums">${entry.price} EGP each</p>
        </div>
        <div class="flex items-center gap-2 shrink-0">
          <button type="button" data-qty-key="${encodeURIComponent(key)}" data-qty-delta="-1" class="w-7 h-7 rounded-full bg-white/10 hover:bg-primary hover:text-espresso flex items-center justify-center transition-colors">
            <span class="material-icons-outlined text-sm">remove</span>
          </button>
          <span class="text-sm font-bold w-5 text-center tabular-nums">${entry.qty}</span>
          <button type="button" data-qty-key="${encodeURIComponent(key)}" data-qty-delta="1" class="w-7 h-7 rounded-full bg-white/10 hover:bg-primary hover:text-espresso flex items-center justify-center transition-colors">
            <span class="material-icons-outlined text-sm">add</span>
          </button>
        </div>
      </div>
    `);
  });
  listEl.innerHTML = rows.join("");

  listEl.querySelectorAll("[data-qty-key]").forEach((btn) => {
    btn.addEventListener("click", () => {
      updateOrderQty(decodeURIComponent(btn.dataset.qtyKey), parseInt(btn.dataset.qtyDelta, 10));
    });
  });
}

/* ---------------- Original Menu Lightbox ---------------- */
function initMenuLightbox() {
  const modal = document.getElementById("menu-lightbox");
  const img = document.getElementById("lightbox-img");
  const title = document.getElementById("lightbox-title");
  const closeBtn = document.getElementById("lightbox-close");
  if (!modal || !img) return;

  document.querySelectorAll("[data-lightbox-src]").forEach((trigger) => {
    trigger.addEventListener("click", () => {
      img.src = trigger.dataset.lightboxSrc;
      if (title) title.textContent = trigger.dataset.lightboxTitle || "Original Menu";
      modal.classList.add("open");
      document.body.style.overflow = "hidden";
    });
  });

  const close = () => {
    modal.classList.remove("open");
    document.body.style.overflow = "";
  };

  closeBtn?.addEventListener("click", close);
  modal.addEventListener("click", (e) => {
    if (e.target === modal) close();
  });
  document.addEventListener("keydown", (e) => {
    if (e.key === "Escape" && modal.classList.contains("open")) close();
  });
}

/* ---------------- Reservation Form ---------------- */
function initReservationForm() {
  const form = document.getElementById("reservation-form");
  const confirmModal = document.getElementById("reservation-modal");
  const closeBtn = document.getElementById("reservation-modal-close");
  const summaryEl = document.getElementById("reservation-summary");
  const waConfirmBtn = document.getElementById("reservation-whatsapp-btn");
  if (!form) return;

  // Set default date to today
  const dateInput = form.querySelector("input[name='date']");
  if (dateInput && !dateInput.value) {
    const today = new Date().toISOString().split("T")[0];
    dateInput.value = today;
    dateInput.min = today;
  }

  form.addEventListener("submit", (e) => {
    e.preventDefault();
    const data = new FormData(form);
    const name = (data.get("name") || "").toString().trim();
    const phone = (data.get("phone") || "").toString().trim();
    const service = (data.get("service") || "Lounge Table").toString();
    const date = (data.get("date") || "").toString();
    const time = (data.get("time") || "").toString();
    const guests = (data.get("guests") || "2").toString();
    const notes = (data.get("notes") || "").toString().trim();

    if (!name) {
      showToast("Please enter your full name", "error_outline");
      return;
    }

    const msgLines = [
      `Hello ElHofra Cafe! I'd like to reserve a spot:`,
      `• Name: ${name}`,
      phone ? `• Phone: ${phone}` : null,
      `• Experience: ${service}`,
      date ? `• Date: ${date}` : null,
      time ? `• Time: ${time}` : null,
      `• Guests: ${guests}`,
      notes ? `• Notes: ${notes}` : null
    ].filter(Boolean);

    const waUrl = `https://wa.me/${ELHOFRA_CONFIG.whatsappNumber}?text=${encodeURIComponent(msgLines.join("\n"))}`;

    if (summaryEl) {
      summaryEl.innerHTML = `
        <div class="space-y-2 text-sm text-gray-300">
          <div class="flex justify-between gap-4"><span class="text-gray-500">Guest</span><span class="font-semibold text-white">${name}</span></div>
          <div class="flex justify-between gap-4"><span class="text-gray-500">Experience</span><span class="text-primary font-semibold">${service}</span></div>
          ${date ? `<div class="flex justify-between gap-4"><span class="text-gray-500">Date</span><span>${date}</span></div>` : ""}
          ${time ? `<div class="flex justify-between gap-4"><span class="text-gray-500">Time</span><span>${time}</span></div>` : ""}
          <div class="flex justify-between gap-4"><span class="text-gray-500">Party Size</span><span>${guests} guest${guests === "1" ? "" : "s"}</span></div>
        </div>
      `;
    }
    if (waConfirmBtn) waConfirmBtn.href = waUrl;
    if (confirmModal) {
      confirmModal.classList.add("open");
      document.body.style.overflow = "hidden";
    } else {
      showToast("Reservation request ready! Opening WhatsApp...", "event_available");
      window.open(waUrl, "_blank", "noopener,noreferrer");
    }
  });

  const closeModal = () => {
    confirmModal?.classList.remove("open");
    document.body.style.overflow = "";
  };
  closeBtn?.addEventListener("click", closeModal);
  confirmModal?.addEventListener("click", (e) => {
    if (e.target === confirmModal) closeModal();
  });
}

/* ---------------- Back to Top ---------------- */
function initBackToTop() {
  const btn = document.getElementById("back-to-top");
  if (!btn) return;
  window.addEventListener("scroll", () => {
    btn.classList.toggle("visible", window.scrollY > 520);
  }, { passive: true });
  btn.addEventListener("click", () => {
    window.scrollTo({ top: 0, behavior: "smooth" });
  });
}

/* ---------------- Dynamic Year ---------------- */
function initYearStamp() {
  document.querySelectorAll("[data-year]").forEach((el) => {
    el.textContent = new Date().getFullYear();
  });
}
