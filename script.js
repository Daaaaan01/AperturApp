/*
====================================================
DATOS DE INGREDIENTES
====================================================

cooler = días de vida del producto abierto/cerrado
en cooler, según las DOS ÚLTIMAS columnas de la tabla.

use = días de vida del producto en uso.

Los valores "8 horas" se calculan desde la hora de apertura
para obtener la hora límite. La etiqueta conserva la fecha de
apertura e indica "(+1 día)" si las horas cruzan medianoche.

OJO:
La tabla indica tiempos de vida. La fecha exacta
también debe respetar las notas y procedimientos
de tu tienda.
*/

const INGREDIENTS = [
  // PRODUCTOS EN DESCONGELACIÓN
  { id: "alitas", name: "Alitas", category: "Descongelación", cooler: 3, use: 2 },
  { id: "boneless", name: "Boneless", category: "Descongelación", cooler: 3, use: 2 },
  { id: "carne-molida", name: "Carne molida", category: "Descongelación", cooler: 7, use: 2 },
  { id: "chorizo", name: "Chorizo", category: "Descongelación", cooler: 4, use: 2 },
  { id: "masa-croissant", name: "Croissant", category: "Descongelación", cooler: 6, useHours: 8 },
  { id: "masa-delgada", name: "Crunchy", category: "Descongelación", cooler: 15, useHours: 8 },
  { id: "palitos-queso", name: "Palitos de queso", category: "Descongelación", cooler: 10, use: 3 },
  { id: "papotas", name: "Papotas", category: "Descongelación", cooler: 2, use: 2 },
  { id: "parbake", name: "Parbake", category: "Descongelación", cooler: 10, use: 2 },
  { id: "pepperoni", name: "Pepperoni", category: "Descongelación", cooler: 7, use: 2, bagKg: 8 },
  { id: "pollo", name: "Pollo", category: "Descongelación", cooler: 7, use: 2 },
  { id: "queso-mozzarella", name: "Queso Mozzarella", category: "Descongelación", cooler: 7, use: 2 },
  { id: "queso-provolone", name: "Queso Provolone", category: "Descongelación", cooler: 7, use: 2 },
  { id: "tocino", name: "Tocino", category: "Descongelación", cooler: 4, use: 1 },

  // PRODUCTOS EN REFRIGERACIÓN
  { id: "cebolla", name: "Cebolla", category: "Refrigeración", cooler: 2, use: 1 },
  { id: "champiñon", name: "Champiñón", category: "Refrigeración", cooler: 5, use: 1 },
  { id: "jamon", name: "Jamón", category: "Refrigeración", cooler: 7, use: 2 },
  { id: "parmesano-polvo", name: "Parmesano en polvo", category: "Refrigeración", cooler: 12, use: 1 },
  { id: "pimiento", name: "Pimiento", category: "Refrigeración", cooler: 2, use: 1 },
  { id: "queso-crema", name: "Queso Crema", category: "Refrigeración", cooler: 8, use: 1 },
  { id: "queso-cheddar", name: "Queso Cheddar", category: "Refrigeración", cooler: 16, use: 8 },
  { id: "queso-parmesano", name: "Queso Parmesano", category: "Refrigeración", cooler: 18, use: 11 },
  { id: "salami", name: "Salami", category: "Refrigeración", cooler: 10, use: 5 },
  { id: "salsas-cup", name: "Salsas en cup (Chimichurri/Ranch)", category: "Refrigeración", cooler: null, use: null, special: "CP" },

  // PRODUCTOS EMPACADOS EN LÍQUIDO
  { id: "aceituna", name: "Aceituna", category: "Empacados en líquido", cooler: 14, use: 2, specialCooler: "14 (S)" },
  { id: "champiñon-lata", name: "Champiñón en lata", category: "Empacados en líquido", cooler: 2, use: 1, specialCooler: "2" },
  { id: "jalapeno", name: "Jalapeño", category: "Empacados en líquido", cooler: 20, use: 2, specialCooler: "20 (S)", specialUse: "?" },
  { id: "pina", name: "Piña", category: "Empacados en líquido", cooler: 7, use: 2, specialCooler: "7 (S)", specialUse: "?" },

  // PRODUCTOS EN SECO
  { id: "aceite-sabor-ajo", name: "A. Ajo", category: "Secos", cooler: 90, use: 4 },
  { id: "albahaca", name: "Albahaca", category: "Secos", cooler: 45, use: 15 },
  { id: "cajeta", name: "Cajeta", category: "Secos", cooler: 10, use: 10 },
  { id: "canela", name: "Canela", category: "Secos", cooler: 30, use: 1 },
  { id: "cobertura-blanca", name: "Cobertura Blanca", category: "Secos", cooler: 30, use: 6 },
  { id: "chile-quebrado", name: "Chile quebrado", category: "Secos", cooler: 90, use: 15 },
  { id: "chocolate", name: "Chocolate", category: "Secos", cooler: 60, use: 9 },
  { id: "espolvoreado", name: "Espolvoreado", category: "Secos", cooler: 15, use: 4 },
  { id: "fecula-maiz", name: "Fécula ", category: "Secos", cooler: 30, use: 2 },
  { id: "hierbas-finas", name: "H. F.", category: "Secos", cooler: 180, use: 15 },
  { id: "mango-habanero", name: "M. H.", category: "Secos", cooler: 21, use: 6 },
  { id: "mantequilla", name: "Mantequilla", category: "Secos", cooler: 60, use: 2 },
  { id: "salsa-bbq", name: "BBQ", category: "Secos", cooler: 50, use: 14 },
  { id: "catsup-picante", name: "Salsa catsup y picante en bote", category: "Secos", cooler: 21, use: 21 },
  { id: "salsa-cayenne", name: " Cayenne", category: "Secos", cooler: 90, use: 4 },
  { id: "salsa-pizza", name: "SP", category: "Secos", cooler: null, useHours: 8 },
  { id: "salsas-cup-seco", name: "Salsas en cup", category: "Secos", cooler: null, use: null, special: "CP" },
  { id: "salsas-aderezos-sobre", name: "Salsas y aderezos en sobre", category: "Secos", cooler: null, use: null, special: "CP" },
  { id: "spicy-lemon", name: "Spicy", category: "Secos", cooler: 30, use: 4 }
];


