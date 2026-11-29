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
  { id: "ranch", name: "Ranch", category: "Refrigeración", cooler: null, use: null, special: "CP" },
  { id: "cheesepeno", name: "Cheesepeño", category: "Refrigeración", cooler: null, use: null, special: "CP" },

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




const MINIMOS = [
  { name: "Crunchy", id: "masa-delgada", min: 1 },
  { name: "Croissant", id: "masa-croissant", min: 1 },
  { name: "Salsa", id: "salsa-pizza", min: 9 },
  { name: "Palitos de queso", id: "palitos-queso", min: 3 },
  { name: "Papotas", id: "papotas", min: 1 },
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
  { name: "Boneless", id: "boneless", min: 1 },
  { name: "Alitas", id: "alitas", min: 1 },
  { name: "Pollo", id: "pollo", min: 4 },
  { name: "Cheddar", id: "queso-cheddar", min: 6 },
  { name: "Queso Crema", id: "queso-crema", min: 3 },
  { name: "Ranch", id: "ranch", min: 1 },
  { name: "Cheesepeño", id: "cheesepeno", min: 1 },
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

/*
  Mínimos: "min" = Lun–Jue, "we" = Vie–Dom.
  Para fijar el valor de fin de semana aquí, agrega  we: N  al producto
  (si no lo pones, usa el mismo que entre semana). También se editan
  desde la app con el botón "Editar mínimos".
*/
MINIMOS.forEach(i => { if (i.we == null) i.we = i.min; });

const cartOpeningDateInput = document.getElementById("cartOpeningDate");
const cartSearchInput = document.getElementById("cartSearch");
const cartOneList = document.getElementById("cartOneList");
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
const lockBtn = document.getElementById("lockBtn");
const lockNote = document.getElementById("lockNote");
const lockedInfo = document.getElementById("lockedInfo");
const dayTypePill = document.getElementById("dayTypePill");
const openerInfo = document.getElementById("openerInfo");
const editMinBtn = document.getElementById("editMinBtn");
const minEditor = document.getElementById("minEditor");
const minEditorList = document.getElementById("minEditorList");
const userNameInput = document.getElementById("userName");
const addUserBtn = document.getElementById("addUserBtn");
const userListEl = document.getElementById("userList");
const weekOverview = document.getElementById("weekOverview");
const noUsers = document.getElementById("noUsers");

const CART_STORAGE_KEY = "dominos-apertura-carrito-v3";
const MIN_STORAGE_KEY = "dominos-minimos-v1";
const USERS_STORAGE_KEY = "dominos-usuarios-v1";
const LOCK_STORAGE_KEY = "dominos-lock-v1";
let locked = false;
let users = [];
const WEEK_ORDER = [1, 2, 3, 4, 5, 6, 0];

function storeGet(key, fallback) {
  try { const v = JSON.parse(localStorage.getItem(key)); return v == null ? fallback : v; } catch { return fallback; }
}
function storeSet(key, value) {
  try { localStorage.setItem(key, JSON.stringify(value)); } catch { /* sin almacenamiento */ }
}
function isWeekendDate(ds) { const d = parseLocalDate(ds).getDay(); return d === 5 || d === 6 || d === 0; }

(function loadMinimums() {
  const saved = storeGet(MIN_STORAGE_KEY, {});
  MINIMOS.forEach(i => {
    const v = saved[i.name];
    if (!v) return;
    if (Number(v.min) >= 1) i.min = Number(v.min);
    if (Number(v.we) >= 1) i.we = Number(v.we);
  });
})();
function saveMinimums() {
  const out = {};
  MINIMOS.forEach(i => out[i.name] = { min: i.min, we: i.we });
  storeSet(MIN_STORAGE_KEY, out);
}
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
function buildLabel(ing, type, openDate, openTime, cpDate) {
  const code = labelCode(ing);
  if (ing.special === "CP") {
    if (!cpDate) return null;
    if (type === "cooler") return { kind: "white", mark: "A", code, open: openDate, time: openTime, expiry: cpDate };
    const days = Math.round((parseLocalDate(cpDate) - parseLocalDate(openDate)) / 86400000);
    return days > WHITE_LABEL_OVER_DAYS
      ? { kind: "white", mark: "U", code, open: openDate, time: openTime, expiry: cpDate }
      : { kind: "day", code, time: openTime, expiry: cpDate };
  }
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
function defaultQty(item, ds) { return isWeekendDate(ds) ? item.we : item.min; }

function freshCart(ds) {
  const items = {};
  MINIMOS.forEach(i => items[i.name] = { qty: defaultQty(i, ds), cooler: false, coolerQty: 1, cpDate: "" });
  return { date: ds, items };
}
function loadCart(ds) {
  const cart = freshCart(ds);
  const saved = storeGet(CART_STORAGE_KEY, {})[ds];
  if (saved && saved.items) {
    MINIMOS.forEach(i => {
      const v = saved.items[i.name];
      if (!v) return;
      cart.items[i.name] = {
        qty: Math.max(MIN_FLOOR, Number(v.qty) || defaultQty(i, ds)),
        cooler: !!v.cooler,
        coolerQty: Math.max(1, Number(v.coolerQty) || 1),
        cpDate: v.cpDate || ""
      };
    });
  }
  return cart;
}
/* Cada día guarda su propio carrito: cambiar de fecha ya no borra lo capturado */
function saveCart() {
  if (!cartState.date) return;
  const all = storeGet(CART_STORAGE_KEY, {});
  all[cartState.date] = { items: cartState.items };
  Object.keys(all).sort().slice(0, -21).forEach(k => delete all[k]);
  storeSet(CART_STORAGE_KEY, all);
}
function refreshCart() {
  if (cartOpeningDateInput.value && cartState.date !== cartOpeningDateInput.value) {
    cartState = loadCart(cartOpeningDateInput.value);
  }
  renderCart();
  renderLabelSummary();
}
function resetCartToMinimums() {
  if (locked) return;
  cartState = freshCart(cartOpeningDateInput.value);
  saveCart();
  renderCart();
  renderLabelSummary();
}
function cartChanged() { saveCart(); renderCart(); renderLabelSummary(); }

/* ---------- bloqueo ---------- */
function syncLockDisabled() {
  document.querySelectorAll(
    "#carritoTab .cart-item button, #carritoTab .cart-item input, #minEditor button, [data-cart-offset], #cartOpeningDate, #cartOpeningTime, #resetCartBtn, #editMinBtn"
  ).forEach(n => { n.disabled = locked || n.dataset.alwaysOff === "1"; });
}
function updateLockedInfo() {
  const ds = cartOpeningDateInput.value;
  if (!ds) { lockedInfo.textContent = ""; return; }
  const names = usersForDay(dayIndex(ds)).map(u => u.name);
  lockedInfo.textContent = `Apertura: ${formatDate(ds)} ${labelTime(cartOpeningTimeInput.value)}` + (names.length ? ` · Abre: ${names.join(", ")}` : "");
}
function applyLock() {
  lockBtn.textContent = locked ? "🔒 Bloqueado" : "🔓 Bloquear";
  lockBtn.classList.toggle("is-locked", locked);
  lockBtn.setAttribute("aria-pressed", String(locked));
  lockNote.classList.toggle("hidden", !locked);
  lockedInfo.classList.toggle("hidden", !locked);
  updateLockedInfo();
  document.getElementById("carritoTab").classList.toggle("is-locked", locked);
  syncLockDisabled();
}
function toggleLock() {
  locked = !locked;
  storeSet(LOCK_STORAGE_KEY, locked);
  if (locked && cartState.date) saveCart();
  applyLock();
}

/* ---------- editor de mínimos ---------- */
function setMinimum(item, key, value) {
  item[key] = value;
  saveMinimums();
  const weekendNow = !!(cartOpeningDateInput.value && isWeekendDate(cartOpeningDateInput.value));
  if ((key === "we") === weekendNow && cartState.items[item.name]) {
    cartState.items[item.name].qty = value;
    saveCart();
  }
  renderMinEditor();
  renderCart();
  renderLabelSummary();
}
function renderMinEditor() {
  minEditorList.innerHTML = "";
  MINIMOS.forEach(item => {
    const row = el("div", "min-editor-row");
    row.append(
      el("span", "min-editor-name", item.name),
      stepper(item.min, 1, v => setMinimum(item, "min", v), `mínimo entre semana de ${item.name}`),
      stepper(item.we, 1, v => setMinimum(item, "we", v), `mínimo de fin de semana de ${item.name}`)
    );
    minEditorList.append(row);
  });
  syncLockDisabled();
}

/* ---------- usuarios ---------- */
/* ---------- base de datos de usuarios (IndexedDB, con respaldo en localStorage) ---------- */
const DB_NAME = "aperturapp-db", DB_STORE = "users";
let idb = null;
let selectedUserId = null;
const STOCK_KEYS = ["w", "1", "2", "3", "4", "5", "6", "0"];   // w = blanca (A/U), resto = día de caducidad
const stockName = k => k === "w" ? "Blanca (A/U)" : DAY_FULL[Number(k)].charAt(0) + DAY_FULL[Number(k)].slice(1).toLowerCase();

function openDB() {
  return new Promise(resolve => {
    if (!window.indexedDB) return resolve(null);
    setTimeout(() => resolve(null), 1500);   // si Safari no responde, seguimos con localStorage
    try {
      const r = indexedDB.open(DB_NAME, 1);
      r.onupgradeneeded = () => r.result.createObjectStore(DB_STORE, { keyPath: "id" });
      r.onsuccess = () => resolve(r.result);
      r.onerror = r.onblocked = () => resolve(null);
    } catch { resolve(null); }
  });
}
function dbAll() {
  return new Promise(resolve => {
    if (!idb) return resolve(null);
    setTimeout(() => resolve(null), 1500);
    try {
      const q = idb.transaction(DB_STORE).objectStore(DB_STORE).getAll();
      q.onsuccess = () => resolve(q.result);
      q.onerror = () => resolve(null);
    } catch { resolve(null); }
  });
}
function normalizeUser(u) {
  const stock = {};
  STOCK_KEYS.forEach(k => stock[k] = Math.max(0, Number(u.stock && u.stock[k]) || 0));
  return { id: String(u.id), name: u.name || "Sin nombre", days: (u.days || []).map(Number), stock, deducted: u.deducted || {} };
}
async function loadUsers() {
  idb = await openDB();
  let list = await dbAll();
  if (!list || !list.length) {
    const legacy = storeGet(USERS_STORAGE_KEY, []);
    if (legacy.length) { list = legacy; }
  }
  users = (list || []).map(normalizeUser);
  if (users.length && idb) saveUsers();
}
function saveUsers() {
  storeSet(USERS_STORAGE_KEY, users);               // respaldo
  if (!idb) return;
  try {
    const tx = idb.transaction(DB_STORE, "readwrite");
    const st = tx.objectStore(DB_STORE);
    st.clear();
    users.forEach(u => st.put(u));
  } catch { /* queda el respaldo */ }
}

/* ---------- etiquetas necesarias para una apertura ---------- */
function labelNeeds(ds) {
  const cart = loadCart(ds);            // carrito guardado de ese día, o los mínimos del día
  const need = {};
  STOCK_KEYS.forEach(k => need[k] = 0);
  let skipped = 0;
  MINIMOS.forEach(item => {
    const st = cart.items[item.name];
    const ing = INGREDIENTS.find(e => e.id === item.id);
    if (!st || !ing) return;
    const add = (spec, q) => {
      if (!spec) { skipped++; return; }
      need[spec.kind === "white" ? "w" : String(dayIndex(spec.expiry))] += q;
    };
    add(buildLabel(ing, "use", ds, "08:00", st.cpDate), st.qty);
    if (st.cooler) add(buildLabel(ing, "cooler", ds, "08:00", st.cpDate), st.coolerQty);
  });
  return { need, skipped };
}
function nextOpening(user) {
  for (let i = 0; i < 14; i++) {
    const ds = offsetDate(i);
    if (user.days.includes(dayIndex(ds))) return ds;
  }
  return null;
}
function userStatus(user) {
  const ds = nextOpening(user);
  if (!ds) return null;
  const { need, skipped } = labelNeeds(ds);
  const short = {};
  let shortTotal = 0, needTotal = 0, haveTotal = 0;
  STOCK_KEYS.forEach(k => {
    short[k] = Math.max(0, need[k] - user.stock[k]);
    shortTotal += short[k]; needTotal += need[k]; haveTotal += user.stock[k];
  });
  return { ds, need, short, shortTotal, needTotal, haveTotal, skipped };
}
function daysUntil(ds) { return Math.round((parseLocalDate(ds) - parseLocalDate(getLocalDateString())) / 86400000); }

function usersForDay(di) { return users.filter(u => u.days.includes(di)); }
let newDays = new Set();

function dayChips(selected, onToggle, id) {
  const box = el("div", "day-chips");
  if (id) box.id = id;
  WEEK_ORDER.forEach(i => {
    const b = el("button", "day-chip" + (selected.has(i) ? " on" : ""), DAY_SHORT[i]);
    b.type = "button";
    b.setAttribute("aria-pressed", String(selected.has(i)));
    b.addEventListener("click", () => onToggle(i));
    box.append(b);
  });
  return box;
}
function renderNewUserDays() {
  const fresh = dayChips(newDays, i => {
    if (newDays.has(i)) newDays.delete(i); else newDays.add(i);
    renderNewUserDays();
  }, "newUserDays");
  document.getElementById("newUserDays").replaceWith(fresh);
}
function addUser() {
  const name = userNameInput.value.trim();
  if (!name) { userNameInput.focus(); return; }
  if (!newDays.size) { alert("Marca al menos un día de apertura."); return; }
  const nu = normalizeUser({ id: String(Date.now()), name, days: [...newDays].sort() });
  users.push(nu);
  selectedUserId = nu.id;
  saveUsers();
  userNameInput.value = "";
  newDays = new Set();
  renderNewUserDays();
  renderUsers();
  updateDayInfo();
}
function renderUsers() {
  weekOverview.innerHTML = "";
  WEEK_ORDER.forEach(i => {
    const cell = el("div", "week-cell");
    cell.append(el("strong", "", DAY_SHORT[i]));
    const names = usersForDay(i);
    if (names.length) names.forEach(u => cell.append(el("span", "week-name", u.name)));
    else cell.append(el("span", "week-empty", "—"));
    weekOverview.append(cell);
  });

  if (!users.some(u => u.id === selectedUserId)) selectedUserId = users[0] ? users[0].id : null;
  userListEl.innerHTML = "";
  noUsers.classList.toggle("hidden", users.length > 0);
  users.forEach(u => {
    const card = el("div", "user-card" + (u.id === selectedUserId ? " selected" : ""));
    const top = el("div", "user-top");
    const name = document.createElement("input");
    name.type = "text"; name.className = "text-input user-name"; name.value = u.name; name.maxLength = 40;
    name.addEventListener("change", () => {
      u.name = name.value.trim() || u.name;
      saveUsers(); renderUsers(); updateDayInfo();
    });
    const del = el("button", "danger-btn user-del", "Eliminar");
    del.type = "button";
    del.addEventListener("click", () => {
      if (!confirm(`¿Eliminar a ${u.name}?`)) return;
      users = users.filter(x => x.id !== u.id);
      saveUsers(); renderUsers(); updateDayInfo();
    });
    top.append(name, del);

    const st = userStatus(u);
    const foot = el("div", "user-foot");
    const badge = el("span", "stock-badge " + (!st ? "none" : st.shortTotal ? "short" : "ok"),
      !st ? "Sin días asignados" : st.shortTotal ? `Faltan ${st.shortTotal} etiquetas` : "Etiquetas suficientes");
    const view = el("button", "secondary-btn user-view", u.id === selectedUserId ? "Viendo etiquetas" : "Ver etiquetas");
    view.type = "button";
    view.addEventListener("click", () => { selectedUserId = u.id; renderUsers(); document.getElementById("userDetail").scrollIntoView({ behavior: "smooth", block: "nearest" }); });
    foot.append(badge, view);

    card.append(top, dayChips(new Set(u.days), i => {
      u.days = u.days.includes(i) ? u.days.filter(d => d !== i) : [...u.days, i].sort();
      saveUsers(); renderUsers(); updateDayInfo();
    }), foot);
    userListEl.append(card);
  });
  renderUserDetail();
}

function renderUserDetail() {
  const box = document.getElementById("userDetail");
  const u = users.find(x => x.id === selectedUserId);
  box.innerHTML = "";
  box.classList.toggle("hidden", !u);
  if (!u) return;

  const st = userStatus(u);
  box.append(el("p", "eyebrow", "MENÚ DE USUARIO"), el("h2", "", u.name));
  box.append(el("p", "user-days-line", u.days.length
    ? `Abre: ${WEEK_ORDER.filter(i => u.days.includes(i)).map(i => DAY_SHORT[i]).join(", ")}`
    : "No tiene días de apertura asignados."));
  if (!st) return;

  const n = daysUntil(st.ds);
  box.append(el("p", "user-next", `Próxima apertura: ${formatDate(st.ds)} · ${n === 0 ? "hoy" : n === 1 ? "mañana" : `en ${n} días`}`));
  box.append(el("div", "verdict " + (st.shortTotal ? "short" : "ok"),
    st.shortTotal
      ? `No le alcanzan: faltan ${st.shortTotal} etiquetas para su próxima apertura (necesita ${st.needTotal}, tiene ${st.haveTotal}).`
      : `Le alcanzan: necesita ${st.needTotal} etiquetas y tiene ${st.haveTotal}.`));

  const table = el("div", "stock-table");
  const head = el("div", "stock-row stock-head");
  ["Etiqueta", "Tiene", "Necesita", "Estado"].forEach(t => head.append(el("span", "", t)));
  table.append(head);
  STOCK_KEYS.forEach(k => {
    const row = el("div", "stock-row");
    const input = document.createElement("input");
    input.type = "number"; input.min = "0"; input.step = "1"; input.inputMode = "numeric";
    input.className = "stock-input"; input.value = u.stock[k];
    input.addEventListener("change", () => {
      u.stock[k] = Math.max(0, Math.floor(Number(input.value) || 0));
      saveUsers(); renderUsers();
    });
    const state = st.need[k] === 0 ? el("span", "stock-state idle", "—")
      : st.short[k] ? el("span", "stock-state short", `Faltan ${st.short[k]}`)
      : el("span", "stock-state ok", "✓ Alcanza");
    row.append(el("span", "stock-type", stockName(k)), input, el("span", "stock-need", String(st.need[k])), state);
    table.append(row);
  });
  box.append(table);
  if (st.skipped) box.append(el("p", "minimum-footnote", `${st.skipped} etiqueta(s) de productos con CP sin fecha capturada no se cuentan en esta revisión.`));
  box.append(el("p", "minimum-footnote", "Lo que necesita sale del carrito guardado para ese día; si aún no lo has abierto, usa los mínimos del día (entre semana o fin de semana)."));

  const done = !!u.deducted[st.ds];
  const use = el("button", "primary-btn", done ? "Etiquetas de esa apertura ya descontadas" : `Descontar las etiquetas de la apertura del ${labelDate(st.ds)}`);
  use.type = "button";
  use.disabled = done || st.needTotal === 0;
  use.addEventListener("click", () => {
    if (!confirm(`¿Descontar ${st.needTotal} etiquetas del inventario de ${u.name}?`)) return;
    STOCK_KEYS.forEach(k => { u.stock[k] = Math.max(0, u.stock[k] - st.need[k]); });
    u.deducted[st.ds] = true;
    saveUsers(); renderUsers();
  });
  box.append(use);
}

function updateDayInfo() {
  const ds = cartOpeningDateInput.value;
  if (!ds) { dayTypePill.textContent = "—"; openerInfo.textContent = ""; return; }
  const weekend = isWeekendDate(ds);
  dayTypePill.textContent = weekend ? "Mínimos de fin de semana (Vie–Dom)" : "Mínimos entre semana (Lun–Jue)";
  dayTypePill.classList.toggle("weekend", weekend);
  const names = usersForDay(dayIndex(ds)).map(u => u.name);
  openerInfo.textContent = names.length ? `Abre: ${names.join(", ")}` : "Sin usuario asignado a este día";
}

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

  const isCP = ing && ing.special === "CP";
  const coolerOk = ing && ((ing.cooler != null && !ing.coolerHours) || isCP);
  const coolerRow = el("div", "cart-cooler");
  const toggle = el("label", "cooler-toggle");
  const box = document.createElement("input");
  box.type = "checkbox";
  box.checked = st.cooler && coolerOk;
  box.dataset.alwaysOff = coolerOk ? "" : "1";
  box.addEventListener("change", () => { st.cooler = box.checked; cartChanged(); });
  toggle.append(box, document.createTextNode(coolerOk ? "¿Agregar a cooler/secos?" : "Cooler/secos: sin fecha (CP)"));
  coolerRow.append(toggle);
  if (box.checked) {
    coolerRow.append(stepper(st.coolerQty, 1, v => { st.coolerQty = v; cartChanged(); }, `etiqueta de cooler de ${item.name}`));
  }
  row.append(coolerRow);
  if (isCP) {
    const cp = el("div", "cart-cp");
    const inp = document.createElement("input");
    inp.type = "date"; inp.value = st.cpDate || ""; inp.className = "cp-date";
    inp.addEventListener("change", () => { st.cpDate = inp.value; cartChanged(); });
    cp.append(el("label", "", "Caducidad del proveedor (CP)"), inp);
    row.append(cp);
  }
  return row;
}

function renderCart() {
  cartOneList.innerHTML = "";
  MINIMOS.forEach(item => cartOneList.appendChild(createCartItem(item)));

  const total = MINIMOS.reduce((s, i) => s + cartState.items[i.name].qty, 0);
  cartCountSummary.textContent = `${total} etiquetas de inicio · ${MINIMOS.length} ingredientes`;

  updateDayInfo();
  syncLockDisabled();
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

    const u = buildLabel(ing, "use", open, time, st.cpDate);
    if (u) out.use.push({ name: item.name, spec: u, qty: st.qty });
    else out.manual.push(`${item.name} × ${st.qty}: uso ${lifeLabel(ing, "use")}; revisar procedimiento, no se asignó fecha.`);

    if (st.cooler) {
      const c = buildLabel(ing, "cooler", open, time, st.cpDate);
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
  updateLockedInfo();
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
  const openers = usersForDay(dayIndex(cartOpeningDateInput.value)).map(u => u.name);
  const lines = [`Apertura: ${formatDate(cartOpeningDateInput.value)} ${labelTime(cartOpeningTimeInput.value)}`];
  if (openers.length) lines.push(`Abre: ${openers.join(", ")}`);
  lines.push("");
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
    document.getElementById("usuariosTab").classList.toggle("hidden", activeTab !== "usuarios");
    document.getElementById("carritoTab").classList.toggle("hidden", activeTab !== "carrito");
  });
});

