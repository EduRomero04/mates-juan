const FREE_SHIPPING_THRESHOLD = 65000;
const STORAGE_KEY = 'mates_juan_cart_v1';

if (!Object.hasOwn(HTMLElement.prototype, 'popover')) {
  import('https://unpkg.com/@oddbird/popover-polyfill@latest/dist/popover.min.js').catch(() => {
    // Fallback handled gracefully if offline
  });
}

const CATALOG = [
  {
    id: 'mate-imperial',
    name: 'Mate Imperial Guarda Pampa',
    category: 'Mates',
    desc: 'Calabaza gruesa, cuero vacuno repujado y virola de alpaca',
    price: 48900,
    oldPrice: 57500,
  },
  {
    id: 'mate-torpedo',
    name: 'Mate Torpedo Cuero Vacuno',
    category: 'Mates',
    desc: 'Vaqueta legítima marrón y virola de alpaca cincelada',
    price: 42500,
    oldPrice: 49900,
  },
  {
    id: 'mate-camionero',
    name: 'Mate Camionero Uruguayo',
    category: 'Mates',
    desc: 'Boca ancha en calabaza seleccionada y virola lisa de acero',
    price: 36900,
    oldPrice: 42000,
  },
  {
    id: 'bombilla-pico-loro',
    name: 'Bombilla Pico de Loro Alpaca',
    category: 'Bombillas',
    desc: 'Alpaca maciza con filtro cuchara y boquilla en bronce',
    price: 24900,
    oldPrice: 29500,
  },
  {
    id: 'bombilla-chata-alpaca',
    name: 'Bombilla Chata Cincelada',
    category: 'Bombillas',
    desc: 'Alpaca artesanal desarmable para limpieza profunda',
    price: 21500,
    oldPrice: 25000,
  },
  {
    id: 'matera-canasta-cuero',
    name: 'Canasta Matera Rígida de Cuero',
    category: 'Materas',
    desc: 'Cuero vacuno legítimo con divisor interno y costura reforzada',
    price: 54000,
    oldPrice: 62000,
  },
  {
    id: 'yerbera-cuero-despolvillador',
    name: 'Yerbera de Cuero Gamuzado',
    category: 'Yerberas',
    desc: 'Interior impermeable con pico vertedor práctico',
    price: 19800,
    oldPrice: 23500,
  },
  {
    id: 'termo-acero-1l',
    name: 'Termo Media Manija Acero 1 L',
    category: 'Termos',
    desc: 'Doble capa térmica 24 hs y tapón cebador de precisión',
    price: 58900,
    oldPrice: 66000,
  },
  {
    id: 'yerba-uruguaya-1kg',
    name: 'Yerba Molienda Uruguaya 1 kg',
    category: 'Yerbas',
    desc: 'Hoja fina despalada de estacionamiento natural y sabor intenso',
    price: 11900,
    oldPrice: 13500,
  },
  {
    id: 'box-regalo',
    name: 'Box de Regalo Matero Completo',
    category: 'Mates',
    desc: 'Estuche rígido satinado con mate, bombilla y termo 1 L',
    price: 94900,
    oldPrice: 112000,
  },
];

const formatARS = (amount) =>
  '$' + Math.round(amount).toLocaleString('es-AR');

let cart = loadCart();
let activeCategory = 'Todos';
let searchQuery = '';

function loadCart() {
  try {
    const raw = localStorage.getItem(STORAGE_KEY);
    return raw ? JSON.parse(raw) : [];
  } catch {
    return [];
  }
}

function saveCart() {
  try {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(cart));
  } catch {
    // Ignore storage quota / private mode errors
  }
}

function attachDialogLightDismissFallback(dialog) {
  if (!dialog || 'closedBy' in HTMLDialogElement.prototype) return;

  dialog.addEventListener('click', (event) => {
    if (event.target !== dialog) return;
    const rect = dialog.getBoundingClientRect();
    const isDialogContent =
      rect.top <= event.clientY &&
      event.clientY <= rect.top + rect.height &&
      rect.left <= event.clientX &&
      event.clientX <= rect.left + rect.width;

    if (!isDialogContent) {
      dialog.close();
    }
  });
}

