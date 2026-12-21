/**
 * ElHofra Cafe — Interactive Frontend Logic
 * - Dark / Light (White) Mode toggle with localStorage persistence
 * - Full Bilingual Support (English / Arabic) with LTR / RTL switching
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
    tiktok: "https://www.tiktok.com/@elhofracafe0?_r=1&_t=ZS-9COhynNUW72",
    whatsapp: "https://wa.me/201024217823"
  }
};

/* ---------------- Bilingual Dictionary (EN / AR) ---------------- */
const I18N = {
  en: {
    nav_home: "Home",
    nav_signatures: "Signatures",
    nav_menu: "Menu",
    nav_gaming: "PS5 Lounge",
    nav_spaces: "Spaces",
    nav_booking_page: "Booking Page",
    nav_reserve: "Reserve",
    nav_view_menu: "View Menu",
    drawer_quick_reserve: "Quick Reserve",
    drawer_book_spot: "Book Your Spot",

    hero_badge: "Miami, Alexandria • Open 24/7",
    hero_subtitle: "Artisanal specialty coffee, signature cocktails, indulgent desserts, and private 4K PS5 gaming arenas crafted for unforgettable nights.",
    hero_cta_menu: "Explore Full Menu",
    hero_cta_book: "Book Experience",
    hero_follow: "Follow Us",

    stat_categories: "Menu Categories",
    stat_items: "Drinks & Desserts",
    stat_gaming: "OLED PS5 Arenas",
    stat_close: "Always Open",

    sig_eyebrow: "Crafted For Taste",
    sig_title_1: "Specialty",
    sig_title_2: "Signatures",
    sig_desc: "From rich double espresso pulls to chilled Spanish lattes and decadent molten lava cakes, every order is crafted fresh to elevate your lounge experience.",
    sig_c1_price: "From 45 EGP",
    sig_c1_title: "Signature Espresso",
    sig_c1_desc: "Rich, velvety crema and bold aroma. The beating heart of ElHofra.",
    sig_c2_price: "From 65 EGP",
    sig_c2_title: "Amber Gold Latte",
    sig_c2_desc: "Silky microfoam, espresso balance, and warm spiced sweetness.",
    sig_c3_price: "Best Seller • 90 EGP",
    sig_c3_title: "Iced Spanish Latte",
    sig_c3_desc: "Slow-poured espresso swirling through chilled sweetened milk.",
    sig_banner_eyebrow: "Sweet & Refreshing",
    sig_banner_title: "Cocktails, Mojitos & Warm Desserts",
    sig_banner_desc: "Pair your session with our signature ElHofra Cocktail, ice-cold Red Bull Mojito, ElHofra Loaded Milkshake, or fresh-from-the-oven Molten Lava Cake & Om Ali.",
    sig_banner_btn1: "Browse Full Menu",
    sig_banner_btn2: "View Menu Card",

    menu_eyebrow: "Official Menu • المنيو الرسمي",
    menu_title_1: "ElHofra",
    menu_title_2: "Menu",
    menu_desc: "Browse every drink, cocktail, milkshake, and dessert with live prices in EGP. Tap + Add to build your order and send it directly to us via WhatsApp.",
    menu_search_placeholder: "Search English or Arabic (e.g. Spanish Latte, موهيتو, مولتن)...",
    menu_sig_only: "Signatures Only",
    menu_scan1: "Scan 1",
    menu_scan2: "Scan 2",
    menu_my_order: "My Order",
    menu_all: "All",
    menu_currency: "EGP",
    menu_currency_note: "All prices in EGP (ج.م)",
    menu_add: "Add",
    menu_no_results: "No menu items found",
    menu_no_results_desc: "Try clearing your search or disabling the Signature filter.",
    menu_reset: "Show Full Menu",
    menu_hotline_title: "Order Hotline & Direct Delivery",
    menu_hotline_desc: "Have a question about our menu or want to pre-order before your PS5 session?",
    menu_shown: (n) => `${n} item${n === 1 ? "" : "s"} shown`,
    menu_items_count: (n) => `${n} item${n > 1 ? "s" : ""}`,

    gaming_badge: "Premium Gaming Arena",
    gaming_title_1: "The Private PS5",
    gaming_title_2: "Lounge",
    gaming_desc: "Experience next-gen gaming in semi-private luxury booths equipped with 4K OLED high-refresh screens, DualSense controllers, and ergonomic seating built for marathon matches.",
    gaming_f1: "Ultra-Low Latency 4K OLED Screens",
    gaming_f2: "Private Ergonomic Leather Seating",
    gaming_f3: "Direct-to-Booth Coffee & Snack Service",
    gaming_cta: "Reserve a PS5 Booth",

    lounge_eyebrow: "Atmosphere & Comfort",
    lounge_title_1: "Designed to",
    lounge_title_2: "Unwind",
    lounge_c1_tag: "Private Groups",
    lounge_c1_title: "Family Enclave",
    lounge_c1_desc: "Spacious, warm, and semi-private seating crafted for family gatherings, celebrations, and group hangouts.",
    lounge_c2_tag: "Relax & Sip",
    lounge_c2_title: "Plush Comfy Corners",
    lounge_c2_desc: "Sink into deep designer armchairs with moody amber lighting — ideal for quiet conversations, study, or late-night coffee.",

    res_eyebrow: "Instant WhatsApp Booking",
    res_title_1: "Make a",
    res_title_2: "Reservation",
    res_desc: "Secure your table, family enclave, or PS5 gaming booth in seconds.",
    res_name: "Full Name *",
    res_name_ph: "Your full name",
    res_phone: "Phone Number",
    res_phone_ph: "010 xxxx xxxx",
    res_service: "Experience Type",
    res_opt_1: "Coffee & Lounge Table",
    res_opt_2: "PS5 Gaming Booth (4K OLED)",
    res_opt_3: "Family Enclave (Private)",
    res_opt_4: "Private Celebration / Event",
    res_guests: "Number of Guests",
    res_date: "Preferred Date",
    res_time: "Preferred Time",
    res_notes: "Special Requests",
    res_notes_ph: "Birthday surprise, preferred game title, seating preference...",
    res_submit: "Confirm Reservation",
    res_modal_title: "Reservation Ready!",
    res_modal_desc: "Tap below to send your reservation request directly to our team on WhatsApp for instant confirmation.",
    res_modal_wa: "Send via WhatsApp",
    res_modal_close: "Close",
    res_sum_guest: "Guest",
    res_sum_exp: "Experience",
    res_sum_date: "Date",
    res_sum_time: "Time",
    res_sum_party: "Party Size",
    res_page_hero_1: "WHERE",
    res_page_hero_2: "LUXURY",
    res_page_hero_3: "MEETS THE ARENA",
    res_page_desc: "Choose your zone — from private 4K OLED PS5 gaming arenas to plush family enclaves — and confirm instantly via WhatsApp.",

    order_title: "Your Order",
    order_empty: "Your order list is empty.",
    order_empty_hint: "Tap + Add on any menu item to build your order and send it via WhatsApp.",
    order_each: "EGP each",
    order_total: "Estimated Total",
    order_wa: "Send Order via WhatsApp",
    order_clear: "Clear Order List",
    order_fab: "Order",

    footer_about: "Elevating Alexandria's cafe scene with artisanal specialty coffee, refreshing cocktails, and high-end PS5 gaming lounges.",
    footer_explore: "Explore",
    footer_contact: "Visit & Contact",
    footer_hours: "Hours & Socials",
    footer_mon_thu: "Every Day",
    footer_fri_sun: "Holidays & Weekends",
    footer_address: "Atlas Street, Miami, Alexandria, Egypt, 21614",
    footer_rights: "ELHOFRA CAFE & LOUNGE. ALL RIGHTS RESERVED.",

    toast_added: (name) => `Added ${name} to your order`,
    toast_cleared: "Order list cleared",
    toast_add_first: "Add items from the menu first",
    toast_enter_name: "Please enter your full name",
    toast_theme_light: "Light mode enabled",
    toast_theme_dark: "Dark mode enabled",
    toast_lang_ar: "تم التبديل إلى العربية",
    toast_lang_en: "Switched to English",
    lang_btn_label: "عربي"
  },
  ar: {
    nav_home: "الرئيسية",
    nav_signatures: "المميز",
    nav_menu: "المنيو",
    nav_gaming: "صالة PS5",
    nav_spaces: "الجلسات",
    nav_booking_page: "صفحة الحجز",
    nav_reserve: "احجز الآن",
    nav_view_menu: "تصفح المنيو",
    drawer_quick_reserve: "حجز سريع",
    drawer_book_spot: "احجز مكانك الآن",

    hero_badge: "ميامي، الإسكندرية • مفتوح 24/7",
    hero_subtitle: "قهوة مختصة، كوكتيلات وموهيتو منعشة، حلويات ساخنة، وصالات بلايستيشن 5 خاصة بدقة 4K لسهرات لا تُنسى.",
    hero_cta_menu: "تصفح المنيو الكامل",
    hero_cta_book: "احجز تجربتك",
    hero_follow: "تابعنا",

    stat_categories: "أقسام المنيو",
    stat_items: "مشروب وحلوى",
    stat_gaming: "صالات PS5 OLED",
    stat_close: "مفتوح دائماً",

    sig_eyebrow: "مُحضرة بشغف",
    sig_title_1: "مشروباتنا",
    sig_title_2: "المميزة",
    sig_desc: "من الإسبريسو الغني إلى السبانش لاتيه المثلج والمولتن كيك الساخن، كل طلب يُحضّر طازجاً ليرتقي بتجربتك.",
    sig_c1_price: "يبدأ من 45 ج.م",
    sig_c1_title: "إسبريسو الحفرة",
    sig_c1_desc: "كريمة ذهبية غنية ومذاق قوي أصيل. قلب الحفرة النابض.",
    sig_c2_price: "يبدأ من 65 ج.م",
    sig_c2_title: "أمبر جولد لاتيه",
    sig_c2_desc: "رغوة ناعمة وتوازن مثالي بين الإسبريسو ولمسة الكراميل.",
    sig_c3_price: "الأكثر طلباً • 90 ج.م",
    sig_c3_title: "سبانش لاتيه مثلج",
    sig_c3_desc: "إسبريسو غني ممزوج بالحليب البارد والمحلى على الثلج.",
    sig_banner_eyebrow: "انتعاش وحلويات",
    sig_banner_title: "كوكتيلات، موهيتو وحلويات ساخنة",
    sig_banner_desc: "أكمل جلستك مع كوكتيل الحفرة المميز، موهيتو ريد بول، ميلك شيك الحفرة، أو مولتن كيك وأم علي بالمكسرات والنوتيلا.",
    sig_banner_btn1: "تصفح المنيو الكامل",
    sig_banner_btn2: "عرض صورة المنيو",

    menu_eyebrow: "المنيو الرسمي • Official Menu",
    menu_title_1: "منيو",
    menu_title_2: "الحفرة",
    menu_desc: "تصفح جميع المشروبات، الكوكتيلات، الميلك شيك والحلويات بالأسعار بالجنيه المصري. اضغط + إضافة لتجهيز طلبك وإرساله مباشرة عبر واتساب.",
    menu_search_placeholder: "ابحث بالعربي أو الإنجليزي (مثال: موهيتو، مولتن، Spanish Latte)...",
    menu_sig_only: "المميز فقط",
    menu_scan1: "صورة 1",
    menu_scan2: "صورة 2",
    menu_my_order: "طلبي",
    menu_all: "الكل",
    menu_currency: "ج.م",
    menu_currency_note: "جميع الأسعار بالجنيه المصري (EGP)",
    menu_add: "إضافة",
    menu_no_results: "لا توجد نتائج مطابقة",
    menu_no_results_desc: "جرّب مسح البحث أو إلغاء فلتر المميز فقط.",
    menu_reset: "عرض المنيو بالكامل",
    menu_hotline_title: "خط الطلبات والتوصيل المباشر",
    menu_hotline_desc: "هل لديك سؤال عن المنيو أو تريد تجهيز طلبك قبل جلسة البلايستيشن؟",
    menu_shown: (n) => `تم عرض ${n} صنف`,
    menu_items_count: (n) => `${n} صنف`,

    gaming_badge: "صالة ألعاب فاخرة",
    gaming_title_1: "صالة PS5",
    gaming_title_2: "الخاصة",
    gaming_desc: "استمتع بتجربة لعب استثنائية في كبائن شبه خاصة مجهزة بشاشات 4K OLED، وأذرع DualSense، ومقاعد جلدية مريحة لأطول الجلسات.",
    gaming_f1: "شاشات 4K OLED سريعة الاستجابة",
    gaming_f2: "مقاعد جلدية فاخرة ومريحة",
    gaming_f3: "خدمة توصيل القهوة والمشروبات مباشرة إلى الكابينة",
    gaming_cta: "احجز كابينة PS5",

    lounge_eyebrow: "الراحة والفخامة",
    lounge_title_1: "مصممة",
    lounge_title_2: "لراحتك",
    lounge_c1_tag: "مجموعات وعائلات",
    lounge_c1_title: "جلسة العائلة الخاصة",
    lounge_c1_desc: "مساحات واسعة ودافئة وشبه خاصة مثالية للتجمعات العائلية والاحتفالات والأصدقاء.",
    lounge_c2_tag: "استرخاء وهدوء",
    lounge_c2_title: "زوايا مريحة وهادئة",
    lounge_c2_desc: "كراسي فاخرة وإضاءة دافئة مثالية للحديث الهادئ، المذاكرة، أو فنجان قهوة مسائي.",

    res_eyebrow: "حجز فوري عبر واتساب",
    res_title_1: "احجز",
    res_title_2: "مكانك",
    res_desc: "احجز طاولتك أو جلسة العائلة أو كابينة PS5 خلال ثوانٍ.",
    res_name: "الاسم بالكامل *",
    res_name_ph: "اكتب اسمك بالكامل",
    res_phone: "رقم الهاتف",
    res_phone_ph: "010 xxxx xxxx",
    res_service: "نوع الجلسة",
    res_opt_1: "طاولة قهوة ولاونج",
    res_opt_2: "كابينة بلايستيشن 5 (4K OLED)",
    res_opt_3: "جلسة عائلية خاصة",
    res_opt_4: "مناسبة / احتفال خاص",
    res_guests: "عدد الأفراد",
    res_date: "التاريخ المفضل",
    res_time: "الوقت المفضل",
    res_notes: "ملاحظات إضافية",
    res_notes_ph: "عيد ميلاد، لعبة معينة، تفضيل مكان الجلوس...",
    res_submit: "تأكيد الحجز",
    res_modal_title: "طلب الحجز جاهز!",
    res_modal_desc: "اضغط بالأسفل لإرسال تفاصيل حجزك مباشرة لفريقنا عبر واتساب للتأكيد الفوري.",
    res_modal_wa: "إرسال عبر واتساب",
    res_modal_close: "إغلاق",
    res_sum_guest: "الاسم",
    res_sum_exp: "نوع الجلسة",
    res_sum_date: "التاريخ",
    res_sum_time: "الوقت",
    res_sum_party: "عدد الأفراد",
    res_page_hero_1: "حيث تلتقي",
    res_page_hero_2: "الفخامة",
    res_page_hero_3: "مع ساحة اللعب",
    res_page_desc: "اختر منطقتك المفضلة من صالات PS5 الخاصة إلى الجلسات العائلية وأكّد حجزك فوراً عبر واتساب.",

    order_title: "قائمة طلبك",
    order_empty: "قائمة طلبك فارغة حالياً.",
    order_empty_hint: "اضغط + إضافة على أي صنف في المنيو لتجميع طلبك وإرساله عبر واتساب.",
    order_each: "ج.م للواحد",
    order_total: "الإجمالي التقريبي",
    order_wa: "إرسال الطلب عبر واتساب",
    order_clear: "مسح الطلب",
    order_fab: "طلبي",

    footer_about: "نعيد تعريف تجربة الكافيه في الإسكندرية بالقهوة المختصة، الكوكتيلات المنعشة، وصالات بلايستيشن 5 الفاخرة.",
    footer_explore: "روابط سريعة",
    footer_contact: "الموقع والتواصل",
    footer_hours: "ساعات العمل والتواصل",
    footer_mon_thu: "كل يوم",
    footer_fri_sun: "العطلات ونهاية الأسبوع",
    footer_address: "شارع أطلس، ميامي، الإسكندرية، مصر، 21614",
    footer_rights: "الحفرة كافيه ولاونج. جميع الحقوق محفوظة.",

    toast_added: (name) => `تمت إضافة ${name} إلى طلبك`,
    toast_cleared: "تم مسح قائمة الطلب",
    toast_add_first: "أضف أصنافاً من المنيو أولاً",
    toast_enter_name: "يرجى إدخال الاسم بالكامل",
    toast_theme_light: "تم تفعيل الوضع الفاتح",
    toast_theme_dark: "تم تفعيل الوضع الداكن",
    toast_lang_ar: "تم التبديل إلى العربية",
    toast_lang_en: "Switched to English",
    lang_btn_label: "EN"
  }
};