/*
====================================================
EVENTOS
====================================================
*/

/* source: "fechados" (consulta) o "cart". Con el carrito bloqueado, consultar
   otra fecha/hora en Fechados NO toca el carrito. */
function setDate(value, source) {
  if (source === "cart") {
    if (locked) return;
    cartOpeningDateInput.value = value;
    openingDateInput.value = value;
    updateResult();
    refreshCart();
    return;
  }
  openingDateInput.value = value;
  updateResult();
  if (!locked) { cartOpeningDateInput.value = value; refreshCart(); }
}
function setTime(value, source) {
  if (source === "cart") {
    if (locked) return;
    cartOpeningTimeInput.value = value;
    openingTimeInput.value = value;
    updateResult();
    renderLabelSummary();
    return;
  }
  openingTimeInput.value = value;
  updateResult();
  if (!locked) { cartOpeningTimeInput.value = value; renderLabelSummary(); }
}
function offsetDate(offset) {
  const date = new Date();
  date.setDate(date.getDate() + offset);
  return getLocalDateString(date);
}

openingDateInput.addEventListener("change", () => setDate(openingDateInput.value, "fechados"));
cartOpeningDateInput.addEventListener("change", () => setDate(cartOpeningDateInput.value, "cart"));
openingTimeInput.addEventListener("change", () => setTime(openingTimeInput.value, "fechados"));
cartOpeningTimeInput.addEventListener("change", () => setTime(cartOpeningTimeInput.value, "cart"));
searchInput.addEventListener("input", () => renderIngredients(searchInput.value));
todayBtn.addEventListener("click", () => setDate(getLocalDateString(), "fechados"));