function addToCart(productId) {
  const product = CATALOG.find((item) => item.id === productId);
  if (!product) return;

  const existing = cart.find((entry) => entry.id === productId);
  if (existing) {
    existing.qty += 1;
  } else {
    cart.push({ id: product.id, qty: 1 });
  }
  saveCart();
  renderCart();
}

function updateCartQty(productId, delta) {
  const entry = cart.find((item) => item.id === productId);
  if (!entry) return;

  entry.qty += delta;
  if (entry.qty <= 0) {
    cart = cart.filter((item) => item.id !== productId);
  }
  saveCart();
  renderCart();
}

function renderCart() {
  const countLabel = document.getElementById('cartCountLabel');
  const countCompact = document.getElementById('cartCountCompact');
  const itemsContainer = document.getElementById('cartItemsContainer');
  const shippingBar = document.getElementById('cartShippingBar');
  const subtotalEl = document.getElementById('cartSubtotal');
  const transferEl = document.getElementById('cartTransferTotal');
  const footerEl = document.getElementById('cartFooter');
  const checkoutBtn = document.getElementById('whatsappCheckoutBtn');

  const totalItems = cart.reduce((acc, item) => acc + item.qty, 0);
  if (countLabel) {
    countLabel.textContent = `Carrito (${totalItems})`;
  }
  if (countCompact) {
    countCompact.textContent = String(totalItems);
  }

  let subtotal = 0;
  itemsContainer.replaceChildren();

  if (cart.length === 0) {
    const emptyMsg = document.createElement('p');
    emptyMsg.className = 'cart-empty';
    emptyMsg.textContent = 'Tu carrito está vacío. Explorá nuestros mates y equipos para empezar tu ronda.';
    itemsContainer.appendChild(emptyMsg);
    footerEl.hidden = true;
    shippingBar.innerHTML = `Envío gratis en compras desde <strong>${formatARS(FREE_SHIPPING_THRESHOLD)}</strong>.`;
    return;
  }

  footerEl.hidden = false;
  const orderLines = [];

  cart.forEach((entry) => {
    const product = CATALOG.find((p) => p.id === entry.id);
    if (!product) return;

    const lineTotal = product.price * entry.qty;
    subtotal += lineTotal;
    orderLines.push(`• ${entry.qty}x ${product.name} (${formatARS(lineTotal)})`);

    const row = document.createElement('div');
    row.className = 'cart-item';

    const info = document.createElement('div');
    const title = document.createElement('h3');
    title.className = 'cart-item__title';
    title.textContent = product.name;

    const price = document.createElement('p');
    price.className = 'cart-item__price';
    price.textContent = `${formatARS(product.price)} c/u`;

    info.append(title, price);

    const qtyWrap = document.createElement('div');
    qtyWrap.className = 'cart-item__qty';

    const minusBtn = document.createElement('button');
    minusBtn.type = 'button';
    minusBtn.className = 'qty-btn';
    minusBtn.setAttribute('aria-label', `Quitar una unidad de ${product.name}`);
    minusBtn.textContent = '−';
    minusBtn.addEventListener('click', () => updateCartQty(product.id, -1));

    const qtyText = document.createElement('span');
    qtyText.textContent = String(entry.qty);

    const plusBtn = document.createElement('button');
    plusBtn.type = 'button';
    plusBtn.className = 'qty-btn';
    plusBtn.setAttribute('aria-label', `Sumar una unidad de ${product.name}`);
    plusBtn.textContent = '+';
    plusBtn.addEventListener('click', () => updateCartQty(product.id, 1));

    qtyWrap.append(minusBtn, qtyText, plusBtn);
    row.append(info, qtyWrap);
    itemsContainer.appendChild(row);
  });

  const remaining = FREE_SHIPPING_THRESHOLD - subtotal;
  if (remaining <= 0) {
    shippingBar.innerHTML = '¡Tenés <strong>envío gratis</strong> a todo el país en este pedido!';
  } else {
    shippingBar.innerHTML = `Te faltan <strong>${formatARS(remaining)}</strong> para tener envío gratis.`;
  }

  const transferTotal = subtotal * 0.85;
  subtotalEl.textContent = formatARS(subtotal);
  transferEl.textContent = formatARS(transferTotal);

  const message = [
    '¡Hola Mates Juan! Quiero realizar el siguiente pedido:',
    ...orderLines,
    `Subtotal: ${formatARS(subtotal)} (Con transferencia 15% OFF: ${formatARS(transferTotal)})`,
  ].join('\n');

  checkoutBtn.href = `https://wa.me/5491158423910?text=${encodeURIComponent(message)}`;
}

