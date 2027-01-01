/**
 * Simply Banh Mi — Interactive UI Controller
 * Handles live NZ open/closed status, scroll header, mobile drawer,
 * live CMS sync (/api/menu), multi-image galleries, multi-extras,
 * homepage menu tabs, full menu filters/pricing toggle, and Takeaway Order List drawer.
 */

(function () {
  const DATA = window.SIMPLY_BANH_MI_DATA;
  if (!DATA) return;

  const STORAGE_KEY = "sbm_takeaway_list_v1";
  let pricingMode = "instore"; // 'instore' | 'delivery'
  let activeCategory = "all";
  let homeActiveTab = "banh-mi";
  let vegOnly = false;
  let orderList = loadOrderList();

  function loadOrderList() {
    try {
      const raw = localStorage.getItem(STORAGE_KEY);
      const parsed = raw ? JSON.parse(raw) : [];
      return Array.isArray(parsed) ? parsed : [];
    } catch {
      return [];
    }
  }

  function saveOrderList() {
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(orderList));
    } catch {
      // Ignore storage restrictions
    }
  }

  function formatPrice(val) {
    return `$${Number(val).toFixed(2)}`;
  }

  function escapeHtml(str) {
    return String(str == null ? "" : str)
      .replace(/&/g, "&amp;")
      .replace(/</g, "&lt;")
      .replace(/>/g, "&gt;")
      .replace(/"/g, "&quot;")
      .replace(/'/g, "&#39;");
  }

  function getItemImages(item) {
    if (Array.isArray(item.images) && item.images.length) {
      return item.images.filter(Boolean);
    }
    return item.image ? [item.image] : [];
  }

  function getItemAddons(item) {
    if (Array.isArray(item.addons) && item.addons.length) {
      return item.addons.filter((a) => a && a.label);
    }
    if (item.addon && item.addon.label) {
      return [item.addon];
    }
    return [];
  }

  /* ------------------------------------------------------------------------
     1. Live New Zealand (Pacific/Auckland) Open / Closed Status
     ------------------------------------------------------------------------ */
  function computeNZStoreStatus() {
    try {
      const now = new Date();
      const parts = new Intl.DateTimeFormat("en-NZ", {
        timeZone: "Pacific/Auckland",
        weekday: "short",
        hour: "2-digit",
        minute: "2-digit",
        hour12: false
      }).formatToParts(now);

      const map = {};
      for (const p of parts) {
        map[p.type] = p.value;
      }

      const day = map.weekday; // Mon, Tue, Wed, Thu, Fri, Sat, Sun
      const hour = parseInt(map.hour, 10);
      const minute = parseInt(map.minute, 10);
      const mins = hour * 60 + minute;

      const openMins = 9 * 60; // 9:00am

      if (day === "Sun") {
        return { open: false, text: "Shop Closed · Food Truck at Brewtown Market" };
      }

      if (day === "Sat") {
        const closeSat = 19 * 60; // 7:00pm
        if (mins >= openMins && mins < closeSat) {
          return { open: true, text: "Open Now · Until 7:00pm" };
        }
        if (mins < openMins) {
          return { open: false, text: "Opens Today at 9:00am" };
        }
        return { open: false, text: "Closed · Opens Mon 9:00am" };
      }

      // Mon - Fri
      const closeWeekday = 21 * 60; // 9:00pm
      if (mins >= openMins && mins < closeWeekday) {
        return { open: true, text: "Open Now · Until 9:00pm" };
      }
      if (mins < openMins) {
        return { open: false, text: "Opens Today at 9:00am" };
      }
      if (day === "Fri") {
        return { open: false, text: "Closed · Opens Sat 9:00am" };
      }
      return { open: false, text: "Closed · Opens Tomorrow 9:00am" };
    } catch {
      return { open: true, text: "Mon–Fri 9am–9pm · Sat 9am–7pm" };
    }
  }

  function updateStatusPills() {
    const status = computeNZStoreStatus();
    document.querySelectorAll("[data-store-status]").forEach((el) => {
      el.classList.toggle("is-closed", !status.open);
      const label = el.querySelector("[data-status-text]");
      if (label) label.textContent = status.text;
    });
  }

  /* ------------------------------------------------------------------------
     2. Sticky Header & Mobile Drawer
     ------------------------------------------------------------------------ */
  function initHeaderAndMobileNav() {
    const header = document.querySelector("[data-site-header]");
    if (header) {
      const onScroll = () => {
        header.classList.toggle("is-scrolled", window.scrollY > 24);
      };
      onScroll();
      window.addEventListener("scroll", onScroll, { passive: true });
    }

    const mobileDrawer = document.getElementById("mobile-drawer");
    const openBtn = document.querySelector("[data-mobile-open]");
    const closeBtns = document.querySelectorAll("[data-mobile-close]");

    if (mobileDrawer && openBtn) {
      const setOpen = (open) => {
        mobileDrawer.classList.toggle("is-open", open);
        mobileDrawer.setAttribute("aria-hidden", String(!open));
        openBtn.setAttribute("aria-expanded", String(open));
        document.body.style.overflow = open ? "hidden" : "";
      };

      openBtn.addEventListener("click", () => setOpen(true));
      closeBtns.forEach((b) => b.addEventListener("click", () => setOpen(false)));
      mobileDrawer.querySelectorAll("a").forEach((a) =>
        a.addEventListener("click", () => setOpen(false))
      );
      window.addEventListener("keydown", (e) => {
        if (e.key === "Escape" && mobileDrawer.classList.contains("is-open")) {
          setOpen(false);
        }
      });
    }
  }

  /* ------------------------------------------------------------------------
     2.5 Header Order Online Dropdown
     ------------------------------------------------------------------------ */
  function initOrderDropdowns() {
    const dropdowns = document.querySelectorAll("[data-order-dropdown]");
    if (!dropdowns.length) return;

    const closeAll = () => {
      dropdowns.forEach((dd) => {
        dd.classList.remove("is-open");
        const trigger = dd.querySelector("[data-order-dropdown-trigger]");
        if (trigger) trigger.setAttribute("aria-expanded", "false");
      });
    };

    dropdowns.forEach((dd) => {
      const trigger = dd.querySelector("[data-order-dropdown-trigger]");
      if (!trigger) return;

      trigger.addEventListener("click", (e) => {
        e.stopPropagation();
        const willOpen = !dd.classList.contains("is-open");
        closeAll();
        if (willOpen) {
          dd.classList.add("is-open");
          trigger.setAttribute("aria-expanded", "true");
        }
      });
    });

    document.addEventListener("click", (e) => {
      if (!e.target.closest("[data-order-dropdown]")) {
        closeAll();
      }
    });

    window.addEventListener("keydown", (e) => {
      if (e.key === "Escape") closeAll();
    });
  }

  /* ------------------------------------------------------------------------
     3. IntersectionObserver Scroll Reveals
     ------------------------------------------------------------------------ */
  function initScrollReveals() {
    const els = document.querySelectorAll(".reveal");
    if (!els.length) return;

    if (!("IntersectionObserver" in window)) {
      els.forEach((el) => el.classList.add("is-visible"));
      return;
    }

    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add("is-visible");
            observer.unobserve(entry.target);
          }
        });
      },
      { threshold: 0.12, rootMargin: "0px 0px -30px 0px" }
    );

    els.forEach((el) => observer.observe(el));
  }

  /* ------------------------------------------------------------------------
     4. Dish Card Renderer (Shared between Homepage Preview & Full Menu)
     ------------------------------------------------------------------------ */
  function buildDishCardHTML(item, options = { interactive: false, mode: "instore" }) {
    const isDelivery = options.mode === "delivery";
    const price = isDelivery ? item.deliveryPrice : item.inStorePrice;
    const isUnavailableDelivery = isDelivery && (price === null || price === undefined);
    const displayBasePrice =
      !isUnavailableDelivery && price !== null && price !== undefined
        ? Number(price)
        : item.sizeOptions && item.sizeOptions.length
        ? Number(item.sizeOptions[0].price)
        : Number(item.inStorePrice || 0);

    const images = getItemImages(item);
    const hasImage = images.length > 0;
    const hasGallery = images.length > 1;

    const badgeHTML = item.badge
      ? `<span class="dish-card__badge">${escapeHtml(item.badge)}</span>`
      : "";

    const priceHTML = isUnavailableDelivery
      ? `<span class="dish-card__price dish-card__price--muted" data-card-price>${
          item.inStoreExclusive ? "In-Store Only" : "In-Store"
        } · ${formatPrice(displayBasePrice)}</span>`
      : `<span class="dish-card__price" data-card-price>${formatPrice(displayBasePrice)}</span>`;

    const tagsHTML = (item.tags || [])
      .map((t) => {
        const cls = String(t).toLowerCase() === "vegetarian" ? "tag-chip tag-chip--veg" : "tag-chip";
        return `<span class="${cls}">${escapeHtml(t)}</span>`;
      })
      .join("");

    const addons = getItemAddons(item);
    let controlsHTML = "";
    if (options.interactive) {
      const sizesHTML =
        item.sizeOptions && item.sizeOptions.length
          ? `<div class="variant-group size-group" role="group" aria-label="Choose ${escapeHtml(item.name)} size">
              ${item.sizeOptions
                .map(
                  (s, idx) =>
                    `<button type="button" class="variant-btn ${idx === 0 ? "is-active" : ""}" data-size-label="${escapeHtml(s.label)}" data-size-price="${Number(s.price)}">${escapeHtml(s.label)} · ${formatPrice(s.price)}</button>`
                )
                .join("")}
            </div>`
          : "";

      const variantsHTML =
        item.variantOptions && item.variantOptions.length
          ? `<div class="variant-group" role="group" aria-label="Choose ${escapeHtml(item.name)} option">
              ${item.variantOptions
                .map(
                  (v, idx) =>
                    `<button type="button" class="variant-btn ${idx === 0 ? "is-active" : ""}" data-variant="${escapeHtml(v)}">${escapeHtml(v)}</button>`
                )
                .join("")}
            </div>`
          : "";

      const addonsHTML = addons.length
        ? `<div class="addons-list">
            ${addons
              .map(
                (ad, idx) =>
                  `<label class="addon-toggle">
                    <input type="checkbox" data-addon-id="${escapeHtml(ad.id || `extra-${idx}`)}" data-addon-price="${Number(ad.price || 0)}" data-addon-label="${escapeHtml(ad.label)}">
                    <span>${escapeHtml(ad.label)} (+${formatPrice(ad.price || 0)})</span>
                  </label>`
              )
              .join("")}
          </div>`
        : "";

      const optionsRow =
        sizesHTML || variantsHTML || addonsHTML
          ? `<div class="dish-card__options">${sizesHTML}${variantsHTML}${addonsHTML}</div>`
          : "";

      const btnLabel = isUnavailableDelivery
        ? `Add for Counter Pickup (${formatPrice(displayBasePrice)})`
        : "Add to Takeaway List";

      controlsHTML = `
        <div class="dish-card__controls">
          ${optionsRow}
          <button type="button" class="add-to-list-btn" data-add-item="${escapeHtml(item.id)}">
            ${btnLabel}
          </button>
        </div>
      `;
    }

    const imgPosClass = item.imagePosition ? item.imagePosition : "";
    const cardClass = hasImage ? "dish-card" : "dish-card dish-card--text-only";

    const galleryNavHTML = hasGallery
      ? `<div class="dish-card__gallery-nav" data-gallery-nav>
          <button type="button" class="gallery-arrow" data-gallery-prev aria-label="Previous photo">&lsaquo;</button>
          <div class="gallery-dots" role="tablist" aria-label="Select dish photo">
            ${images
              .map(
                (_, idx) =>
                  `<button type="button" class="gallery-dot ${idx === 0 ? "is-active" : ""}" data-gallery-index="${idx}" aria-label="Photo ${idx + 1} of ${images.length}"></button>`
              )
              .join("")}
          </div>
          <button type="button" class="gallery-arrow" data-gallery-next aria-label="Next photo">&rsaquo;</button>
        </div>`
      : "";

    const zoomHintHTML = hasImage
      ? `<span class="dish-card__zoom-hint" aria-hidden="true">
          <svg viewBox="0 0 24 24" width="14" height="14" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M15 3h6v6M9 21H3v-6M21 3l-7 7M3 21l7-7"/></svg>
        </span>`
      : "";

    const mediaHTML = hasImage
      ? `<div class="dish-card__media" data-gallery-images="${escapeHtml(JSON.stringify(images))}" data-gallery-current="0" data-lightbox-title="${escapeHtml(item.name)}" data-lightbox-subtitle="${escapeHtml(item.subtitle || item.categoryLabel || "")}" role="button" tabindex="0" aria-label="View full photo of ${escapeHtml(item.name)}">
          <img src="${escapeHtml(images[0])}" alt="${escapeHtml(item.name)} — ${escapeHtml(item.categoryLabel)} at Simply Banh Mi Lower Hutt" class="${escapeHtml(imgPosClass)}" loading="lazy" decoding="async">
          ${badgeHTML}
          ${zoomHintHTML}
          ${galleryNavHTML}
        </div>`
      : "";

    const inlineBadgeHTML =
      !hasImage && item.badge
        ? `<span class="dish-card__inline-badge">${escapeHtml(item.badge)}</span>`
        : "";

    const introHTML = item.intro
      ? `<p class="dish-card__intro">${escapeHtml(item.intro)}</p>`
      : "";

    return `
      <article class="${cardClass}" data-dish-id="${escapeHtml(item.id)}" data-category="${escapeHtml(item.category)}">
        ${mediaHTML}
        <div class="dish-card__body">
          ${inlineBadgeHTML}
          <div class="dish-card__top">
            <h3 class="dish-card__title">${escapeHtml(item.name)}</h3>
            ${priceHTML}
          </div>
          ${item.subtitle ? `<p class="dish-card__subtitle">${escapeHtml(item.subtitle)}</p>` : ""}
          <p class="dish-card__desc">${escapeHtml(item.description)}</p>
          ${introHTML}
          ${tagsHTML ? `<div class="dish-card__tags">${tagsHTML}</div>` : ""}
          ${controlsHTML}
        </div>
      </article>
    `;
  }

  function bindCardGalleries(container) {
    container.querySelectorAll("[data-gallery-images]").forEach((media) => {
      let imgs = [];
      try {
        imgs = JSON.parse(media.dataset.galleryImages || "[]");
      } catch {
        imgs = [];
      }
      if (imgs.length < 2) return;

      const imgEl = media.querySelector("img");
      const dots = media.querySelectorAll("[data-gallery-index]");
      const prevBtn = media.querySelector("[data-gallery-prev]");
      const nextBtn = media.querySelector("[data-gallery-next]");

      const setSlide = (idx) => {
        const targetIdx = ((idx % imgs.length) + imgs.length) % imgs.length;
        media.dataset.galleryCurrent = String(targetIdx);
        if (imgEl) imgEl.src = imgs[targetIdx];
        dots.forEach((d, i) => d.classList.toggle("is-active", i === targetIdx));
      };

      media._setSlide = setSlide;

      if (prevBtn) {
        prevBtn.addEventListener("click", (e) => {
          e.stopPropagation();
          const cur = parseInt(media.dataset.galleryCurrent || "0", 10);
          setSlide(cur - 1);
        });
      }
      if (nextBtn) {
        nextBtn.addEventListener("click", (e) => {
          e.stopPropagation();
          const cur = parseInt(media.dataset.galleryCurrent || "0", 10);
          setSlide(cur + 1);
        });
      }
      dots.forEach((dot) => {
        dot.addEventListener("click", (e) => {
          e.stopPropagation();
          setSlide(parseInt(dot.dataset.galleryIndex || "0", 10));
        });
      });
    });
  }

  /* ------------------------------------------------------------------------
     5. Homepage Interactive Menu Preview Tabs
     ------------------------------------------------------------------------ */
  let renderHomeCallback = null;

  function initHomePreview() {
    const grid = document.getElementById("home-menu-grid");
    const tabsContainer = document.querySelector(".tabs-bar[role='tablist']");
    if (!grid || !tabsContainer) return;

    function rebuildHomeTabsIfNeeded() {
      const cats = (DATA.categories || []).filter((c) => c.id !== "all");
      if (!cats.length) return;
      if (!cats.some((c) => c.id === homeActiveTab)) {
        homeActiveTab = cats[0].id;
      }
      tabsContainer.innerHTML = cats
        .map(
          (c) =>
            `<button type="button" class="tab-btn ${c.id === homeActiveTab ? "is-active" : ""}" role="tab" aria-selected="${c.id === homeActiveTab}" data-home-tab="${escapeHtml(c.id)}">${escapeHtml(c.label)}</button>`
        )
        .join("");

      tabsContainer.querySelectorAll("[data-home-tab]").forEach((btn) => {
        btn.addEventListener("click", () => {
          homeActiveTab = btn.dataset.homeTab;
          tabsContainer.querySelectorAll("[data-home-tab]").forEach((b) => {
            b.classList.remove("is-active");
            b.setAttribute("aria-selected", "false");
          });
          btn.classList.add("is-active");
          btn.setAttribute("aria-selected", "true");
          renderHomeTab(homeActiveTab);
        });
      });
    }

    function renderHomeTab(cat) {
      const filtered = DATA.items.filter((item) => item.category === cat).slice(0, 6);
      grid.innerHTML = filtered
        .map((item) => buildDishCardHTML(item, { interactive: false, mode: "instore" }))
        .join("");
      bindCardGalleries(grid);
    }

    renderHomeCallback = () => {
      rebuildHomeTabsIfNeeded();
      renderHomeTab(homeActiveTab);
      const countLink = document.querySelector('a[href="/menu"].btn--outline-dark');
      if (countLink && countLink.textContent.includes("Items")) {
        countLink.textContent = `Explore Full Menu (${DATA.items.length} Items)`;
      }
    };

    tabsContainer.querySelectorAll("[data-home-tab]").forEach((btn) => {
      btn.addEventListener("click", () => {
        homeActiveTab = btn.dataset.homeTab;
        tabsContainer.querySelectorAll("[data-home-tab]").forEach((b) => {
          b.classList.remove("is-active");
          b.setAttribute("aria-selected", "false");
        });
        btn.classList.add("is-active");
        btn.setAttribute("aria-selected", "true");
        renderHomeTab(homeActiveTab);
      });
    });

    renderHomeTab(homeActiveTab);
  }

  /* ------------------------------------------------------------------------
     6. Full Menu Page Rendering, Filtering & Pricing Switcher
     ------------------------------------------------------------------------ */
  let renderMenuCallback = null;

  function initFullMenuPage() {
    const grid = document.getElementById("full-menu-grid");
    if (!grid) return;

    const extrasGrid = document.getElementById("extras-grid");
    const noticeEl = document.getElementById("pricing-notice-text");
    const filterBar = document.querySelector(".menu-toolbar__filters");
    const priceBtns = document.querySelectorAll("[data-pricing-mode]");

    function bindFilterButtons() {
      const catBtns = document.querySelectorAll("[data-filter-category]");
      const vegBtn = document.querySelector("[data-filter-veg]");

      catBtns.forEach((btn) => {
        btn.addEventListener("click", () => {
          activeCategory = btn.dataset.filterCategory;
          catBtns.forEach((b) => b.classList.toggle("is-active", b === btn));
          renderMenuGrid();
        });
      });

      if (vegBtn) {
        vegBtn.addEventListener("click", () => {
          vegOnly = !vegOnly;
          vegBtn.classList.toggle("is-active", vegOnly);
          vegBtn.setAttribute("aria-pressed", String(vegOnly));
          renderMenuGrid();
        });
      }
    }

    function rebuildFilterBarFromData() {
      if (!filterBar || !Array.isArray(DATA.categories)) return;
      if (!DATA.categories.some((c) => c.id === activeCategory)) {
        activeCategory = "all";
      }
      filterBar.innerHTML =
        DATA.categories
          .map(
            (c) =>
              `<button type="button" class="tab-btn ${c.id === activeCategory ? "is-active" : ""}" data-filter-category="${escapeHtml(c.id)}">${escapeHtml(c.label)}</button>`
          )
          .join("") +
        `<button type="button" class="veg-toggle-btn ${vegOnly ? "is-active" : ""}" data-filter-veg aria-pressed="${vegOnly}">Vegetarian Only</button>`;
      bindFilterButtons();
    }

    function renderExtras() {
      if (!extrasGrid) return;
      extrasGrid.innerHTML = DATA.extras
        .map(
          (ex) => `
        <article class="extra-card">
          <span class="extra-card__cat">${escapeHtml(ex.category)}</span>
          <div class="extra-card__head">
            <h3 class="extra-card__name">${escapeHtml(ex.name)}</h3>
            <span class="extra-card__price">${
              ex.deliveryPrice !== null && ex.deliveryPrice !== undefined
                ? formatPrice(ex.deliveryPrice)
                : escapeHtml(ex.priceLabel || "In-Store")
            }</span>
          </div>
          <p class="extra-card__desc">${escapeHtml(ex.description)}</p>
        </article>
      `
        )
        .join("");
    }

    function renderMenuGrid() {
      const filtered = DATA.items.filter((item) => {
        const matchCat = activeCategory === "all" || item.category === activeCategory;
        const matchVeg = !vegOnly || item.vegetarian;
        return matchCat && matchVeg;
      });

      if (!filtered.length) {
        grid.innerHTML = `
          <div style="grid-column: 1 / -1; text-align: center; padding: 3rem 1rem; color: var(--ink-muted);">
            No dishes match the selected filters. Try clearing the Vegetarian filter.
          </div>
        `;
        return;
      }

      grid.innerHTML = filtered
        .map((item) =>
          buildDishCardHTML(item, { interactive: true, mode: pricingMode })
        )
        .join("");

      bindCardGalleries(grid);
      bindMenuCardInteractions(grid);
    }

    function updateNotice() {
      if (!noticeEl) return;
      if (pricingMode === "delivery") {
        noticeEl.innerHTML =
          "Showing <strong>Delivereasy Delivery</strong> prices. House Caramel Flan is freshly prepared for in-store takeaway only ($6.50).";
      } else {
        noticeEl.innerHTML =
          "Showing <strong>In-Store Takeaway</strong> prices at 292 High Street, Lower Hutt. Build your list below to call ahead or keep handy at the counter.";
      }
    }

    priceBtns.forEach((btn) => {
      btn.addEventListener("click", () => {
        pricingMode = btn.dataset.pricingMode;
        priceBtns.forEach((b) => {
          b.classList.toggle("is-active", b === btn);
          b.setAttribute("aria-pressed", String(b === btn));
        });
        updateNotice();
        renderMenuGrid();
      });
    });

    const params = new URLSearchParams(window.location.search);
    const paramCat = params.get("category");
    if (paramCat && DATA.categories.some((c) => c.id === paramCat)) {
      activeCategory = paramCat;
    }

    bindFilterButtons();
    if (paramCat) {
      document.querySelectorAll("[data-filter-category]").forEach((b) =>
        b.classList.toggle("is-active", b.dataset.filterCategory === activeCategory)
      );
    }

    renderMenuCallback = () => {
      rebuildFilterBarFromData();
      renderMenuGrid();
      renderExtras();
    };

    updateNotice();
    renderMenuGrid();
    renderExtras();
  }

  function updateCardDisplayedPrice(card, item) {
    const activeSize = card.querySelector(".variant-btn[data-size-label].is-active");
    const isDeliveryUnavailable =
      pricingMode === "delivery" && (item.deliveryPrice === null || item.deliveryPrice === undefined);

    let basePrice =
      pricingMode === "delivery" && !isDeliveryUnavailable
        ? Number(item.deliveryPrice)
        : activeSize
        ? Number(activeSize.dataset.sizePrice)
        : Number(item.inStorePrice || 0);

    let extrasSum = 0;
    card.querySelectorAll("[data-addon-id]:checked").forEach((box) => {
      extrasSum += Number(box.dataset.addonPrice || 0);
    });

    const total = basePrice + extrasSum;
    const priceEl = card.querySelector("[data-card-price]");
    if (priceEl) {
      if (isDeliveryUnavailable) {
        priceEl.textContent = `${item.inStoreExclusive ? "In-Store Only" : "In-Store"} · ${formatPrice(total)}`;
      } else {
        priceEl.textContent = formatPrice(total);
      }
    }

    const addBtn = card.querySelector("[data-add-item]");
    if (addBtn && isDeliveryUnavailable && !addBtn.classList.contains("is-added")) {
      addBtn.textContent = `Add for Counter Pickup (${formatPrice(total)})`;
    }
  }

  function bindMenuCardInteractions(container) {
    container.querySelectorAll(".variant-group").forEach((group) => {
      const btns = group.querySelectorAll(".variant-btn");
      btns.forEach((btn) => {
        btn.addEventListener("click", () => {
          btns.forEach((b) => b.classList.remove("is-active"));
          btn.classList.add("is-active");

          const card = btn.closest(".dish-card");
          const item = DATA.items.find((i) => i.id === card.dataset.dishId);
          if (!item) return;

          if (btn.dataset.sizePrice) {
            updateCardDisplayedPrice(card, item);
          }

          // Smart gallery switch when variant matches Chicken/Pork and dish has 2+ images
          if (btn.dataset.variant) {
            const media = card.querySelector("[data-gallery-images]");
            if (media && typeof media._setSlide === "function") {
              const v = btn.dataset.variant.toLowerCase();
              if (v.includes("chicken")) media._setSlide(0);
              else if (v.includes("pork")) media._setSlide(1);
            }
          }
        });
      });
    });

    container.querySelectorAll("[data-addon-id]").forEach((checkbox) => {
      checkbox.addEventListener("change", () => {
        const card = checkbox.closest(".dish-card");
        const item = DATA.items.find((i) => i.id === card.dataset.dishId);
        if (!item) return;
        updateCardDisplayedPrice(card, item);
      });
    });

    container.querySelectorAll("[data-add-item]").forEach((btn) => {
      btn.addEventListener("click", () => {
        const card = btn.closest(".dish-card");
        const item = DATA.items.find((i) => i.id === btn.dataset.addItem);
        if (!item) return;

        const activeSize = card.querySelector(".variant-btn[data-size-label].is-active");
        const sizeLabel = activeSize ? activeSize.dataset.sizeLabel : null;
        const sizePrice = activeSize ? Number(activeSize.dataset.sizePrice) : Number(item.inStorePrice || 0);

        const activeVar = card.querySelector(".variant-btn[data-variant].is-active");
        const flavourLabel = activeVar ? activeVar.dataset.variant : null;
        const variant = [sizeLabel, flavourLabel].filter(Boolean).join(" · ") || null;

        const checkedAddons = [];
        let addonsSum = 0;
        card.querySelectorAll("[data-addon-id]:checked").forEach((box) => {
          checkedAddons.push(box.dataset.addonLabel);
          addonsSum += Number(box.dataset.addonPrice || 0);
        });

        const addonLabel = checkedAddons.length ? checkedAddons.join(", ") : null;
        const unitPrice = sizePrice + addonsSum;
        const key = `${item.id}::${variant || ""}::${addonLabel || ""}`;

        const existing = orderList.find((o) => o.key === key);
        if (existing) {
          existing.qty += 1;
        } else {
          orderList.push({
            key,
            id: item.id,
            name: item.name,
            variant,
            addonLabel,
            unitPrice,
            qty: 1
          });
        }

        saveOrderList();
        renderOrderDrawer();

        btn.classList.add("is-added");
        const originalText = btn.textContent;
        btn.textContent = "Added to Takeaway List";
        setTimeout(() => {
          btn.classList.remove("is-added");
          btn.textContent = originalText;
        }, 1200);
      });
    });
  }

  /* ------------------------------------------------------------------------
     7. Takeaway Order List Drawer
     ------------------------------------------------------------------------ */
  function renderOrderDrawer() {
    const countEls = document.querySelectorAll("[data-order-count]");
    const bodyEl = document.getElementById("order-drawer-body");
    const totalEl = document.getElementById("order-drawer-total");
    const copyBtn = document.getElementById("copy-order-btn");
    const clearBtn = document.getElementById("clear-order-btn");

    const totalCount = orderList.reduce((acc, item) => acc + item.qty, 0);
    const totalAmount = orderList.reduce(
      (acc, item) => acc + item.unitPrice * item.qty,
      0
    );

    countEls.forEach((el) => {
      el.textContent = String(totalCount);
    });

    if (!bodyEl || !totalEl) return;

    totalEl.textContent = formatPrice(totalAmount);

    if (!orderList.length) {
      bodyEl.innerHTML = `
        <div class="drawer__empty">
          <p>Your takeaway list is currently empty.</p>
          <p style="font-size: 0.85rem;">Add Banh Mi, Pho, Noodle Bowls, or Vietnamese Coffee from the menu to prepare your counter or phone-ahead order.</p>
          <a href="/menu" class="btn btn--outline-dark btn--sm" style="margin-inline: auto;">Browse Menu</a>
        </div>
      `;
      if (copyBtn) copyBtn.disabled = true;
      if (clearBtn) clearBtn.hidden = true;
      return;
    }

    if (copyBtn) copyBtn.disabled = false;
    if (clearBtn) clearBtn.hidden = false;

    bodyEl.innerHTML = orderList
      .map((entry) => {
        const metaParts = [];
        if (entry.variant) metaParts.push(escapeHtml(entry.variant));
        if (entry.addonLabel) metaParts.push(escapeHtml(entry.addonLabel));
        const metaText = metaParts.join(" · ");

        return `
        <div class="order-row">
          <div>
            <div class="order-row__name">${escapeHtml(entry.name)}</div>
            ${metaText ? `<div class="order-row__meta">${metaText}</div>` : ""}
            <div class="order-row__qty">
              <button type="button" class="qty-btn" aria-label="Decrease quantity" data-qty-delta="-1" data-order-key="${escapeHtml(entry.key)}">−</button>
              <span style="min-width: 18px; text-align: center; font-size: 0.85rem; font-weight: 600;">${entry.qty}</span>
              <button type="button" class="qty-btn" aria-label="Increase quantity" data-qty-delta="1" data-order-key="${escapeHtml(entry.key)}">+</button>
            </div>
          </div>
          <div class="order-row__price">${formatPrice(entry.unitPrice * entry.qty)}</div>
        </div>
      `;
      })
      .join("");

    bodyEl.querySelectorAll("[data-qty-delta]").forEach((btn) => {
      btn.addEventListener("click", () => {
        const key = btn.dataset.orderKey;
        const delta = parseInt(btn.dataset.qtyDelta, 10);
        const idx = orderList.findIndex((o) => o.key === key);
        if (idx === -1) return;
        orderList[idx].qty += delta;
        if (orderList[idx].qty <= 0) {
          orderList.splice(idx, 1);
        }
        saveOrderList();
        renderOrderDrawer();
      });
    });
  }

  function initOrderDrawer() {
    const drawer = document.getElementById("order-drawer");
    if (!drawer) return;

    const openBtns = document.querySelectorAll("[data-order-open]");
    const closeBtns = document.querySelectorAll("[data-order-close]");
    const copyBtn = document.getElementById("copy-order-btn");
    const clearBtn = document.getElementById("clear-order-btn");
    const feedback = document.getElementById("copy-feedback");

    const setDrawer = (open) => {
      drawer.classList.toggle("is-open", open);
      drawer.setAttribute("aria-hidden", String(!open));
      document.body.style.overflow = open ? "hidden" : "";
    };

    openBtns.forEach((b) => b.addEventListener("click", () => setDrawer(true)));
    closeBtns.forEach((b) => b.addEventListener("click", () => setDrawer(false)));
    window.addEventListener("keydown", (e) => {
      if (e.key === "Escape" && drawer.classList.contains("is-open")) {
        setDrawer(false);
      }
    });

    if (copyBtn) {
      copyBtn.addEventListener("click", async () => {
        if (!orderList.length) return;
        const total = orderList.reduce((acc, i) => acc + i.unitPrice * i.qty, 0);
        const lines = orderList.map((i) => {
          const opts = [i.variant, i.addonLabel].filter(Boolean).join(", ");
          return `${i.qty}x ${i.name}${opts ? ` (${opts})` : ""} — ${formatPrice(i.unitPrice * i.qty)}`;
        });
        const text = `Simply Banh Mi — Takeaway Order\n${lines.join("\n")}\nEstimated In-Store Total: ${formatPrice(total)}\n292 High Street, Lower Hutt (+64 21 0868 5826)`;

        try {
          await navigator.clipboard.writeText(text);
          if (feedback) feedback.textContent = "Order summary copied to clipboard.";
        } catch {
          if (feedback) feedback.textContent = "Ready to read out when you call +64 21 0868 5826.";
        }
        setTimeout(() => {
          if (feedback) feedback.textContent = "";
        }, 3000);
      });
    }

    if (clearBtn) {
      clearBtn.addEventListener("click", () => {
        orderList = [];
        saveOrderList();
        renderOrderDrawer();
      });
    }

    renderOrderDrawer();
  }

  /* ------------------------------------------------------------------------
     8. Live Cloud CMS Sync (/api/menu)
     ------------------------------------------------------------------------ */
  function syncEditorialDishImages() {
    document.querySelectorAll("img[data-sync-dish-img]").forEach((img) => {
      const dishId = img.getAttribute("data-sync-dish-img");
      if (!dishId) return;
      const item = DATA.items.find((d) => d.id === dishId);
      if (!item) return;
      const imgs = getItemImages(item);
      if (imgs.length && img.getAttribute("src") !== imgs[0]) {
        img.src = imgs[0];
      }
    });
  }

  async function syncMenuFromCloud() {
    const hasEditorialSync = Boolean(document.querySelector("img[data-sync-dish-img]"));
    if (!document.getElementById("home-menu-grid") && !document.getElementById("full-menu-grid") && !hasEditorialSync) {
      return;
    }
    try {
      const res = await fetch("/api/menu", { cache: "no-store" });
      if (!res.ok) return;
      const payload = await res.json();
      if (!payload || !payload.data) return;

      const cloud = payload.data;
      if (Array.isArray(cloud.categories) && cloud.categories.length) {
        DATA.categories = cloud.categories;
      }
      if (Array.isArray(cloud.items)) {
        DATA.items = cloud.items;
      }
      if (Array.isArray(cloud.extras)) {
        DATA.extras = cloud.extras;
      }

      syncEditorialDishImages();
      if (typeof renderHomeCallback === "function") renderHomeCallback();
      if (typeof renderMenuCallback === "function") renderMenuCallback();
    } catch {
      // Fallback seamlessly to static menu-data.js
    }
  }

  /* ------------------------------------------------------------------------
     9. Full-Size Original Dish Photo Lightbox
     ------------------------------------------------------------------------ */
  function initPhotoLightbox() {
    const hasDishMedia =
      document.getElementById("home-menu-grid") ||
      document.getElementById("full-menu-grid") ||
      document.querySelector(".pillar-card__media");
    if (!hasDishMedia) return;

    const lightbox = document.createElement("div");
    lightbox.id = "photo-lightbox";
    lightbox.className = "photo-lightbox";
    lightbox.setAttribute("role", "dialog");
    lightbox.setAttribute("aria-modal", "true");
    lightbox.setAttribute("aria-hidden", "true");
    lightbox.setAttribute("aria-label", "Full-size dish photo");
    lightbox.innerHTML = `
      <div class="photo-lightbox__backdrop" data-lightbox-close></div>
      <button type="button" class="photo-lightbox__close" data-lightbox-close aria-label="Close photo viewer">&times;</button>
      <button type="button" class="photo-lightbox__nav photo-lightbox__nav--prev" data-lightbox-prev aria-label="Previous photo" hidden>&lsaquo;</button>
      <button type="button" class="photo-lightbox__nav photo-lightbox__nav--next" data-lightbox-next aria-label="Next photo" hidden>&rsaquo;</button>
      <div class="photo-lightbox__dialog">
        <div class="photo-lightbox__stage">
          <img class="photo-lightbox__img" src="" alt="">
        </div>
        <div class="photo-lightbox__caption">
          <div>
            <p class="photo-lightbox__title"></p>
            <p class="photo-lightbox__subtitle"></p>
          </div>
          <span class="photo-lightbox__counter" hidden></span>
        </div>
      </div>
    `;
    document.body.appendChild(lightbox);

    const imgEl = lightbox.querySelector(".photo-lightbox__img");
    const titleEl = lightbox.querySelector(".photo-lightbox__title");
    const subtitleEl = lightbox.querySelector(".photo-lightbox__subtitle");
    const counterEl = lightbox.querySelector(".photo-lightbox__counter");
    const prevBtn = lightbox.querySelector("[data-lightbox-prev]");
    const nextBtn = lightbox.querySelector("[data-lightbox-next]");
    const closeBtn = lightbox.querySelector(".photo-lightbox__close");

    let currentImages = [];
    let currentIndex = 0;
    let currentTitle = "";
    let lastOpener = null;
    let prevOverflow = "";
    let touchStartX = null;

    function updateSlide() {
      if (!currentImages.length) return;
      const src = currentImages[currentIndex];
      imgEl.src = src;
      imgEl.alt = currentTitle
        ? `${currentTitle} — full original photo`
        : "Full original dish photo";
      const multi = currentImages.length > 1;
      prevBtn.hidden = !multi;
      nextBtn.hidden = !multi;
      counterEl.hidden = !multi;
      if (multi) {
        counterEl.textContent = `${currentIndex + 1} / ${currentImages.length}`;
      }
    }

    function openLightbox({ images, index = 0, title = "", subtitle = "", opener = null }) {
      if (!images || !images.length) return;
      currentImages = images;
      currentIndex = ((index % images.length) + images.length) % images.length;
      currentTitle = title;
      lastOpener = opener;
      titleEl.textContent = title;
      subtitleEl.textContent = subtitle;
      subtitleEl.hidden = !subtitle;
      updateSlide();

      prevOverflow = document.body.style.overflow;
      document.body.style.overflow = "hidden";
      lightbox.classList.add("is-open");
      lightbox.setAttribute("aria-hidden", "false");
      closeBtn.focus({ preventScroll: true });
    }

    function closeLightbox() {
      if (!lightbox.classList.contains("is-open")) return;
      lightbox.classList.remove("is-open");
      lightbox.setAttribute("aria-hidden", "true");
      document.body.style.overflow = prevOverflow;
      imgEl.removeAttribute("src");
      if (lastOpener && typeof lastOpener.focus === "function") {
        lastOpener.focus({ preventScroll: true });
      }
      lastOpener = null;
    }

    function stepSlide(delta) {
      if (currentImages.length < 2) return;
      currentIndex = (currentIndex + delta + currentImages.length) % currentImages.length;
      updateSlide();
    }

    function handleTrigger(el) {
      const dishMedia = el.closest(".dish-card__media");
      if (dishMedia) {
        let imgs = [];
        try {
          imgs = JSON.parse(dishMedia.dataset.galleryImages || "[]");
        } catch {
          imgs = [];
        }
        if (!imgs.length) {
          const fallbackImg = dishMedia.querySelector("img");
          if (fallbackImg) imgs = [fallbackImg.getAttribute("src")];
        }
        const curIdx = parseInt(dishMedia.dataset.galleryCurrent || "0", 10) || 0;
        openLightbox({
          images: imgs.filter(Boolean),
          index: curIdx,
          title: dishMedia.dataset.lightboxTitle || "",
          subtitle: dishMedia.dataset.lightboxSubtitle || "",
          opener: dishMedia
        });
        return;
      }

      const pillarMedia = el.closest(".pillar-card__media");
      if (pillarMedia) {
        const pImg = pillarMedia.querySelector("img");
        if (!pImg) return;
        const card = pillarMedia.closest(".pillar-card");
        const titleNode = card ? card.querySelector(".card-title") : null;
        const metaNode = card ? card.querySelector(".pillar-card__meta") : null;
        openLightbox({
          images: [pImg.getAttribute("src")],
          index: 0,
          title: titleNode ? titleNode.textContent.trim() : (pImg.alt || ""),
          subtitle: metaNode ? metaNode.textContent.trim() : "",
          opener: pillarMedia
        });
      }
    }

    document.addEventListener("click", (e) => {
      if (e.target.closest("[data-gallery-nav]")) return;
      const trigger = e.target.closest(".dish-card__media, .pillar-card__media");
      if (!trigger) return;
      handleTrigger(trigger);
    });

    document.addEventListener("keydown", (e) => {
      if (lightbox.classList.contains("is-open")) {
        if (e.key === "Escape") {
          closeLightbox();
        } else if (e.key === "ArrowLeft") {
          stepSlide(-1);
        } else if (e.key === "ArrowRight") {
          stepSlide(1);
        }
        return;
      }

      if (e.key === "Enter" || e.key === " ") {
        const active = document.activeElement;
        if (active && active.matches(".dish-card__media, .pillar-card__media")) {
          e.preventDefault();
          handleTrigger(active);
        }
      }
    });

    lightbox.querySelectorAll("[data-lightbox-close]").forEach((btn) => {
      btn.addEventListener("click", closeLightbox);
    });
    prevBtn.addEventListener("click", () => stepSlide(-1));
    nextBtn.addEventListener("click", () => stepSlide(1));

    const stage = lightbox.querySelector(".photo-lightbox__stage");
    stage.addEventListener(
      "touchstart",
      (e) => {
        if (e.touches && e.touches.length === 1) {
          touchStartX = e.touches[0].clientX;
        }
      },
      { passive: true }
    );
    stage.addEventListener(
      "touchend",
      (e) => {
        if (touchStartX === null || !e.changedTouches || !e.changedTouches.length) return;
        const dx = e.changedTouches[0].clientX - touchStartX;
        touchStartX = null;
        if (Math.abs(dx) > 48) {
          stepSlide(dx < 0 ? 1 : -1);
        }
      },
      { passive: true }
    );
  }

  /* ------------------------------------------------------------------------
     Boot
     ------------------------------------------------------------------------ */
  document.addEventListener("DOMContentLoaded", () => {
    updateStatusPills();
    initHeaderAndMobileNav();
    initOrderDropdowns();
    initScrollReveals();
    initHomePreview();
    initFullMenuPage();
    initOrderDrawer();
    initPhotoLightbox();
    syncMenuFromCloud();
  });
})();
