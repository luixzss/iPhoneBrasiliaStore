// iPhone Brasília Store — menu, fotos, catálogo, carrinho e pedido por WhatsApp
(() => {
  const { STORE, PRODUCTS } = window.DL;
  const $ = (s, el = document) => el.querySelector(s);
  const LS = {
    get(k) { try { return localStorage.getItem(k); } catch { return null; } },
    set(k, v) { try { localStorage.setItem(k, v); } catch { /* sem armazenamento: o carrinho vale só nesta visita */ } }
  };

  /* Links gerais */
  const waLink = (text, store) => `https://wa.me/${store.whatsapp}?text=${encodeURIComponent(text)}`;
  const generalMsg = "Olá! Vim pelo site da iPhone Brasília Store e gostaria de consultar os aparelhos disponíveis.";
  document.querySelectorAll("[data-credit]").forEach(a => { a.href = STORE.creditUrl; });
  document.querySelectorAll("[data-ig]").forEach(a => { a.href = STORE.instagram; });
  document.querySelectorAll("[data-ig-handle]").forEach(el => { el.textContent = STORE.instagramHandle; });

  /* Cabeçalho e menu */
  const header = $(".site-header"), nav = $("#mainNav"), toggle = $("#menuToggle");
  const onScroll = () => header.classList.toggle("is-solid", scrollY > 24);
  onScroll(); addEventListener("scroll", onScroll, { passive: true });
  toggle.addEventListener("click", () => {
    const open = nav.classList.toggle("open");
    toggle.setAttribute("aria-expanded", String(open));
  });
  nav.querySelectorAll("a").forEach(a => a.addEventListener("click", () => {
    nav.classList.remove("open"); toggle.setAttribute("aria-expanded", "false");
  }));
  $("#year").textContent = new Date().getFullYear();

  /* Lojas */
  const mapUrl = q => `https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(q)}`;
  $("#storeGrid").innerHTML = STORE.stores.map(st => `<article class="store">
      <h3>${st.name}</h3>
      <p class="store-addr">${st.address}<br>${st.city}</p>
      <p class="store-phone">WhatsApp ${st.phone}</p>
      <div class="store-actions">
        <a class="btn btn-primary" target="_blank" rel="noopener" href="${waLink(generalMsg, st)}">Chamar no WhatsApp</a>
        <a class="btn btn-ghost" target="_blank" rel="noopener" href="${mapUrl(st.mapQuery)}">Ver no mapa</a>
      </div>
    </article>`).join("");

  /* Fotos: tenta cada endereço em ordem; se nenhum abrir, o quadro mostra o nome do aparelho */
  const badSrc = new Set();
  const bindImg = img => {
    const srcs = (img.dataset.srcs || "").split("|").filter(s => s && !badSrc.has(s));
    let i = 0;
    const next = () => { if (i < srcs.length) img.src = srcs[i++]; else img.hidden = true; };
    img.addEventListener("error", () => { badSrc.add(img.currentSrc || img.src); next(); });
    // Foto recortada (PNG "sem-fundo") aparece sem o efeito de esmaecer as bordas
    img.addEventListener("load", () => { img.dataset.cutout = /sem-fundo/.test(img.currentSrc || img.src) ? "1" : ""; });
    next();
  };
  const bindImages = scope => scope.querySelectorAll("img[data-srcs]").forEach(bindImg);
  bindImages(document);

  /* Dados e formatação */
  const money = v => v.toLocaleString("pt-BR", { style: "currency", currency: "BRL", maximumFractionDigits: 0 });
  const byId = id => PRODUCTS.find(p => p.id === id);
  const variantsOf = p => p.variants || [{ label: p.name, price: p.price }];
  const norm = s => s.toLowerCase().normalize("NFD").replace(/[̀-ͯ]/g, "");
  const MAX_QTY = 10;

  /* Catálogo */
  const state = { filter: "todos", query: "" };
  const mediaHTML = p => `<div class="media" data-label="${p.name}">${p.badge ? `<span class="badge">${p.badge}</span>` : ""}${
    p.images.length ? `<img alt="${p.name}" loading="lazy" decoding="async" data-srcs="${p.images.join("|")}">` : ""}</div>`;
  const priceHTML = p => {
    if (!p.price) return `<div class="price">Sob consulta</div>`;
    const prefix = p.variants && p.variants.length > 1 ? "a partir de (Pix/Dinheiro)" : "Pix ou Dinheiro";
    return `<div class="price"><small>${prefix}</small>${money(p.price)}</div>`;
  };
  const cardHTML = p => `<article class="pcard" data-id="${p.id}">
    <button type="button" class="pcard-main" data-open aria-label="Ver detalhes de ${p.name}">
      ${mediaHTML(p)}
      <div class="pcard-info"><div class="pcard-brand">${p.brandLabel}</div><h3>${p.name}</h3><p class="pcard-tagline">${p.tagline}</p>${priceHTML(p)}</div>
    </button>
  </article>`;

  const grid = $("#grid"), empty = $("#empty"), count = $("#count");
  const render = () => {
    const q = norm(state.query.trim());
    const list = PRODUCTS.filter(p =>
      (state.filter === "todos" || (p.category || p.brand) === state.filter) &&
      (!q || norm(`${p.name} ${p.brandLabel} ${p.tagline}`).includes(q)));
    grid.innerHTML = list.map(cardHTML).join("");
    bindImages(grid);
    empty.hidden = list.length > 0;
    count.textContent = list.length === 1 ? "1 aparelho" : `${list.length} aparelhos`;
  };
  grid.addEventListener("click", e => {
    const art = e.target.closest(".pcard");
    if (art && e.target.closest("[data-open]")) openModal(byId(art.dataset.id));
  });
  document.querySelectorAll(".chip").forEach(chip => chip.addEventListener("click", () => {
    document.querySelectorAll(".chip").forEach(c => { c.classList.remove("is-active"); c.setAttribute("aria-pressed", "false"); });
    chip.classList.add("is-active"); chip.setAttribute("aria-pressed", "true");
    state.filter = chip.dataset.filter; render();
  }));
  $("#search").addEventListener("input", e => { state.query = e.target.value; render(); });
  $("#priceNote").textContent = STORE.priceNote;

  /* Carrinho: guarda só ids e escolhas; nomes e preços vêm sempre do catálogo */
  const CART_KEY = "ipb-cart-v1", FORM_KEY = "ipb-cart-form-v1";
  const sanitize = it => {
    const p = it && byId(it.id);
    if (!p || p.cartable === false) return null;
    const v = Number.isInteger(it.v) && it.v >= 0 && it.v < variantsOf(p).length ? it.v : 0;
    const color = (p.colors || []).includes(it.color) ? it.color : "";
    const storage = (p.storage || []).includes(it.storage) ? it.storage : "";
    const qty = Math.min(MAX_QTY, Math.max(1, parseInt(it.qty, 10) || 1));
    return { id: p.id, v, color, storage, qty };
  };
  const loadCart = () => {
    try { const raw = JSON.parse(LS.get(CART_KEY) || "[]"); return Array.isArray(raw) ? raw.map(sanitize).filter(Boolean) : []; }
    catch { return []; }
  };
  let cart = loadCart();
  const keyOf = it => [it.id, it.v, it.color, it.storage].join("|");
  const saveCart = () => { LS.set(CART_KEY, JSON.stringify(cart)); renderCart(); };
  const line = it => {
    const p = byId(it.id), v = variantsOf(p)[it.v];
    return { name: v.label, price: v.price, opts: [it.color, it.storage].filter(Boolean) };
  };
  const addToCart = item => {
    const clean = sanitize(item), k = keyOf(clean);
    const found = cart.find(i => keyOf(i) === k);
    if (found) found.qty = Math.min(MAX_QTY, found.qty + clean.qty); else cart.push(clean);
    saveCart();
  };

  const drawer = $("#drawer"), cartList = $("#cartList"), cartEmpty = $("#cartEmpty"),
    cartForm = $("#cartForm"), cartFoot = $("#cartFoot"), cartCount = $("#cartCount"), cartBtn = $("#cartBtn");

  const totals = () => {
    let est = 0, unpriced = 0;
    cart.forEach(it => { const l = line(it); if (l.price) est += l.price * it.qty; else unpriced += it.qty; });
    return { est, unpriced };
  };
  function renderCart() {
    const n = cart.reduce((s, i) => s + i.qty, 0);
    cartCount.hidden = n === 0; cartCount.textContent = n;
    cartBtn.setAttribute("aria-label", n ? `Abrir carrinho, ${n} ${n === 1 ? "item" : "itens"}` : "Abrir carrinho");
    cartEmpty.hidden = n > 0; cartForm.hidden = n === 0; cartFoot.hidden = n === 0;
    cartList.innerHTML = cart.map(it => {
      const l = line(it), k = keyOf(it);
      return `<li class="cart-item" data-key="${k}">
        <div class="cart-item-info">
          <strong>${l.name}</strong>
          ${l.opts.length ? `<span>${l.opts.join(" · ")}</span>` : ""}
          <span class="cart-item-price">${l.price ? `${money(l.price * it.qty)} (Pix/Dinheiro)` : "Valor sob consulta"}</span>
        </div>
        <div class="qty" role="group" aria-label="Quantidade de ${l.name}">
          <button type="button" data-act="dec" aria-label="Diminuir">−</button><output>${it.qty}</output><button type="button" data-act="inc" aria-label="Aumentar">+</button>
        </div>
        <button type="button" class="link-btn" data-act="rm" aria-label="Remover ${l.name}">Remover</button>
      </li>`;
    }).join("");
    const t = totals();
    $("#cartTotal").textContent = t.est ? money(t.est) : "Sob consulta";
    $("#cartTotalNote").textContent = (t.unpriced ? `Mais ${t.unpriced} ${t.unpriced === 1 ? "item" : "itens"} sob consulta. ` : "") +
      "Valores de referência no Pix ou dinheiro. Parcelamento em até 18x ou avaliação de troca são confirmados pela equipe no WhatsApp.";
  }
  cartList.addEventListener("click", e => {
    const btn = e.target.closest("[data-act]"), li = e.target.closest(".cart-item");
    if (!btn || !li) return;
    const it = cart.find(i => keyOf(i) === li.dataset.key); if (!it) return;
    if (btn.dataset.act === "inc") it.qty = Math.min(MAX_QTY, it.qty + 1);
    if (btn.dataset.act === "dec") it.qty = Math.max(1, it.qty - 1);
    if (btn.dataset.act === "rm") cart = cart.filter(i => i !== it);
    saveCart();
  });
  $("#cartClear").addEventListener("click", () => { cart = []; saveCart(); });

  /* Formulário do pedido */
  const fStore = $("#cartStore"), fName = $("#cartName"), fPay = $("#cartPay"), fDel = $("#cartDelivery"), fNotes = $("#cartNotes");
  const fill = (sel, list) => { sel.innerHTML = list.map(o => `<option>${o}</option>`).join(""); };
  fill(fPay, STORE.paymentOptions); fill(fDel, STORE.deliveryOptions);
  fStore.innerHTML = STORE.stores.map((st, i) => `<option value="${i}">${st.name} · ${st.city}</option>`).join("");
  try {
    const saved = JSON.parse(LS.get(FORM_KEY) || "{}");
    const si = STORE.stores.findIndex(x => x.id === saved.store);
    if (si >= 0) fStore.value = String(si);
    if (typeof saved.name === "string") fName.value = saved.name.slice(0, 80);
    if (STORE.paymentOptions.includes(saved.pay)) fPay.value = saved.pay;
    if (STORE.deliveryOptions.includes(saved.del)) fDel.value = saved.del;
  } catch { /* ignora dados inválidos */ }
  const saveForm = () => LS.set(FORM_KEY, JSON.stringify({ name: fName.value, pay: fPay.value, del: fDel.value, store: STORE.stores[+fStore.value].id }));
  [fStore, fName, fPay, fDel].forEach(el => el.addEventListener("change", saveForm));
  fName.addEventListener("input", () => { $("#cartNameError").hidden = true; fName.removeAttribute("aria-invalid"); });

  const buildMessage = () => {
    const t = totals();
    const lines = ["Olá! Gostaria de fazer um pedido pelo site da iPhone Brasília Store:", "", "*Itens*"];
    cart.forEach((it, i) => {
      const l = line(it);
      lines.push(`${i + 1}. ${[l.name, ...l.opts].join(" - ")} - ${it.qty}x - ${l.price ? money(l.price * it.qty) + " (Pix/Dinheiro)" : "valor sob consulta"}`);
    });
    lines.push("");
    if (t.est) lines.push(`Estimativa (Pix/Dinheiro): ${money(t.est)}${t.unpriced ? ` + ${t.unpriced} ${t.unpriced === 1 ? "item" : "itens"} sob consulta` : ""}`);
    else lines.push("Todos os itens sob consulta.");
    lines.push("", "*Meus dados*", `Nome: ${fName.value.trim()}`, `Pagamento: ${fPay.value}`, `Recebimento: ${fDel.value}`);
    if (fNotes.value.trim()) lines.push(`Observações: ${fNotes.value.trim()}`);
    lines.push("", "Podem confirmar disponibilidade, valores finais e prazo?");
    return lines.join("\n");
  };
  $("#cartSend").addEventListener("click", () => {
    if (!fName.value.trim()) {
      $("#cartNameError").hidden = false; fName.setAttribute("aria-invalid", "true"); fName.focus(); return;
    }
    saveForm();
    const a = document.createElement("a");
    a.href = waLink(buildMessage(), STORE.stores[+fStore.value]); a.target = "_blank"; a.rel = "noopener";
    document.body.appendChild(a); a.click(); a.remove();
  });

  /* Gaveta do carrinho e aviso */
  const openCart = () => { renderCart(); if (!drawer.open) drawer.showModal(); };
  cartBtn.addEventListener("click", openCart);
  $("#drawerClose").addEventListener("click", () => drawer.close());
  drawer.addEventListener("click", e => { if (e.target === drawer) drawer.close(); });
  $("#cartBrowse").addEventListener("click", () => { drawer.close(); location.hash = "catalogo"; });

  const toast = $("#toast"); let toastTimer;
  const showToast = text => {
    $("#toastText").textContent = text; toast.hidden = false;
    clearTimeout(toastTimer); toastTimer = setTimeout(() => { toast.hidden = true; }, 5000);
  };
  $("#toastAction").addEventListener("click", () => { toast.hidden = true; openCart(); });

  /* Detalhes do aparelho, com escolhas e botão de carrinho */
  const modal = $("#modal"), body = $("#modalBody");
  const selectHTML = (id, label, opts) =>
    `<label class="field"><span>${label}</span><select id="${id}">${opts.map((o, i) => `<option value="${i}">${o}</option>`).join("")}</select></label>`;

  function openModal(p) {
    const vs = variantsOf(p), cartable = p.cartable !== false;
    const hasChoices = cartable && (p.variants || p.colors.length || p.storage.length);
    body.innerHTML = `
      ${mediaHTML(p)}
      <div class="modal-info">
        <div><span class="pcard-brand">${p.brandLabel}</span><h2 id="mName">${p.name}</h2></div>
        <p class="lead">${p.tagline}</p>
        ${hasChoices ? `<div class="choices">
          ${p.variants ? selectHTML("mVariant", "Modelo", vs.map(v => v.label)) : ""}
          ${p.colors.length ? selectHTML("mColor", "Cor", p.colors) : ""}
          ${p.storage.length ? selectHTML("mStorage", "Armazenamento", p.storage) : ""}
        </div>` : ""}
        ${p.specs.length ? `<dl class="specs">${p.specs.map(([k, v]) => `<div><dt>${k}</dt><dd>${v}</dd></div>`).join("")}</dl>` : ""}
        <div class="modal-price" id="mPrice"></div>
        ${cartable ? `<div class="buy">
          <div class="qty" role="group" aria-label="Quantidade"><button type="button" id="mDec" aria-label="Diminuir">−</button><output id="mQty">1</output><button type="button" id="mInc" aria-label="Aumentar">+</button></div>
          <button type="button" class="btn btn-primary" id="mAdd">Adicionar ao carrinho</button>
        </div>` : ""}
        <div class="consult" role="group" aria-label="Consultar no WhatsApp">
          <span class="consult-label">Consultar no WhatsApp</span>
          ${STORE.stores.map((st, i) => `<a class="btn ${cartable ? "btn-ghost" : "btn-primary"}" data-consult="${i}" target="_blank" rel="noopener" href="#">${st.name}</a>`).join("")}
        </div>
        ${p.brand === "apple" ? `<p class="modal-credit">Foto: <a href="${STORE.creditUrl}" target="_blank" rel="noopener">Apple</a></p>` : ""}
      </div>`;
    bindImages(body);

    let qty = 1;
    const pick = () => ({
      id: p.id,
      v: $("#mVariant", body) ? +$("#mVariant", body).value : 0,
      color: $("#mColor", body) ? p.colors[+$("#mColor", body).value] : "",
      storage: $("#mStorage", body) ? p.storage[+$("#mStorage", body).value] : "",
      qty
    });
    const refresh = () => {
      const c = pick(), v = vs[c.v];
      $("#mPrice", body).innerHTML = v.price ? `<small>Pix ou Dinheiro (até 18x no cartão c/ juros)</small>${money(v.price)}` : "Sob consulta";
      const opts = [c.color, c.storage].filter(Boolean).join(", ");
      const msg = `Olá! Tenho interesse no ${v.label}${opts ? ` (${opts})` : ""}. Ainda está disponível? Quais as condições?`;
      body.querySelectorAll("[data-consult]").forEach(a => { a.href = waLink(msg, STORE.stores[+a.dataset.consult]); });
    };
    body.querySelectorAll("select").forEach(s => s.addEventListener("change", refresh));
    if (cartable) {
      const out = $("#mQty", body);
      $("#mDec", body).addEventListener("click", () => { qty = Math.max(1, qty - 1); out.textContent = qty; });
      $("#mInc", body).addEventListener("click", () => { qty = Math.min(MAX_QTY, qty + 1); out.textContent = qty; });
      $("#mAdd", body).addEventListener("click", () => {
        const c = pick(); addToCart(c);
        modal.close();
        showToast(`${vs[c.v].label} adicionado ao carrinho.`);
      });
    }
    refresh();
    modal.showModal();
  }
  $("#modalClose").addEventListener("click", () => modal.close());
  modal.addEventListener("click", e => { if (e.target === modal) modal.close(); });

  render();
  renderCart();
})();