function renderSearchResults() {
  const resultsEl = document.getElementById('searchResults');
  if (!resultsEl) return;

  const q = searchQuery.trim().toLowerCase();
  const matches = CATALOG.filter((product) => {
    const categoryOk = activeCategory === 'Todos' || product.category === activeCategory;
    if (!categoryOk) return false;
    if (!q) return true;
    return (
      product.name.toLowerCase().includes(q) ||
      product.desc.toLowerCase().includes(q) ||
      product.category.toLowerCase().includes(q)
    );
  });

  resultsEl.replaceChildren();

  if (matches.length === 0) {
    const empty = document.createElement('p');
    empty.className = 'cart-empty';
    empty.textContent = 'No encontramos productos con esa búsqueda.';
    resultsEl.appendChild(empty);
    return;
  }

  matches.forEach((product) => {
    const card = document.createElement('div');
    card.className = 'search-item';

    const info = document.createElement('div');
    info.className = 'search-item__info';

    const title = document.createElement('h3');
    title.textContent = product.name;

    const desc = document.createElement('p');
    desc.textContent = `${product.category} · ${product.desc}`;

    info.append(title, desc);

    const meta = document.createElement('div');
    meta.className = 'search-item__meta';

    const price = document.createElement('span');
    price.className = 'search-item__price';
    price.textContent = formatARS(product.price);

    const addBtn = document.createElement('button');
    addBtn.type = 'button';
    addBtn.className = 'btn btn--primary btn--sm';
    addBtn.textContent = 'Sumar';
    addBtn.addEventListener('click', () => {
      addToCart(product.id);
      document.getElementById('searchDialog')?.close();
      document.getElementById('cartDialog')?.showModal();
    });

    meta.append(price, addBtn);
    card.append(info, meta);
    resultsEl.appendChild(card);
  });
}

function setActiveCategoryPill(category) {
  activeCategory = category;
  document.querySelectorAll('#categoryPills .filter-pill').forEach((pill) => {
    pill.classList.toggle('is-active', pill.dataset.pill === category);
  });
  renderSearchResults();
}