const BAG_SIZES = {
  "pepperoni": 8
  
};
/* Letra identificadora que va en las etiquetas (los demás llevan nombre completo) */
const LABEL_CODES = {
  "pepperoni": "p", "chorizo": "k", "carne-molida": "b",
  "queso-mozzarella": "c", "queso-provolone": "r", "mantequilla": "mq",
  "pollo": "u", "cebolla": "o", "aceituna": "v", "jalapeno": "j",
  "jamon": "h", "tocino": "t", "parmesano-polvo": "x polvo",
  "pimiento": "g", "pina": "n", "queso-parmesano": "x",
  "queso-cheddar": "d", "queso-crema": "z", "salami": "L",
  "palitos-queso": "p queso", "champiñon": "m", "hierbas-finas": "HERV"
};

/* Ajustes del carrito */
const MIN_FLOOR = 1;           // lo mínimo al que se puede bajar manualmente
const WHITE_LABEL_OVER_DAYS = 7; // si dura más de 7 días en uso => etiqueta blanca

/*
====================================================
ELEMENTOS
====================================================
*/

const openingDateInput = document.getElementById("openingDate");
const searchInput = document.getElementById("searchInput");
const ingredientList = document.getElementById("ingredientList");
const emptyState = document.getElementById("emptyState");

const resultCard = document.getElementById("resultCard");
const selectedName = document.getElementById("selectedName");
const statusBadge = document.getElementById("statusBadge");
const coolerDate = document.getElementById("coolerDate");
const useDate = document.getElementById("useDate");
const coolerDays = document.getElementById("coolerDays");
const useDays = document.getElementById("useDays");
const coolerLife = document.getElementById("coolerLife");
const useLife = document.getElementById("useLife");
const clearBtn = document.getElementById("clearBtn");
const todayBtn = document.getElementById("todayBtn");

const portionIngredient = document.getElementById("portionIngredient");
const requestedKgInput = document.getElementById("requestedKg");
const veggieGramsInput = document.getElementById("veggieGrams");
const calculatePortionBtn = document.getElementById("calculatePortionBtn");
const portionResult = document.getElementById("portionResult");

const portionName = document.getElementById("portionName");
const bagsToOpen = document.getElementById("bagsToOpen");
const requestedKgResult = document.getElementById("requestedKgResult");
const openedKgResult = document.getElementById("openedKgResult");
const useVeggiesResult = document.getElementById("useVeggiesResult");
const coolerKgResult = document.getElementById("coolerKgResult");
const coolerVeggiesResult = document.getElementById("coolerVeggiesResult");
const lastBagResult = document.getElementById("lastBagResult");
const portionNote = document.getElementById("portionNote");
const bagList = document.getElementById("bagList");