document.querySelectorAll("[data-offset]").forEach(b =>
  b.addEventListener("click", () => setDate(offsetDate(Number(b.dataset.offset)), "fechados")));
document.querySelectorAll("[data-cart-offset]").forEach(b =>
  b.addEventListener("click", () => setDate(offsetDate(Number(b.dataset.cartOffset)), "cart")));

clearBtn.addEventListener("click", () => {
  selectedIngredientId = null;
  resultCard.classList.add("hidden");
  renderIngredients(searchInput.value);
});

resetCartBtn.addEventListener("click", resetCartToMinimums);
cartSearchInput.addEventListener("input", renderCart);
lockBtn.addEventListener("click", toggleLock);
addUserBtn.addEventListener("click", addUser);
userNameInput.addEventListener("keydown", e => { if (e.key === "Enter") addUser(); });
editMinBtn.addEventListener("click", () => {
  const open = !minEditor.classList.toggle("hidden");
  editMinBtn.textContent = open ? "Cerrar mínimos" : "Editar mínimos";
  if (open) renderMinEditor();
});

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


async function boot() {
  try { await loadUsers(); } catch (e) { console.error(e); users = storeGet(USERS_STORAGE_KEY, []).map(normalizeUser); }
  openingDateInput.value = getLocalDateString();
  cartOpeningDateInput.value = openingDateInput.value;
  openingTimeInput.value = getNowTime();
  cartOpeningTimeInput.value = openingTimeInput.value;
  renderIngredients();
  locked = storeGet(LOCK_STORAGE_KEY, false) === true;
  renderNewUserDays();
  renderUsers();
  refreshCart();
  applyLock();
}
boot();