function initHeroCarousel() {
  const carousel = document.querySelector('.hero-carousel');
  const track = document.getElementById('heroCarouselTrack');
  const markersNav = document.getElementById('heroCarouselMarkers');
  const statusEl = document.getElementById('heroCarouselStatus');
  if (!carousel || !track || !markersNav) return;

  const slides = Array.from(track.children);
  if (slides.length === 0) return;

  const reducedMotionQuery = window.matchMedia('(prefers-reduced-motion: reduce)');
  let currentIndex = 0;
  let lastAnnouncedIndex = 0;
  let programmaticScroll = false;
  let programmaticTimer = null;
  let rafPending = false;
  let autoplayTimer = null;
  let isPaused = false;

  markersNav.replaceChildren();
  const markerButtons = slides.map((slide, index) => {
    const btn = document.createElement('button');
    btn.type = 'button';
    btn.className = 'hero-carousel__marker';
    btn.setAttribute('aria-label', slide.dataset.markerName || `Ir a promoción ${index + 1}`);
    btn.addEventListener('click', (event) => {
      event.preventDefault();
      event.stopPropagation();
      goToSlide(index);
      restartAutoplay();
    });
    markersNav.appendChild(btn);
    return btn;
  });

  function updateMarkers(index, announce = false) {
    currentIndex = index;
    markerButtons.forEach((btn, idx) => {
      if (idx === index) {
        btn.setAttribute('aria-current', 'true');
      } else {
        btn.removeAttribute('aria-current');
      }
    });

    if (announce && index !== lastAnnouncedIndex) {
      lastAnnouncedIndex = index;
      if (statusEl) {
        statusEl.textContent = `Promoción ${index + 1} de ${slides.length}`;
      }
    }
  }

  function getNearestIndex() {
    const width = track.clientWidth || 1;
    const raw = Math.round(track.scrollLeft / width);
    return Math.max(0, Math.min(slides.length - 1, raw));
  }

  function goToSlide(targetIndex) {
    const total = slides.length;
    const normalized = ((targetIndex % total) + total) % total;
    const targetSlide = slides[normalized];
    if (!targetSlide) return;

    programmaticScroll = true;
    clearTimeout(programmaticTimer);
    updateMarkers(normalized, true);

    track.scrollTo({
      left: targetSlide.offsetLeft,
      behavior: reducedMotionQuery.matches ? 'instant' : 'smooth',
    });

    programmaticTimer = setTimeout(() => {
      programmaticScroll = false;
    }, 520);
  }

  function stepByDirection(direction) {
    const delta = direction === 'previous' ? -1 : 1;
    goToSlide(currentIndex + delta);
  }

  carousel.querySelectorAll('[data-direction]').forEach((btn) => {
    btn.addEventListener('click', (event) => {
      event.preventDefault();
      event.stopPropagation();
      const dir = btn.getAttribute('data-direction');
      stepByDirection(dir === 'previous' ? 'previous' : 'next');
      restartAutoplay();
    });
  });

  carousel.addEventListener('keydown', (event) => {
    if (event.key === 'ArrowLeft') {
      event.preventDefault();
      stepByDirection('previous');
      restartAutoplay();
    } else if (event.key === 'ArrowRight') {
      event.preventDefault();
      stepByDirection('next');
      restartAutoplay();
    }
  });

  track.addEventListener(
    'scroll',
    () => {
      if (programmaticScroll || rafPending) return;
      rafPending = true;
      requestAnimationFrame(() => {
        rafPending = false;
        if (!programmaticScroll) {
          updateMarkers(getNearestIndex(), true);
        }
      });
    },
    { passive: true }
  );

  if ('onscrollend' in window) {
    track.addEventListener('scrollend', () => {
      programmaticScroll = false;
      updateMarkers(getNearestIndex(), true);
    });
  }

  function startAutoplay() {
    clearInterval(autoplayTimer);
    if (reducedMotionQuery.matches || isPaused) return;
    autoplayTimer = setInterval(() => {
      if (!isPaused && !document.hidden) {
        stepByDirection('next');
      }
    }, 5500);
  }

  function restartAutoplay() {
    clearInterval(autoplayTimer);
    startAutoplay();
  }

  carousel.addEventListener('mouseenter', () => {
    isPaused = true;
    clearInterval(autoplayTimer);
  });
  carousel.addEventListener('mouseleave', () => {
    isPaused = false;
    startAutoplay();
  });
  carousel.addEventListener('focusin', () => {
    isPaused = true;
    clearInterval(autoplayTimer);
  });
  carousel.addEventListener('focusout', (e) => {
    if (!carousel.contains(e.relatedTarget)) {
      isPaused = false;
      startAutoplay();
    }
  });

  window.addEventListener('resize', () => {
    const activeSlide = slides[currentIndex] || slides[0];
    if (activeSlide) {
      track.scrollTo({ left: activeSlide.offsetLeft, behavior: 'instant' });
    }
  });

  updateMarkers(0, false);
  startAutoplay();
}