const MINIMOS = [
  { name: "Crunchy", id: "masa-delgada", min: 1 },
  { name: "Croissant", id: "masa-croissant", min: 1 },
  { name: "Salsa", id: "salsa-pizza", min: 9 },
  { name: "Palitos de queso", id: "palitos-queso", min: 3 },
  { name: "Provolone", id: "queso-provolone", min: 4 },
  { name: "Mozzarella", id: "queso-mozzarella", min: 6 },
  { name: "Pepperoni", id: "pepperoni", min: 9 },
  { name: "Jamón", id: "jamon", min: 7 },
  { name: "Salami", id: "salami", min: 2 },
  { name: "Piña", id: "pina", min: 7 },
  { name: "Champiñones", id: "champiñon", min: 3 },
  { name: "Jalapeño", id: "jalapeno", min: 3 },
  { name: "Pimiento", id: "pimiento", min: 2 },
  { name: "Cebolla", id: "cebolla", min: 4 },
  { name: "Aceituna", id: "aceituna", min: 1 },
  { name: "Carne molida", id: "carne-molida", min: 4 },
  { name: "Tocino", id: "tocino", min: 4 },
  { name: "Chorizo", id: "chorizo", min: 3 },
  { name: "Pollo", id: "pollo", min: 4 },
  { name: "Cheddar", id: "queso-cheddar", min: 6 },
  { name: "Queso Crema", id: "queso-crema", min: 3 },
  { name: "Chocolate", id: "chocolate", min: 1 },
  { name: "Parmesano", id: "parmesano-polvo", min: 2 },
  { name: "Cajeta", id: "cajeta", min: 2 },
  { name: "Cobertura", id: "cobertura-blanca", min: 2 },
  { name: "Mantequilla", id: "mantequilla", min: 4 },
  { name: "Aceite ajo", id: "aceite-sabor-ajo", min: 1 },
  { name: "BBQ", id: "salsa-bbq", min: 1 },
  { name: "Cayenne", id: "salsa-cayenne", min: 1 },
  { name: "Mango Habanero", id: "mango-habanero", min: 1 },
  { name: "Canela", id: "canela", min: 2 },
  { name: "Spicy", id: "spicy-lemon", min: 2 },
  { name: "Espolvoreado para pizza", id: "espolvoreado", min: 2 }
];


const cartOpeningDateInput = document.getElementById("cartOpeningDate");
const cartSearchInput = document.getElementById("cartSearch");
const cartOneList = document.getElementById("cartOneList");
const cartTwoList = document.getElementById("cartTwoList");
const cartCountSummary = document.getElementById("cartCountSummary");
const resetCartBtn = document.getElementById("resetCartBtn");
const labelTotal = document.getElementById("labelTotal");
const cartSelectedTotal = document.getElementById("cartSelectedTotal");
const labelSummary = document.getElementById("labelSummary");
const manualLabelSummary = document.getElementById("manualLabelSummary");
const copyLabelsBtn = document.getElementById("copyLabelsBtn");
const cartOpeningTimeInput = document.getElementById("cartOpeningTime");
const openingTimeInput = document.getElementById("openingTime");
const fechadoLabels = document.getElementById("fechadoLabels");
const coolerLabelTotal = document.getElementById("coolerLabelTotal");

const CART_STORAGE_KEY = "dominos-apertura-carrito-v2";
let cartState = { date: null, items: {} };

const DAY_SHORT = ["Dom", "Lun", "Mar", "Mie", "Jue", "Vie", "Sab"];
const DAY_FULL = ["DOMINGO", "LUNES", "MARTES", "MIERCOLES", "JUEVES", "VIERNES", "SABADO"];
const DAY_CLASS = ["dom", "lun", "mar", "mie", "jue", "vie", "sab"];

/* ---------- utilidades de etiqueta ---------- */
function el(tag, cls, text) {
  const node = document.createElement(tag);
  if (cls) node.className = cls;
  if (text !== undefined) node.textContent = text;
  return node;
}
function dayIndex(ds) { return parseLocalDate(ds).getDay(); }
function labelDate(ds) { const [y, m, d] = ds.split("-"); return `${d}-${m}-${y.slice(2)}`; }
function labelTime(t) {
  if (!t) return "";
  let [h, m] = t.split(":").map(Number);
  const ap = h >= 12 ? "PM" : "AM";
  h = h % 12 || 12;
  return `${h}:${String(m).padStart(2, "0")} ${ap}`;
}
function getNowTime() {
  const n = new Date();
  return `${String(n.getHours()).padStart(2, "0")}:${String(n.getMinutes()).padStart(2, "0")}`;
}
function labelCode(ing) {
  const code = LABEL_CODES[ing.id];
  return code ? code.toUpperCase() : ing.name;
}

