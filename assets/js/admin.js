/**
 * Simply Banh Mi — Admin CMS Controller & Interactive 4:3 Photo Studio
 */
(function () {
  const DEFAULT_DATA = window.SIMPLY_BANH_MI_DATA;
  if (!DEFAULT_DATA) return;

  let cms = {
    categories: clone(DEFAULT_DATA.categories),
    items: clone(DEFAULT_DATA.items),
    extras: clone(DEFAULT_DATA.extras)
  };
  let isDirty = false;
  let activeAdminTab = "items";
  let activeFilterCat = "all";
  let searchQuery = "";

  // Current dish editor state
  let modalImages = [];

  // Interactive Photo Studio state
  const studio = {
    img: null,
    filename: "dish-photo.jpg",
    editTargetIndex: -1, // -1 = append new image, >=0 = replace modalImages[idx]
    zoom: 1,
    panX: 0,
    panY: 0,
    rotateDeg: 0,
    flipX: false,
    brightness: 100,
    contrast: 100,
    saturate: 100,
    warmth: 0,
    dragging: false,
    lastX: 0,
    lastY: 0
  };

  function clone(obj) {
    return JSON.parse(JSON.stringify(obj));
  }

  function escapeHtml(str) {
    return String(str == null ? "" : str)
      .replace(/&/g, "&amp;")
      .replace(/</g, "&lt;")
      .replace(/>/g, "&gt;")
      .replace(/"/g, "&quot;")
      .replace(/'/g, "&#39;");
  }

  function slugify(str) {
    return (
      String(str || "dish")
        .toLowerCase()
        .normalize("NFD")
        .replace(/[\u0300-\u036f]/g, "")
        .replace(/[^a-z0-9]+/g, "-")
        .replace(/^-+|-+$/g, "") || `dish-${Date.now()}`
    );
  }

  function showToast(msg, isError = false) {
    const el = document.getElementById("admin-toast");
    if (!el) return;
    el.textContent = msg;
    el.style.borderColor = isError ? "#FF6B6B" : "var(--brass)";
    el.hidden = false;
    clearTimeout(el._timer);
    el._timer = setTimeout(() => {
      el.hidden = true;
    }, 3500);
  }

  function markDirty(dirty = true) {
    isDirty = dirty;
    const badge = document.getElementById("sync-status-badge");
    if (!badge) return;
    badge.classList.toggle("is-dirty", dirty);
    badge.textContent = dirty ? "Có thay đổi chưa lưu" : "Đã đồng bộ Live";
  }

  /* ------------------------------------------------------------------------
     1. Authentication & Initial Load
     ------------------------------------------------------------------------ */
  async function checkAuth() {
    try {
      const res = await fetch("/api/admin/login", { cache: "no-store" });
      const data = await res.json();
      if (data && data.authenticated) {
        await enterAdminApp();
        return;
      }
    } catch {
      // Show login screen
    }
    document.getElementById("admin-login-view").hidden = false;
    document.getElementById("admin-app-view").hidden = true;
  }

  async function enterAdminApp() {
    document.getElementById("admin-login-view").hidden = true;
    document.getElementById("admin-app-view").hidden = false;
    await loadLiveMenuData();
    renderAll();
  }

  async function loadLiveMenuData() {
    try {
      const res = await fetch("/api/menu", { cache: "no-store" });
      const json = await res.json();
      if (json && json.data) {
        if (Array.isArray(json.data.categories)) cms.categories = json.data.categories;
        if (Array.isArray(json.data.items)) cms.items = json.data.items;
        if (Array.isArray(json.data.extras)) cms.extras = json.data.extras;
        markDirty(false);
        return;
      }
    } catch {
      // Keep default data
    }
    markDirty(false);
    const badge = document.getElementById("sync-status-badge");
    if (badge) badge.textContent = "Menu mặc định (chưa lưu tuỳ chỉnh)";
  }

  function initAuthEvents() {
    const form = document.getElementById("admin-login-form");
    const errEl = document.getElementById("login-error");
    const submitBtn = document.getElementById("login-submit-btn");
    const passwordInput = document.getElementById("login-password");
    const toggleBtn = document.getElementById("toggle-password-btn");

    if (toggleBtn && passwordInput) {
      toggleBtn.addEventListener("click", () => {
        const show = passwordInput.type === "password";
        passwordInput.type = show ? "text" : "password";
        toggleBtn.textContent = show ? "Ẩn" : "Hiện";
        toggleBtn.setAttribute("aria-label", show ? "Ẩn mật khẩu" : "Hiện mật khẩu");
      });
    }

    if (form) {
      form.addEventListener("submit", async (e) => {
        e.preventDefault();
        errEl.hidden = true;
        submitBtn.disabled = true;
        submitBtn.textContent = "Đang xác thực...";

        const username = document.getElementById("login-username").value.trim();
        const password = document.getElementById("login-password").value;

        try {
          const res = await fetch("/api/admin/login", {
            method: "POST",
            headers: { "Content-Type": "application/json" },
            body: JSON.stringify({ username, password })
          });
          const data = await res.json();
          if (!res.ok) {
            errEl.textContent = data.error || "Đăng nhập thất bại.";
            errEl.hidden = false;
          } else {
            await enterAdminApp();
            showToast("Đăng nhập thành công!");
          }
        } catch {
          errEl.textContent = "Lỗi kết nối máy chủ.";
          errEl.hidden = false;
        } finally {
          submitBtn.disabled = false;
          submitBtn.textContent = "Đăng nhập vào trang Admin";
        }
      });
    }

    const logoutBtn = document.getElementById("logout-btn");
    if (logoutBtn) {
      logoutBtn.addEventListener("click", async () => {
        await fetch("/api/admin/login", { method: "DELETE" });
        location.reload();
      });
    }
  }

  /* ------------------------------------------------------------------------
     2. Render Workspace (Dishes, Global Extras, Categories)
     ------------------------------------------------------------------------ */
  function renderAll() {
    document.getElementById("count-items").textContent = String(cms.items.length);
    document.getElementById("count-extras").textContent = String(cms.extras.length);
    document.getElementById("count-categories").textContent = String(
      cms.categories.filter((c) => c.id !== "all").length
    );
    renderCatPills();
    renderDishesList();
    renderGlobalExtras();
    renderCategories();
  }

  function renderCatPills() {
    const wrap = document.getElementById("admin-cat-pills");
    if (!wrap) return;
    wrap.innerHTML = cms.categories
      .map(
        (c) =>
          `<button type="button" class="tab-btn ${c.id === activeFilterCat ? "is-active" : ""}" data-admin-cat="${escapeHtml(c.id)}">${escapeHtml(c.label)}</button>`
      )
      .join("");
    wrap.querySelectorAll("[data-admin-cat]").forEach((btn) => {
      btn.addEventListener("click", () => {
        activeFilterCat = btn.dataset.adminCat;
        renderCatPills();
        renderDishesList();
      });
    });
  }

  function getItemPrimaryImage(item) {
    if (Array.isArray(item.images) && item.images.length) return item.images[0];
    return item.image || null;
  }

  function getItemAddonsCount(item) {
    if (Array.isArray(item.addons)) return item.addons.length;
    return item.addon ? 1 : 0;
  }

  function renderDishesList() {
    const wrap = document.getElementById("admin-dishes-list");
    if (!wrap) return;
    const q = searchQuery.toLowerCase();

    const rows = cms.items
      .map((item, idx) => ({ item, idx }))
      .filter(({ item }) => {
        const matchCat = activeFilterCat === "all" || item.category === activeFilterCat;
        const text = `${item.name} ${item.subtitle || ""} ${item.description || ""} ${item.intro || ""}`.toLowerCase();
        const matchQ = !q || text.includes(q);
        return matchCat && matchQ;
      });

    if (!rows.length) {
      wrap.innerHTML = `<div class="admin-stack-card">Không có món nào khớp bộ lọc.</div>`;
      return;
    }

    wrap.innerHTML = rows
      .map(({ item, idx }) => {
        const thumb = getItemPrimaryImage(item);
        const extrasCount = getItemAddonsCount(item);
        const imgCount = Array.isArray(item.images) ? item.images.length : item.image ? 1 : 0;
        const priceText = `$${Number(item.inStorePrice || 0).toFixed(2)}`;
        const delText =
          item.deliveryPrice !== null && item.deliveryPrice !== undefined
            ? ` · Delivereasy $${Number(item.deliveryPrice).toFixed(2)}`
            : "";
        return `
        <article class="admin-dish-row">
          <div class="admin-dish-row__thumb">
            ${thumb ? `<img src="${escapeHtml(thumb)}" alt="">` : `<span>Chưa có ảnh</span>`}
          </div>
          <div class="admin-dish-row__info">
            <div class="admin-dish-row__title">
              <strong>${escapeHtml(item.name)}</strong>
              <span class="admin-dish-row__price">${priceText}</span>
              <span class="admin-muted" style="font-size: 0.78rem;">${escapeHtml(item.categoryLabel || item.category)}${delText}</span>
            </div>
            <div class="admin-dish-row__meta">
              ${imgCount} ảnh · ${extrasCount} lựa chọn Extra · ${(item.variantOptions || []).length} vị · ${escapeHtml(item.description || "")}
            </div>
          </div>
          <div class="admin-dish-row__actions">
            <button type="button" class="btn btn--outline-dark btn--sm" data-edit-dish="${idx}">Sửa / Ảnh</button>
            <button type="button" class="btn btn--outline-dark btn--sm" data-dup-dish="${idx}">Nhân bản</button>
            <button type="button" class="btn btn--outline-dark btn--sm" data-move-up="${idx}" title="Lên">↑</button>
            <button type="button" class="btn btn--outline-dark btn--sm" data-move-down="${idx}" title="Xuống">↓</button>
            <button type="button" class="icon-del-btn" data-del-dish="${idx}">Xóa</button>
          </div>
        </article>`;
      })
      .join("");

    wrap.querySelectorAll("[data-edit-dish]").forEach((b) =>
      b.addEventListener("click", () => openDishModal(Number(b.dataset.editDish)))
    );
    wrap.querySelectorAll("[data-dup-dish]").forEach((b) =>
      b.addEventListener("click", () => {
        const idx = Number(b.dataset.dupDish);
        const copy = clone(cms.items[idx]);
        copy.id = `${copy.id}-copy-${Date.now().toString().slice(-4)}`;
        copy.name = `${copy.name} (Bản sao)`;
        cms.items.splice(idx + 1, 0, copy);
        markDirty(true);
        renderAll();
        showToast("Đã nhân bản món ăn.");
      })
    );
    wrap.querySelectorAll("[data-move-up]").forEach((b) =>
      b.addEventListener("click", () => {
        const idx = Number(b.dataset.moveUp);
        if (idx <= 0) return;
        [cms.items[idx - 1], cms.items[idx]] = [cms.items[idx], cms.items[idx - 1]];
        markDirty(true);
        renderDishesList();
      })
    );
    wrap.querySelectorAll("[data-move-down]").forEach((b) =>
      b.addEventListener("click", () => {
        const idx = Number(b.dataset.moveDown);
        if (idx >= cms.items.length - 1) return;
        [cms.items[idx + 1], cms.items[idx]] = [cms.items[idx], cms.items[idx + 1]];
        markDirty(true);
        renderDishesList();
      })
    );
    wrap.querySelectorAll("[data-del-dish]").forEach((b) =>
      b.addEventListener("click", () => {
        const idx = Number(b.dataset.delDish);
        const name = cms.items[idx]?.name || "món này";
        if (!confirm(`Xóa "${name}" khỏi danh sách? (Cần bấm Lưu & Xuất bản Live để áp dụng lên web)`)) return;
        cms.items.splice(idx, 1);
        markDirty(true);
        renderAll();
      })
    );
  }

  function renderGlobalExtras() {
    const wrap = document.getElementById("admin-extras-list");
    if (!wrap) return;
    wrap.innerHTML = cms.extras
      .map(
        (ex, idx) => `
      <div class="admin-stack-card" data-gextra-idx="${idx}">
        <div class="form-row-2">
          <div class="field">
            <label>Tên món Extra / Đồ uống</label>
            <input type="text" value="${escapeHtml(ex.name)}" data-ge-field="name">
          </div>
          <div class="field">
            <label>Nhóm (VD: Hot Sides, Chilled Cans)</label>
            <input type="text" value="${escapeHtml(ex.category)}" data-ge-field="category">
          </div>
        </div>
        <div class="form-row-2">
          <div class="field">
            <label>Giá ($) — để trống nếu dùng nhãn chữ</label>
            <input type="number" step="0.10" min="0" value="${ex.deliveryPrice !== null && ex.deliveryPrice !== undefined ? Number(ex.deliveryPrice) : ""}" data-ge-field="deliveryPrice">
          </div>
          <div class="field">
            <label>Nhãn giá khi không nhập số (VD: Ask in-store)</label>
            <input type="text" value="${escapeHtml(ex.priceLabel || "")}" data-ge-field="priceLabel">
          </div>
        </div>
        <div class="field">
          <label>Mô tả</label>
          <input type="text" value="${escapeHtml(ex.description || "")}" data-ge-field="description">
        </div>
        <div style="display: flex; justify-content: flex-end;">
          <button type="button" class="icon-del-btn" data-del-ge="${idx}">Xóa mục này</button>
        </div>
      </div>`
      )
      .join("");

    wrap.querySelectorAll("[data-ge-field]").forEach((input) => {
      input.addEventListener("input", () => {
        const card = input.closest("[data-gextra-idx]");
        const idx = Number(card.dataset.gextraIdx);
        const field = input.dataset.geField;
        if (field === "deliveryPrice") {
          cms.extras[idx].deliveryPrice = input.value === "" ? null : Number(input.value);
        } else {
          cms.extras[idx][field] = input.value;
        }
        markDirty(true);
      });
    });

    wrap.querySelectorAll("[data-del-ge]").forEach((btn) => {
      btn.addEventListener("click", () => {
        cms.extras.splice(Number(btn.dataset.delGe), 1);
        markDirty(true);
        renderAll();
      });
    });
  }

  function renderCategories() {
    const wrap = document.getElementById("admin-categories-list");
    if (!wrap) return;
    wrap.innerHTML = cms.categories
      .map((cat, idx) => {
        const isAll = cat.id === "all";
        return `
        <div class="admin-stack-card" data-cat-idx="${idx}">
          <div class="form-row-2">
            <div class="field">
              <label>Tên hiển thị</label>
              <input type="text" value="${escapeHtml(cat.label)}" data-cat-label="${idx}">
            </div>
            <div class="field">
              <label>Mã danh mục (ID)</label>
              <input type="text" value="${escapeHtml(cat.id)}" ${isAll ? "disabled" : ""} data-cat-id="${idx}">
            </div>
          </div>
          ${
            isAll
              ? ""
              : `<div style="display: flex; justify-content: flex-end;">
                  <button type="button" class="icon-del-btn" data-del-cat="${idx}">Xóa danh mục</button>
                </div>`
          }
        </div>`;
      })
      .join("");

    wrap.querySelectorAll("[data-cat-label]").forEach((inp) => {
      inp.addEventListener("input", () => {
        const idx = Number(inp.dataset.catLabel);
        cms.categories[idx].label = inp.value;
        markDirty(true);
        renderCatPills();
      });
    });

    wrap.querySelectorAll("[data-del-cat]").forEach((btn) => {
      btn.addEventListener("click", () => {
        cms.categories.splice(Number(btn.dataset.delCat), 1);
        markDirty(true);
        renderAll();
      });
    });
  }

  /* ------------------------------------------------------------------------
     3. Dish Editor Modal (Prices, Intros, Sizes, Variants, Multi-Extras)
     ------------------------------------------------------------------------ */
  function openDishModal(index = -1) {
    const modal = document.getElementById("dish-editor-modal");
    const isNew = index < 0;
    const item = isNew
      ? {
          id: "",
          category: (cms.categories.find((c) => c.id !== "all") || { id: "banh-mi" }).id,
          categoryLabel: "",
          name: "",
          subtitle: "",
          inStorePrice: 15.0,
          deliveryPrice: null,
          description: "",
          intro: "",
          image: null,
          images: [],
          badge: "",
          tags: [],
          sizeOptions: [],
          variantOptions: [],
          addons: [],
          vegetarian: false,
          inStoreExclusive: false
        }
      : clone(cms.items[index]);

    document.getElementById("edit-index").value = String(index);
    document.getElementById("editor-modal-title").textContent = isNew
      ? "Thêm món ăn mới"
      : `Chỉnh sửa: ${item.name}`;

    const catSelect = document.getElementById("f-category");
    catSelect.innerHTML = cms.categories
      .filter((c) => c.id !== "all")
      .map((c) => `<option value="${escapeHtml(c.id)}">${escapeHtml(c.label)}</option>`)
      .join("");
    catSelect.value = item.category || "banh-mi";

    document.getElementById("f-name").value = item.name || "";
    document.getElementById("f-subtitle").value = item.subtitle || "";
    document.getElementById("f-badge").value = item.badge || "";
    document.getElementById("f-description").value = item.description || "";
    document.getElementById("f-intro").value = item.intro || "";
    document.getElementById("f-tags").value = (item.tags || []).join(", ");
    document.getElementById("f-veg").checked = Boolean(item.vegetarian);
    document.getElementById("f-instore-only").checked = Boolean(item.inStoreExclusive);
    document.getElementById("f-price-instore").value =
      item.inStorePrice !== null && item.inStorePrice !== undefined ? Number(item.inStorePrice) : "";
    document.getElementById("f-price-delivery").value =
      item.deliveryPrice !== null && item.deliveryPrice !== undefined ? Number(item.deliveryPrice) : "";

    // Builders
    renderSizesBuilder(item.sizeOptions || []);
    renderVariantsBuilder(item.variantOptions || []);
    const addons = Array.isArray(item.addons)
      ? item.addons
      : item.addon
      ? [item.addon]
      : [];
    renderAddonsBuilder(addons);

    // Images
    modalImages = Array.isArray(item.images) && item.images.length
      ? item.images.filter(Boolean)
      : item.image
      ? [item.image]
      : [];
    renderModalImages();
    resetStudioCanvas();
    if (modalImages.length) {
      loadUrlIntoStudio(modalImages[0], 0);
    }

    modal.classList.add("is-open");
    modal.setAttribute("aria-hidden", "false");
    document.body.style.overflow = "hidden";
  }

  function closeDishModal() {
    const modal = document.getElementById("dish-editor-modal");
    modal.classList.remove("is-open");
    modal.setAttribute("aria-hidden", "true");
    document.body.style.overflow = "";
  }

  function renderSizesBuilder(sizes) {
    const wrap = document.getElementById("sizes-builder");
    wrap.innerHTML = sizes
      .map(
        (s) => `
      <div class="subbuilder__row">
        <input type="text" class="sz-label" placeholder="VD: 5 pcs / 500ml / Large" value="${escapeHtml(s.label || "")}">
        <input type="number" class="sz-price" step="0.10" min="0" placeholder="Giá $" value="${Number(s.price || 0)}">
        <button type="button" class="icon-del-btn">Xóa</button>
      </div>`
      )
      .join("");
    wrap.querySelectorAll(".icon-del-btn").forEach((b) =>
      b.addEventListener("click", () => b.closest(".subbuilder__row").remove())
    );
  }

  function renderVariantsBuilder(variants) {
    const wrap = document.getElementById("variants-builder");
    wrap.innerHTML = variants
      .map(
        (v) => `
      <div class="subbuilder__row subbuilder__row--single">
        <input type="text" class="var-label" placeholder="VD: Chicken / Pork / Tofu / Iced" value="${escapeHtml(v)}">
        <button type="button" class="icon-del-btn">Xóa</button>
      </div>`
      )
      .join("");
    wrap.querySelectorAll(".icon-del-btn").forEach((b) =>
      b.addEventListener("click", () => b.closest(".subbuilder__row").remove())
    );
  }

  function renderAddonsBuilder(addons) {
    const wrap = document.getElementById("addons-builder");
    wrap.innerHTML = addons
      .map(
        (ad) => `
      <div class="subbuilder__row">
        <input type="text" class="ad-label" placeholder="VD: Add Extra Egg / Cheese / Meatballs" value="${escapeHtml(ad.label || "")}">
        <input type="number" class="ad-price" step="0.10" min="0" placeholder="Giá thêm $" value="${Number(ad.price || 0)}">
        <button type="button" class="icon-del-btn">Xóa</button>
      </div>`
      )
      .join("");
    wrap.querySelectorAll(".icon-del-btn").forEach((b) =>
      b.addEventListener("click", () => b.closest(".subbuilder__row").remove())
    );
  }

  function renderModalImages() {
    const wrap = document.getElementById("dish-images-gallery");
    if (!modalImages.length) {
      wrap.innerHTML = `<p class="admin-muted" style="font-size: 0.8rem;">Món này đang không có ảnh (hiển thị dạng thẻ chữ).</p>`;
      return;
    }
    wrap.innerHTML = modalImages
      .map(
        (url, idx) => `
      <div class="img-tile">
        <img src="${escapeHtml(url)}" alt="Ảnh ${idx + 1}">
        <div class="img-tile__btns">
          <button type="button" data-studio-edit="${idx}">Chỉnh sửa</button>
          <button type="button" data-img-del="${idx}" style="color: var(--crimson);">Xóa ảnh</button>
        </div>
      </div>`
      )
      .join("");

    wrap.querySelectorAll("[data-studio-edit]").forEach((b) =>
      b.addEventListener("click", () => {
        const idx = Number(b.dataset.studioEdit);
        loadUrlIntoStudio(modalImages[idx], idx);
      })
    );
    wrap.querySelectorAll("[data-img-del]").forEach((b) =>
      b.addEventListener("click", () => {
        const idx = Number(b.dataset.imgDel);
        modalImages.splice(idx, 1);
        renderModalImages();
      })
    );
  }

  /* ------------------------------------------------------------------------
     4. Interactive Canvas Photo Studio (Pan, Zoom, Rotate, Flip, Color, Upload)
     ------------------------------------------------------------------------ */
  function resetStudioParams() {
    studio.zoom = 1;
    studio.panX = 0;
    studio.panY = 0;
    studio.rotateDeg = 0;
    studio.flipX = false;
    studio.brightness = 100;
    studio.contrast = 100;
    studio.saturate = 100;
    studio.warmth = 0;

    document.getElementById("st-zoom").value = "1";
    document.getElementById("st-brightness").value = "100";
    document.getElementById("st-contrast").value = "100";
    document.getElementById("st-saturate").value = "100";
    document.getElementById("st-warmth").value = "0";
    updateSliderLabels();
  }

  function resetStudioCanvas() {
    studio.img = null;
    studio.editTargetIndex = -1;
    resetStudioParams();
    const canvas = document.getElementById("photo-canvas");
    const ctx = canvas.getContext("2d");
    ctx.clearRect(0, 0, canvas.width, canvas.height);
    document.getElementById("photo-canvas-empty").hidden = false;
    document.getElementById("photo-studio-controls").hidden = true;
    document.getElementById("studio-status").textContent = "";
  }

  function updateSliderLabels() {
    document.getElementById("st-zoom-val").textContent = `${Math.round(studio.zoom * 100)}%`;
    document.getElementById("st-brightness-val").textContent = `${studio.brightness}%`;
    document.getElementById("st-contrast-val").textContent = `${studio.contrast}%`;
    document.getElementById("st-saturate-val").textContent = `${studio.saturate}%`;
    document.getElementById("st-warmth-val").textContent = `${studio.warmth > 0 ? "+" : ""}${studio.warmth}`;
  }

  function loadUrlIntoStudio(url, targetIdx = -1) {
    const img = new Image();
    img.crossOrigin = "anonymous";
    img.onload = () => {
      studio.img = img;
      studio.editTargetIndex = targetIdx;
      studio.filename = `${slugify(document.getElementById("f-name").value || "dish")}.jpg`;
      resetStudioParams();
      document.getElementById("photo-canvas-empty").hidden = true;
      document.getElementById("photo-studio-controls").hidden = false;
      document.getElementById("studio-status").textContent =
        targetIdx >= 0 ? `Đang chỉnh ảnh #${targetIdx + 1}` : "Ảnh mới đã sẵn sàng để chỉnh sửa & tải lên.";
      drawStudioCanvas();
    };
    img.onerror = () => {
      document.getElementById("studio-status").textContent =
        "Không thể tải ảnh này vào trình chỉnh sửa (lỗi CORS). Hãy chọn ảnh trực tiếp từ máy.";
    };
    img.src = url;
  }

  function renderToCanvas(canvas) {
    if (!studio.img) return;
    const ctx = canvas.getContext("2d");
    const cw = canvas.width;
    const ch = canvas.height;
    ctx.clearRect(0, 0, cw, ch);
    ctx.fillStyle = "#1A1310";
    ctx.fillRect(0, 0, cw, ch);

    const rotRad = (studio.rotateDeg * Math.PI) / 180;
    const swapped = Math.abs(studio.rotateDeg % 180) === 90;
    const iw = swapped ? studio.img.height : studio.img.width;
    const ih = swapped ? studio.img.width : studio.img.height;
    const coverScale = Math.max(cw / iw, ch / ih);
    const scale = coverScale * studio.zoom * (cw / 800);

    ctx.save();
    ctx.translate(cw / 2 + studio.panX * (cw / 800), ch / 2 + studio.panY * (cw / 800));
    ctx.rotate(rotRad);
    ctx.scale(studio.flipX ? -scale : scale, scale);

    const sepiaAmt = studio.warmth > 0 ? studio.warmth : 0;
    const hueShift = studio.warmth < 0 ? studio.warmth * 0.6 : 0;
    ctx.filter = `brightness(${studio.brightness}%) contrast(${studio.contrast}%) saturate(${studio.saturate}%) sepia(${sepiaAmt}%) hue-rotate(${hueShift}deg)`;
    ctx.drawImage(studio.img, -studio.img.width / 2, -studio.img.height / 2);
    ctx.restore();
  }

  function drawStudioCanvas() {
    renderToCanvas(document.getElementById("photo-canvas"));
  }

  function initPhotoStudioEvents() {
    const fileInput = document.getElementById("photo-file-input");
    if (fileInput) {
      fileInput.addEventListener("change", () => {
        const file = fileInput.files && fileInput.files[0];
        if (!file) return;
        const reader = new FileReader();
        reader.onload = (ev) => {
          studio.filename = file.name || "dish.jpg";
          loadUrlIntoStudio(ev.target.result, -1);
        };
        reader.readAsDataURL(file);
        fileInput.value = "";
      });
    }

    const urlBtn = document.getElementById("add-image-url-btn");
    if (urlBtn) {
      urlBtn.addEventListener("click", () => {
        const url = prompt("Dán đường dẫn ảnh (https://... hoặc /assets/images/...):");
        if (!url || !url.trim()) return;
        modalImages.push(url.trim());
        renderModalImages();
        loadUrlIntoStudio(url.trim(), modalImages.length - 1);
      });
    }

    [
      ["st-zoom", "zoom", Number],
      ["st-brightness", "brightness", Number],
      ["st-contrast", "contrast", Number],
      ["st-saturate", "saturate", Number],
      ["st-warmth", "warmth", Number]
    ].forEach(([id, key, cast]) => {
      const el = document.getElementById(id);
      if (!el) return;
      el.addEventListener("input", () => {
        studio[key] = cast(el.value);
        updateSliderLabels();
        drawStudioCanvas();
      });
    });

    document.getElementById("st-rot-left").addEventListener("click", () => {
      studio.rotateDeg = (studio.rotateDeg - 90) % 360;
      drawStudioCanvas();
    });
    document.getElementById("st-rot-right").addEventListener("click", () => {
      studio.rotateDeg = (studio.rotateDeg + 90) % 360;
      drawStudioCanvas();
    });
    document.getElementById("st-flip").addEventListener("click", () => {
      studio.flipX = !studio.flipX;
      drawStudioCanvas();
    });
    document.getElementById("studio-reset-btn").addEventListener("click", () => {
      resetStudioParams();
      drawStudioCanvas();
    });

    // Panning on canvas (mouse + touch via Pointer Events)
    const canvas = document.getElementById("photo-canvas");
    canvas.addEventListener("pointerdown", (e) => {
      if (!studio.img) return;
      studio.dragging = true;
      studio.lastX = e.clientX;
      studio.lastY = e.clientY;
      canvas.setPointerCapture(e.pointerId);
    });
    canvas.addEventListener("pointermove", (e) => {
      if (!studio.dragging) return;
      const rect = canvas.getBoundingClientRect();
      const ratio = 800 / (rect.width || 800);
      studio.panX += (e.clientX - studio.lastX) * ratio;
      studio.panY += (e.clientY - studio.lastY) * ratio;
      studio.lastX = e.clientX;
      studio.lastY = e.clientY;
      drawStudioCanvas();
    });
    const endDrag = () => {
      studio.dragging = false;
    };
    canvas.addEventListener("pointerup", endDrag);
    canvas.addEventListener("pointercancel", endDrag);

    // Export 1200x900 JPEG & Upload to Vercel Blob (/api/admin/upload)
    document.getElementById("st-apply-upload").addEventListener("click", async () => {
      if (!studio.img) return;
      const btn = document.getElementById("st-apply-upload");
      const statusEl = document.getElementById("studio-status");
      btn.disabled = true;
      btn.textContent = "Đang tải ảnh lên Vercel...";
      statusEl.textContent = "";

      try {
        const exportCanvas = document.createElement("canvas");
        exportCanvas.width = 1200;
        exportCanvas.height = 900;
        renderToCanvas(exportCanvas);

        const dataUrl = exportCanvas.toDataURL("image/jpeg", 0.9);
        const res = await fetch("/api/admin/upload", {
          method: "POST",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify({
            filename: slugify(document.getElementById("f-name").value || studio.filename),
            contentType: "image/jpeg",
            dataBase64: dataUrl
          })
        });
        const json = await res.json();
        if (!res.ok || !json.url) {
          statusEl.textContent = json.error || "Tải ảnh thất bại.";
          return;
        }

        if (studio.editTargetIndex >= 0 && studio.editTargetIndex < modalImages.length) {
          modalImages[studio.editTargetIndex] = json.url;
        } else {
          modalImages.push(json.url);
        }
        renderModalImages();
        statusEl.textContent = "Đã lưu & gắn ảnh mới vào món! Nhớ bấm 'Áp dụng thay đổi' & 'Lưu & Xuất bản Live'.";
        showToast("Đã tải ảnh lên thành công!");
      } catch {
        statusEl.textContent = "Lỗi mạng khi tải ảnh lên.";
      } finally {
        btn.disabled = false;
        btn.textContent = "Lưu ảnh đã chỉnh sửa & Gắn vào món";
      }
    });
  }

  /* ------------------------------------------------------------------------
     5. Form Save, Publish to Vercel Blob & Reset
     ------------------------------------------------------------------------ */
  function initWorkspaceEvents() {
    // Tabs
    document.querySelectorAll("[data-admin-tab]").forEach((btn) => {
      btn.addEventListener("click", () => {
        activeAdminTab = btn.dataset.adminTab;
        document.querySelectorAll("[data-admin-tab]").forEach((b) =>
          b.classList.toggle("is-active", b === btn)
        );
        ["items", "extras", "categories"].forEach((t) => {
          document.getElementById(`tab-panel-${t}`).hidden = t !== activeAdminTab;
        });
      });
    });

    document.getElementById("admin-search").addEventListener("input", (e) => {
      searchQuery = e.target.value;
      renderDishesList();
    });

    document.getElementById("add-new-dish-btn").addEventListener("click", () => openDishModal(-1));

    document.getElementById("add-size-btn").addEventListener("click", () => {
      const wrap = document.getElementById("sizes-builder");
      const row = document.createElement("div");
      row.className = "subbuilder__row";
      row.innerHTML = `
        <input type="text" class="sz-label" placeholder="VD: 5 pcs / Large">
        <input type="number" class="sz-price" step="0.10" min="0" placeholder="Giá $">
        <button type="button" class="icon-del-btn">Xóa</button>
      `;
      row.querySelector(".icon-del-btn").addEventListener("click", () => row.remove());
      wrap.appendChild(row);
    });

    document.getElementById("add-variant-btn").addEventListener("click", () => {
      const wrap = document.getElementById("variants-builder");
      const row = document.createElement("div");
      row.className = "subbuilder__row subbuilder__row--single";
      row.innerHTML = `
        <input type="text" class="var-label" placeholder="VD: Chicken / Pork / Tofu">
        <button type="button" class="icon-del-btn">Xóa</button>
      `;
      row.querySelector(".icon-del-btn").addEventListener("click", () => row.remove());
      wrap.appendChild(row);
    });

    document.getElementById("add-addon-btn").addEventListener("click", () => {
      const wrap = document.getElementById("addons-builder");
      const row = document.createElement("div");
      row.className = "subbuilder__row";
      row.innerHTML = `
        <input type="text" class="ad-label" placeholder="VD: Add Extra Egg / Cheese">
        <input type="number" class="ad-price" step="0.10" min="0" placeholder="Giá thêm $">
        <button type="button" class="icon-del-btn">Xóa</button>
      `;
      row.querySelector(".icon-del-btn").addEventListener("click", () => row.remove());
      wrap.appendChild(row);
    });

    document.querySelectorAll("[data-modal-close]").forEach((el) =>
      el.addEventListener("click", closeDishModal)
    );

    document.getElementById("dish-editor-form").addEventListener("submit", (e) => {
      e.preventDefault();
      const idx = Number(document.getElementById("edit-index").value);
      const isNew = idx < 0;
      const catId = document.getElementById("f-category").value;
      const catObj = cms.categories.find((c) => c.id === catId);
      const name = document.getElementById("f-name").value.trim();

      const sizeOptions = Array.from(document.querySelectorAll("#sizes-builder .subbuilder__row"))
        .map((row) => ({
          label: row.querySelector(".sz-label").value.trim(),
          price: Number(row.querySelector(".sz-price").value || 0)
        }))
        .filter((s) => s.label);

      const variantOptions = Array.from(document.querySelectorAll("#variants-builder .var-label"))
        .map((inp) => inp.value.trim())
        .filter(Boolean);

      const addons = Array.from(document.querySelectorAll("#addons-builder .subbuilder__row"))
        .map((row, i) => ({
          id: `${slugify(name)}-extra-${i + 1}`,
          label: row.querySelector(".ad-label").value.trim(),
          price: Number(row.querySelector(".ad-price").value || 0)
        }))
        .filter((a) => a.label);

      const tags = document
        .getElementById("f-tags")
        .value.split(",")
        .map((t) => t.trim())
        .filter(Boolean);

      const delVal = document.getElementById("f-price-delivery").value;
      const dishObj = {
        id: isNew ? `${slugify(name)}-${Date.now().toString().slice(-4)}` : cms.items[idx].id,
        category: catId,
        categoryLabel: catObj ? catObj.label : catId,
        name,
        subtitle: document.getElementById("f-subtitle").value.trim(),
        inStorePrice: Number(document.getElementById("f-price-instore").value || 0),
        deliveryPrice: delVal === "" ? null : Number(delVal),
        description: document.getElementById("f-description").value.trim(),
        intro: document.getElementById("f-intro").value.trim(),
        image: modalImages[0] || null,
        images: modalImages.length > 1 ? clone(modalImages) : undefined,
        badge: document.getElementById("f-badge").value.trim() || null,
        tags,
        sizeOptions: sizeOptions.length ? sizeOptions : undefined,
        variantOptions: variantOptions.length ? variantOptions : undefined,
        addons: addons.length ? addons : undefined,
        vegetarian: document.getElementById("f-veg").checked,
        inStoreExclusive: document.getElementById("f-instore-only").checked || undefined
      };

      if (isNew) {
        cms.items.push(dishObj);
      } else {
        cms.items[idx] = dishObj;
      }

      markDirty(true);
      closeDishModal();
      renderAll();
      showToast("Đã cập nhật món! Bấm 'Lưu & Xuất bản Live' để đăng lên web.");
    });

    // Global Extras & Categories Add buttons
    document.getElementById("add-global-extra-btn").addEventListener("click", () => {
      cms.extras.push({
        id: `extra-${Date.now()}`,
        category: "Sides",
        name: "New Extra Item",
        description: "",
        deliveryPrice: 3.5,
        priceLabel: ""
      });
      markDirty(true);
      renderAll();
    });

    document.getElementById("add-category-btn").addEventListener("click", () => {
      const label = prompt("Tên danh mục mới (VD: Desserts / Drinks):");
      if (!label || !label.trim()) return;
      cms.categories.push({ id: slugify(label), label: label.trim() });
      markDirty(true);
      renderAll();
    });

    // Publish Live to Vercel Blob
    document.getElementById("publish-btn").addEventListener("click", async () => {
      const btn = document.getElementById("publish-btn");
      btn.disabled = true;
      btn.textContent = "Đang xuất bản...";
      try {
        const res = await fetch("/api/admin/menu", {
          method: "PUT",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify(cms)
        });
        const json = await res.json();
        if (!res.ok) {
          showToast(json.error || "Lưu thất bại.", true);
          return;
        }
        markDirty(false);
        showToast("Đã xuất bản menu mới trực tiếp lên website!");
      } catch {
        showToast("Lỗi mạng khi xuất bản menu.", true);
      } finally {
        btn.disabled = false;
        btn.textContent = "Lưu & Xuất bản Live";
      }
    });

    // Reset to static default menu-data.js
    document.getElementById("reset-default-btn").addEventListener("click", async () => {
      if (!confirm("Khôi phục toàn bộ thực đơn về dữ liệu gốc mặc định?")) return;
      try {
        const res = await fetch("/api/admin/menu", { method: "DELETE" });
        if (!res.ok) {
          showToast("Không thể khôi phục.", true);
          return;
        }
        cms = {
          categories: clone(DEFAULT_DATA.categories),
          items: clone(DEFAULT_DATA.items),
          extras: clone(DEFAULT_DATA.extras)
        };
        markDirty(false);
        const badge = document.getElementById("sync-status-badge");
        if (badge) badge.textContent = "Menu mặc định (chưa lưu tuỳ chỉnh)";
        renderAll();
        showToast("Đã khôi phục menu mặc định.");
      } catch {
        showToast("Lỗi kết nối.", true);
      }
    });
  }

  document.addEventListener("DOMContentLoaded", () => {
    initAuthEvents();
    initWorkspaceEvents();
    initPhotoStudioEvents();
    checkAuth();
  });
})();