function initMobileNavDrawer() {
  const drawer = document.getElementById('mobileNavDrawer');
  const openBtn = document.getElementById('drawerOpenBtn');
  const closeBtn = document.getElementById('drawerCloseBtn');
  if (!drawer || !openBtn || !closeBtn) return;

  const scroller = drawer.querySelector('.nav-drawer__scroller');
  const sheet = drawer.querySelector('.nav-drawer__sheet');
  if (!scroller || !sheet) return;

  let pendingAnchor = null;

  async function openDrawer() {
    drawer.showModal();

    if (!CSS.supports('scroll-initial-target', 'nearest')) {
      scroller.scrollTo({ left: scroller.offsetWidth, behavior: 'instant' });
      await new Promise((resolve) =>
        requestAnimationFrame(() => requestAnimationFrame(resolve))
      );
    }

    scroller.scrollTo({ left: 0, behavior: 'auto' });
  }

  function closeDrawer() {
    scroller.scrollTo({ left: scroller.offsetWidth, behavior: 'auto' });
  }

  function onDrawerOpened() {
    openBtn.setAttribute('aria-expanded', 'true');
  }

  function onDrawerClosed() {
    if (drawer.open) {
      drawer.close();
    }
    openBtn.setAttribute('aria-expanded', 'false');

    const drawerSubtrigger = document.getElementById('drawerProductsBtn');
    const drawerSublist = document.getElementById('drawerProductsList');
    if (drawerSubtrigger && drawerSublist) {
      drawerSublist.hidden = true;
      drawerSubtrigger.setAttribute('aria-expanded', 'false');
    }

    if (pendingAnchor) {
      const targetEl = document.querySelector(pendingAnchor);
      pendingAnchor = null;
      targetEl?.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }
  }

  const visibleThreshold = 1 / Math.max(window.innerWidth, 320);
  const observer = new IntersectionObserver(
    (entries) => {
      const entry = entries.at(-1);
      if (!entry) return;
      if (entry.intersectionRatio < visibleThreshold) onDrawerClosed();
      if (entry.intersectionRatio >= 0.9) onDrawerOpened();
    },
    { root: drawer, threshold: [visibleThreshold, 0.9, 1] }
  );
  observer.observe(sheet);

  if (!CSS.supports('animation-timeline: scroll()')) {
    scroller.addEventListener(
      'scroll',
      () => {
        const w = Math.max(sheet.offsetWidth, 1);
        const ratio = Math.max(0, Math.min(1, 1 - scroller.scrollLeft / w));
        drawer.style.setProperty('--drawer-backdrop', String(ratio));
      },
      { passive: true }
    );
  }

  openBtn.addEventListener('click', openDrawer);
  closeBtn.addEventListener('click', closeDrawer);

  drawer.addEventListener('click', (event) => {
    if (!sheet.contains(event.target)) {
      closeDrawer();
    }
  });

  drawer.addEventListener('cancel', (event) => {
    if (event.cancelable) {
      event.preventDefault();
      closeDrawer();
    }
  });

  const drawerSubtrigger = document.getElementById('drawerProductsBtn');
  const drawerSublist = document.getElementById('drawerProductsList');
  if (drawerSubtrigger && drawerSublist) {
    drawerSubtrigger.addEventListener('click', () => {
      const nextOpen = drawerSublist.hidden;
      drawerSublist.hidden = !nextOpen;
      drawerSubtrigger.setAttribute('aria-expanded', String(nextOpen));
    });
  }

  drawer.querySelectorAll('[data-drawer-link]').forEach((link) => {
    link.addEventListener('click', (event) => {
      const href = link.getAttribute('href');
      if (href && href.startsWith('#')) {
        event.preventDefault();
        pendingAnchor = href;
        closeDrawer();
      }
    });
  });
}