/*
  Reglas:
  - Cooler/secos  -> etiqueta BLANCA con "A".
  - Uso hasta 7 días -> etiqueta del DÍA (color del día en que vence).
  - Uso de más de 7 días -> etiqueta BLANCA con "U".
*/
function buildLabel(ing, type, openDate, openTime) {
  const code = labelCode(ing);
  if (type === "cooler") {
    if (ing.cooler == null || ing.coolerHours) return null;
    return { kind: "white", mark: "A", code, open: openDate, time: openTime, expiry: addDays(openDate, ing.cooler) };
  }
  if (ing.special && ing.useHours) return null;
  if (ing.useHours) {
    const end = new Date(`${openDate}T${openTime || "00:00"}`);
    end.setHours(end.getHours() + ing.useHours);
    const hh = `${String(end.getHours()).padStart(2, "0")}:${String(end.getMinutes()).padStart(2, "0")}`;
    const nextDay = getLocalDateString(end) !== openDate;
    return {
      kind: "day",
      code,
      time: openTime,
      expiry: openDate,
      until: `${labelTime(hh)}${nextDay ? " (+1 día)" : ""}`
    };
  }
  if (ing.use == null) return null;
  const expiry = addDays(openDate, ing.use);
  if (ing.use > WHITE_LABEL_OVER_DAYS) {
    return { kind: "white", mark: "U", code, open: openDate, time: openTime, expiry };
  }
  return { kind: "day", code, time: openTime, expiry };
}

function renderLabel(spec) {
  if (spec.kind === "day") {
    const di = dayIndex(spec.expiry);
    const root = el("div", `wlabel day-${DAY_CLASS[di]}`);
    root.append(el("div", "wl-head", DAY_FULL[di]));
    const body = el("div", "wl-body");
    const code = el("div", "wl-code", spec.code);
    const n = spec.code.length;
    code.style.fontSize = n <= 4 ? "34px" : n <= 8 ? "24px" : n <= 14 ? "16px" : "13px";
    if (spec.until) {
      const row = (letter, time) => {
        const r = el("div", "wl-hand wl-timerow");
        r.append(el("span", "circ", letter), document.createTextNode(` ${time}`));
        return r;
      };
      body.append(code, row("A", labelTime(spec.time)), row("C", spec.until), el("div", "wl-hand", labelDate(spec.expiry)));
    } else {
      body.append(code, el("div", "wl-hand", labelTime(spec.time)), el("div", "wl-hand", labelDate(spec.expiry)));
    }
    root.append(body);
    return root;
  }
  const root = el("div", "plabel");
  const days = el("div", "pl-days");
  [1, 2, 3, 4, 5, 6, 0].forEach(i => {
    days.append(el("span", i === dayIndex(spec.open) ? "on" : "", DAY_SHORT[i]));
  });
  const prod = el("div", "pl-row");
  const pc = el("span", "pl-hand pl-code", spec.code);
  pc.style.fontSize = spec.code.length <= 5 ? "20px" : spec.code.length <= 10 ? "16px" : "13px";
  prod.append(el("span", "pl-lab", "Producto:"), pc);
  const expiryLine = el("div", "pl-line pl-hand", labelDate(spec.expiry));
  const openRow = el("div", "pl-row");
  openRow.append(el("span", "pl-lab", "Fecha:"), el("span", "pl-hand", `${labelDate(spec.open)} ${spec.mark}`));
  root.append(days, prod, expiryLine, openRow, el("div", "pl-hand pl-time", labelTime(spec.time)));
  return root;
}

/* ---------- estado del carrito ---------- */
function defaultQty(item) { return item.min; }

function freshCart(ds) {
  const items = {};
  MINIMOS.forEach(i => items[i.name] = { qty: defaultQty(i), cooler: false, coolerQty: 1 });
  return { date: ds, items };
}
function loadCart(ds) {
  const cart = freshCart(ds);
  try {
    const saved = JSON.parse(localStorage.getItem(CART_STORAGE_KEY) || "null");
    if (saved && saved.date === ds && saved.items) {
      MINIMOS.forEach(i => {
        const v = saved.items[i.name];
        if (!v) return;
        cart.items[i.name] = {
          qty: Math.max(MIN_FLOOR, Number(v.qty) || defaultQty(i)),
          cooler: !!v.cooler,
          coolerQty: Math.max(1, Number(v.coolerQty) || 1)
        };
      });
    }
  } catch { /* sin almacenamiento */ }
  return cart;
}
function saveCart() {
  try { localStorage.setItem(CART_STORAGE_KEY, JSON.stringify(cartState)); } catch { /* ok */ }
}
function refreshCart() {
  if (cartOpeningDateInput.value && cartState.date !== cartOpeningDateInput.value) {
    cartState = loadCart(cartOpeningDateInput.value);
  }
  renderCart();
  renderLabelSummary();
}
function resetCartToMinimums() {
  cartState = freshCart(cartOpeningDateInput.value);
  saveCart();
  renderCart();
  renderLabelSummary();
}
function cartChanged() { saveCart(); renderCart(); renderLabelSummary(); }