let currentLang = localStorage.getItem("elhofra-lang") || "en";
let currentTheme = localStorage.getItem("elhofra-theme") || "dark";

function t(key) {
  return (I18N[currentLang] && I18N[currentLang][key]) ?? I18N.en[key] ?? key;
}

/* ---------------- Initialize App ---------------- */
document.addEventListener("DOMContentLoaded", () => {
  applyTheme(currentTheme, false);
  applyLanguage(currentLang, false);
  initThemeToggle();
  initLanguageToggle();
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

/* ---------------- Dark / Light Mode Controller ---------------- */
function applyTheme(theme, notify = true) {
  currentTheme = theme === "light" ? "light" : "dark";
  const html = document.documentElement;
  if (currentTheme === "light") {
    html.classList.add("light");
    html.classList.remove("dark");
  } else {
    html.classList.remove("light");
    html.classList.add("dark");
  }
  localStorage.setItem("elhofra-theme", currentTheme);

  const metaTheme = document.querySelector('meta[name="theme-color"]');
  if (metaTheme) metaTheme.setAttribute("content", currentTheme === "light" ? "#FAF7F2" : "#0A0807");

  document.querySelectorAll("[data-theme-icon]").forEach((el) => {
    el.textContent = currentTheme === "light" ? "dark_mode" : "light_mode";
  });
  document.querySelectorAll("[data-theme-toggle]").forEach((btn) => {
    btn.setAttribute("title", currentTheme === "light" ? "Switch to Dark Mode" : "Switch to Light Mode");
    btn.setAttribute("aria-label", currentTheme === "light" ? "Switch to Dark Mode" : "Switch to Light Mode");
  });

  if (notify) {
    showToast(currentTheme === "light" ? t("toast_theme_light") : t("toast_theme_dark"), currentTheme === "light" ? "light_mode" : "dark_mode");
  }
}

function initThemeToggle() {
  document.querySelectorAll("[data-theme-toggle]").forEach((btn) => {
    btn.addEventListener("click", () => {
      applyTheme(currentTheme === "light" ? "dark" : "light", true);
    });
  });
}

/* ---------------- Bilingual (EN / AR) Controller ---------------- */
function applyLanguage(lang, notify = true) {
  currentLang = lang === "ar" ? "ar" : "en";
  const html = document.documentElement;
  html.lang = currentLang;
  html.dir = currentLang === "ar" ? "rtl" : "ltr";
  localStorage.setItem("elhofra-lang", currentLang);

  // Translate static text nodes
  document.querySelectorAll("[data-i18n]").forEach((el) => {
    const key = el.getAttribute("data-i18n");
    const val = t(key);
    if (typeof val === "string") el.textContent = val;
  });

  // Translate placeholders
  document.querySelectorAll("[data-i18n-placeholder]").forEach((el) => {
    const key = el.getAttribute("data-i18n-placeholder");
    const val = t(key);
    if (typeof val === "string") el.setAttribute("placeholder", val);
  });

  // Update language button labels
  document.querySelectorAll("[data-lang-label]").forEach((el) => {
    el.textContent = t("lang_btn_label");
  });

  // Re-render dynamic components if initialized
  if (document.getElementById("menu-tabs") && typeof ELHOFRA_MENU !== "undefined") {
    renderMenuTabs();
    renderMenu();
  }
  renderOrderTray();

  if (notify) {
    showToast(currentLang === "ar" ? t("toast_lang_ar") : t("toast_lang_en"), "translate");
  }
}

function initLanguageToggle() {
  document.querySelectorAll("[data-lang-toggle]").forEach((btn) => {
    btn.addEventListener("click", () => {
      applyLanguage(currentLang === "en" ? "ar" : "en", true);
    });
  });
}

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

function renderMenuTabs() {
  const tabsContainer = document.getElementById("menu-tabs");
  if (!tabsContainer || typeof ELHOFRA_MENU === "undefined") return;

  const totalItems = ELHOFRA_MENU.reduce((acc, c) => acc + c.items.length, 0);
  const allActive = menuState.activeCategory === "all" ? "active" : "";
  const allTab = `
    <button class="menu-tab ${allActive} px-4 py-2.5 rounded-full text-xs sm:text-sm font-medium inline-flex items-center gap-2" data-cat="all">
      <span class="material-icons-outlined text-base">restaurant_menu</span>
      <span>${t("menu_all")} (${totalItems})</span>
    </button>
  `;
  const catTabs = ELHOFRA_MENU.map((cat) => {
    const active = menuState.activeCategory === cat.id ? "active" : "";
    const primaryLabel = currentLang === "ar" ? cat.nameAr : cat.nameEn;
    const secondaryLabel = currentLang === "ar" ? cat.nameEn : cat.nameAr;
    return `
      <button class="menu-tab ${active} px-4 py-2.5 rounded-full text-xs sm:text-sm font-medium inline-flex items-center gap-2" data-cat="${cat.id}">
        <span class="material-icons-outlined text-base">${cat.icon}</span>
        <span>${primaryLabel}</span>
        <span class="opacity-70 hidden sm:inline text-[11px]">• ${secondaryLabel}</span>
      </button>
    `;
  }).join("");
  tabsContainer.innerHTML = allTab + catTabs;

  tabsContainer.querySelectorAll(".menu-tab").forEach((btn) => {
    btn.addEventListener("click", () => {
      tabsContainer.querySelectorAll(".menu-tab").forEach((b) => b.classList.remove("active"));
      btn.classList.add("active");
      menuState.activeCategory = btn.dataset.cat;
      renderMenu();
    });
  });
}

function initMenuExplorer() {
  const container = document.getElementById("menu-grid");
  const tabsContainer = document.getElementById("menu-tabs");
  const searchInput = document.getElementById("menu-search");
  const sigToggle = document.getElementById("menu-sig-toggle");
  const clearBtn = document.getElementById("menu-search-clear");
  if (!container || !tabsContainer || typeof ELHOFRA_MENU === "undefined") return;

  renderMenuTabs();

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

function getMenuItemImage(catId, item) {
  if (item.image) return item.image;
  const en = (item.en || "").toLowerCase();
  if (catId === "coffee") {
    if (/(latte|cappuccino|mocha|chocolate|cortado|macchiato|nutella|mix|hazelnut|french)/.test(en)) {
      return "Static/images/amber-latte.jpg";
    }
    return "Static/images/espresso-signature.jpg";
  }
  const map = {
    "iced-coffee": "Static/images/cold-brew.jpg",
    "hot-drinks": "Static/images/menu-hot-drinks.jpg",
    "cocktails": "Static/images/menu-cocktails.jpg",
    "fresh-juices": "Static/images/menu-fresh-juices.jpg",
    "mojito": "Static/images/cocktails-desserts.jpg",
    "smoothies": "Static/images/menu-cocktails.jpg",
    "milkshakes": "Static/images/menu-milkshakes.jpg",
    "desserts": "Static/images/menu-desserts.jpg",
    "soft-drinks": "Static/images/menu-fresh-juices.jpg",
    "extras": "Static/images/espresso-signature.jpg"
  };
  return map[catId] || "Static/images/cocktails-desserts.jpg";
}

function renderMenu() {
  const container = document.getElementById("menu-grid");
  const countEl = document.getElementById("menu-result-count");
  if (!container) return;

  const isAr = currentLang === "ar";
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
        const primaryName = isAr ? item.ar : item.en;
        const secondaryName = isAr ? item.en : item.ar;
        const imgSrc = getMenuItemImage(cat.id, item);
        const badgeLabel = isAr ? "مميز" : (item.noteEn && ["Best Seller", "Gamer's Choice", "Winter Favorite", "House Signature"].includes(item.noteEn) ? item.noteEn : "Signature");
        const sigOverlay = item.signature
          ? `<span class="menu-sig-pill absolute top-3 start-3 inline-flex items-center gap-1 text-[10px] font-bold uppercase tracking-wider px-2.5 py-1 rounded-full">
               <span class="material-icons-outlined text-[12px]">star</span>
               ${badgeLabel}
             </span>`
          : "";
        const subDescEn = item.noteEn && !["Best Seller", "Gamer's Choice", "Winter Favorite", "House Signature"].includes(item.noteEn) ? item.noteEn : "";
        const subDescAr = item.noteAr || "";
        return `
          <div class="menu-item-card ${item.signature ? "is-signature" : ""} flex flex-col justify-between">
            <div class="menu-item-media">
              <img src="${imgSrc}" alt="${primaryName}" loading="lazy" decoding="async" />
              <div class="absolute inset-0 bg-gradient-to-t from-black/70 via-black/10 to-transparent pointer-events-none"></div>
              ${sigOverlay}
              <div class="menu-price-pill absolute bottom-2.5 end-2.5 px-3 py-1 rounded-full text-xs sm:text-sm font-bold tabular-nums">
                ${item.price} <span class="text-[10px] font-medium opacity-85">${t("menu_currency")}</span>
              </div>
            </div>
            <div class="p-4 flex flex-col flex-1 justify-between gap-3">
              <div>
                <h4 class="text-white font-semibold text-sm sm:text-base leading-snug">${primaryName}</h4>
                <p class="${isAr ? "font-sans" : "font-arabic"} text-primary/90 text-xs sm:text-sm leading-snug mt-0.5">${secondaryName}</p>
                ${subDescEn || subDescAr ? `
                  <div class="mt-2 pt-2 border-t border-white/5 text-xs text-gray-400 space-y-0.5">
                    ${isAr ? (subDescAr ? `<p>${subDescAr}</p>` : "") : (subDescEn ? `<p>${subDescEn}</p>` : "")}
                    ${isAr ? (subDescEn ? `<p class="opacity-80">${subDescEn}</p>` : "") : (subDescAr ? `<p class="font-arabic opacity-85" dir="rtl">${subDescAr}</p>` : "")}
                  </div>
                ` : ""}
              </div>
              <div class="flex items-center justify-between pt-2.5 border-t border-white/5">
                <span class="text-[11px] text-gray-500 uppercase tracking-wider truncate">${isAr ? cat.nameAr : cat.nameEn}</span>
                <button
                  type="button"
                  data-add-key="${encodeURIComponent(key)}"
                  data-add-en="${encodeURIComponent(item.en)}"
                  data-add-ar="${encodeURIComponent(item.ar)}"
                  data-add-price="${item.price}"
                  class="add-to-order shrink-0 inline-flex items-center gap-1 px-3.5 py-1.5 rounded-full text-xs font-semibold bg-white/5 border border-white/10 text-gray-200 hover:bg-primary hover:text-espresso hover:border-primary transition-all active:scale-95">
                  <span class="material-icons-outlined text-sm">add</span>
                  <span>${t("menu_add")}</span>
                </button>
              </div>
            </div>
          </div>
        `;
      })
      .join("");

    const catTitle = isAr ? cat.nameAr : cat.nameEn;
    const catAlt = isAr ? cat.nameEn : cat.nameAr;
    const catTag = isAr ? cat.taglineAr : cat.taglineEn;

    return `
      <div class="mb-12 last:mb-0">
        <div class="flex flex-col sm:flex-row sm:items-end justify-between gap-2 pb-4 mb-6 border-b border-primary/20">
          <div class="flex items-center gap-3">
            <div class="w-11 h-11 rounded-xl bg-primary/10 border border-primary/25 flex items-center justify-center text-primary">
              <span class="material-icons-outlined">${cat.icon}</span>
            </div>
            <div>
              <div class="flex items-center gap-3 flex-wrap">
                <h3 class="font-display text-2xl text-white tracking-wide">${catTitle}</h3>
                <span class="${isAr ? "font-sans text-base" : "font-arabic text-xl"} text-primary font-bold">${catAlt}</span>
              </div>
              <p class="text-xs text-gray-400 mt-0.5">${catTag}</p>
            </div>
          </div>
          <span class="text-xs text-gray-500 uppercase tracking-widest">${t("menu_items_count")(filteredItems.length)}</span>
        </div>
        <div class="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
          ${cards}
        </div>
      </div>
    `;
  }).join("");

  if (countEl) {
    countEl.textContent = t("menu_shown")(visibleCount);
  }

  if (!sectionsHtml.trim()) {
    container.innerHTML = `
      <div class="glass rounded-2xl p-12 text-center border border-white/10">
        <span class="material-icons-outlined text-5xl text-primary/60 mb-3">search_off</span>
        <h3 class="font-display text-xl text-white mb-2">${t("menu_no_results")}</h3>
        <p class="text-sm text-gray-400 mb-6">${t("menu_no_results_desc")}</p>
        <button type="button" id="reset-menu-filters" class="px-6 py-2.5 rounded-full btn-gold text-sm font-bold">
          ${t("menu_reset")}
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
      renderMenuTabs();
      renderMenu();
    });
    return;
  }

  container.innerHTML = sectionsHtml;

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
    showToast(t("toast_cleared"), "delete_outline");
  });

  waBtn?.addEventListener("click", () => {
    if (!orderCart.size) {
      showToast(t("toast_add_first"), "info");
      return;
    }
    let total = 0;
    const isAr = currentLang === "ar";
    const lines = [isAr ? "مرحباً الحفرة كافيه! أود طلب:" : "Hello ElHofra Cafe! I'd like to order:"];
    orderCart.forEach((entry) => {
      const sub = entry.price * entry.qty;
      total += sub;
      lines.push(
        isAr
          ? `• ${entry.qty}x ${entry.ar} (${entry.en}) — ${sub} ج.م`
          : `• ${entry.qty}x ${entry.en} (${entry.ar}) — ${sub} EGP`
      );
    });
    lines.push("", isAr ? `الإجمالي التقريبي: ${total} ج.م` : `Estimated Total: ${total} EGP`);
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
  showToast(t("toast_added")(currentLang === "ar" ? item.ar : item.en), "shopping_bag");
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
  const isAr = currentLang === "ar";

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
  if (totalEl) totalEl.textContent = `${total} ${t("menu_currency")}`;
  if (!listEl) return;

  if (!orderCart.size) {
    listEl.innerHTML = `
      <div class="text-center py-12 px-4">
        <span class="material-icons-outlined text-5xl text-white/15 mb-3">local_cafe</span>
        <p class="text-sm text-gray-400">${t("order_empty")}</p>
        <p class="text-xs text-gray-500 mt-1">${t("order_empty_hint")}</p>
      </div>
    `;
    return;
  }

  const rows = [];
  orderCart.forEach((entry, key) => {
    rows.push(`
      <div class="flex items-center justify-between gap-3 p-3.5 rounded-xl bg-white/5 border border-white/10">
        <div class="min-w-0">
          <p class="text-sm font-semibold text-white truncate">${isAr ? entry.ar : entry.en}</p>
          <p class="text-xs ${isAr ? "font-sans" : "font-arabic"} text-primary/90 truncate">${isAr ? entry.en : entry.ar}</p>
          <p class="text-xs text-gray-400 mt-1 tabular-nums">${entry.price} ${t("order_each")}</p>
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

  const dateInput = form.querySelector("input[name='date']");
  if (dateInput && !dateInput.value) {
    const today = new Date().toISOString().split("T")[0];
    dateInput.value = today;
    dateInput.min = today;
  }

  form.addEventListener("submit", (e) => {
    e.preventDefault();
    const isAr = currentLang === "ar";
    const data = new FormData(form);
    const name = (data.get("name") || "").toString().trim();
    const phone = (data.get("phone") || "").toString().trim();
    const service = (data.get("service") || "Lounge Table").toString();
    const date = (data.get("date") || "").toString();
    const time = (data.get("time") || "").toString();
    const guests = (data.get("guests") || "2").toString();
    const notes = (data.get("notes") || "").toString().trim();

    if (!name) {
      showToast(t("toast_enter_name"), "error_outline");
      return;
    }

    const msgLines = isAr
      ? [
          `مرحباً الحفرة كافيه! أود حجز مكان:`,
          `• الاسم: ${name}`,
          phone ? `• الهاتف: ${phone}` : null,
          `• الجلسة: ${service}`,
          date ? `• التاريخ: ${date}` : null,
          time ? `• الوقت: ${time}` : null,
          `• العدد: ${guests}`,
          notes ? `• ملاحظات: ${notes}` : null
        ].filter(Boolean)
      : [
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
          <div class="flex justify-between gap-4"><span class="text-gray-500">${t("res_sum_guest")}</span><span class="font-semibold">${name}</span></div>
          <div class="flex justify-between gap-4"><span class="text-gray-500">${t("res_sum_exp")}</span><span class="text-primary font-semibold">${service}</span></div>
          ${date ? `<div class="flex justify-between gap-4"><span class="text-gray-500">${t("res_sum_date")}</span><span>${date}</span></div>` : ""}
          ${time ? `<div class="flex justify-between gap-4"><span class="text-gray-500">${t("res_sum_time")}</span><span>${time}</span></div>` : ""}
          <div class="flex justify-between gap-4"><span class="text-gray-500">${t("res_sum_party")}</span><span>${guests}</span></div>
        </div>
      `;
    }
    if (waConfirmBtn) waConfirmBtn.href = waUrl;
    if (confirmModal) {
      confirmModal.classList.add("open");
      document.body.style.overflow = "hidden";
    } else {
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
