/* مطعم زين — منطق المنيو والطلب */
(function () {
  "use strict";

  var STORAGE_KEY = "zein_cart_v2";
  var CUST_KEY = "zein_cust_v1";
  var DATA = typeof ZEIN_STORE !== "undefined" ? ZEIN_STORE.load() : MENU_DATA;
  var CURRENCY = DATA.currency || "جنيه";
  var MODE_LABEL = { delivery: "توصيل", pickup: "استلام من الفرع" };

  var cart = loadCart(); // { itemKey: qty }
  var cust = loadCust(); // { mode, name, phone, address }
  var attempted = false; // هل حاول يبعت الطلب قبل كده؟
  var menuIndex = {}; // itemKey -> {name, section, size?, price, avail}
  var scrollObserver = null;

  var menuEl = document.getElementById("menu");
  var navEl = document.getElementById("sectionNav");
  var searchInputEl = document.getElementById("menuSearch");
  var clearSearchEl = document.getElementById("clearSearch");
  var searchEmptyEl = document.getElementById("searchEmpty");
  var searchQuery = "";
  var activeChipId = "";
  var scrollSpyBound = false;
  var scrollSpyTicking = false;
  var manualScrollUntil = 0;
  var heroSloganEl = document.getElementById("heroSlogan");
  var heroDeliveryEl = document.getElementById("heroDelivery");
  var heroMetaEl = document.getElementById("heroMeta");
  var closedBannerEl = document.getElementById("closedBanner");
  var heroNoticeEl = document.getElementById("heroNotice");
  var heroTopEl = document.getElementById("heroTop");
  var footerPhonesEl = document.getElementById("footerPhones");
  var footerSocialEl = document.getElementById("footerSocial");
  var footerDeliveryEl = document.getElementById("footerDelivery");
  var footerSloganEl = document.getElementById("footerSlogan");
  var feeRowEl = document.getElementById("feeRow");
  var reviewFeeEl = document.getElementById("reviewFee");
  var reviewFeeCurEl = document.getElementById("reviewFeeCur");
  var reviewCurEl = document.getElementById("reviewCur");
  var cartBar = document.getElementById("cartBar");
  var cartCount = document.getElementById("cartCount");
  var cartTotal = document.getElementById("cartTotal");
  var overlay = document.getElementById("overlay");
  var sheet = document.getElementById("reviewSheet");
  var reviewList = document.getElementById("reviewList");
  var reviewTotal = document.getElementById("reviewTotal");
  var sendBtn = document.getElementById("sendOrder");
  var notesEl = document.getElementById("orderNotes");
  var modeGroup = document.getElementById("modeGroup");
  var modeBtns = Array.prototype.slice.call(modeGroup.querySelectorAll(".mode__opt"));
  var nameEl = document.getElementById("custName");
  var phoneEl = document.getElementById("custPhone");
  var addressEl = document.getElementById("custAddress");
  var addressField = document.getElementById("addressField");
  var formError = document.getElementById("formError");

  /* ---------- helpers ---------- */
  function loadCart() {
    try {
      var raw = localStorage.getItem(STORAGE_KEY);
      if (!raw) return {};
      var parsed = JSON.parse(raw);
      if (!parsed || typeof parsed !== "object") return {};
      var clean = {};
      Object.keys(parsed).forEach(function (k) {
        var n = parseInt(parsed[k], 10);
        if (n > 0) clean[k] = n;
      });
      return clean;
    } catch (e) {
      return {};
    }
  }

  function saveCart() {
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(cart));
    } catch (e) {
      /* storage may be unavailable; cart still works in memory */
    }
  }

  function loadCust() {
    var base = { mode: "delivery", name: "", phone: "", address: "" };
    try {
      var raw = localStorage.getItem(CUST_KEY);
      if (!raw) return base;
      var parsed = JSON.parse(raw);
      if (!parsed || typeof parsed !== "object") return base;
      if (parsed.mode === "pickup" || parsed.mode === "delivery") base.mode = parsed.mode;
      if (typeof parsed.name === "string") base.name = parsed.name;
      if (typeof parsed.phone === "string") base.phone = parsed.phone;
      if (typeof parsed.address === "string") base.address = parsed.address;
      return base;
    } catch (e) {
      return base;
    }
  }

  function saveCust() {
    try {
      localStorage.setItem(CUST_KEY, JSON.stringify(cust));
    } catch (e) {
      /* storage may be unavailable */
    }
  }

  function keyFor(sectionId, name, size) {
    return sectionId + "::" + name + (size ? "::" + size : "");
  }

  function unitPrice(key) {
    var info = menuIndex[key];
    return info && typeof info.price === "number" ? info.price : 0;
  }

  function lineLabel(info, key) {
    var name = info && info.name ? info.name : (String(key).split("::")[1] || String(key));
    return info && info.size ? name + " (" + info.size + ")" : name;
  }

  function countItems() {
    var n = 0;
    Object.keys(cart).forEach(function (k) { n += cart[k]; });
    return n;
  }

  function totalPrice() {
    var sum = 0;
    Object.keys(cart).forEach(function (k) {
      sum += (cart[k] || 0) * unitPrice(k);
    });
    return sum;
  }

  /* a section is either a flat list of items or a list of sub-groups
     (the small badges the printed menu prints inside a section) */
  function blocksFor(section) {
    if (section.groups && section.groups.length) return section.groups;
    return [{ items: section.items || [] }];
  }

  function noteEl(text) {
    var p = document.createElement("p");
    p.className = "section-note";
    p.textContent = text;
    return p;
  }

  function isOrderingEnabled() {
    var r = DATA.restaurant || {};
    return r.ordering !== false && r.isOpen !== false;
  }

  function currentDeliveryFee() {
    var r = DATA.restaurant || {};
    return cust.mode === "delivery" ? (Number(r.deliveryFee) || 0) : 0;
  }

  function applyTheme(t) {
    if (!t || typeof t !== "object") return;
    var root = document.documentElement;
    // Cosmic edition keeps dark space background & glass surfaces;
    // only accent colors follow theme overrides.
    if (t.primary) root.style.setProperty("--red", t.primary);
    if (t.deep) root.style.setProperty("--red-deep", t.deep);
  }

  function applyRestaurantMeta() {
    var r = DATA.restaurant || {};
    CURRENCY = DATA.currency || "جنيه";
    applyTheme(DATA.theme);

    if (reviewCurEl) reviewCurEl.textContent = CURRENCY;
    if (reviewFeeCurEl) reviewFeeCurEl.textContent = CURRENCY;

    if (r.name) {
      document.title = r.name + " | منيو";
      var logo = document.getElementById("heroLogo");
      if (logo) logo.alt = "شعار " + r.name;
    }
    if (heroSloganEl) heroSloganEl.textContent = r.slogan || "";
    if (heroDeliveryEl) {
      heroDeliveryEl.textContent = r.delivery || "";
      heroDeliveryEl.hidden = !r.delivery;
    }
    if (heroTopEl) {
      heroTopEl.style.display = r.showInstallBtn === false ? "none" : "";
    }
    if (closedBannerEl) {
      var closed = r.isOpen === false;
      closedBannerEl.textContent = (r.closedMessage || "المطعم مغلق حالياً").trim();
      closedBannerEl.hidden = !closed;
    }
    if (heroMetaEl) {
      var metaParts = [];
      if (r.address && r.address.trim()) metaParts.push(r.address.trim());
      if (r.hours && r.hours.trim()) metaParts.push(r.hours.trim());
      heroMetaEl.textContent = metaParts.join(" • ");
      heroMetaEl.hidden = metaParts.length === 0;
    }
    if (heroNoticeEl) {
      var notice = r.noticeEnabled !== false ? (r.notice || "").trim() : "";
      heroNoticeEl.textContent = notice;
      heroNoticeEl.hidden = !notice;
    }

    // Delivery / Pickup mode availability
    var allowDel = r.allowDelivery !== false;
    var allowPick = r.allowPickup !== false;
    modeBtns.forEach(function (btn) {
      var m = btn.dataset.mode;
      var ok = m === "delivery" ? allowDel : allowPick;
      btn.hidden = !ok;
    });
    if (cust.mode === "delivery" && !allowDel && allowPick) setMode("pickup");
    if (cust.mode === "pickup" && !allowPick && allowDel) setMode("delivery");

    if (footerPhonesEl && Array.isArray(r.phones)) {
      footerPhonesEl.innerHTML = "";
      r.phones.forEach(function (ph) {
        if (!ph) return;
        var a = document.createElement("a");
        a.className = "footer__phone";
        a.href = "tel:" + String(ph).replace(/[^\d+]/g, "");
        a.dir = "ltr";
        a.textContent = ph;
        footerPhonesEl.appendChild(a);
      });
    }
    if (footerSocialEl) {
      var soc = r.social || {};
      var links = [
        { k: "facebook", label: "فيسبوك" },
        { k: "instagram", label: "إنستجرام" },
        { k: "tiktok", label: "تيك توك" },
        { k: "maps", label: "الموقع على الخريطة" }
      ].filter(function (x) { return soc[x.k] && String(soc[x.k]).trim(); });
      footerSocialEl.innerHTML = "";
      links.forEach(function (x) {
        var a = document.createElement("a");
        a.href = String(soc[x.k]).trim();
        a.target = "_blank";
        a.rel = "noopener";
        a.textContent = x.label;
        footerSocialEl.appendChild(a);
      });
      footerSocialEl.hidden = links.length === 0;
    }
    if (footerDeliveryEl) {
      footerDeliveryEl.textContent = r.delivery || "";
      footerDeliveryEl.hidden = !r.delivery;
    }
    if (footerSloganEl) footerSloganEl.textContent = r.slogan || "";
  }

  /* ---------- render menu ---------- */
  function buildMenu() {
    applyRestaurantMeta();
    navEl.innerHTML = "";
    menuEl.innerHTML = "";
    menuIndex = {};

    var ordering = isOrderingEnabled();
    var q = (searchQuery || "").trim().toLowerCase();
    var totalShown = 0;
    var navFrag = document.createDocumentFragment();
    var menuFrag = document.createDocumentFragment();

    (DATA.sections || []).forEach(function (section) {
      if (section.visible === false) return;

      var allBlocks = blocksFor(section);
      var filteredBlocks = allBlocks.map(function (grp) {
        var items = (grp.items || []).filter(function (raw) {
          if (!q) return true;
          var nm = (typeof raw === "string" ? raw : raw.name || "").toLowerCase();
          var nt = (typeof raw === "object" && raw.note ? raw.note : "").toLowerCase();
          var bd = (typeof raw === "object" && raw.badge ? raw.badge : "").toLowerCase();
          return nm.indexOf(q) !== -1 || nt.indexOf(q) !== -1 || bd.indexOf(q) !== -1 || (section.title || "").toLowerCase().indexOf(q) !== -1;
        });
        return { title: grp.title, note: grp.note, items: items };
      }).filter(function (grp) { return grp.items.length > 0; });

      var secItemCount = filteredBlocks.reduce(function (sum, g) { return sum + g.items.length; }, 0);
      if (q && secItemCount === 0) return;
      totalShown += secItemCount;

      menuIndex[section.id] = section;

      // nav chip with count pill
      var chip = document.createElement("button");
      chip.type = "button";
      chip.className = "nav-chip";
      chip.dataset.target = "sec-" + section.id;
      var chipLabel = document.createElement("span");
      chipLabel.textContent = section.title;
      var chipCnt = document.createElement("span");
      chipCnt.className = "nav-chip__count";
      chipCnt.textContent = secItemCount;
      chip.appendChild(chipLabel);
      chip.appendChild(chipCnt);
      chip.addEventListener("click", function () {
        var targetId = "sec-" + section.id;
        setActiveChip(targetId);
        manualScrollUntil = Date.now() + 750;
        var target = document.getElementById(targetId);
        if (target) {
          var navH = navEl ? navEl.offsetHeight : 60;
          var top = target.getBoundingClientRect().top + window.pageYOffset - navH - 8;
          window.scrollTo({ top: Math.max(0, top), behavior: "smooth" });
        }
      });
      navFrag.appendChild(chip);

      // section
      var sec = document.createElement("section");
      sec.className = "section";
      sec.id = "sec-" + section.id;

      var head = document.createElement("div");
      head.className = "sec-head";
      var h2 = document.createElement("h2");
      h2.textContent = section.title;
      head.appendChild(h2);
      var secIdxEl = document.createElement("span");
      secIdxEl.className = "sec-index";
      var secNum = navFrag.childNodes.length;
      secIdxEl.textContent = (secNum < 10 ? "0" : "") + secNum;
      head.appendChild(secIdxEl);
      sec.appendChild(head);

      filteredBlocks.forEach(function (group) {
        var wrap = document.createElement("div");
        wrap.className = "group";

        if (group.title) {
          var subHead = document.createElement("h3");
          subHead.className = "sub-head";
          subHead.textContent = group.title;
          wrap.appendChild(subHead);
        }

        var grid = document.createElement("div");
        grid.className = "grid";

        (group.items || []).forEach(function (raw) {
          var spec = typeof raw === "string" ? { name: raw, price: 0 } : raw;
          var name = spec.name;
          var isAvail = spec.avail !== false;

          if (spec.sizes && spec.sizes.length) {
            var sized = document.createElement("article");
            sized.className = "card card--sized" + (isAvail ? "" : " is-soldout");

            if (spec.badge && spec.badge.trim()) {
              var sBadge = document.createElement("span");
              sBadge.className = "card__badge";
              sBadge.textContent = spec.badge.trim();
              sized.appendChild(sBadge);
            }

            var sizedTitle = document.createElement("h3");
            sizedTitle.className = "card__name";
            sizedTitle.textContent = name;
            sized.appendChild(sizedTitle);

            if (spec.note && spec.note.trim()) {
              var sNote = document.createElement("p");
              sNote.className = "card__note";
              sNote.textContent = spec.note.trim();
              sized.appendChild(sNote);
            }

            spec.sizes.forEach(function (size) {
              var sKey = keyFor(section.id, name, size.label);
              menuIndex[sKey] = { name: name, section: section.title, size: size.label, price: Number(size.price) || 0, avail: isAvail };

              var row = document.createElement("div");
              row.className = "size-row";
              row.dataset.rowKey = sKey;

              var rowLabel = document.createElement("span");
              rowLabel.className = "size-row__label";
              rowLabel.textContent = size.label;
              row.appendChild(rowLabel);

              var rowPrice = document.createElement("div");
              rowPrice.className = "card__price";
              rowPrice.innerHTML = (Number(size.price) || 0) + " <span>" + CURRENCY + "</span>";
              row.appendChild(rowPrice);

              var rowAction = document.createElement("div");
              rowAction.className = "card__action";
              rowAction.dataset.role = "action";
              row.appendChild(rowAction);

              sized.appendChild(row);
              renderCardAction(row, sKey, isAvail, ordering);
            });

            grid.appendChild(sized);
            return;
          }

          var key = keyFor(section.id, name);
          menuIndex[key] = { name: name, section: section.title, price: Number(spec.price) || 0, avail: isAvail };

          var card = document.createElement("article");
          card.className = "card" + (isAvail ? "" : " is-soldout");
          card.dataset.key = key;

          if (spec.badge && spec.badge.trim()) {
            var badge = document.createElement("span");
            badge.className = "card__badge";
            badge.textContent = spec.badge.trim();
            card.appendChild(badge);
          }

          var title = document.createElement("h3");
          title.className = "card__name";
          title.textContent = name;
          card.appendChild(title);

          if (spec.note && spec.note.trim()) {
            var iNote = document.createElement("p");
            iNote.className = "card__note";
            iNote.textContent = spec.note.trim();
            card.appendChild(iNote);
          }

          var foot = document.createElement("div");
          foot.className = "card__foot";

          var price = document.createElement("div");
          price.className = "card__price";
          price.innerHTML = (Number(spec.price) || 0) + " <span>" + CURRENCY + "</span>";
          foot.appendChild(price);

          var action = document.createElement("div");
          action.className = "card__action";
          action.dataset.role = "action";
          foot.appendChild(action);

          card.appendChild(foot);
          grid.appendChild(card);
          renderCardAction(card, key, isAvail, ordering);
        });

        wrap.appendChild(grid);

        if (group.note) wrap.appendChild(noteEl(group.note));

        sec.appendChild(wrap);
      });

      if (section.note) sec.appendChild(noteEl(section.note));

      menuFrag.appendChild(sec);
    });

    navEl.appendChild(navFrag);
    menuEl.appendChild(menuFrag);
    if (searchEmptyEl) searchEmptyEl.hidden = totalShown > 0 || !q;
    setupCardReveal();
  }

  function setupCardReveal() {
    // Instant visibility for maximum scroll speed & zero blank cards
  }

  function setActiveChip(targetId) {
    if (!navEl || activeChipId === targetId) return;
    activeChipId = targetId;
    var chips = navEl.querySelectorAll(".nav-chip");
    var activeChip = null;
    for (var i = 0; i < chips.length; i++) {
      var on = chips[i].dataset.target === targetId;
      chips[i].classList.toggle("is-active", on);
      if (on) activeChip = chips[i];
    }
    if (activeChip && navEl.scrollWidth > navEl.clientWidth) {
      // RTL-safe horizontal centering using bounding rects
      var navRect = navEl.getBoundingClientRect();
      var chipRect = activeChip.getBoundingClientRect();
      var chipCenter = chipRect.left + chipRect.width / 2;
      var navCenter = navRect.left + navRect.width / 2;
      var delta = chipCenter - navCenter;
      navEl.scrollTo({
        left: navEl.scrollLeft + delta,
        behavior: "smooth"
      });
    }
  }

  /* ---------- card action: add button, stepper, or sold-out pill ---------- */
  function renderCardAction(card, key, isAvail, ordering) {
    var holder = card.querySelector('[data-role="action"]');
    holder.innerHTML = "";
    var info = menuIndex[key];
    var avail = isAvail !== undefined ? isAvail : (!info || info.avail !== false);
    var canOrder = ordering !== undefined ? ordering : isOrderingEnabled();

    if (!avail) {
      card.classList.remove("is-added");
      var pill = document.createElement("span");
      pill.className = "soldout-pill";
      pill.textContent = "خلصان";
      holder.appendChild(pill);
      return;
    }

    if (!canOrder) {
      card.classList.remove("is-added");
      return;
    }

    var qty = cart[key] || 0;

    if (qty > 0) {
      card.classList.add("is-added");
      var stepper = document.createElement("div");
      stepper.className = "stepper";

      var minus = document.createElement("button");
      minus.type = "button";
      minus.textContent = "−";
      minus.setAttribute("aria-label", "تقليل الكمية");
      minus.addEventListener("click", function () { changeQty(key, -1); });

      var qtyEl = document.createElement("span");
      qtyEl.className = "qty";
      qtyEl.textContent = qty;

      var plus = document.createElement("button");
      plus.type = "button";
      plus.textContent = "+";
      plus.setAttribute("aria-label", "زيادة الكمية");
      plus.addEventListener("click", function () { changeQty(key, 1); });

      stepper.appendChild(minus);
      stepper.appendChild(qtyEl);
      stepper.appendChild(plus);
      holder.appendChild(stepper);
    } else {
      card.classList.remove("is-added");
      var add = document.createElement("button");
      add.type = "button";
      add.className = "add-btn";
      add.textContent = "إضافة";
      add.setAttribute("aria-label", "إضافة " + (menuIndex[key] ? menuIndex[key].name : ""));
      add.addEventListener("click", function () { changeQty(key, 1); });
      holder.appendChild(add);
    }
  }

  function refreshCard(key) {
    var el = menuEl.querySelector('.card[data-key="' + cssEscape(key) + '"]');
    if (!el) el = menuEl.querySelector('[data-row-key="' + cssEscape(key) + '"]');
    if (el) renderCardAction(el, key);
  }

  function cssEscape(str) {
    return String(str).replace(/["\\]/g, "\\$&");
  }

  /* ---------- cart mutations ---------- */
  function changeQty(key, delta) {
    var next = (cart[key] || 0) + delta;
    if (next <= 0) {
      delete cart[key];
    } else {
      cart[key] = next;
    }
    saveCart();
    refreshCard(key);
    syncCartUI();
    if (sheet.classList.contains("is-open")) renderReview();
  }

  function setQty(key, qty) {
    if (qty <= 0) delete cart[key];
    else cart[key] = qty;
    saveCart();
    refreshCard(key);
    syncCartUI();
    if (sheet.classList.contains("is-open")) renderReview();
  }

  /* ---------- cart bar ---------- */
  function syncCartUI() {
    var n = countItems();
    var total = totalPrice();
    var show = isOrderingEnabled() && n > 0;
    var changed = cartCount.textContent !== String(n);
    cartCount.textContent = n;
    cartTotal.textContent = total;
    cartBar.hidden = !show;
    document.body.classList.toggle("has-cart", show);
    if (changed && show) {
      cartCount.classList.remove("bump");
      void cartCount.offsetWidth;
      cartCount.classList.add("bump");
    }
    if (!show && sheet.classList.contains("is-open")) closeSheet();
  }

  /* ---------- order form: mode + customer fields ---------- */
  function setMode(mode) {
    if (mode !== "pickup") mode = "delivery";
    cust.mode = mode;
    saveCust();
    paintMode();
    addressField.hidden = mode !== "delivery";
    if (attempted) showMissing();
    syncSend();
  }

  function paintMode() {
    modeBtns.forEach(function (btn) {
      var on = btn.dataset.mode === cust.mode;
      btn.classList.toggle("is-active", on);
      btn.setAttribute("aria-checked", on ? "true" : "false");
    });
  }

  function readFields() {
    cust.name = nameEl.value || "";
    cust.phone = phoneEl.value || "";
    cust.address = addressEl.value || "";
    saveCust();
  }

  function digitsOnly(str) {
    return String(str || "").replace(/[^\d]/g, "");
  }

  /* بترجع قائمة الحقول الناقصة بلغتها */
  function missingFields() {
    var out = [];
    if (!cust.name.trim()) out.push({ id: "custName", label: "الاسم" });
    if (digitsOnly(cust.phone).length < 8) out.push({ id: "custPhone", label: "رقم التليفون" });
    if (cust.mode === "delivery" && !cust.address.trim()) out.push({ id: "custAddress", label: "العنوان" });
    return out;
  }

  function markInvalid(missing) {
    ["custName", "custPhone", "custAddress"].forEach(function (id) {
      var el = document.getElementById(id);
      if (!el) return;
      var bad = missing.some(function (m) { return m.id === id; });
      el.classList.toggle("is-invalid", bad);
      if (bad) el.setAttribute("aria-invalid", "true");
      else el.removeAttribute("aria-invalid");
    });
  }

  function showMissing() {
    var missing = missingFields();
    if (missing.length) {
      var labels = missing.map(function (m) { return m.label; });
      formError.textContent = "لسه ناقص: " + labels.join("، ");
      formError.hidden = false;
    } else {
      formError.hidden = true;
      formError.textContent = "";
    }
    markInvalid(missing);
    return missing;
  }

  /* ---------- review sheet ---------- */
  function renderReview() {
    reviewList.innerHTML = "";
    var keys = Object.keys(cart);
    if (keys.length === 0) {
      var empty = document.createElement("p");
      empty.className = "sheet__empty";
      empty.textContent = "الطلب فاضي، اختار أصناف من المنيو الأول.";
      reviewList.appendChild(empty);
      reviewTotal.textContent = "0";
      sendBtn.classList.add("is-disabled");
      sendBtn.setAttribute("href", "#");
      formError.hidden = true;
      return;
    }

    keys.forEach(function (key) {
      var info = menuIndex[key] || { name: key.split("::")[1] || key, price: 0 };
      var qty = cart[key];

      var row = document.createElement("div");
      row.className = "line";

      var lineName = lineLabel(info, key);
      var nameCell = document.createElement("div");
      nameCell.className = "line__name";
      nameCell.textContent = lineName;
      row.appendChild(nameCell);

      var stepper = document.createElement("div");
      stepper.className = "stepper";

      var minus = document.createElement("button");
      minus.type = "button";
      minus.textContent = "−";
      minus.setAttribute("aria-label", "تقليل");
      minus.addEventListener("click", function () { setQty(key, cart[key] - 1); });

      var qtyEl = document.createElement("span");
      qtyEl.className = "qty";
      qtyEl.textContent = qty;

      var plus = document.createElement("button");
      plus.type = "button";
      plus.textContent = "+";
      plus.setAttribute("aria-label", "زيادة");
      plus.addEventListener("click", function () { setQty(key, cart[key] + 1); });

      stepper.appendChild(minus);
      stepper.appendChild(qtyEl);
      stepper.appendChild(plus);
      row.appendChild(stepper);

      var priceEl = document.createElement("div");
      priceEl.className = "line__price";
      priceEl.textContent = (qty * (info.price || 0)) + " " + CURRENCY;
      row.appendChild(priceEl);

      var remove = document.createElement("button");
      remove.type = "button";
      remove.className = "line__remove";
      remove.textContent = "✕";
      remove.setAttribute("aria-label", "حذف " + lineLabel(info, key));
      remove.addEventListener("click", function () { setQty(key, 0); });
      row.appendChild(remove);

      reviewList.appendChild(row);
    });

    var subtotal = totalPrice();
    var fee = currentDeliveryFee();
    if (feeRowEl) {
      feeRowEl.hidden = fee <= 0;
      if (reviewFeeEl) reviewFeeEl.textContent = fee;
    }
    reviewTotal.textContent = subtotal + fee;
    sendBtn.classList.remove("is-disabled");
    syncSend();
  }

  /* بيحدّث لينك واتساب، ولو العميل حاول يبعت بيوريه الناقص */
  function syncSend() {
    if (Object.keys(cart).length === 0) return;
    sendBtn.setAttribute("href", buildWhatsAppLink());
    if (attempted) showMissing();
  }

  function buildWhatsAppLink() {
    var lines = [];
    var rName = (DATA.restaurant && DATA.restaurant.name) || "مطعم زين";
    var waNum = (DATA.restaurant && DATA.restaurant.whatsapp) || "201070823703";
    lines.push("طلب جديد من منيو " + rName);
    lines.push("طريقة الاستلام: " + (MODE_LABEL[cust.mode] || MODE_LABEL.delivery));

    var name = cust.name.trim();
    var phone = cust.phone.trim();
    var address = cust.address.trim();
    var notes = (notesEl && notesEl.value ? notesEl.value : "").trim();

    if (name) lines.push("الاسم: " + name);
    if (phone) lines.push("رقم التليفون: " + phone);
    if (cust.mode === "delivery" && address) lines.push("العنوان: " + address);
    if (notes) lines.push("ملاحظات: " + notes);

    lines.push("");
    Object.keys(cart).forEach(function (key) {
      var info = menuIndex[key] || { name: key.split("::")[1] || key, price: 0 };
      var qty = cart[key];
      lines.push("• " + lineLabel(info, key) + " × " + qty + " = " + (qty * (info.price || 0)) + " " + CURRENCY);
    });
    lines.push("");
    var sub = totalPrice();
    var fee = currentDeliveryFee();
    if (fee > 0) {
      lines.push("المجموع: " + sub + " " + CURRENCY);
      lines.push("رسوم التوصيل: " + fee + " " + CURRENCY);
    }
    lines.push("الإجمالي: " + (sub + fee) + " " + CURRENCY);

    var text = lines.join("\n");
    return "https://wa.me/" + waNum + "?text=" + encodeURIComponent(text);
  }

  function openSheet() {
    renderReview();
    sheet.hidden = false;
    overlay.hidden = false;
    requestAnimationFrame(function () {
      overlay.classList.add("is-open");
      sheet.classList.add("is-open");
    });
    document.body.style.overflow = "hidden";
  }

  function closeSheet() {
    overlay.classList.remove("is-open");
    sheet.classList.remove("is-open");
    document.body.style.overflow = "";
    window.setTimeout(function () {
      if (!sheet.classList.contains("is-open")) {
        sheet.hidden = true;
        overlay.hidden = true;
      }
    }, 280);
  }

  /* ---------- nav active state on scroll (RTL-safe scroll spy) ---------- */
  function updateScrollSpy() {
    scrollSpyTicking = false;
    if (Date.now() < manualScrollUntil) return;
    var sections = menuEl.querySelectorAll(".section");
    if (!sections.length) return;

    var navBottom = navEl ? navEl.getBoundingClientRect().bottom : 60;
    var triggerY = navBottom + 28;
    var currentId = sections[0].id;

    for (var i = 0; i < sections.length; i++) {
      var rect = sections[i].getBoundingClientRect();
      if (rect.top <= triggerY) {
        currentId = sections[i].id;
      } else {
        break;
      }
    }

    // If scrolled near the very bottom, activate the last section
    var scrollBottom = (window.scrollY || window.pageYOffset || 0) + window.innerHeight;
    if (scrollBottom >= document.documentElement.scrollHeight - 24) {
      currentId = sections[sections.length - 1].id;
    }

    setActiveChip(currentId);
  }

  function trackScroll() {
    activeChipId = "";
    if (!scrollSpyBound) {
      scrollSpyBound = true;
      window.addEventListener("scroll", function () {
        if (!scrollSpyTicking) {
          scrollSpyTicking = true;
          requestAnimationFrame(updateScrollSpy);
        }
      }, { passive: true });
    }
    updateScrollSpy();
  }

  /* ---------- events ---------- */
  if (searchInputEl) {
    searchInputEl.addEventListener("input", function () {
      searchQuery = searchInputEl.value || "";
      if (clearSearchEl) clearSearchEl.hidden = !searchQuery;
      buildMenu();
      trackScroll();
    });
  }
  if (clearSearchEl) {
    clearSearchEl.addEventListener("click", function () {
      searchQuery = "";
      if (searchInputEl) {
        searchInputEl.value = "";
        searchInputEl.focus();
      }
      clearSearchEl.hidden = true;
      buildMenu();
      trackScroll();
    });
  }

  document.getElementById("openReview").addEventListener("click", openSheet);
  document.getElementById("closeReview").addEventListener("click", closeSheet);
  overlay.addEventListener("click", closeSheet);
  document.addEventListener("keydown", function (e) {
    if (e.key === "Escape" && sheet.classList.contains("is-open")) closeSheet();
  });

  modeBtns.forEach(function (btn) {
    btn.addEventListener("click", function () {
      setMode(btn.dataset.mode);
    });
  });

  [nameEl, phoneEl, addressEl].forEach(function (el) {
    el.addEventListener("input", function () {
      readFields();
      if (attempted) showMissing();
      syncSend();
    });
  });

  if (notesEl) {
    notesEl.addEventListener("input", function () {
      if (Object.keys(cart).length) sendBtn.setAttribute("href", buildWhatsAppLink());
    });
  }

  sendBtn.addEventListener("click", function (e) {
    if (Object.keys(cart).length === 0) {
      e.preventDefault();
      return;
    }
    attempted = true;
    readFields();
    var missing = showMissing();
    if (missing.length) {
      e.preventDefault();
      var first = document.getElementById(missing[0].id);
      if (first) {
        if (first.scrollIntoView) first.scrollIntoView({ block: "center", behavior: "smooth" });
        first.focus({ preventScroll: true });
      }
      return;
    }
    var minOrder = Number((DATA.restaurant && DATA.restaurant.minOrder) || 0);
    if (cust.mode === "delivery" && minOrder > 0 && totalPrice() < minOrder) {
      e.preventDefault();
      formError.textContent = "الحد الأدنى للطلب للتوصيل هو " + minOrder + " " + CURRENCY;
      formError.hidden = false;
      return;
    }
    formError.hidden = true;
    sendBtn.setAttribute("href", buildWhatsAppLink());
  });

  /* ---------- init ---------- */
  nameEl.value = cust.name;
  phoneEl.value = cust.phone;
  addressEl.value = cust.address;
  paintMode();
  addressField.hidden = cust.mode !== "delivery";

  buildMenu();
  syncCartUI();
  trackScroll();

  if (typeof ZEIN_STORE !== "undefined") {
    ZEIN_STORE.syncRemote().then(function (remote) {
      if (!remote) return;
      DATA = remote;
      buildMenu();
      syncCartUI();
      trackScroll();
      if (sheet.classList.contains("is-open")) renderReview();
    });
  }
})();