function stepper(value, floor, onChange, label) {
  const box = el("div", "qty-control");
  const minus = el("button", "qty-btn", "−");
  const plus = el("button", "qty-btn", "+");
  minus.type = plus.type = "button";
  minus.setAttribute("aria-label", `Quitar ${label}`);
  plus.setAttribute("aria-label", `Agregar ${label}`);
  minus.addEventListener("click", () => onChange(Math.max(floor, value - 1)));
  plus.addEventListener("click", () => onChange(value + 1));
  box.append(minus, el("span", "qty-value", String(value)), plus);
  return box;
}

function createCartItem(item) {
  const st = cartState.items[item.name];
  const ing = INGREDIENTS.find(e => e.id === item.id);
  const row = el("div", "cart-item");
  row.dataset.name = item.name.toLowerCase();

  const details = el("div");
  details.append(
    el("span", "cart-item-name", item.name),
    el("span", "cart-item-meta", ing
      ? `Etiqueta ${labelCode(ing)} · Uso: ${lifeLabel(ing, "use")} · Cooler: ${lifeLabel(ing, "cooler")}`
      : "Tiempo de conservación por confirmar")
  );
  row.append(details, stepper(st.qty, MIN_FLOOR, v => { st.qty = v; cartChanged(); }, `etiqueta de inicio de ${item.name}`));

  const coolerOk = ing && ing.cooler != null && !ing.coolerHours;
  const coolerRow = el("div", "cart-cooler");
  const toggle = el("label", "cooler-toggle");
  const box = document.createElement("input");
  box.type = "checkbox";
  box.checked = st.cooler && coolerOk;
  box.disabled = !coolerOk;
  box.addEventListener("change", () => { st.cooler = box.checked; cartChanged(); });
  toggle.append(box, document.createTextNode(coolerOk ? "¿Agregar a cooler/secos?" : "Cooler/secos: sin fecha (CP)"));
  coolerRow.append(toggle);
  if (box.checked) {
    coolerRow.append(stepper(st.coolerQty, 1, v => { st.coolerQty = v; cartChanged(); }, `etiqueta de cooler de ${item.name}`));
  }
  row.append(coolerRow);
  return row;
}

function renderCart() {
  cartOneList.innerHTML = "";
  cartTwoList.innerHTML = "";
  MINIMOS.forEach(item => cartOneList.appendChild(createCartItem(item)));

  const total = MINIMOS.reduce((s, i) => s + cartState.items[i.name].qty, 0);
  cartCountSummary.textContent = `${total} etiquetas de inicio · ${MINIMOS.length} ingredientes`;

  const filter = (cartSearchInput.value || "").trim().toLowerCase();
  document.querySelectorAll(".cart-item").forEach(row => {
    row.classList.toggle("filtered-out", !row.dataset.name.includes(filter));
  });
}

/* ---------- resumen ---------- */
function collectLabels() {
  const open = cartOpeningDateInput.value, time = cartOpeningTimeInput.value;
  const out = { use: [], cooler: [], manual: [], ingredients: 0 };
  MINIMOS.forEach(item => {
    const st = cartState.items[item.name];
    if (!st || st.qty <= 0) return;
    out.ingredients++;
    const ing = INGREDIENTS.find(e => e.id === item.id);
    if (!ing) { out.manual.push(`${item.name} × ${st.qty}: sin tiempo en la tabla; confirmar antes de fechar.`); return; }

    const u = buildLabel(ing, "use", open, time);
    if (u) out.use.push({ name: item.name, spec: u, qty: st.qty });
    else out.manual.push(`${item.name} × ${st.qty}: uso ${lifeLabel(ing, "use")}; revisar procedimiento, no se asignó fecha.`);

    if (st.cooler) {
      const c = buildLabel(ing, "cooler", open, time);
      if (c) out.cooler.push({ name: item.name, spec: c, qty: st.coolerQty });
      else out.manual.push(`${item.name} × ${st.coolerQty} (cooler/secos): ${lifeLabel(ing, "cooler")}; revisar procedimiento.`);
    }
  });
  return out;
}

function groupByExpiry(list) {
  const map = {};
  list.forEach(entry => (map[entry.spec.expiry] = map[entry.spec.expiry] || []).push(entry));
  return map;
}
const sumQty = list => list.reduce((s, e) => s + e.qty, 0);