function initProductsDropdown() {
  const dropdownItem = document.getElementById('productsNavDropdown');
  const trigger = document.getElementById('productsDropdownBtn');
  const menu = document.getElementById('productsDropdownMenu');
  if (!dropdownItem || !trigger || !menu) return;

  const hoverMedia = window.matchMedia('(hover: hover)');
  let isHoverPreview = false;

  if (typeof ToggleEvent === 'undefined' || !('source' in ToggleEvent.prototype)) {
    trigger.style.setProperty('anchor-name', '--products-nav-trigger');
    menu.style.setProperty('position-anchor', '--products-nav-trigger');
  }

  function positionMenuFallback() {
    if (CSS.supports('position-area', 'block-end')) return;
    const triggerRect = trigger.getBoundingClientRect();
    const menuRect = menu.getBoundingClientRect();
    const gap = 8;
    let top = triggerRect.bottom + gap;
    if (top + menuRect.height > window.innerHeight - 8 && triggerRect.top - gap - menuRect.height >= 8) {
      top = triggerRect.top - gap - menuRect.height;
    }
    const maxLeft = Math.max(8, window.innerWidth - menuRect.width - 8);
    const left = Math.max(8, Math.min(triggerRect.left, maxLeft));
    menu.style.top = `${top}px`;
    menu.style.left = `${left}px`;
  }

  function showMenu() {
    if (typeof menu.showPopover === 'function') {
      try {
        menu.showPopover({ source: trigger });
      } catch {
        menu.showPopover();
      }
    }
  }

  function hideMenu() {
    if (typeof menu.hidePopover === 'function' && menu.matches(':popover-open')) {
      menu.hidePopover();
    }
  }

  menu.addEventListener('toggle', (event) => {
    const isOpen = event.newState === 'open';
    trigger.setAttribute('aria-expanded', String(isOpen));
    if (isOpen) {
      positionMenuFallback();
    } else {
      isHoverPreview = false;
    }
  });

  dropdownItem.addEventListener('pointerenter', (event) => {
    if (!hoverMedia.matches || event.pointerType === 'touch') return;
    if (!menu.matches(':popover-open')) {
      isHoverPreview = true;
      showMenu();
    }
  });

  dropdownItem.addEventListener('pointerleave', (event) => {
    if (event.pointerType === 'touch') return;
    if (isHoverPreview && menu.matches(':popover-open')) {
      isHoverPreview = false;
      hideMenu();
    }
  });

  trigger.addEventListener('click', (event) => {
    if (isHoverPreview && menu.matches(':popover-open')) {
      isHoverPreview = false;
      event.preventDefault();
    }
  });

  dropdownItem.addEventListener('focusout', (event) => {
    if (
      event.relatedTarget &&
      !dropdownItem.contains(event.relatedTarget) &&
      menu.matches(':popover-open')
    ) {
      hideMenu();
    }
  });

  menu.querySelectorAll('a').forEach((link) => {
    link.addEventListener('click', () => {
      hideMenu();
    });
  });

  window.addEventListener('resize', () => {
    if (menu.matches(':popover-open')) {
      positionMenuFallback();
    }
  });
}

function initApp() {
  const searchDialog = document.getElementById('searchDialog');
  const cartDialog = document.getElementById('cartDialog');
  const searchInput = document.getElementById('searchInput');

  attachDialogLightDismissFallback(searchDialog);
  attachDialogLightDismissFallback(cartDialog);

  document.getElementById('openSearchBtn')?.addEventListener('click', () => {
    setActiveCategoryPill('Todos');
    searchDialog?.showModal();
    searchInput?.focus();
  });

  document.getElementById('openCartBtn')?.addEventListener('click', () => {
    cartDialog?.showModal();
  });

  document.querySelectorAll('[data-close-dialog]').forEach((btn) => {
    btn.addEventListener('click', () => {
      const id = btn.getAttribute('data-close-dialog');
      document.getElementById(id)?.close();
    });
  });

  document.querySelectorAll('[data-add-to-cart]').forEach((btn) => {
    btn.addEventListener('click', () => {
      const id = btn.getAttribute('data-add-to-cart');
      addToCart(id);
      cartDialog?.showModal();
    });
  });

  document.querySelectorAll('[data-open-category]').forEach((link) => {
    link.addEventListener('click', (event) => {
      event.preventDefault();
      const cat = link.getAttribute('data-open-category') || 'Todos';
      searchQuery = '';
      if (searchInput) searchInput.value = '';
      setActiveCategoryPill(cat);
      searchDialog?.showModal();
    });
  });

  document.querySelectorAll('#categoryPills .filter-pill').forEach((pill) => {
    pill.addEventListener('click', () => {
      setActiveCategoryPill(pill.dataset.pill || 'Todos');
    });
  });

  searchInput?.addEventListener('input', (event) => {
    searchQuery = event.target.value;
    renderSearchResults();
  });

  renderCart();
  renderSearchResults();
  initHeroCarousel();
  initMobileNavDrawer();
  initProductsDropdown();
}

if (document.readyState === 'loading') {
  document.addEventListener('DOMContentLoaded', initApp);
} else {
  initApp();
}
