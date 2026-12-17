/**
 * Simply Banh Mi — Interactive UI Controller
 * Handles live NZ open/closed status, scroll header, mobile drawer,
 * homepage menu tabs, full menu filters/pricing toggle, and Takeaway Order List drawer.
 */

(function () {
  const DATA = window.SIMPLY_BANH_MI_DATA;
  if (!DATA) return;

  const STORAGE_KEY = "sbm_takeaway_list_v1";
  let pricingMode = "instore"; // 'instore' | 'delivery'
  let activeCategory = "all";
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
    const isUnavailableDelivery = isDelivery && price === null;
    const displayInStorePrice =
      item.sizeOptions && item.sizeOptions.length ? item.sizeOptions[0].price : item.inStorePrice;

    const badgeHTML = item.badge
      ? `<span class="dish-card__badge">${item.badge}</span>`
      : "";

    const priceHTML = isUnavailableDelivery
      ? `<span class="dish-card__price dish-card__price--muted" data-card-price>${
          item.inStoreExclusive ? "In-Store Only" : "In-Store"
        } · ${formatPrice(displayInStorePrice)}</span>`
      : `<span class="dish-card__price" data-card-price>${formatPrice(displayInStorePrice)}</span>`;

    const tagsHTML = (item.tags || [])
      .map((t) => {
        const cls = t === "Vegetarian" ? "tag-chip tag-chip--veg" : "tag-chip";
        return `<span class="${cls}">${t}</span>`;
      })
      .join("");

    let controlsHTML = "";
    if (options.interactive) {
      const sizesHTML = item.sizeOptions
        ? `<div class="variant-group size-group" role="group" aria-label="Choose ${item.name} size">
            ${item.sizeOptions
              .map(
                (s, idx) =>
                  `<button type="button" class="variant-btn ${idx === 0 ? "is-active" : ""}" data-size-label="${s.label}" data-size-price="${s.price}">${s.label} · ${formatPrice(s.price)}</button>`
              )
              .join("")}
          </div>`
        : "";

      const variantsHTML = item.variantOptions
        ? `<div class="variant-group" role="group" aria-label="Choose ${item.name} option">
            ${item.variantOptions
              .map(
                (v, idx) =>
                  `<button type="button" class="variant-btn ${idx === 0 ? "is-active" : ""}" data-variant="${v}">${v}</button>`
              )
              .join("")}
          </div>`
        : "";

      const addonHTML = item.addon
        ? `<label class="addon-toggle">
            <input type="checkbox" data-addon-id="${item.addon.id}" data-addon-price="${item.addon.price}" data-addon-label="${item.addon.label}">
            <span>${item.addon.label} (+${formatPrice(item.addon.price)})</span>
          </label>`
        : "";

      const optionsRow =
        sizesHTML || variantsHTML || addonHTML
          ? `<div class="dish-card__options">${sizesHTML}${variantsHTML}${addonHTML}</div>`
          : "";

      const btnLabel = isUnavailableDelivery
        ? `Add for Counter Pickup (${formatPrice(displayInStorePrice)})`
        : "Add to Takeaway List";

      controlsHTML = `
        <div class="dish-card__controls">
          ${optionsRow}
          <button type="button" class="add-to-list-btn" data-add-item="${item.id}">
            ${btnLabel}
          </button>
        </div>
      `;
    }

    const imgPosClass = item.imagePosition ? item.imagePosition : "";
    const hasImage = Boolean(item.image);
    const cardClass = hasImage ? "dish-card" : "dish-card dish-card--text-only";
    const mediaHTML = hasImage
      ? `<div class="dish-card__media">
          <img src="${item.image}" alt="${item.name} — ${item.categoryLabel} at Simply Banh Mi Lower Hutt" class="${imgPosClass}" loading="lazy" decoding="async">
          ${badgeHTML}
        </div>`
      : "";
    const inlineBadgeHTML =
      !hasImage && item.badge
        ? `<span class="dish-card__inline-badge">${item.badge}</span>`
        : "";

    return `
      <article class="${cardClass}" data-dish-id="${item.id}" data-category="${item.category}">
        ${mediaHTML}
        <div class="dish-card__body">
          ${inlineBadgeHTML}
          <div class="dish-card__top">
            <h3 class="dish-card__title">${item.name}</h3>
            ${priceHTML}
          </div>
          ${item.subtitle ? `<p class="dish-card__subtitle">${item.subtitle}</p>` : ""}
          <p class="dish-card__desc">${item.description}</p>
          ${tagsHTML ? `<div class="dish-card__tags">${tagsHTML}</div>` : ""}
          ${controlsHTML}
        </div>
      </article>
    `;
  }

  /* ------------------------------------------------------------------------
     5. Homepage Interactive Menu Preview Tabs
     ------------------------------------------------------------------------ */
  function initHomePreview() {
    const grid = document.getElementById("home-menu-grid");
    const tabs = document.querySelectorAll("[data-home-tab]");
    if (!grid || !tabs.length) return;

    function renderHomeTab(cat) {
      const filtered = DATA.items.filter((item) => item.category === cat).slice(0, 6);
      grid.innerHTML = filtered
        .map((item) => buildDishCardHTML(item, { interactive: false, mode: "instore" }))
        .join("");
    }

    tabs.forEach((btn) => {
      btn.addEventListener("click", () => {
        tabs.forEach((b) => {
          b.classList.remove("is-active");
          b.setAttribute("aria-selected", "false");
        });
        btn.classList.add("is-active");
        btn.setAttribute("aria-selected", "true");
        renderHomeTab(btn.dataset.homeTab);
      });
    });

    renderHomeTab("banh-mi");
  }

  /* ------------------------------------------------------------------------
     6. Full Menu Page Rendering, Filtering & Pricing Switcher
     ------------------------------------------------------------------------ */
  function initFullMenuPage() {
    const grid = document.getElementById("full-menu-grid");
    if (!grid) return;

    const extrasGrid = document.getElementById("extras-grid");
    const noticeEl = document.getElementById("pricing-notice-text");
    const catBtns = document.querySelectorAll("[data-filter-category]");
    const vegBtn = document.querySelector("[data-filter-veg]");
    const priceBtns = document.querySelectorAll("[data-pricing-mode]");

    function renderExtras() {
      if (!extrasGrid) return;
      extrasGrid.innerHTML = DATA.extras
        .map(
          (ex) => `
        <article class="extra-card">
          <span class="extra-card__cat">${ex.category}</span>
          <div class="extra-card__head">
            <h3 class="extra-card__name">${ex.name}</h3>
            <span class="extra-card__price">${
              ex.deliveryPrice !== null ? formatPrice(ex.deliveryPrice) : ex.priceLabel || "In-Store"
            }</span>
          </div>
          <p class="extra-card__desc">${ex.description}</p>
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

      bindMenuCardInteractions(grid);
    }

    function updateNotice() {
      if (!noticeEl) return;
      if (pricingMode === "delivery") {
        noticeEl.innerHTML =
          "Showing <strong>Delivereasy Delivery</strong> prices. Virginia’s Caramel Flan is freshly prepared for in-store takeaway only ($6.50).";
      } else {
        noticeEl.innerHTML =
          "Showing <strong>In-Store Takeaway</strong> prices at 292 High Street, Lower Hutt. Build your list below to call ahead or keep handy at the counter.";
      }
    }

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

    // Check URL hash or ?category= param
    const params = new URLSearchParams(window.location.search);
    const paramCat = params.get("category");
    if (paramCat && DATA.categories.some((c) => c.id === paramCat)) {
      activeCategory = paramCat;
      catBtns.forEach((b) =>
        b.classList.toggle("is-active", b.dataset.filterCategory === paramCat)
      );
    }

    updateNotice();
    renderMenuGrid();
    renderExtras();
  }

  function bindMenuCardInteractions(container) {
    container.querySelectorAll(".variant-group").forEach((group) => {
      const btns = group.querySelectorAll(".variant-btn");
      btns.forEach((btn) => {
        btn.addEventListener("click", () => {
          btns.forEach((b) => b.classList.remove("is-active"));
          btn.classList.add("is-active");

          if (btn.dataset.sizePrice) {
            const card = btn.closest(".dish-card");
            const item = DATA.items.find((i) => i.id === card.dataset.dishId);
            const newPrice = Number(btn.dataset.sizePrice);
            const priceEl = card.querySelector("[data-card-price]");
            if (priceEl) {
              if (pricingMode === "delivery" && item && item.deliveryPrice === null) {
                priceEl.textContent = `${
                  item.inStoreExclusive ? "In-Store Only" : "In-Store"
                } · ${formatPrice(newPrice)}`;
              } else {
                priceEl.textContent = formatPrice(newPrice);
              }
            }
            const addBtn = card.querySelector("[data-add-item]");
            if (
              addBtn &&
              pricingMode === "delivery" &&
              item &&
              item.deliveryPrice === null &&
              !addBtn.classList.contains("is-added")
            ) {
              addBtn.textContent = `Add for Counter Pickup (${formatPrice(newPrice)})`;
            }
          }
        });
      });
    });

    container.querySelectorAll("[data-addon-id]").forEach((checkbox) => {
      checkbox.addEventListener("change", () => {
        const card = checkbox.closest(".dish-card");
        const dishId = card.dataset.dishId;
        const item = DATA.items.find((i) => i.id === dishId);
        if (!item) return;

        const basePrice =
          pricingMode === "delivery" && item.deliveryPrice !== null
            ? item.deliveryPrice
            : item.inStorePrice;
        const extra = checkbox.checked ? Number(checkbox.dataset.addonPrice) : 0;
        const priceEl = card.querySelector("[data-card-price]");
        if (priceEl) {
          priceEl.textContent = formatPrice(basePrice + extra);
        }
      });
    });

    container.querySelectorAll("[data-add-item]").forEach((btn) => {
      btn.addEventListener("click", () => {
        const card = btn.closest(".dish-card");
        const item = DATA.items.find((i) => i.id === btn.dataset.addItem);
        if (!item) return;

        const activeSize = card.querySelector(".variant-btn[data-size-label].is-active");
        const sizeLabel = activeSize ? activeSize.dataset.sizeLabel : null;
        const sizePrice = activeSize ? Number(activeSize.dataset.sizePrice) : item.inStorePrice;

        const activeVar = card.querySelector(".variant-btn[data-variant].is-active");
        const flavourLabel = activeVar ? activeVar.dataset.variant : null;
        const variant = [sizeLabel, flavourLabel].filter(Boolean).join(" · ") || null;

        const addonBox = card.querySelector("[data-addon-id]");
        const hasAddon = addonBox && addonBox.checked;
        const addonLabel = hasAddon ? addonBox.dataset.addonLabel : null;
        const addonPrice = hasAddon ? Number(addonBox.dataset.addonPrice) : 0;

        const unitPrice = sizePrice + addonPrice;
        const key = `${item.id}::${variant || ""}::${hasAddon ? "addon" : ""}`;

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
        if (entry.variant) metaParts.push(entry.variant);
        if (entry.addonLabel) metaParts.push(entry.addonLabel);
        const metaText = metaParts.join(" · ");

        return `
        <div class="order-row">
          <div>
            <div class="order-row__name">${entry.name}</div>
            ${metaText ? `<div class="order-row__meta">${metaText}</div>` : ""}
            <div class="order-row__qty">
              <button type="button" class="qty-btn" aria-label="Decrease quantity" data-qty-delta="-1" data-order-key="${entry.key}">−</button>
              <span style="min-width: 18px; text-align: center; font-size: 0.85rem; font-weight: 600;">${entry.qty}</span>
              <button type="button" class="qty-btn" aria-label="Increase quantity" data-qty-delta="1" data-order-key="${entry.key}">+</button>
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
  });
})();