function renderSection(title, list) {
  if (!list.length) return;
  labelSummary.append(el("div", "label-section-title", `${title} · ${sumQty(list)} etiquetas`));
  const groups = groupByExpiry(list);
  Object.keys(groups).sort().forEach(date => {
    const card = el("div", "label-day-group");
    const head = el("div", "label-day-heading");
    head.append(el("span", "", `Vence ${formatDate(date)}`), el("span", "label-day-count", `${sumQty(groups[date])} etiquetas`));
    const grid = el("div", "label-grid");
    groups[date].forEach(entry => {
      const chip = el("div", "label-chip");
      chip.append(renderLabel(entry.spec), el("strong", "label-qty", `× ${entry.qty}`), el("span", "label-caption", entry.name));
      grid.append(chip);
    });
    card.append(head, grid);
    labelSummary.append(card);
  });
}

function renderLabelSummary() {
  labelSummary.innerHTML = "";
  if (!cartOpeningDateInput.value) {
    labelSummary.innerHTML = "<p>Selecciona el día de apertura para calcular las etiquetas.</p>";
    return;
  }
  const data = collectLabels();
  labelTotal.textContent = sumQty(data.use);
  coolerLabelTotal.textContent = sumQty(data.cooler);
  cartSelectedTotal.textContent = data.ingredients;

  renderSection("INICIO (USO)", data.use);
  renderSection("COOLER / SECOS", data.cooler);

  manualLabelSummary.innerHTML = "";
  if (data.manual.length) {
    const list = el("ul");
    data.manual.forEach(t => list.append(el("li", "", t)));
    manualLabelSummary.append(el("h3", "", "Revisión manual"), list);
    manualLabelSummary.classList.remove("hidden");
  } else {
    manualLabelSummary.classList.add("hidden");
  }
}

function buildLabelCopyText() {
  const data = collectLabels();
  const lines = [`Apertura: ${formatDate(cartOpeningDateInput.value)} ${labelTime(cartOpeningTimeInput.value)}`, ""];
  [["INICIO (USO)", data.use], ["COOLER / SECOS", data.cooler]].forEach(([title, list]) => {
    if (!list.length) return;
    lines.push(`== ${title} ==`);
    const groups = groupByExpiry(list);
    Object.keys(groups).sort().forEach(date => {
      lines.push(`Vence ${labelDate(date)} (${DAY_FULL[dayIndex(date)]})`);
      groups[date].forEach(e => lines.push(`  ${e.spec.code} · ${e.name} x${e.qty}`));
    });
    lines.push("");
  });
  if (data.manual.length) { lines.push("REVISIÓN MANUAL", ...data.manual.map(l => `  ${l}`)); }
  return lines.join("\n");
}

/*
====================================================
FECHAS
====================================================
*/

function getLocalDateString(date = new Date()) {
  const year = date.getFullYear();
  const month = String(date.getMonth() + 1).padStart(2, "0");
  const day = String(date.getDate()).padStart(2, "0");
  return `${year}-${month}-${day}`;
}

function parseLocalDate(dateString) {
  const [year, month, day] = dateString.split("-").map(Number);
  return new Date(year, month - 1, day);
}

function addDays(dateString, days) {
  const date = parseLocalDate(dateString);
  date.setDate(date.getDate() + days);
  return getLocalDateString(date);
}

function addHours(dateString, hours) {
  const date = parseLocalDate(dateString);
  date.setHours(date.getHours() + hours);
  return date;
}

function formatDate(dateString) {
  const date = parseLocalDate(dateString);
  return new Intl.DateTimeFormat("es-MX", {
    weekday: "short",
    day: "numeric",
    month: "short",
    year: "numeric"
  }).format(date);
}

function formatDateShort(dateString) {
  const date = parseLocalDate(dateString);
  return new Intl.DateTimeFormat("es-MX", {
    day: "2-digit",
    month: "2-digit",
    year: "numeric"
  }).format(date);
}

function lifeLabel(ingredient, type) {
  const value = type === "cooler" ? ingredient.cooler : ingredient.use;
  const hours = type === "cooler" ? ingredient.coolerHours : ingredient.useHours;

  if (value === null || value === undefined) {
    if (type === "cooler" && ingredient.specialCooler) return ingredient.specialCooler;
    if (type === "use" && ingredient.specialUse) return ingredient.specialUse;
    if (ingredient.special) return ingredient.special;
    return "CP";
  }

  if (hours) return `${hours} horas`;
  return `${value} ${value === 1 ? "día" : "días"}`;
}

let selectedIngredientId = null;

