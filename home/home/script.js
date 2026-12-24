/* =========================================================
   NOORIZKI KITCHEN — FRONTEND INTERACTION SCRIPT
   Pure Vanilla JavaScript (ES6+), Zero Frameworks
   ========================================================= */

(() => {
  'use strict';

  /* -------------------------------------------------------
     1. SITE CONFIGURATION (Mudah diganti sebelum rilis)
     ------------------------------------------------------- */
  const SITE_CONFIG = {
    brandName: 'Noorizki Kitchen',
    location: 'Rungkut, Surabaya',
    instagramHandle: '@noorizki.kitchen',
    instagramUrl: 'https://www.instagram.com/noorizki.kitchen/',
    // Ganti dengan nomor WhatsApp asli (format internasional tanpa tanda + atau spasi)
    whatsappNumber: '6280000000000',
    whatsappDisplay: '+62 8XX-XXXX-XXXX (Placeholder)',
    storageKey: 'noorizki_kitchen_cart_v1',
  };

  /* -------------------------------------------------------
     2. MEDIA CONFIGURATION (Ganti URL dengan foto asli lokal)
        Tips: Simpan foto asli di folder assets/images/ lalu ubah
        nilai `url` di bawah menjadi path lokal, misalnya:
        url: 'assets/images/hero-bakery.jpg'
     ------------------------------------------------------- */
  const MEDIA_CONFIG = {
    logo: {
      // Kosongkan `url` untuk memakai wordmark tipografi elegan
      url: '',
      localPath: 'assets/images/logo-noorizki.png',
    },
    hero: {
      url: 'https://images.unsplash.com/photo-1509440159596-0249088772ff?auto=format&fit=crop&w=1800&q=85',
      localPath: 'assets/images/hero-bakery.jpg',
    },
    story: {
      url: 'https://images.unsplash.com/photo-1517433670267-08bbd4be890f?auto=format&fit=crop&w=1200&q=80',
      localPath: 'assets/images/our-story.jpg',
    },
    catBolen: {
      url: 'https://images.unsplash.com/photo-1555507036-ab1f4038808a?auto=format&fit=crop&w=1200&q=80',
      localPath: 'assets/images/cat-bolen.jpg',
    },
    catBrownies: {
      url: 'https://images.unsplash.com/photo-1606313564200-e75d5e30476c?auto=format&fit=crop&w=900&q=80',
      localPath: 'assets/images/cat-brownies.jpg',
    },
    catCookies: {
      url: 'https://images.unsplash.com/photo-1558961363-fa8fdf82db35?auto=format&fit=crop&w=900&q=80',
      localPath: 'assets/images/cat-cookies.jpg',
    },
    catSourdough: {
      url: 'https://images.unsplash.com/photo-1549931319-a545dcf3bc73?auto=format&fit=crop&w=900&q=80',
      localPath: 'assets/images/cat-sourdough.jpg',
    },
    catDonuts: {
      url: 'https://images.unsplash.com/photo-1551024601-bec78aea704b?auto=format&fit=crop&w=900&q=80',
      localPath: 'assets/images/cat-donuts.jpg',
    },
    catBread: {
      url: 'https://images.unsplash.com/photo-1586444248902-2f64eddc13df?auto=format&fit=crop&w=900&q=80',
      localPath: 'assets/images/cat-bread.jpg',
    },
    catHampers: {
      url: 'https://images.unsplash.com/photo-1513201099705-a9746e1e201f?auto=format&fit=crop&w=900&q=80',
      localPath: 'assets/images/cat-hampers.jpg',
    },
    hampersFeature: {
      url: 'https://images.unsplash.com/photo-1549465220-1a8b9238cd48?auto=format&fit=crop&w=1400&q=82',
      localPath: 'assets/images/hampers-feature.jpg',
    },
    prodBolen: {
      url: 'https://images.unsplash.com/photo-1530610476181-d83430b64dcd?auto=format&fit=crop&w=900&q=80',
      localPath: 'assets/images/prod-signature-bolen.jpg',
    },
    prodBrownies: {
      url: 'https://images.unsplash.com/photo-1564355808539-22fda35bed7e?auto=format&fit=crop&w=900&q=80',
      localPath: 'assets/images/prod-premium-brownies.jpg',
    },
    prodCookies: {
      url: 'https://images.unsplash.com/photo-1499636136210-6f4ee915583e?auto=format&fit=crop&w=900&q=80',
      localPath: 'assets/images/prod-assorted-cookies.jpg',
    },
    prodDonuts: {
      url: 'https://images.unsplash.com/photo-1527515545081-5db817172677?auto=format&fit=crop&w=900&q=80',
      localPath: 'assets/images/prod-potato-donuts.jpg',
    },
    prodBread: {
      url: 'https://images.unsplash.com/photo-1568254183919-78a4f43a2877?auto=format&fit=crop&w=900&q=80',
      localPath: 'assets/images/prod-fresh-bread.jpg',
    },
    prodSourdough: {
      url: 'https://images.unsplash.com/photo-1585478259715-876acc5be8eb?auto=format&fit=crop&w=900&q=80',
      localPath: 'assets/images/prod-sourdough.jpg',
    },
    prodHamperClassic: {
      url: 'https://images.unsplash.com/photo-1512909006721-3d6018887383?auto=format&fit=crop&w=900&q=80',
      localPath: 'assets/images/prod-hamper-classic.jpg',
    },
    prodHamperSeasonal: {
      url: 'https://images.unsplash.com/photo-1556910103-1c02745aae4d?auto=format&fit=crop&w=900&q=80',
      localPath: 'assets/images/prod-hamper-seasonal.jpg',
    },
    ig1: {
      url: 'https://images.unsplash.com/photo-1509365465985-25d11c17e812?auto=format&fit=crop&w=1000&q=80',
      localPath: 'assets/images/ig-01.jpg',
    },
    ig2: {
      url: 'https://images.unsplash.com/photo-1517686469429-8bdb88b9f907?auto=format&fit=crop&w=900&q=80',
      localPath: 'assets/images/ig-02.jpg',
    },
    ig3: {
      url: 'https://images.unsplash.com/photo-1558326567-98ae24055f6b?auto=format&fit=crop&w=1100&q=80',
      localPath: 'assets/images/ig-03.jpg',
    },
    ig4: {
      url: 'https://images.unsplash.com/photo-1495147466023-ac5c588e2e94?auto=format&fit=crop&w=900&q=80',
      localPath: 'assets/images/ig-04.jpg',
    },
    ig5: {
      url: 'https://images.unsplash.com/photo-1578985545062-69928b1d9587?auto=format&fit=crop&w=900&q=80',
      localPath: 'assets/images/ig-05.jpg',
    },
    ig6: {
      url: 'https://images.unsplash.com/photo-1563729784474-d77dbb933a9e?auto=format&fit=crop&w=900&q=80',
      localPath: 'assets/images/ig-06.jpg',
    },
  };

  /* -------------------------------------------------------
     3. DATA ARRAYS (Kategori, Produk & Galeri Instagram)
        Harga disetel `null` sebagai placeholder — isi angka
        (misal `price: 55000`) untuk mengaktifkan hitung Rupiah.
     ------------------------------------------------------- */
  const CATEGORIES = [
    {
      slug: 'bolen',
      name: 'Signature Bolen',
      description: 'Pastry berlapis keemasan dengan isian lembut untuk teman santai harian.',
      imageKey: 'catBolen',
      featured: true,
    },
    {
      slug: 'brownies',
      name: 'Brownies',
      description: 'Tekstur lembut dan cita rasa cokelat hangat di setiap potongannya.',
      imageKey: 'catBrownies',
      featured: false,
    },
    {
      slug: 'cookies',
      name: 'Artisan Cookies',
      description: 'Kukis renyah-lembut dengan tampilan elegan untuk camilan maupun hadiah.',
      imageKey: 'catCookies',
      featured: false,
    },
    {
      slug: 'sourdough',
      name: 'Sourdough',
      description: 'Roti fermentasi artisan dengan kulit hangat dan karakter rasa khas.',
      imageKey: 'catSourdough',
      featured: false,
    },
    {
      slug: 'donuts',
      name: 'Potato Donuts',
      description: 'Donat kentang empuk dengan penyajian rapi dan manis seimbang.',
      imageKey: 'catDonuts',
      featured: false,
    },
    {
      slug: 'bread',
      name: 'Freshly Baked Bread',
      description: 'Aneka roti pilihan untuk sarapan pagi hingga kebersamaan keluarga.',
      imageKey: 'catBread',
      featured: false,
    },
    {
      slug: 'hampers',
      name: 'Hampers Collection',
      description: 'Gift box bakery bernuansa hangat untuk berbagai momen istimewa.',
      imageKey: 'catHampers',
      featured: false,
    },
  ];

  const PRODUCTS = [
    {
      id: 'signature-bolen',
      name: 'Signature Bolen',
      category: 'bolen',
      categoryLabel: 'Signature Bolen',
      description: 'Bolen panggang dengan kulit pastry keemasan dan isian lembut favorit pelanggan.',
      price: null, // Placeholder: ganti dengan angka Rupiah, misal 65000
      priceLabel: 'Rp [Harga Placeholder]',
      bestSeller: true,
      imageKey: 'prodBolen',
      detailNote: 'Detail varian isian, isi per box, dan harga resmi dapat dikonfirmasi melalui WhatsApp Noorizki Kitchen.',
      tags: ['bolen', 'pastry', 'signature', 'best seller'],
    },
    {
      id: 'premium-brownies',
      name: 'Premium Brownies',
      category: 'brownies',
      categoryLabel: 'Brownies',
      description: 'Brownies cokelat panggang dengan potongan rapi untuk sajian rumah maupun buah tangan.',
      price: null,
      priceLabel: 'Rp [Harga Placeholder]',
      bestSeller: true,
      imageKey: 'prodBrownies',
      detailNote: 'Detail ukuran loyang, pilihan topping, dan harga tersedia saat pemesanan.',
      tags: ['brownies', 'cokelat', 'chocolate', 'best seller'],
    },
    {
      id: 'assorted-cookies',
      name: 'Assorted Cookies',
      category: 'cookies',
      categoryLabel: 'Artisan Cookies',
      description: 'Aneka cookies artisan pilihan dalam kemasan hangat untuk teman teh dan kopi.',
      price: null,
      priceLabel: 'Rp [Harga Placeholder]',
      bestSeller: true,
      imageKey: 'prodCookies',
      detailNote: 'Konfirmasikan pilihan rasa cookies yang tersedia hari ini via WhatsApp.',
      tags: ['cookies', 'kukis', 'assorted', 'best seller'],
    },
    {
      id: 'potato-donuts',
      name: 'Potato Donuts',
      category: 'donuts',
      categoryLabel: 'Potato Donuts',
      description: 'Donat kentang empuk dengan sentuhan taburan manis sederhana yang menggugah selera.',
      price: null,
      priceLabel: 'Rp [Harga Placeholder]',
      bestSeller: true,
      imageKey: 'prodDonuts',
      detailNote: 'Tanyakan pilihan isi paket donat dan jadwal batch harian kami.',
      tags: ['donat', 'donut', 'kentang', 'potato', 'best seller'],
    },
    {
      id: 'fresh-bread',
      name: 'Fresh Bread',
      category: 'bread',
      categoryLabel: 'Freshly Baked Bread',
      description: 'Roti lembut panggang harian untuk melengkapi meja makan pagi maupun sore Anda.',
      price: null,
      priceLabel: 'Rp [Harga Placeholder]',
      bestSeller: true,
      imageKey: 'prodBread',
      detailNote: 'Ketersediaan varian roti harian dapat ditanyakan langsung ke admin.',
      tags: ['roti', 'bread', 'fresh', 'best seller'],
    },
    {
      id: 'artisan-sourdough',
      name: 'Artisan Sourdough',
      category: 'sourdough',
      categoryLabel: 'Sourdough',
      description: 'Sourdough beraroma hangat dengan tekstur renyah di luar dan lembut di dalam.',
      price: null,
      priceLabel: 'Rp [Harga Placeholder]',
      bestSeller: false,
      imageKey: 'prodSourdough',
      detailNote: 'Hubungi tim kami untuk informasi jadwal pemanggangan dan pemesanan pre-order.',
      tags: ['sourdough', 'artisan', 'roti'],
    },
    {
      id: 'classic-bakery-hamper',
      name: 'Classic Gift Box Hamper',
      category: 'hampers',
      categoryLabel: 'Hampers Collection',
      description: 'Hampers kotak elegan bernuansa cream dan cokelat berisi pilihan bakery favorit.',
      price: null,
      priceLabel: 'Rp [Harga Placeholder]',
      bestSeller: true,
      imageKey: 'prodHamperClassic',
      detailNote: 'Isi hampers dan kartu ucapan dapat disesuaikan bersama tim kami sebelum pemesanan.',
      tags: ['hampers', 'gift box', 'bingkisan', 'kado', 'best seller'],
    },
    {
      id: 'celebration-hamper',
      name: 'Celebration Bakery Hamper',
      category: 'hampers',
      categoryLabel: 'Hampers Collection',
      description: 'Rangkaian hantaran spesial untuk perayaan keluarga, acara kantor, maupun hari besar.',
      price: null,
      priceLabel: 'Rp [Harga Placeholder]',
      bestSeller: false,
      imageKey: 'prodHamperSeasonal',
      detailNote: 'Silakan diskusikan jumlah paket dan tanggal pengiriman melalui WhatsApp.',
      tags: ['hampers', 'gift', 'celebration', 'parcel'],
    },
  ];

  const GALLERY_ITEMS = [
    { imageKey: 'ig1', caption: 'Golden Pastry Mornings', tag: 'Produk', layout: 'tall' },
    { imageKey: 'ig2', caption: 'Preparing Fresh Dough', tag: 'Proses', layout: '' },
    { imageKey: 'ig3', caption: 'Warm Cookies & Treats', tag: 'Koleksi', layout: 'wide' },
    { imageKey: 'ig4', caption: 'Table Full of Sweetness', tag: 'Momen', layout: '' },
    { imageKey: 'ig5', caption: 'Chocolate Creations', tag: 'Dapur', layout: '' },
    { imageKey: 'ig6', caption: 'Presented With Detail', tag: 'Hampers', layout: '' },
  ];

  /* -------------------------------------------------------
     4. APPLICATION STATE
     ------------------------------------------------------- */
  const state = {
    activeCategory: 'all',
    searchQuery: '',
    cart: loadCart(),
    lastFocusedElement: null,
  };

  /* -------------------------------------------------------
     5. HELPER UTILITIES
     ------------------------------------------------------- */
  function escapeHtml(value) {
    return String(value).replace(/[&<>"']/g, (char) => {
      const map = {
        '&': '&amp;',
        '<': '&lt;',
        '>': '&gt;',
        '"': '&quot;',
        "'": '&#39;',
      };
      return map[char] || char;
    });
  }

  function formatRupiah(amount) {
    return new Intl.NumberFormat('id-ID', {
      style: 'currency',
      currency: 'IDR',
      maximumFractionDigits: 0,
    }).format(amount);
  }

  function getProductPriceText(product) {
    if (typeof product.price === 'number' && Number.isFinite(product.price)) {
      return formatRupiah(product.price);
    }
    return product.priceLabel || 'Harga via WhatsApp';
  }

  function getMediaEntry(key) {
    return MEDIA_CONFIG[key] || { url: '', localPath: `assets/images/${key}.jpg` };
  }

  /**
   * Membuat placeholder SVG bertema palet Noorizki Kitchen
   * agar tampilan tetap elegan bila gambar eksternal gagal dimuat.
   */
  function buildSvgFallback(title, localPath, theme = 'light') {
    const isDark = theme === 'dark';
    const bg1 = isDark ? '#492F23' : '#F4EBE8';
    const bg2 = isDark ? '#2B1B14' : '#E5D1C7';
    const fg = isDark ? '#F4EBE8' : '#492F23';
    const accent = isDark ? '#E7BF9A' : '#C07F4E';
    const sub = isDark ? '#CFC3BB' : '#6E5D53';

    const safeTitle = escapeHtml(title || 'Noorizki Kitchen');
    const safePath = escapeHtml(localPath || 'assets/images/');

    const svg = `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 800 600" width="800" height="600">
      <defs>
        <linearGradient id="g" x1="0%" y1="0%" x2="100%" y2="100%">
          <stop offset="0%" stop-color="${bg1}"/>
          <stop offset="100%" stop-color="${bg2}"/>
        </linearGradient>
      </defs>
      <rect width="800" height="600" fill="url(#g)"/>
      <rect x="28" y="28" width="744" height="544" fill="none" stroke="${accent}" stroke-opacity="0.38" stroke-width="1.5"/>
      <circle cx="400" cy="245" r="42" fill="none" stroke="${accent}" stroke-width="1.5" stroke-opacity="0.65"/>
      <path d="M385 245 Q400 220 415 245 Q400 270 385 245 Z" fill="${accent}" fill-opacity="0.45"/>
      <text x="400" y="330" text-anchor="middle" font-family="Georgia, serif" font-size="34" fill="${fg}">${safeTitle}</text>
      <text x="400" y="366" text-anchor="middle" font-family="sans-serif" font-size="14" letter-spacing="3" fill="${accent}">NOORIZKI KITCHEN</text>
      <text x="400" y="405" text-anchor="middle" font-family="monospace" font-size="13" fill="${sub}">${safePath}</text>
    </svg>`;

    return `data:image/svg+xml;charset=utf-8,${encodeURIComponent(svg)}`;
  }

  function applyMediaFallback(img) {
    if (!img || img.dataset.fallbackApplied === 'true') return;
    img.dataset.fallbackApplied = 'true';
    const mediaKey = img.dataset.media || '';
    const entry = getMediaEntry(mediaKey);
    const title = img.dataset.fallbackTitle || img.alt || 'Noorizki Kitchen';
    const theme = img.dataset.fallbackTheme || 'light';
    img.src = buildSvgFallback(title, entry.localPath, theme);
  }

  function refreshIcons() {
    if (window.lucide && typeof window.lucide.createIcons === 'function') {
      window.lucide.createIcons();
    }
  }

  function loadCart() {
    try {
      const raw = window.localStorage.getItem(SITE_CONFIG.storageKey);
      const parsed = raw ? JSON.parse(raw) : [];
      return Array.isArray(parsed) ? parsed : [];
    } catch {
      return [];
    }
  }

  function saveCart() {
    try {
      window.localStorage.setItem(SITE_CONFIG.storageKey, JSON.stringify(state.cart));
    } catch {
      // Abaikan bila localStorage tidak diizinkan oleh browser
    }
  }

  function isPlaceholderWhatsApp() {
    return SITE_CONFIG.whatsappNumber === '6280000000000' || SITE_CONFIG.whatsappNumber.includes('X');
  }

  function buildWhatsAppUrl(message) {
    const encoded = encodeURIComponent(message);
    return `https://wa.me/${SITE_CONFIG.whatsappNumber}?text=${encoded}`;
  }

  function triggerWhatsAppInquiry(message) {
    if (isPlaceholderWhatsApp()) {
      showToast('Nomor WhatsApp masih placeholder. Ganti di js/script.js (SITE_CONFIG.whatsappNumber).', 'alert-circle');
      return;
    }
    window.open(buildWhatsAppUrl(message), '_blank', 'noopener,noreferrer');
  }

  /* -------------------------------------------------------
     6. TOAST NOTIFICATION
     ------------------------------------------------------- */
  function showToast(message, iconName = 'check-circle-2') {
    const container = document.getElementById('toastContainer');
    if (!container) return;

    const toast = document.createElement('div');
    toast.className = 'toast';
    toast.innerHTML = `<i data-lucide="${escapeHtml(iconName)}" aria-hidden="true"></i><span>${escapeHtml(message)}</span>`;
    container.appendChild(toast);
    refreshIcons();

    window.setTimeout(() => {
      toast.classList.add('toast--leaving');
      window.setTimeout(() => toast.remove(), 320);
    }, 3200);
  }

  /* -------------------------------------------------------
     7. INITIALIZE STATIC MEDIA & ERROR FALLBACK HANDLER
     ------------------------------------------------------- */
  function initMediaSlots() {
    // Capture-phase listener menangkap seluruh error gambar tanpa inline onerror
    document.addEventListener(
      'error',
      (event) => {
        const target = event.target;
        if (target && target.tagName === 'IMG') {
          if (target.id === 'brandLogoImg') {
            target.classList.add('is-hidden');
            return;
          }
          applyMediaFallback(target);
        }
      },
      true
    );

    const staticImages = document.querySelectorAll('img[data-media]');
    staticImages.forEach((img) => {
      const key = img.dataset.media;
      const entry = getMediaEntry(key);

      if (key === 'logo') {
        if (entry.url) {
          img.src = entry.url;
          img.classList.remove('is-hidden');
          const wordmark = document.getElementById('brandWordmark');
          if (wordmark) wordmark.classList.add('is-hidden');
        }
        return;
      }

      if (entry.url) {
        img.src = entry.url;
      } else {
        applyMediaFallback(img);
      }
    });

    const footerPhoneText = document.getElementById('footerPhoneText');
    if (footerPhoneText) {
      footerPhoneText.textContent = SITE_CONFIG.whatsappDisplay;
    }
  }

  /* -------------------------------------------------------
     8. RENDER FUNCTIONS (Categories, Filters, Products, Gallery, Footer)
     ------------------------------------------------------- */
  function renderCategories() {
    const grid = document.getElementById('categoriesGrid');
    const footerList = document.getElementById('footerCategoryLinks');
    if (!grid) return;

    grid.innerHTML = CATEGORIES.map((cat) => {
      const media = getMediaEntry(cat.imageKey);
      const featuredClass = cat.featured ? 'category-card--featured' : '';
      return `
        <article class="category-card ${featuredClass} reveal">
          <img
            src="${escapeHtml(media.url)}"
            alt="${escapeHtml(cat.name)} — Noorizki Kitchen"
            class="category-card__img"
            data-media="${escapeHtml(cat.imageKey)}"
            data-fallback-theme="dark"
            data-fallback-title="${escapeHtml(cat.name)}"
            loading="lazy"
          >
          <div class="category-card__scrim" aria-hidden="true"></div>
          <div class="category-card__content">
            <h3 class="category-card__title">${escapeHtml(cat.name)}</h3>
            <p class="category-card__desc">${escapeHtml(cat.description)}</p>
            <button type="button" class="category-card__cta" data-filter-jump="${escapeHtml(cat.slug)}">
              Explore
              <i data-lucide="arrow-right" aria-hidden="true"></i>
            </button>
          </div>
        </article>
      `;
    }).join('');

    if (footerList) {
      footerList.innerHTML = CATEGORIES.map(
        (cat) =>
          `<li><button type="button" data-filter-jump="${escapeHtml(cat.slug)}">${escapeHtml(cat.name)}</button></li>`
      ).join('');
    }
  }

  function renderFilterPills() {
    const bar = document.getElementById('categoryFilterBar');
    if (!bar) return;

    const allPills = [{ slug: 'all', name: 'All Creations' }, ...CATEGORIES];

    bar.innerHTML = allPills
      .map((item) => {
        const active = item.slug === state.activeCategory;
        return `
          <button
            type="button"
            class="filter-pill ${active ? 'is-active' : ''}"
            role="tab"
            aria-selected="${active ? 'true' : 'false'}"
            data-category-filter="${escapeHtml(item.slug)}"
          >
            ${escapeHtml(item.name)}
          </button>
        `;
      })
      .join('');
  }

  function getFilteredProducts() {
    const query = state.searchQuery.trim().toLowerCase();

    return PRODUCTS.filter((product) => {
      const matchesCategory = state.activeCategory === 'all' || product.category === state.activeCategory;
      if (!matchesCategory) return false;
      if (!query) return true;

      const haystack = [
        product.name,
        product.categoryLabel,
        product.description,
        ...(product.tags || []),
      ]
        .join(' ')
        .toLowerCase();

      return haystack.includes(query);
    });
  }

  function renderProducts() {
    const grid = document.getElementById('productsGrid');
    const countEl = document.getElementById('menuResultCount');
    const resetBtn = document.getElementById('resetFiltersBtn');
    if (!grid) return;

    const filtered = getFilteredProducts();
    const isFiltered = state.activeCategory !== 'all' || state.searchQuery.trim() !== '';

    if (countEl) {
      const activeObj = CATEGORIES.find((c) => c.slug === state.activeCategory);
      const label = activeObj ? activeObj.name : 'semua kategori';
      countEl.textContent = state.searchQuery.trim()
        ? `Menampilkan ${filtered.length} produk untuk "${state.searchQuery.trim()}" pada ${label}.`
        : `Menampilkan ${filtered.length} produk pilihan (${label}).`;
    }

    if (resetBtn) {
      resetBtn.classList.toggle('is-hidden', !isFiltered);
    }

    if (filtered.length === 0) {
      grid.innerHTML = `
        <div class="empty-state">
          <h3 class="empty-state__title">Produk belum ditemukan</h3>
          <p class="empty-state__desc">Coba gunakan kata kunci lain atau pilih kategori All Creations.</p>
        </div>
      `;
      return;
    }

    grid.innerHTML = filtered
      .map((product) => {
        const media = getMediaEntry(product.imageKey);
        const isNumericPrice = typeof product.price === 'number';
        const priceClass = isNumericPrice ? 'product-card__price' : 'product-card__price product-card__price--placeholder';
        const badgeHtml = product.bestSeller
          ? '<span class="product-card__badge">Best Seller</span>'
          : '';

        return `
          <article class="product-card">
            <div class="product-card__media">
              ${badgeHtml}
              <button
                type="button"
                class="product-card__img-btn"
                data-open-product="${escapeHtml(product.id)}"
                aria-label="Lihat detail ${escapeHtml(product.name)}"
              >
                <img
                  src="${escapeHtml(media.url)}"
                  alt="${escapeHtml(product.name)}"
                  class="product-card__img"
                  data-media="${escapeHtml(product.imageKey)}"
                  data-fallback-title="${escapeHtml(product.name)}"
                  loading="lazy"
                >
              </button>
            </div>
            <div class="product-card__body">
              <p class="product-card__cat">${escapeHtml(product.categoryLabel)}</p>
              <button
                type="button"
                class="product-card__title-btn"
                data-open-product="${escapeHtml(product.id)}"
              >
                <h3 class="product-card__title">${escapeHtml(product.name)}</h3>
              </button>
              <p class="product-card__desc">${escapeHtml(product.description)}</p>

              <div class="product-card__footer">
                <div class="product-card__price-row">
                  <span class="${priceClass}">${escapeHtml(getProductPriceText(product))}</span>
                  <button
                    type="button"
                    class="product-card__detail-link"
                    data-open-product="${escapeHtml(product.id)}"
                  >
                    Detail
                  </button>
                </div>
                <button
                  type="button"
                  class="btn btn--primary btn--sm btn--full"
                  data-add-cart="${escapeHtml(product.id)}"
                >
                  <i data-lucide="shopping-bag" aria-hidden="true"></i>
                  Order Now
                </button>
              </div>
            </div>
          </article>
        `;
      })
      .join('');

    refreshIcons();
  }

  function renderGallery() {
    const grid = document.getElementById('galleryGrid');
    if (!grid) return;

    grid.innerHTML = GALLERY_ITEMS.map((item, idx) => {
      const media = getMediaEntry(item.imageKey);
      const layoutClass = item.layout ? `gallery-item--${item.layout}` : '';
      return `
        <button
          type="button"
          class="gallery-item ${layoutClass} reveal"
          data-open-gallery="${idx}"
          aria-label="Buka pratinjau ${escapeHtml(item.caption)}"
        >
          <img
            src="${escapeHtml(media.url)}"
            alt="${escapeHtml(item.caption)} — Instagram Noorizki Kitchen"
            class="gallery-item__img"
            data-media="${escapeHtml(item.imageKey)}"
            data-fallback-title="${escapeHtml(item.caption)}"
            loading="lazy"
          >
          <span class="gallery-item__overlay">
            <span class="gallery-item__tag">
              <i data-lucide="instagram" aria-hidden="true"></i>
              ${escapeHtml(item.tag)}
            </span>
            <span class="gallery-item__caption">${escapeHtml(item.caption)}</span>
          </span>
        </button>
      `;
    }).join('');
  }

  /* -------------------------------------------------------
     9. SHOPPING BAG (localStorage Demo)
     ------------------------------------------------------- */
  function getCartTotalQty() {
    return state.cart.reduce((sum, entry) => sum + entry.qty, 0);
  }

  function addToCart(productId, qty = 1) {
    const product = PRODUCTS.find((p) => p.id === productId);
    if (!product) return;

    const existing = state.cart.find((item) => item.id === productId);
    if (existing) {
      existing.qty += qty;
    } else {
      state.cart.push({ id: productId, qty });
    }

    saveCart();
    renderCart();
    showToast(`${product.name} ditambahkan ke keranjang (${qty}×).`);
  }

  function updateCartQty(productId, delta) {
    const item = state.cart.find((entry) => entry.id === productId);
    if (!item) return;

    item.qty += delta;
    if (item.qty <= 0) {
      state.cart = state.cart.filter((entry) => entry.id !== productId);
    }

    saveCart();
    renderCart();
  }

  function removeFromCart(productId) {
    const product = PRODUCTS.find((p) => p.id === productId);
    state.cart = state.cart.filter((entry) => entry.id !== productId);
    saveCart();
    renderCart();
    if (product) showToast(`${product.name} dihapus dari keranjang.`, 'trash-2');
  }

  function renderCart() {
    const badge = document.getElementById('cartCountBadge');
    const subtitle = document.getElementById('cartSubtitle');
    const container = document.getElementById('cartItemsContainer');
    const subtotalEl = document.getElementById('cartSubtotalText');
    const checkoutBtn = document.getElementById('cartCheckoutWaBtn');
    const clearBtn = document.getElementById('clearCartBtn');

    const totalQty = getCartTotalQty();
    if (badge) badge.textContent = String(totalQty);
    if (subtitle) subtitle.textContent = `${totalQty} item dipilih`;

    if (!container) return;

    if (state.cart.length === 0) {
      container.innerHTML = `
        <div class="cart-empty">
          <i data-lucide="shopping-bag" aria-hidden="true"></i>
          <p class="cart-empty__title">Keranjang masih kosong</p>
          <p>Pilih bolen, brownies, cookies, atau hampers favorit Anda dari menu kami.</p>
        </div>
      `;
      if (subtotalEl) subtotalEl.textContent = 'Rp 0';
      if (checkoutBtn) checkoutBtn.disabled = true;
      if (clearBtn) clearBtn.classList.add('is-hidden');
      refreshIcons();
      return;
    }

    let hasMissingPrice = false;
    let numericSubtotal = 0;

    container.innerHTML = state.cart
      .map((entry) => {
        const product = PRODUCTS.find((p) => p.id === entry.id);
        if (!product) return '';

        const media = getMediaEntry(product.imageKey);
        if (typeof product.price === 'number') {
          numericSubtotal += product.price * entry.qty;
        } else {
          hasMissingPrice = true;
        }

        return `
          <div class="cart-item">
            <img
              src="${escapeHtml(media.url)}"
              alt="${escapeHtml(product.name)}"
              class="cart-item__img"
              data-media="${escapeHtml(product.imageKey)}"
              data-fallback-title="${escapeHtml(product.name)}"
            >
            <div class="cart-item__info">
              <div class="cart-item__top">
                <p class="cart-item__name">${escapeHtml(product.name)}</p>
                <button
                  type="button"
                  class="cart-item__remove"
                  data-remove-cart="${escapeHtml(product.id)}"
                  aria-label="Hapus ${escapeHtml(product.name)}"
                >
                  <i data-lucide="trash-2" aria-hidden="true"></i>
                </button>
              </div>
              <p class="cart-item__price">${escapeHtml(getProductPriceText(product))}</p>
              <div class="qty-control" aria-label="Jumlah ${escapeHtml(product.name)}">
                <button type="button" class="qty-control__btn" data-qty-minus="${escapeHtml(product.id)}" aria-label="Kurangi jumlah">&minus;</button>
                <span class="qty-control__value">${entry.qty}</span>
                <button type="button" class="qty-control__btn" data-qty-plus="${escapeHtml(product.id)}" aria-label="Tambah jumlah">+</button>
              </div>
            </div>
          </div>
        `;
      })
      .join('');

    if (subtotalEl) {
      subtotalEl.textContent = hasMissingPrice ? 'Konfirmasi via WhatsApp' : formatRupiah(numericSubtotal);
    }
    if (checkoutBtn) checkoutBtn.disabled = false;
    if (clearBtn) clearBtn.classList.remove('is-hidden');

    refreshIcons();
  }

  /* -------------------------------------------------------
     10. DRAWERS, MODALS & SEARCH OVERLAY
     ------------------------------------------------------- */
  function setBodyLock() {
    const anyOpen = document.querySelector('.mobile-drawer.is-open, .cart-drawer.is-open, .overlay-modal.is-open');
    document.body.classList.toggle('is-locked', Boolean(anyOpen));
  }

  function closeAllOverlays() {
    document.getElementById('mobileNavDrawer')?.classList.remove('is-open');
    document.getElementById('mobileNavDrawer')?.setAttribute('aria-hidden', 'true');
    document.getElementById('mobileNavBackdrop')?.classList.remove('is-open');
    document.getElementById('openMobileMenuBtn')?.setAttribute('aria-expanded', 'false');

    document.getElementById('cartDrawer')?.classList.remove('is-open');
    document.getElementById('cartDrawer')?.setAttribute('aria-hidden', 'true');
    document.getElementById('cartBackdrop')?.classList.remove('is-open');
    document.getElementById('openCartBtn')?.setAttribute('aria-expanded', 'false');

    document.querySelectorAll('.overlay-modal.is-open').forEach((modal) => {
      modal.classList.remove('is-open');
      modal.setAttribute('aria-hidden', 'true');
    });

    document.getElementById('openSearchBtn')?.setAttribute('aria-expanded', 'false');
    setBodyLock();

    if (state.lastFocusedElement && typeof state.lastFocusedElement.focus === 'function') {
      state.lastFocusedElement.focus();
      state.lastFocusedElement = null;
    }
  }

  function openMobileMenu() {
    state.lastFocusedElement = document.activeElement;
    closeAllOverlays();
    document.getElementById('mobileNavDrawer')?.classList.add('is-open');
    document.getElementById('mobileNavDrawer')?.setAttribute('aria-hidden', 'false');
    document.getElementById('mobileNavBackdrop')?.classList.add('is-open');
    document.getElementById('openMobileMenuBtn')?.setAttribute('aria-expanded', 'true');
    setBodyLock();
    document.getElementById('closeMobileMenuBtn')?.focus();
  }

  function openCartDrawer() {
    state.lastFocusedElement = document.activeElement;
    closeAllOverlays();
    document.getElementById('cartDrawer')?.classList.add('is-open');
    document.getElementById('cartDrawer')?.setAttribute('aria-hidden', 'false');
    document.getElementById('cartBackdrop')?.classList.add('is-open');
    document.getElementById('openCartBtn')?.setAttribute('aria-expanded', 'true');
    setBodyLock();
    document.getElementById('closeCartBtn')?.focus();
  }

  function openSearchOverlay() {
    state.lastFocusedElement = document.activeElement;
    closeAllOverlays();
    const overlay = document.getElementById('searchOverlay');
    const input = document.getElementById('searchOverlayInput');
    overlay?.classList.add('is-open');
    overlay?.setAttribute('aria-hidden', 'false');
    document.getElementById('openSearchBtn')?.setAttribute('aria-expanded', 'true');
    setBodyLock();
    renderSearchOverlayResults(input ? input.value : '');
    window.setTimeout(() => input?.focus(), 60);
  }

  function renderSearchOverlayResults(rawQuery) {
    const query = rawQuery.trim().toLowerCase();
    const metaEl = document.getElementById('searchMeta');
    const resultsEl = document.getElementById('searchResults');
    if (!metaEl || !resultsEl) return;

    const matches = query
      ? PRODUCTS.filter((p) => {
          const hay = [p.name, p.categoryLabel, p.description, ...(p.tags || [])].join(' ').toLowerCase();
          return hay.includes(query);
        })
      : PRODUCTS.slice(0, 5);

    metaEl.textContent = query
      ? `Ditemukan ${matches.length} hasil untuk "${rawQuery.trim()}"`
      : 'Rekomendasi produk terfavorit:';

    if (matches.length === 0) {
      resultsEl.innerHTML = `<p class="search-panel__meta">Tidak ada produk yang cocok. Coba kata kunci seperti "bolen" atau "hampers".</p>`;
      return;
    }

    resultsEl.innerHTML = matches
      .map((product) => {
        const media = getMediaEntry(product.imageKey);
        return `
          <div class="search-result-item">
            <img
              src="${escapeHtml(media.url)}"
              alt="${escapeHtml(product.name)}"
              class="search-result-item__img"
              data-media="${escapeHtml(product.imageKey)}"
              data-fallback-title="${escapeHtml(product.name)}"
            >
            <div>
              <p class="search-result-item__title">${escapeHtml(product.name)}</p>
              <p class="search-result-item__meta">${escapeHtml(product.categoryLabel)} &middot; ${escapeHtml(getProductPriceText(product))}</p>
            </div>
            <button type="button" class="btn btn--primary btn--sm" data-search-view="${escapeHtml(product.id)}">
              Lihat Detail
            </button>
          </div>
        `;
      })
      .join('');
  }

  function openProductModal(productId) {
    const product = PRODUCTS.find((p) => p.id === productId);
    if (!product) return;

    state.lastFocusedElement = document.activeElement;
    closeAllOverlays();

    const modal = document.getElementById('productModal');
    const body = document.getElementById('productModalBody');
    if (!modal || !body) return;

    const media = getMediaEntry(product.imageKey);
    const badge = product.bestSeller ? '<span class="product-card__badge">Best Seller</span>' : '';
    let modalQty = 1;

    body.innerHTML = `
      <div class="product-modal__media">
        ${badge}
        <img
          src="${escapeHtml(media.url)}"
          alt="${escapeHtml(product.name)}"
          class="product-modal__img"
          data-media="${escapeHtml(product.imageKey)}"
          data-fallback-title="${escapeHtml(product.name)}"
        >
      </div>
      <div class="product-modal__content">
        <p class="eyebrow">${escapeHtml(product.categoryLabel)}</p>
        <h2 id="productModalTitle" class="product-modal__title">${escapeHtml(product.name)}</h2>
        <p class="product-modal__price">${escapeHtml(getProductPriceText(product))}</p>
        <p class="product-modal__desc">${escapeHtml(product.description)}</p>
        <div class="product-modal__note">${escapeHtml(product.detailNote)}</div>

        <div class="product-modal__controls">
          <div class="product-modal__qty-row">
            <span>Jumlah:</span>
            <div class="qty-control">
              <button type="button" class="qty-control__btn" id="modalQtyMinus" aria-label="Kurangi jumlah">&minus;</button>
              <span class="qty-control__value" id="modalQtyValue">1</span>
              <button type="button" class="qty-control__btn" id="modalQtyPlus" aria-label="Tambah jumlah">+</button>
            </div>
          </div>

          <div class="product-modal__btns">
            <button type="button" class="btn btn--primary" id="modalAddToCartBtn">
              <i data-lucide="shopping-bag" aria-hidden="true"></i>
              Add to Bag
            </button>
            <button type="button" class="btn btn--outline-dark" id="modalOrderWaBtn">
              <i data-lucide="message-circle" aria-hidden="true"></i>
              Tanya via WA
            </button>
          </div>
        </div>
      </div>
    `;

    const qtyValue = document.getElementById('modalQtyValue');
    document.getElementById('modalQtyMinus')?.addEventListener('click', () => {
      if (modalQty > 1) {
        modalQty -= 1;
        if (qtyValue) qtyValue.textContent = String(modalQty);
      }
    });
    document.getElementById('modalQtyPlus')?.addEventListener('click', () => {
      modalQty += 1;
      if (qtyValue) qtyValue.textContent = String(modalQty);
    });
    document.getElementById('modalAddToCartBtn')?.addEventListener('click', () => {
      addToCart(product.id, modalQty);
      closeAllOverlays();
      openCartDrawer();
    });
    document.getElementById('modalOrderWaBtn')?.addEventListener('click', () => {
      const msg = `Halo ${SITE_CONFIG.brandName} (${SITE_CONFIG.location}), saya ingin menanyakan harga dan ketersediaan untuk *${product.name}* sebanyak ${modalQty} paket.`;
      triggerWhatsAppInquiry(msg);
    });

    modal.classList.add('is-open');
    modal.setAttribute('aria-hidden', 'false');
    setBodyLock();
    refreshIcons();
  }

  function openStoryModal() {
    state.lastFocusedElement = document.activeElement;
    closeAllOverlays();
    const modal = document.getElementById('storyModal');
    modal?.classList.add('is-open');
    modal?.setAttribute('aria-hidden', 'false');
    setBodyLock();
  }

  function openGalleryLightbox(index) {
    const item = GALLERY_ITEMS[index];
    if (!item) return;

    state.lastFocusedElement = document.activeElement;
    closeAllOverlays();

    const modal = document.getElementById('galleryModal');
    const img = document.getElementById('lightboxImg');
    const caption = document.getElementById('lightboxCaption');
    const media = getMediaEntry(item.imageKey);

    if (img) {
      delete img.dataset.fallbackApplied;
      img.dataset.media = item.imageKey;
      img.dataset.fallbackTheme = 'dark';
      img.dataset.fallbackTitle = item.caption;
      img.alt = item.caption;
      img.src = media.url;
    }
    if (caption) caption.textContent = `${item.tag} — ${item.caption}`;

    modal?.classList.add('is-open');
    modal?.setAttribute('aria-hidden', 'false');
    setBodyLock();
  }

  /* -------------------------------------------------------
     11. FILTERING & SCROLL HELPERS
     ------------------------------------------------------- */
  function jumpToCategory(slug) {
    state.activeCategory = slug;
    renderFilterPills();
    renderProducts();
    const menuSection = document.getElementById('our-menu');
    menuSection?.scrollIntoView({ behavior: 'smooth', block: 'start' });
  }

  function initScrollEffects() {
    const header = document.getElementById('siteHeader');
    const backToTop = document.getElementById('backToTop');
    const navLinks = document.querySelectorAll('.primary-nav__link');

    const updateScrollUi = () => {
      const y = window.scrollY;
      header?.classList.toggle('is-scrolled', y > 36);
      backToTop?.classList.toggle('is-visible', y > 520);
    };

    window.addEventListener('scroll', updateScrollUi, { passive: true });
    updateScrollUi();

    backToTop?.addEventListener('click', () => {
      window.scrollTo({ top: 0, behavior: 'smooth' });
    });

    // Active Navigation Highlight via IntersectionObserver
    const sectionIds = ['home', 'our-story', 'our-menu', 'hampers', 'contact'];
    const sections = sectionIds.map((id) => document.getElementById(id)).filter(Boolean);

    if ('IntersectionObserver' in window && sections.length > 0) {
      const spy = new IntersectionObserver(
        (entries) => {
          entries.forEach((entry) => {
            if (!entry.isIntersecting) return;
            const id = entry.target.id;
            navLinks.forEach((link) => {
              link.classList.toggle('is-active', link.dataset.nav === id);
            });
          });
        },
        { rootMargin: '-40% 0px -50% 0px', threshold: 0.01 }
      );
      sections.forEach((sec) => spy.observe(sec));
    }
  }

  function initRevealObserver() {
    const elements = document.querySelectorAll('.reveal');
    if (!('IntersectionObserver' in window)) {
      elements.forEach((el) => el.classList.add('is-visible'));
      return;
    }

    const observer = new IntersectionObserver(
      (entries, obs) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add('is-visible');
            obs.unobserve(entry.target);
          }
        });
      },
      { threshold: 0.12, rootMargin: '0px 0px -40px 0px' }
    );

    elements.forEach((el) => observer.observe(el));
  }

  /* -------------------------------------------------------
     12. EVENT LISTENERS (Delegated & Clean)
     ------------------------------------------------------- */
  function bindEvents() {
    // Announcement close
    document.getElementById('closeAnnouncement')?.addEventListener('click', () => {
      document.getElementById('announcementBar')?.classList.add('is-hidden');
    });

    // Drawer / Overlay Openers
    document.getElementById('openMobileMenuBtn')?.addEventListener('click', openMobileMenu);
    document.getElementById('closeMobileMenuBtn')?.addEventListener('click', closeAllOverlays);
    document.getElementById('mobileNavBackdrop')?.addEventListener('click', closeAllOverlays);

    document.getElementById('openCartBtn')?.addEventListener('click', openCartDrawer);
    document.getElementById('closeCartBtn')?.addEventListener('click', closeAllOverlays);
    document.getElementById('cartBackdrop')?.addEventListener('click', closeAllOverlays);

    document.getElementById('openSearchBtn')?.addEventListener('click', openSearchOverlay);
    document.getElementById('openStoryModalBtn')?.addEventListener('click', openStoryModal);

    // Close mobile menu when clicking a link inside it
    document.querySelectorAll('.mobile-drawer a').forEach((link) => {
      link.addEventListener('click', () => closeAllOverlays());
    });

    // Inline Catalog Search
    document.getElementById('catalogSearchInput')?.addEventListener('input', (e) => {
      state.searchQuery = e.target.value;
      renderProducts();
    });

    // Overlay Search
    document.getElementById('searchOverlayInput')?.addEventListener('input', (e) => {
      renderSearchOverlayResults(e.target.value);
    });

    // Reset Filters
    document.getElementById('resetFiltersBtn')?.addEventListener('click', () => {
      state.activeCategory = 'all';
      state.searchQuery = '';
      const inlineSearch = document.getElementById('catalogSearchInput');
      if (inlineSearch) inlineSearch.value = '';
      renderFilterPills();
      renderProducts();
    });

    // Hampers Section CTAs
    document.getElementById('exploreHampersBtn')?.addEventListener('click', () => {
      jumpToCategory('hampers');
    });
    document.getElementById('hampersWaBtn')?.addEventListener('click', () => {
      const msg = `Halo ${SITE_CONFIG.brandName} (${SITE_CONFIG.location}), saya ingin berkonsultasi mengenai koleksi Hampers & Gift Box.`;
      triggerWhatsAppInquiry(msg);
    });

    // Cart Footer Actions
    document.getElementById('clearCartBtn')?.addEventListener('click', () => {
      state.cart = [];
      saveCart();
      renderCart();
      showToast('Keranjang telah dikosongkan.', 'trash-2');
    });

    document.getElementById('cartCheckoutWaBtn')?.addEventListener('click', () => {
      if (state.cart.length === 0) return;
      const lines = state.cart
        .map((entry) => {
          const p = PRODUCTS.find((item) => item.id === entry.id);
          return p ? `- ${p.name} (${entry.qty}x)` : null;
        })
        .filter(Boolean);

      const message = [
        `Halo ${SITE_CONFIG.brandName} (${SITE_CONFIG.location}), saya ingin menanyakan ketersediaan & harga untuk pesanan berikut:`,
        '',
        ...lines,
        '',
        'Terima kasih!',
      ].join('\n');

      triggerWhatsAppInquiry(message);
    });

    // ESC key closes drawers & modals
    document.addEventListener('keydown', (e) => {
      if (e.key === 'Escape') {
        closeAllOverlays();
      }
    });

    // Global Click Delegation
    document.addEventListener('click', (e) => {
      const closeTarget = e.target.closest('[data-close-overlay]');
      if (closeTarget) {
        closeAllOverlays();
        return;
      }

      const filterPill = e.target.closest('[data-category-filter]');
      if (filterPill) {
        state.activeCategory = filterPill.dataset.categoryFilter || 'all';
        renderFilterPills();
        renderProducts();
        return;
      }

      const jumpBtn = e.target.closest('[data-filter-jump]');
      if (jumpBtn) {
        jumpToCategory(jumpBtn.dataset.filterJump || 'all');
        return;
      }

      const addBtn = e.target.closest('[data-add-cart]');
      if (addBtn) {
        addToCart(addBtn.dataset.addCart, 1);
        return;
      }

      const openProd = e.target.closest('[data-open-product]');
      if (openProd) {
        openProductModal(openProd.dataset.openProduct);
        return;
      }

      const searchView = e.target.closest('[data-search-view]');
      if (searchView) {
        openProductModal(searchView.dataset.searchView);
        return;
      }

      const openGal = e.target.closest('[data-open-gallery]');
      if (openGal) {
        const idx = Number.parseInt(openGal.dataset.openGallery, 10);
        if (Number.isFinite(idx)) openGalleryLightbox(idx);
        return;
      }

      const qtyPlus = e.target.closest('[data-qty-plus]');
      if (qtyPlus) {
        updateCartQty(qtyPlus.dataset.qtyPlus, 1);
        return;
      }

      const qtyMinus = e.target.closest('[data-qty-minus]');
      if (qtyMinus) {
        updateCartQty(qtyMinus.dataset.qtyMinus, -1);
        return;
      }

      const removeBtn = e.target.closest('[data-remove-cart]');
      if (removeBtn) {
        removeFromCart(removeBtn.dataset.removeCart);
      }
    });
  }

  /* -------------------------------------------------------
     13. BOOTSTRAP
     ------------------------------------------------------- */
  function init() {
    initMediaSlots();
    renderCategories();
    renderFilterPills();
    renderProducts();
    renderGallery();
    renderCart();
    bindEvents();
    initScrollEffects();
    initRevealObserver();
    refreshIcons();
  }

  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', init);
  } else {
    init();
  }
})();