function renderIngredients(filter = "") {
  const normalizedFilter = filter.trim().toLowerCase();

  const filtered = INGREDIENTS.filter(ingredient =>
    ingredient.name.toLowerCase().includes(normalizedFilter) ||
    ingredient.category.toLowerCase().includes(normalizedFilter)
  );

  ingredientList.innerHTML = "";

  if (filtered.length === 0) {
    emptyState.classList.remove("hidden");
    return;
  }

  emptyState.classList.add("hidden");

  filtered.forEach(ingredient => {
    const button = document.createElement("button");
    button.className = "ingredient";
    button.type = "button";

    if (ingredient.id === selectedIngredientId) {
      button.classList.add("selected");
    }

    button.innerHTML = `
      <div>
        <span class="ingredient-name">${ingredient.name}</span>
        <span class="ingredient-meta">
          ${ingredient.category} · Cooler ${lifeLabel(ingredient, "cooler")} · Uso ${lifeLabel(ingredient, "use")}
        </span>
      </div>
      <span class="arrow">›</span>
    `;

    button.addEventListener("click", () => selectIngredient(ingredient.id));
    ingredientList.appendChild(button);
  });
}

function selectIngredient(id) {
  selectedIngredientId = id;

  if (!openingDateInput.value) {
    openingDateInput.value = getLocalDateString();
  }

  updateResult();
  renderIngredients(searchInput.value);

  resultCard.scrollIntoView({
    behavior: "smooth",
    block: "nearest"
  });
}

function updateResult() {
  if (!selectedIngredientId || !openingDateInput.value) {
    resultCard.classList.add("hidden");
    return;
  }
  const ing = INGREDIENTS.find(item => item.id === selectedIngredientId);
  if (!ing) return;

  selectedName.textContent = ing.name;
  fechadoLabels.innerHTML = "";

  [["use", "Inicio · uso"], ["cooler", "Cooler / secos"]].forEach(([type, title]) => {
    const block = el("div", "fechado-block");
    block.append(el("span", "result-label", title));
    const spec = buildLabel(ing, type, openingDateInput.value, openingTimeInput.value);
    block.append(spec
      ? renderLabel(spec)
      : el("div", "label-manual", `${lifeLabel(ing, type)} · revisar procedimiento, sin fecha automática`));
    fechadoLabels.append(block);
  });

  coolerLife.textContent = lifeLabel(ing, "cooler");
  useLife.textContent = lifeLabel(ing, "use");
  statusBadge.textContent = "LISTO";
  resultCard.classList.remove("hidden");
}



function populatePortionIngredients() {
  portionIngredient.innerHTML = "";

  INGREDIENTS.forEach(ingredient => {
    const option = document.createElement("option");
    option.value = ingredient.id;
    option.textContent = ingredient.name;

    if (ingredient.id === "pepperoni") {
      option.selected = true;
    }

    portionIngredient.appendChild(option);
  });
}

function renderBagList() {
  bagList.innerHTML = "";

  INGREDIENTS.forEach(ingredient => {
    const row = document.createElement("div");
    row.className = "bag-item";

    const bag = BAG_SIZES[ingredient.id];

    row.innerHTML = `
      <strong>${ingredient.name}</strong>
      <span>${bag ? `${bag} kg / bolsa` : "Por definir"}</span>
    `;

    bagList.appendChild(row);
  });
}

function calculatePortion() {
  const ingredient = INGREDIENTS.find(
    item => item.id === portionIngredient.value
  );

  const requestedKg = Number(requestedKgInput.value);
  const veggieGrams = Number(veggieGramsInput.value);

  if (!ingredient || !requestedKg || requestedKg <= 0) {
    alert("Escribe una cantidad válida de kg.");
    return;
  }

  if (!veggieGrams || veggieGrams <= 0) {
    alert("Escribe un gramaje válido por veggie.");
    return;
  }

  const bagKg = BAG_SIZES[ingredient.id];

  if (!bagKg) {
    portionResult.classList.remove("hidden");
    portionName.textContent = ingredient.name;
    bagsToOpen.textContent = "—";
    requestedKgResult.textContent = `${requestedKg} kg`;
    openedKgResult.textContent = "Por definir";
    useVeggiesResult.textContent = Math.ceil((requestedKg * 1000) / veggieGrams);
    coolerKgResult.textContent = "Por definir";
    coolerVeggiesResult.textContent = "Por definir";
    lastBagResult.textContent = "Falta gramaje de bolsa";

    portionNote.textContent =
      `Todavía no tengo registrado cuántos kg trae una bolsa de ${ingredient.name}. ` +
      `Cuando pongamos ese dato, la app calculará automáticamente bolsas, sobrante y veggies a cooler.`;

    return;
  }

  /*
    Ejemplo:
    Pedido = 10 kg
    Bolsa = 8 kg

    Bolsas = ceil(10 / 8) = 2
    Total abierto = 16 kg
    Sobrante = 16 - 10 = 6 kg

    Veggies de 500 g:
    Uso = 10 / 0.5 = 20
    Cooler = 6 / 0.5 = 12
  */

  const bags = Math.ceil(requestedKg / bagKg);
  const openedKg = bags * bagKg;
  const coolerKg = openedKg - requestedKg;

  const useVeggies = Math.ceil((requestedKg * 1000) / veggieGrams);
  const coolerVeggies = Math.floor((coolerKg * 1000) / veggieGrams);

  const lastBagUsedKg = Math.min(
    bagKg,
    Math.max(0, requestedKg - ((bags - 1) * bagKg))
  );

  const lastBagRemainingKg = bagKg - lastBagUsedKg;

  portionName.textContent = ingredient.name;
  bagsToOpen.textContent = bags;
  requestedKgResult.textContent = `${formatKg(requestedKg)} kg`;
  openedKgResult.textContent = `${formatKg(openedKg)} kg`;
  useVeggiesResult.textContent = `${useVeggies}`;
  coolerKgResult.textContent = `${formatKg(coolerKg)} kg`;
  coolerVeggiesResult.textContent = `${coolerVeggies}`;
  lastBagResult.textContent = `${formatKg(lastBagRemainingKg)} kg`;

  portionNote.innerHTML =
    `<strong>${bags} bolsa${bags === 1 ? "" : "s"}</strong> de ${bagKg} kg = ` +
    `<strong>${formatKg(openedKg)} kg</strong> abiertos. ` +
    `De ahí: <strong>${useVeggies} veggies</strong> (${formatKg(requestedKg)} kg) ` +
    `van a uso y <strong>${coolerVeggies} veggies</strong> ` +
    `(${formatKg(coolerKg)} kg) quedan para cooler.`;

  portionResult.classList.remove("hidden");
}

function formatKg(value) {
  return Number.isInteger(value)
    ? String(value)
    : value.toFixed(2).replace(/0+$/, "").replace(/\.$/, "");
}

/*
====================================================
TABS
====================================================
*/

document.querySelectorAll(".tab").forEach(tab => {
  tab.addEventListener("click", () => {
    document.querySelectorAll(".tab").forEach(item =>
      item.classList.remove("active")
    );

    tab.classList.add("active");

    const activeTab = tab.dataset.tab;
    document.getElementById("fechadosTab").classList.toggle("hidden", activeTab !== "fechados");
    document.getElementById("porcionTab").classList.toggle("hidden", activeTab !== "porcion");
    document.getElementById("carritoTab").classList.toggle("hidden", activeTab !== "carrito");
  });
});

/*
====================================================
EVENTOS
====================================================
*/

function setDate(value) {
  openingDateInput.value = value;
  cartOpeningDateInput.value = value;
  updateResult();
  refreshCart();
}
function setTime(value) {
  openingTimeInput.value = value;
  cartOpeningTimeInput.value = value;
  updateResult();
  renderLabelSummary();
}
function offsetDate(offset) {
  const date = new Date();
  date.setDate(date.getDate() + offset);
  return getLocalDateString(date);
}

openingDateInput.addEventListener("change", () => setDate(openingDateInput.value));
cartOpeningDateInput.addEventListener("change", () => setDate(cartOpeningDateInput.value));
openingTimeInput.addEventListener("change", () => setTime(openingTimeInput.value));
cartOpeningTimeInput.addEventListener("change", () => setTime(cartOpeningTimeInput.value));
searchInput.addEventListener("input", () => renderIngredients(searchInput.value));
todayBtn.addEventListener("click", () => setDate(getLocalDateString()));

document.querySelectorAll("[data-offset]").forEach(b =>
  b.addEventListener("click", () => setDate(offsetDate(Number(b.dataset.offset)))));
document.querySelectorAll("[data-cart-offset]").forEach(b =>
  b.addEventListener("click", () => setDate(offsetDate(Number(b.dataset.cartOffset)))));

clearBtn.addEventListener("click", () => {
  selectedIngredientId = null;
  resultCard.classList.add("hidden");
  renderIngredients(searchInput.value);
});

calculatePortionBtn.addEventListener("click", calculatePortion);
resetCartBtn.addEventListener("click", resetCartToMinimums);
cartSearchInput.addEventListener("input", renderCart);

copyLabelsBtn.addEventListener("click", async () => {
  const text = buildLabelCopyText();
  try {
    await navigator.clipboard.writeText(text);
    copyLabelsBtn.textContent = "Resumen copiado";
    setTimeout(() => copyLabelsBtn.textContent = "Copiar resumen de etiquetas", 1800);
  } catch {
    window.prompt("Copia el resumen de etiquetas:", text);
  }
});


openingDateInput.value = getLocalDateString();
cartOpeningDateInput.value = openingDateInput.value;
openingTimeInput.value = getNowTime();
cartOpeningTimeInput.value = openingTimeInput.value;
populatePortionIngredients();
renderBagList();
renderIngredients();
refreshCart();
