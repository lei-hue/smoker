"use strict";

/* 模組 1：【示意資料替換點】集中管理商品與餐車場次資料，正式營運時可在此更新內容。 */
const PRODUCTS_DATA = [
  {
    id: "P01",
    name: "12H低溫慢燻牛胸肉盤",
    category: "main",
    categoryLabel: "經典主食",
    price: 260,
    smokeHours: 12,
    smokiness: 5,
    tenderness: 5,
    spiciness: 1,
    featured: true,
    image: "images/prod-p01.jpg",
    description: "台灣果木低溫慢燻 12 小時，外層焦香、肉汁豐厚。",
    addons: [
      { name: "加倍煙燻肉量", price: 60 },
      { name: "美式切達起司片", price: 20 },
      { name: "墨西哥醃辣椒", price: 15 }
    ],
    storageGuide: {
      chilled: "冷藏 0–4 °C，建議 3 日內食用。",
      frozen: "冷凍 -18 °C 可保存 30 日，食用前先於冷藏室退冰。",
      microwave: "拆封放入適用容器，中火加熱 1–2 分鐘並確認中心熱透。",
      airFryer: "預熱至 160 °C，覆蓋鋁箔加熱 6–8 分鐘後移除鋁箔回烤。"
    }
  },
  {
    id: "P02",
    name: "果木煙燻豬肋排",
    category: "main",
    categoryLabel: "經典主食",
    price: 280,
    smokeHours: 10,
    smokiness: 4,
    tenderness: 5,
    spiciness: 1,
    featured: true,
    image: "images/prod-p02.jpg",
    description: "香料乾醃後慢火煙燻，肉質軟嫩並帶有果木甜香。",
    addons: [
      { name: "加倍煙燻肉量", price: 60 },
      { name: "美式切達起司片", price: 20 },
      { name: "墨西哥醃辣椒", price: 15 }
    ],
    storageGuide: {
      chilled: "冷藏 0–4 °C，建議 3 日內食用。",
      frozen: "冷凍 -18 °C 可保存 30 日，食用前先於冷藏室退冰。",
      microwave: "拆封放入適用容器，中火加熱 1–2 分鐘並確認中心熱透。",
      airFryer: "預熱至 160 °C，覆蓋鋁箔加熱 6–8 分鐘後移除鋁箔回烤。"
    }
  },
  {
    id: "P03",
    name: "手撕煙燻豬肉堡",
    category: "main",
    categoryLabel: "經典主食",
    price: 180,
    smokeHours: 8,
    smokiness: 4,
    tenderness: 5,
    spiciness: 0,
    featured: true,
    image: "images/prod-p03.jpg",
    description: "手撕豬肉搭配自製酸甜醬與柔軟麵包，方便外帶享用。",
    addons: [
      { name: "加倍煙燻肉量", price: 60 },
      { name: "美式切達起司片", price: 20 },
      { name: "墨西哥醃辣椒", price: 15 }
    ],
    storageGuide: {
      chilled: "冷藏 0–4 °C，建議 2 日內食用。",
      frozen: "冷凍 -18 °C 可保存 30 日，食用前先於冷藏室退冰。",
      microwave: "肉品與麵包分開加熱，肉品加熱至中心熱透。",
      airFryer: "肉品覆蓋鋁箔以 160 °C 加熱 5–7 分鐘，麵包短暫回烤。"
    }
  },
  {
    id: "P04",
    name: "煙燻雙拼飽足餐盒",
    category: "box",
    categoryLabel: "飽足餐盒",
    price: 320,
    smokeHours: 12,
    smokiness: 4,
    tenderness: 5,
    spiciness: 1,
    featured: false,
    image: "images/prod-p04.jpg",
    description: "雙款煙燻肉、季節配菜與每日手作小食，份量飽足。",
    addons: [
      { name: "加倍煙燻肉量", price: 60 },
      { name: "美式切達起司片", price: 20 },
      { name: "墨西哥醃辣椒", price: 15 }
    ],
    storageGuide: {
      chilled: "冷藏 0–4 °C，建議 2 日內食用。",
      frozen: "冷凍 -18 °C 可保存 30 日；配菜建議分開保存。",
      microwave: "拆封後分開加熱肉品與配菜，確認中心熱透。",
      airFryer: "肉品覆蓋鋁箔後以 160 °C 加熱 6–8 分鐘。"
    }
  },
  {
    id: "P05",
    name: "好友煙燻分享拼盤",
    category: "combo",
    categoryLabel: "超值分享",
    price: 520,
    smokeHours: 12,
    smokiness: 5,
    tenderness: 5,
    spiciness: 2,
    featured: false,
    image: "images/prod-p05.jpg",
    description: "適合多人分享的煙燻肉拼盤，附上自製醬料與配菜。",
    addons: [
      { name: "加倍煙燻肉量", price: 60 },
      { name: "美式切達起司片", price: 20 },
      { name: "墨西哥醃辣椒", price: 15 }
    ],
    storageGuide: {
      chilled: "冷藏 0–4 °C，建議 2 日內食用。",
      frozen: "冷凍 -18 °C 可保存 30 日；醬料建議分開保存。",
      microwave: "肉品放入適用容器中火加熱，分批加熱至中心熱透。",
      airFryer: "肉品覆蓋鋁箔後以 160 °C 加熱 6–8 分鐘。"
    }
  },
  {
    id: "P06",
    name: "手作酸黃瓜",
    category: "side",
    categoryLabel: "配菜醬飲",
    price: 65,
    smokeHours: 0,
    smokiness: 1,
    tenderness: 2,
    spiciness: 1,
    featured: false,
    image: "images/prod-p05.jpg",
    description: "清爽酸香、微微辛香，搭配煙燻肉品解膩剛好。",
    addons: [
      { name: "加一份酸黃瓜", price: 45 },
      { name: "美式切達起司片", price: 20 }
    ],
    storageGuide: {
      chilled: "冷藏 0–4 °C，開封後請冷藏並於 3 日內食用。",
      frozen: "不建議冷凍，以免影響爽脆口感。",
      microwave: "配菜不需微波加熱。",
      airFryer: "配菜不建議使用氣炸鍋復熱。"
    }
  },
  {
    id: "P07",
    name: "美式冰釀檸檬飲",
    category: "side",
    categoryLabel: "配菜醬飲",
    price: 55,
    smokeHours: 0,
    smokiness: 0,
    tenderness: 0,
    spiciness: 0,
    featured: false,
    image: "images/prod-p07.jpg",
    description: "檸檬清香與微甜茶韻，冰涼解膩的餐車飲品。",
    addons: [
      { name: "加一份檸檬片", price: 10 }
    ],
    storageGuide: {
      chilled: "冷藏保存並保持密封，建議當日飲用。",
      frozen: "不建議冷凍。",
      microwave: "飲品請勿微波加熱。",
      airFryer: "飲品請勿使用氣炸鍋加熱。"
    }
  },
  {
    id: "P08",
    name: "煙燻玉米沙拉",
    category: "side",
    categoryLabel: "配菜醬飲",
    price: 45,
    smokeHours: 1,
    smokiness: 2,
    tenderness: 2,
    spiciness: 0,
    featured: false,
    image: "images/prod-p08.jpg",
    description: "玉米甜味搭配淡淡煙燻香，輕巧配菜不搶主餐風味。",
    addons: [
      { name: "加一份煙燻玉米沙拉", price: 45 },
      { name: "美式切達起司片", price: 20 }
    ],
    storageGuide: {
      chilled: "冷藏 0–4 °C，建議 2 日內食用。",
      frozen: "不建議冷凍，以免影響口感。",
      microwave: "使用微波適用容器加熱約 30 秒，依份量調整。",
      airFryer: "不建議使用氣炸鍋復熱。"
    }
  }
];

const TRUCK_LOCATIONS = [
  {
    id: "wed-meimei",
    dayId: "day-wed",
    dayLabel: "週三",
    dateText: "每週三",
    time: "17:00–20:30",
    spotName: "勤美綠園道南側",
    address: "台中市西區公益路與美村路口",
    note: "近勤美誠品，依現場公告位置停靠。",
    weekdayIndex: 3
  },
  {
    id: "thu-wenxin",
    dayId: "day-thu",
    dayLabel: "週四",
    dateText: "每週四",
    time: "16:30–20:00",
    spotName: "文心森林公園西門",
    address: "台中市南屯區文心路一段與惠中路口",
    note: "公園西門步行區旁，請留意餐車招牌。",
    weekdayIndex: 4
  },
  {
    id: "fri-tunghai",
    dayId: "day-fri",
    dayLabel: "週五",
    dateText: "每週五",
    time: "17:00–21:30",
    spotName: "東海商圈正門廣場",
    address: "台中市龍井區新興路東海夜市入口",
    note: "夜市入口附近，尖峰時段建議預約自取。",
    weekdayIndex: 5
  },
  {
    id: "sat-fengchia",
    dayId: "day-sat",
    dayLabel: "週六",
    dateText: "每週六",
    time: "16:30–20:30",
    spotName: "逢甲夜市文華路側",
    address: "台中市西屯區文華路與福星路口",
    note: "餐車位置依市集動線微調，出發前請查看公告。",
    weekdayIndex: 6
  },
  {
    id: "sun-tsaowu",
    dayId: "day-sun",
    dayLabel: "週日",
    dateText: "每週日",
    time: "11:30–16:00",
    spotName: "草悟廣場市集區",
    address: "台中市西區英才路與公益路口",
    note: "週日市集場次，售完可能提早收攤。",
    weekdayIndex: 0
  }
];

/* 模組 2：全站主題、行動版導覽與購物車徽章共用功能。 */
const prefersReducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
const STORAGE_KEYS = {
  theme: "leis_smoker_theme",
  cart: "leis_smoker_cart"
};
const memoryStorage = {};
let storageUnavailable = false;

function getStoredValue(key) {
  try {
    return window.localStorage.getItem(key);
  } catch (error) {
    storageUnavailable = true;
    console.warn("瀏覽器無法讀取本機儲存，資料只會保留在目前頁面。", error);
    return Object.prototype.hasOwnProperty.call(memoryStorage, key) ? memoryStorage[key] : null;
  }
}

function setStoredValue(key, value) {
  try {
    window.localStorage.setItem(key, value);
    return true;
  } catch (error) {
    storageUnavailable = true;
    memoryStorage[key] = String(value);
    console.warn("瀏覽器無法寫入本機儲存，資料只會保留在目前頁面。", error);
    return false;
  }
}

function removeStoredValue(key) {
  try {
    window.localStorage.removeItem(key);
    return true;
  } catch (error) {
    storageUnavailable = true;
    delete memoryStorage[key];
    console.warn("瀏覽器無法清除本機儲存資料。", error);
    return false;
  }
}

function initThemeToggle() {
  const button = document.getElementById("theme-toggle-btn");
  if (!button) return;

  const savedTheme = getStoredValue(STORAGE_KEYS.theme);
  let isDayTheme = savedTheme === "day";

  function renderThemeButton() {
    button.setAttribute("aria-pressed", String(isDayTheme));
    button.textContent = isDayTheme ? "夜間餐車模式" : "日間市集模式";
  }

  if (isDayTheme) {
    document.documentElement.dataset.theme = "day";
  } else {
    delete document.documentElement.dataset.theme;
  }
  renderThemeButton();

  button.addEventListener("click", function () {
    isDayTheme = !isDayTheme;
    if (isDayTheme) {
      document.documentElement.dataset.theme = "day";
    } else {
      delete document.documentElement.dataset.theme;
    }
    setStoredValue(STORAGE_KEYS.theme, isDayTheme ? "day" : "night");
    renderThemeButton();
  });
}

function initMobileMenu() {
  const button = document.getElementById("mobile-menu-btn");
  const navigation = document.getElementById("primary-nav");
  if (!button || !navigation) return;

  function setMenuOpen(isOpen) {
    navigation.classList.toggle("open", isOpen);
    button.setAttribute("aria-expanded", String(isOpen));
  }

  button.addEventListener("click", function () {
    const isOpen = button.getAttribute("aria-expanded") !== "true";
    setMenuOpen(isOpen);
  });

  document.addEventListener("keydown", function (event) {
    if (event.key !== "Escape" || button.getAttribute("aria-expanded") !== "true") return;
    setMenuOpen(false);
    button.focus();
  });

  navigation.addEventListener("click", function (event) {
    if (event.target.closest("a")) setMenuOpen(false);
  });
}

function updateGlobalCartBadge() {
  const badge = document.getElementById("cart-badge");
  if (!badge) return;

  const itemCount = cartState.reduce(function (total, item) {
    return total + item.qty;
  }, 0);
  badge.textContent = String(itemCount);
  badge.setAttribute("aria-label", "購物車，共 " + itemCount + " 件商品");
}

/* 模組 3：購物車資料、單步提交與上限 20 筆的復原／重做歷史。 */
let cartState = loadCartState();
const undoStack = [];
const redoStack = [];
const CART_HISTORY_LIMIT = 20;

function getProductById(productId) {
  return PRODUCTS_DATA.find(function (product) {
    return product.id === productId;
  }) || null;
}

function normalizeCartItem(item) {
  if (!item || typeof item !== "object") return null;
  const product = getProductById(String(item.productId || ""));
  if (!product) return null;

  const quantity = Math.floor(Number(item.qty));
  const unitPrice = Math.floor(Number(item.unitPrice));
  if (!Number.isInteger(quantity) || quantity < 1 || !Number.isFinite(unitPrice) || unitPrice < 0) return null;

  return {
    cartItemId: String(item.cartItemId || product.id + "__base"),
    productId: product.id,
    name: product.name,
    unitPrice: unitPrice,
    addonsText: String(item.addonsText || ""),
    qty: quantity,
    image: product.image
  };
}

function loadCartState() {
  const rawCart = getStoredValue(STORAGE_KEYS.cart);
  if (rawCart) {
    try {
      const parsedCart = JSON.parse(rawCart);
      if (!Array.isArray(parsedCart)) throw new TypeError("購物車資料格式不是陣列。");
      return parsedCart.map(normalizeCartItem).filter(Boolean);
    } catch (error) {
      console.error("購物車資料無法解析，已載入空購物車。", error);
      return [];
    }
  }

  const previousCart = getStoredValue("leis-cart");
  if (!previousCart) return [];
  try {
    const parsedPrevious = JSON.parse(previousCart);
    if (!Array.isArray(parsedPrevious)) return [];
    return parsedPrevious.map(function (item) {
      if (!item || typeof item !== "object") return null;
      return normalizeCartItem({
        cartItemId: item.id || item.productId,
        productId: item.id || item.productId,
        unitPrice: item.price || item.unitPrice,
        addonsText: Array.isArray(item.addons) ? item.addons.join("、") : "",
        qty: item.qty,
        name: item.name,
        image: item.image
      });
    }).filter(Boolean);
  } catch (error) {
    console.error("舊版購物車資料無法轉換。", error);
    return [];
  }
}

function saveCartState() {
  return setStoredValue(STORAGE_KEYS.cart, JSON.stringify(cartState));
}

function cloneCart(cart) {
  return JSON.parse(JSON.stringify(cart));
}

function escapeHTML(value) {
  return String(value).replace(/[&<>"']/g, function (character) {
    const replacements = {
      "&": "&amp;",
      "<": "&lt;",
      ">": "&gt;",
      "\"": "&quot;",
      "'": "&#39;"
    };
    return replacements[character];
  });
}

function updateHistoryButtons() {
  const undoButton = document.getElementById("undo-btn");
  const redoButton = document.getElementById("redo-btn");
  if (undoButton) undoButton.disabled = undoStack.length === 0;
  if (redoButton) redoButton.disabled = redoStack.length === 0;
}

function setHistoryStatus(message, isError) {
  const status = document.getElementById("history-status");
  if (!status) return;
  status.textContent = message;
  status.dataset.state = isError ? "error" : "success";
}

function commitCartChange(nextCart, actionDescription) {
  if (!Array.isArray(nextCart)) {
    throw new TypeError("購物車更新必須是陣列。");
  }

  undoStack.push({
    cart: cloneCart(cartState),
    actionDescription: String(actionDescription)
  });
  if (undoStack.length > CART_HISTORY_LIMIT) undoStack.shift();
  redoStack.length = 0;
  cartState = nextCart.map(normalizeCartItem).filter(Boolean);
  saveCartState();
  updateGlobalCartBadge();
  renderCartPage();
  updateHistoryButtons();
}

function undoCart() {
  if (undoStack.length === 0) return;
  const previousState = undoStack.pop();
  redoStack.push({
    cart: cloneCart(cartState),
    actionDescription: previousState.actionDescription
  });
  if (redoStack.length > CART_HISTORY_LIMIT) redoStack.shift();
  cartState = cloneCart(previousState.cart);
  saveCartState();
  updateGlobalCartBadge();
  renderCartPage();
  updateHistoryButtons();
  setHistoryStatus("已復原：" + previousState.actionDescription, false);
}

function redoCart() {
  if (redoStack.length === 0) return;
  const nextState = redoStack.pop();
  undoStack.push({
    cart: cloneCart(cartState),
    actionDescription: nextState.actionDescription
  });
  if (undoStack.length > CART_HISTORY_LIMIT) undoStack.shift();
  cartState = cloneCart(nextState.cart);
  saveCartState();
  updateGlobalCartBadge();
  renderCartPage();
  updateHistoryButtons();
  setHistoryStatus("已重做：" + nextState.actionDescription, false);
}

function makeCartItem(product, quantity, selectedAddons) {
  const addons = selectedAddons || [];
  const addonNames = addons.map(function (addon) {
    return addon.name;
  }).sort();
  const addonsText = addonNames.join("、");
  const addonPrice = addons.reduce(function (total, addon) {
    return total + Number(addon.price || 0);
  }, 0);
  const cartItemId = product.id + "__" + (addonNames.length ? addonNames.join("_") : "base");

  return {
    cartItemId: cartItemId,
    productId: product.id,
    name: product.name,
    unitPrice: product.price + addonPrice,
    addonsText: addonsText,
    qty: Math.max(1, Math.floor(Number(quantity) || 1)),
    image: product.image
  };
}

function addItemsToCart(items) {
  const nextCart = cloneCart(cartState);
  items.forEach(function (entry) {
    const product = getProductById(entry.productId);
    if (!product) return;
    const itemToAdd = makeCartItem(product, entry.qty, entry.addons || []);
    const existing = nextCart.find(function (item) {
      return item.cartItemId === itemToAdd.cartItemId;
    });
    if (existing) {
      existing.qty += itemToAdd.qty;
    } else {
      nextCart.push(itemToAdd);
    }
  });
  return nextCart;
}

function addToCart(productId, quantity, addons, actionDescription) {
  const product = getProductById(productId);
  if (!product) {
    throw new RangeError("找不到商品：" + productId);
  }
  const nextCart = addItemsToCart([{
    productId: productId,
    qty: quantity,
    addons: addons || []
  }]);
  commitCartChange(nextCart, actionDescription || ("加入 " + product.name));
}

function addMultipleToCart(items, actionDescription) {
  if (!Array.isArray(items) || items.length === 0) return;
  const nextCart = addItemsToCart(items);
  commitCartChange(nextCart, actionDescription || "加入推薦配餐組合");
}

function renderCartPage() {
  const list = document.getElementById("cart-items-list");
  if (!list) return;

  const emptyMessage = document.getElementById("empty-cart-message");
  const totalCountElement = document.getElementById("cart-total-count");
  const subtotalElement = document.getElementById("cart-subtotal");
  const progress = document.getElementById("promo-progress");
  const promoText = document.getElementById("promo-text");
  const subtotal = cartState.reduce(function (total, item) {
    return total + item.unitPrice * item.qty;
  }, 0);
  const totalCount = cartState.reduce(function (total, item) {
    return total + item.qty;
  }, 0);

  list.innerHTML = cartState.map(function (item) {
    const safeId = escapeHTML(item.cartItemId);
    const addons = item.addonsText
      ? "<p>加購：" + escapeHTML(item.addonsText) + "</p>"
      : "";
    return '<article class="cart-item" data-cart-item-id="' + safeId + '">' +
      '<img src="' + escapeHTML(item.image) + '" alt="' + escapeHTML(item.name) + '示意照">' +
      '<div class="cart-item-info"><h3>' + escapeHTML(item.name) + "</h3>" + addons +
      '<strong>NT$ ' + item.unitPrice + "</strong></div>" +
      '<div class="cart-item-controls">' +
      '<button type="button" data-cart-action="decrease" aria-label="減少 ' + escapeHTML(item.name) + ' 數量">−</button>' +
      "<span>數量 " + item.qty + "</span>" +
      '<button type="button" data-cart-action="increase" aria-label="增加 ' + escapeHTML(item.name) + ' 數量">＋</button>' +
      '<button type="button" data-cart-action="remove">移除</button>' +
      "</div></article>";
  }).join("");

  if (emptyMessage) emptyMessage.hidden = cartState.length > 0;
  if (totalCountElement) totalCountElement.textContent = String(totalCount);
  if (subtotalElement) subtotalElement.textContent = "NT$ " + subtotal;
  if (progress) {
    progress.max = 500;
    progress.value = Math.min(500, subtotal);
  }
  if (promoText) {
    promoText.textContent = subtotal >= 500
      ? "已達成！隨餐贈送美式冰釀飲品 1 杯"
      : "再差 NT$ " + (500 - subtotal) + " 即可免費獲贈美式冰釀飲品";
  }

  const checkoutLink = document.getElementById("proceed-checkout-btn");
  if (checkoutLink) checkoutLink.setAttribute("aria-disabled", String(cartState.length === 0));
}

function initCartPage() {
  const list = document.getElementById("cart-items-list");
  if (!list) return;

  renderCartPage();
  updateHistoryButtons();

  list.addEventListener("click", function (event) {
    const button = event.target.closest("[data-cart-action]");
    if (!button) return;
    const itemElement = button.closest("[data-cart-item-id]");
    if (!itemElement) return;
    const itemId = itemElement.getAttribute("data-cart-item-id");
    const action = button.getAttribute("data-cart-action");
    const nextCart = cloneCart(cartState);
    const item = nextCart.find(function (cartItem) {
      return cartItem.cartItemId === itemId;
    });
    if (!item) return;

    let description = "";
    if (action === "increase") {
      item.qty += 1;
      description = "增加 " + item.name + " 數量";
    } else if (action === "decrease") {
      item.qty -= 1;
      description = "減少 " + item.name + " 數量";
      if (item.qty < 1) {
        nextCart.splice(nextCart.indexOf(item), 1);
        description = "移除 " + item.name;
      }
    } else if (action === "remove") {
      nextCart.splice(nextCart.indexOf(item), 1);
      description = "移除 " + item.name;
    }
    commitCartChange(nextCart, description);
    setHistoryStatus("已更新購物車：" + description, false);
  });

  const clearButton = document.getElementById("clear-cart-btn");
  if (clearButton) {
    clearButton.addEventListener("click", function () {
      if (cartState.length === 0) {
        setHistoryStatus("購物車目前是空的。", false);
        return;
      }
      commitCartChange([], "清空購物車");
      setHistoryStatus("購物車已清空；可使用復原還原內容。", false);
    });
  }

  const undoButton = document.getElementById("undo-btn");
  const redoButton = document.getElementById("redo-btn");
  if (undoButton) undoButton.addEventListener("click", undoCart);
  if (redoButton) redoButton.addEventListener("click", redoCart);

  document.addEventListener("keydown", function (event) {
    if (!event.ctrlKey && !event.metaKey) return;
    const activeElement = document.activeElement;
    const isEditing = activeElement && (
      activeElement.matches("input, textarea, select") ||
      activeElement.isContentEditable
    );
    if (isEditing) return;

    if (event.key.toLowerCase() === "z" && !event.shiftKey) {
      event.preventDefault();
      undoCart();
    } else if (event.key.toLowerCase() === "y" || (event.key.toLowerCase() === "z" && event.shiftKey)) {
      event.preventDefault();
      redoCart();
    }
  });
}

/* 模組 4：預算配餐使用強制主餐組合，再以配菜填補預算餘額。 */
function buildBestSidePlans(maxBudget, sideProducts) {
  const bestSpend = new Array(maxBudget + 1).fill(0);
  const plans = new Array(maxBudget + 1);
  plans[0] = new Array(sideProducts.length).fill(0);

  for (let amount = 1; amount <= maxBudget; amount += 1) {
    bestSpend[amount] = bestSpend[amount - 1];
    plans[amount] = plans[amount - 1].slice();
    sideProducts.forEach(function (product, index) {
      if (product.price > amount) return;
      const previousAmount = amount - product.price;
      const candidateSpend = bestSpend[previousAmount] + product.price;
      if (candidateSpend > bestSpend[amount]) {
        bestSpend[amount] = candidateSpend;
        plans[amount] = plans[previousAmount].slice();
        plans[amount][index] += 1;
      }
    });
  }
  return { bestSpend: bestSpend, plans: plans };
}

function findBestMealPlan(budget, people) {
  const mainProducts = PRODUCTS_DATA.filter(function (product) {
    return product.category === "main" || product.category === "box" || product.category === "combo";
  });
  const sideProducts = PRODUCTS_DATA.filter(function (product) {
    return product.category === "side";
  });
  const integerBudget = Math.floor(budget);
  const sidePlans = buildBestSidePlans(integerBudget, sideProducts);
  let bestPlan = null;
  const baseCounts = {};

  function evaluateBaseCombination(baseTotal) {
    if (baseTotal > integerBudget) return;
    const remainder = integerBudget - baseTotal;
    const sidePlan = sidePlans.plans[remainder];
    const total = baseTotal + sidePlans.bestSpend[remainder];
    if (bestPlan && total <= bestPlan.total) return;

    const items = Object.keys(baseCounts).map(function (productId) {
      return {
        productId: productId,
        qty: baseCounts[productId],
        addons: []
      };
    });
    sidePlan.forEach(function (quantity, index) {
      if (quantity > 0) {
        items.push({
          productId: sideProducts[index].id,
          qty: quantity,
          addons: []
        });
      }
    });
    bestPlan = { items: items, total: total };
  }

  function selectMainForPerson(personIndex, baseTotal) {
    if (personIndex === people) {
      evaluateBaseCombination(baseTotal);
      return;
    }

    mainProducts.forEach(function (product) {
      const nextTotal = baseTotal + product.price;
      if (nextTotal > integerBudget) return;
      baseCounts[product.id] = (baseCounts[product.id] || 0) + 1;
      selectMainForPerson(personIndex + 1, nextTotal);
      baseCounts[product.id] -= 1;
      if (baseCounts[product.id] === 0) delete baseCounts[product.id];
    });
  }

  selectMainForPerson(0, 0);
  return bestPlan;
}

function renderBudgetPlan(plan, budget, people) {
  const result = document.getElementById("budget-result");
  const status = document.getElementById("budget-status");
  if (!result || !status) return;

  if (!plan) {
    result.innerHTML = "";
    status.dataset.state = "error";
    status.textContent = "目前預算不足以為每位用餐者安排一份主餐，請提高預算或減少人數。";
    return;
  }

  const itemRows = plan.items.map(function (item) {
    const product = getProductById(item.productId);
    return "<li>" + escapeHTML(product.name) + " × " + item.qty +
      "（NT$ " + product.price * item.qty + "）</li>";
  }).join("");
  const addedItems = plan.items.map(function (item) {
    return { productId: item.productId, qty: item.qty, addons: [] };
  });

  result.innerHTML = '<article class="planner-result">' +
    "<h3>為 " + people + " 人安排的推薦組合</h3>" +
    "<ul>" + itemRows + "</ul>" +
    "<p>組合總額：<strong>NT$ " + plan.total + "</strong>，預算餘額 NT$ " + (Math.floor(budget) - plan.total) + "。</p>" +
    '<button type="button" id="add-budget-plan-btn" class="button">一鍵整組加入購物車</button>' +
    "</article>";
  status.dataset.state = "success";
  status.textContent = "配餐完成：總額 NT$ " + plan.total + "，未超過 NT$ " + budget + " 預算。";

  document.getElementById("add-budget-plan-btn").addEventListener("click", function () {
    addMultipleToCart(addedItems, people + " 人預算配餐組合");
    status.dataset.state = "success";
    status.textContent = "推薦組合已整組加入購物車。";
    this.textContent = "已加入購物車";
  });
}

function initBudgetPlanner() {
  const form = document.getElementById("budget-form");
  if (!form) return;

  const budgetInput = document.getElementById("budget-input");
  const peopleSelect = document.getElementById("people-select");
  const status = document.getElementById("budget-status");
  const result = document.getElementById("budget-result");

  form.addEventListener("submit", function (event) {
    event.preventDefault();
    const rawBudget = budgetInput.value.trim();
    const budget = Number(rawBudget);
    const people = Number(peopleSelect.value);
    const isValidBudget = rawBudget !== "" && Number.isFinite(budget) && budget >= 45 && budget <= 50000;

    if (!isValidBudget) {
      budgetInput.setAttribute("aria-invalid", "true");
      status.dataset.state = "error";
      status.textContent = "請輸入 NT$ 45 至 NT$ 50,000 之間的有效預算金額。";
      result.innerHTML = "";
      budgetInput.focus();
      return;
    }
    budgetInput.removeAttribute("aria-invalid");

    if (!Number.isInteger(people) || people < 1 || people > 4) {
      status.dataset.state = "error";
      status.textContent = "請選擇 1 至 4 人的用餐人數。";
      result.innerHTML = "";
      peopleSelect.focus();
      return;
    }

    const plan = findBestMealPlan(budget, people);
    renderBudgetPlan(plan, budget, people);
  });

  const resetButton = document.getElementById("reset-budget-btn");
  if (resetButton) {
    resetButton.addEventListener("click", function () {
      form.reset();
      budgetInput.removeAttribute("aria-invalid");
      status.removeAttribute("data-state");
      status.textContent = "";
      result.innerHTML = "";
    });
  }
}

function renderProductCard(product, includeDescription) {
  const description = includeDescription
    ? "<p>" + escapeHTML(product.description) + "</p>"
    : "";
  return '<article class="product-card" data-product-id="' + escapeHTML(product.id) +
    '" data-category="' + escapeHTML(product.category) + '" data-price="' + product.price + '">' +
    '<img src="' + escapeHTML(product.image) + '" alt="' + escapeHTML(product.name) + '示意照">' +
    '<div class="product-card-body"><p class="eyebrow">' + escapeHTML(product.categoryLabel) + "</p>" +
    "<h3>" + escapeHTML(product.name) + "</h3>" + description +
    "<strong>NT$ " + product.price + "</strong>" +
    '<div class="product-actions"><a class="button secondary" href="product-detail.html?id=' +
    encodeURIComponent(product.id) + '">查看明細</a>' +
    '<button type="button" class="button add-cart-btn" data-product-id="' +
    escapeHTML(product.id) + '">加入購物車</button></div></div></article>';
}

function attachProductAddButtons(container, statusElement) {
  container.addEventListener("click", function (event) {
    const button = event.target.closest(".add-cart-btn");
    if (!button || !container.contains(button)) return;
    const product = getProductById(button.getAttribute("data-product-id"));
    if (!product) {
      if (statusElement) statusElement.textContent = "找不到這項商品，請重新載入頁面。";
      return;
    }

    addToCart(product.id, 1, [], "加入 " + product.name);
    if (statusElement) {
      statusElement.dataset.state = storageUnavailable ? "warning" : "success";
      statusElement.textContent = storageUnavailable
        ? product.name + " 已暫存，但瀏覽器封鎖本機儲存，離開頁面後購物車可能不會保留。"
        : product.name + " 已加入購物車。";
    }
    button.textContent = "已加入";
    window.setTimeout(function () {
      button.textContent = "加入購物車";
    }, 1200);
  });
}

function initProductsCatalog() {
  const grid = document.getElementById("products-grid");
  if (!grid) return;

  const status = document.getElementById("catalog-status");
  const categoryButtons = Array.from(document.querySelectorAll("#catalog-controls [data-category]"));
  const sortSelect = document.getElementById("sort-select");
  const cardElements = new Map();
  const activeFlipTransitions = new Map();
  let activeCategory = "all";
  let hasPlayedEntrance = false;

  grid.replaceChildren();
  PRODUCTS_DATA.forEach(function (product) {
    const template = document.createElement("template");
    template.innerHTML = renderProductCard(product, true);
    const card = template.content.firstElementChild;
    if (card) cardElements.set(product.id, card);
  });

  function cancelFlip(card) {
    const activeTransition = activeFlipTransitions.get(card.dataset.productId);
    if (!activeTransition) return;
    window.clearTimeout(activeTransition.timeoutId);
    card.removeEventListener("transitionend", activeTransition.onTransitionEnd);
    card.style.transition = "";
    card.style.transform = "";
    card.style.willChange = "";
    activeFlipTransitions.delete(card.dataset.productId);
  }

  function renderCatalog() {
    const firstRects = new Map();
    Array.from(grid.querySelectorAll(".product-card:not([hidden])")).forEach(function (card) {
      cancelFlip(card);
      firstRects.set(card.dataset.productId, card.getBoundingClientRect());
    });

    let products = PRODUCTS_DATA.filter(function (product) {
      return activeCategory === "all" || product.category === activeCategory;
    });
    if (sortSelect && sortSelect.value === "low-high") {
      products = products.slice().sort(function (first, second) {
        return first.price - second.price;
      });
    } else if (sortSelect && sortSelect.value === "high-low") {
      products = products.slice().sort(function (first, second) {
        return second.price - first.price;
      });
    }

    const visibleIds = new Set(products.map(function (product) {
      return product.id;
    }));
    const sortedAllProducts = PRODUCTS_DATA.slice();
    if (sortSelect && sortSelect.value === "low-high") {
      sortedAllProducts.sort(function (first, second) {
        return first.price - second.price;
      });
    } else if (sortSelect && sortSelect.value === "high-low") {
      sortedAllProducts.sort(function (first, second) {
        return second.price - first.price;
      });
    }

    const fragment = document.createDocumentFragment();
    sortedAllProducts.forEach(function (product) {
      const card = cardElements.get(product.id);
      if (!card) return;
      card.hidden = !visibleIds.has(product.id);
      card.style.display = card.hidden ? "none" : "";
      fragment.appendChild(card);
    });
    grid.appendChild(fragment);

    const lastRects = new Map();
    Array.from(grid.querySelectorAll(".product-card:not([hidden])")).forEach(function (card) {
      lastRects.set(card.dataset.productId, card.getBoundingClientRect());
    });

    if (!prefersReducedMotion) {
      lastRects.forEach(function (lastRect, productId) {
        const firstRect = firstRects.get(productId);
        const card = cardElements.get(productId);
        if (!firstRect || !card) return;

        const deltaX = firstRect.left - lastRect.left;
        const deltaY = firstRect.top - lastRect.top;
        if (deltaX === 0 && deltaY === 0) return;

        card.style.transition = "none";
        card.style.transform = "translate(" + deltaX + "px, " + deltaY + "px)";
        card.style.willChange = "transform";
        card.getBoundingClientRect();

        const onTransitionEnd = function (event) {
          if (event.propertyName !== "transform") return;
          cancelFlip(card);
        };
        const timeoutId = window.setTimeout(function () {
          cancelFlip(card);
        }, 450);
        activeFlipTransitions.set(productId, {
          onTransitionEnd: onTransitionEnd,
          timeoutId: timeoutId
        });
        card.addEventListener("transitionend", onTransitionEnd);
        window.requestAnimationFrame(function () {
          if (!activeFlipTransitions.has(productId)) return;
          card.style.transition = "transform 350ms cubic-bezier(0.22, 1, 0.36, 1)";
          card.style.transform = "translate(0, 0)";
        });
      });
    }
  }

  categoryButtons.forEach(function (button) {
    button.addEventListener("click", function () {
      activeCategory = button.getAttribute("data-category") || "all";
      categoryButtons.forEach(function (categoryButton) {
        categoryButton.setAttribute("aria-pressed", String(categoryButton === button));
      });
      renderCatalog();
    });
  });
  if (sortSelect) sortSelect.addEventListener("change", renderCatalog);
  attachProductAddButtons(grid, status);
  renderCatalog();

  function playEntranceAnimation() {
    if (hasPlayedEntrance) return;
    hasPlayedEntrance = true;
    if (prefersReducedMotion) return;
    Array.from(grid.querySelectorAll(".product-card:not([hidden])")).forEach(function (card, index) {
      if (typeof card.animate === "function") {
        card.animate(
          [{ opacity: 0, transform: "translateY(12px)" }, { opacity: 1, transform: "translateY(0)" }],
          { duration: 420, delay: index * 50, easing: "ease-out", fill: "both" }
        );
      }
    });
  }

  if ("IntersectionObserver" in window) {
    const entranceObserver = new IntersectionObserver(function (entries) {
      if (!entries.some(function (entry) { return entry.isIntersecting; })) return;
      playEntranceAnimation();
      entranceObserver.disconnect();
    }, { threshold: 0.1 });
    entranceObserver.observe(grid);
  } else {
    playEntranceAnimation();
  }
}

/* 模組 5：首頁、商品明細、出車地點、結帳及活動包車表單。 */
function getNextTruckDate(location) {
  const now = new Date();
  const date = new Date(now.getFullYear(), now.getMonth(), now.getDate());
  let daysAhead = (location.weekdayIndex - now.getDay() + 7) % 7;
  const startTime = location.time.split(/[–-]/)[0].trim();
  const timeParts = startTime.split(":");
  const startMinutes = Number(timeParts[0]) * 60 + Number(timeParts[1]);
  const endTime = location.time.split(/[–-]/)[1].trim().split(":");
  const endMinutes = Number(endTime[0]) * 60 + Number(endTime[1]);
  const currentMinutes = now.getHours() * 60 + now.getMinutes();

  if (daysAhead === 0 && currentMinutes > endMinutes) daysAhead = 7;
  date.setDate(date.getDate() + daysAhead);
  return {
    date: date,
    startsToday: daysAhead === 0 && currentMinutes >= startMinutes && currentMinutes <= endMinutes
  };
}

function formatTruckDate(date) {
  return (date.getMonth() + 1) + "/" + String(date.getDate()).padStart(2, "0");
}

function getNextTruckLocation() {
  return TRUCK_LOCATIONS.map(function (location) {
    const occurrence = getNextTruckDate(location);
    return {
      location: location,
      date: occurrence.date,
      startsToday: occurrence.startsToday
    };
  }).sort(function (first, second) {
    return first.date.getTime() - second.date.getTime();
  })[0];
}

function renderTodayTruckBanner() {
  const banner = document.getElementById("today-truck-banner");
  if (!banner) return;
  const nextTruck = getNextTruckLocation();
  const location = nextTruck.location;
  const prefix = nextTruck.startsToday ? "今日出車" : "最近出車";
  banner.innerHTML = '<div class="container">' +
    prefix + "｜" + location.dayLabel + " " + formatTruckDate(nextTruck.date) + " " +
    escapeHTML(location.time) + "｜" + escapeHTML(location.spotName) + "｜" +
    escapeHTML(location.address) + "｜" + escapeHTML(location.note) +
    '　<a href="locations.html">查看場次</a></div>';
}

function renderFeaturedProducts() {
  const section = document.getElementById("featured-products");
  if (!section) return;
  const grid = section.querySelector(".product-grid");
  if (!grid) return;
  const featuredProducts = PRODUCTS_DATA.filter(function (product) {
    return product.featured;
  });
  grid.innerHTML = featuredProducts.map(function (product) {
    return renderProductCard(product, true);
  }).join("");

  let status = document.getElementById("featured-cart-status");
  if (!status) {
    status = document.createElement("div");
    status.id = "featured-cart-status";
    status.setAttribute("role", "status");
    status.setAttribute("aria-live", "polite");
    grid.insertAdjacentElement("afterend", status);
  }
  attachProductAddButtons(grid, status);
}

function initHomePage() {
  renderTodayTruckBanner();
  renderFeaturedProducts();
}

function renderDetailAddons(product) {
  const fieldset = document.querySelector("#product-detail-section .add-ons");
  if (!fieldset) return;
  const legend = fieldset.querySelector("legend");
  fieldset.innerHTML = "";
  if (legend) fieldset.appendChild(legend);

  product.addons.forEach(function (addon, index) {
    const option = document.createElement("div");
    option.className = "choice-option";
    const input = document.createElement("input");
    const id = "detail-addon-" + product.id.toLowerCase() + "-" + index;
    input.type = "checkbox";
    input.id = id;
    input.name = "detail-addon";
    input.value = String(addon.price);
    input.dataset.addonName = addon.name;

    const label = document.createElement("label");
    label.htmlFor = id;
    label.textContent = addon.name + " +NT$" + addon.price;
    option.appendChild(input);
    option.appendChild(label);
    fieldset.appendChild(option);
  });
}

function initProductDetailPage() {
  const detailSection = document.getElementById("product-detail-section");
  if (!detailSection) return;

  const requestedId = new URLSearchParams(window.location.search).get("id");
  const product = getProductById(requestedId || "P01") || PRODUCTS_DATA[0];
  const title = document.getElementById("detail-title");
  const price = document.getElementById("detail-price");
  const image = document.getElementById("detail-img");
  const breadcrumb = document.getElementById("breadcrumb-current");
  const detailStatus = document.getElementById("detail-status");
  const quantityInput = document.getElementById("detail-qty");

  if (title) title.textContent = product.name;
  if (price) {
    price.dataset.basePrice = String(product.price);
    price.textContent = "NT$ " + product.price;
  }
  if (image) {
    image.src = product.image;
    image.alt = product.name + "示意照";
  }
  if (breadcrumb) breadcrumb.textContent = product.name;

  const meters = [
    { id: "smoke-meter", value: product.smokiness },
    { id: "tender-meter", value: product.tenderness },
    { id: "spice-meter", value: product.spiciness }
  ];
  meters.forEach(function (meter) {
    const element = document.getElementById(meter.id);
    if (element) element.value = meter.value;
  });

  renderDetailAddons(product);
  const addonFieldset = document.querySelector("#product-detail-section .add-ons");
  function updateDetailPrice() {
    if (!price || !addonFieldset) return;
    const selectedAddons = Array.from(addonFieldset.querySelectorAll('input[name="detail-addon"]:checked'));
    const addonTotal = selectedAddons.reduce(function (total, input) {
      return total + Number(input.value);
    }, 0);
    price.textContent = "NT$ " + (product.price + addonTotal);
  }
  if (addonFieldset) addonFieldset.addEventListener("change", updateDetailPrice);

  const guideCards = document.querySelectorAll(".storage-grid .storage-card");
  const guideValues = [
    product.storageGuide.chilled,
    product.storageGuide.frozen,
    product.storageGuide.microwave,
    product.storageGuide.airFryer
  ];
  guideCards.forEach(function (card, index) {
    const paragraph = card.querySelector("p");
    if (paragraph && guideValues[index]) paragraph.textContent = guideValues[index];
  });

  const minusButton = document.getElementById("qty-minus");
  const plusButton = document.getElementById("qty-plus");
  if (minusButton && quantityInput) {
    minusButton.addEventListener("click", function () {
      quantityInput.value = String(Math.max(1, Number(quantityInput.value) - 1));
    });
  }
  if (plusButton && quantityInput) {
    plusButton.addEventListener("click", function () {
      quantityInput.value = String(Math.min(99, Number(quantityInput.value) + 1));
    });
  }

  const addButton = document.getElementById("detail-add-cart-btn");
  if (addButton) {
    addButton.addEventListener("click", function () {
      const quantity = quantityInput
        ? Math.min(99, Math.max(1, Math.floor(Number(quantityInput.value) || 1)))
        : 1;
      if (quantityInput) quantityInput.value = String(quantity);
      const selectedAddons = addonFieldset
        ? Array.from(addonFieldset.querySelectorAll('input[name="detail-addon"]:checked')).map(function (input) {
          return {
            name: input.dataset.addonName,
            price: Number(input.value)
          };
        })
        : [];
      addToCart(product.id, quantity, selectedAddons, "加入 " + product.name);
      if (detailStatus) {
        detailStatus.dataset.state = storageUnavailable ? "warning" : "success";
        detailStatus.textContent = storageUnavailable
          ? "已暫存商品，但瀏覽器封鎖本機儲存，離開頁面後購物車可能不會保留。"
          : product.name + " 已加入購物車。";
      }
    });
  }

  const thumbnailButtons = document.querySelectorAll(".thumbnail-btn[data-image]");
  thumbnailButtons.forEach(function (button) {
    button.addEventListener("click", function () {
      if (!image) return;
      image.src = button.getAttribute("data-image");
      thumbnailButtons.forEach(function (thumbnail) {
        thumbnail.classList.toggle("active", thumbnail === button);
      });
    });
  });
}

function getTruckOccurrenceISO(location) {
  const occurrence = getNextTruckDate(location);
  const date = occurrence.date;
  const year = date.getFullYear();
  const month = String(date.getMonth() + 1).padStart(2, "0");
  const day = String(date.getDate()).padStart(2, "0");
  const startTime = location.time.split(/[–-]/)[0].trim();
  return year + "-" + month + "-" + day + "T" + startTime;
}

function renderLocationsPage() {
  const locationsList = document.getElementById("locations-list");
  if (!locationsList) return;

  TRUCK_LOCATIONS.forEach(function (location) {
    const section = document.getElementById(location.dayId);
    if (!section) return;
    const heading = section.querySelector("h2");
    const grid = section.querySelector(".day-card-grid");
    if (heading) heading.textContent = location.dayLabel + "｜" + location.spotName;
    if (!grid) return;

    const startDate = getTruckOccurrenceISO(location);
    const dateText = formatTruckDate(getNextTruckDate(location).date);
    grid.innerHTML = '<article class="location-card">' +
      '<time datetime="' + startDate + '">' + dateText + " " + escapeHTML(location.time) + "</time>" +
      "<h3>" + escapeHTML(location.spotName) + "</h3>" +
      "<p>" + escapeHTML(location.address) + "</p>" +
      "<p>" + escapeHTML(location.note) + "</p>" +
      '<button type="button" class="copy-addr-btn" data-address="' +
      escapeHTML(location.address) + '">複製地址</button> ' +
      '<a class="button" href="checkout.html?pickup=' + encodeURIComponent(location.id) +
      '">預約此場次自取</a></article>';
  });
}

function fallbackCopyText(text) {
  const textarea = document.createElement("textarea");
  textarea.value = text;
  textarea.setAttribute("readonly", "");
  textarea.style.position = "fixed";
  textarea.style.opacity = "0";
  document.body.appendChild(textarea);
  textarea.select();

  let copied = false;
  try {
    copied = document.execCommand("copy");
  } catch (error) {
    console.warn("傳統複製備援執行失敗。", error);
  }
  document.body.removeChild(textarea);
  return copied;
}

async function copyAddress(address) {
  if (navigator.clipboard && window.isSecureContext) {
    try {
      await navigator.clipboard.writeText(address);
      return true;
    } catch (error) {
      console.warn("剪貼簿 API 無法使用，改用離線複製備援。", error);
    }
  }
  return fallbackCopyText(address);
}

function initLocationInteractions() {
  const locationsList = document.getElementById("locations-list");
  const status = document.getElementById("copy-status");
  if (locationsList) {
    locationsList.addEventListener("click", async function (event) {
      const button = event.target.closest(".copy-addr-btn");
      if (!button) return;
      const address = button.getAttribute("data-address") || "";
      const copied = await copyAddress(address);
      if (!status) return;
      status.dataset.state = copied ? "success" : "error";
      status.textContent = copied
        ? "已複製地址：" + address
        : "複製失敗，請手動選取地址：" + address;
    });
  }

  const weekdayButtons = Array.from(document.querySelectorAll("#weekday-nav [data-spy-target]"));
  weekdayButtons.forEach(function (button) {
    button.addEventListener("click", function () {
      const target = document.getElementById(button.getAttribute("data-spy-target"));
      if (!target) return;
      target.scrollIntoView({
        behavior: prefersReducedMotion ? "auto" : "smooth",
        block: "start"
      });
    });
  });
}

function populatePickupOptions(select) {
  if (!select) return;
  const currentValue = new URLSearchParams(window.location.search).get("pickup") || select.value;
  select.innerHTML = '<option value="">請選擇場次</option>' +
    TRUCK_LOCATIONS.map(function (location) {
      const date = formatTruckDate(getNextTruckDate(location).date);
      const label = location.dayLabel + " " + date + "｜" + location.spotName + " " + location.time;
      return '<option value="' + escapeHTML(location.id) + '">' + escapeHTML(label) + "</option>";
    }).join("");
  if (TRUCK_LOCATIONS.some(function (location) { return location.id === currentValue; })) {
    select.value = currentValue;
  }
}

function getSelectedDeliveryMode(form) {
  const selectedMode = form.querySelector('input[name="deliveryMode"]:checked');
  return selectedMode ? selectedMode.value : "pickup";
}

function getCartSubtotal() {
  return cartState.reduce(function (total, item) {
    return total + item.unitPrice * item.qty;
  }, 0);
}

function updateCheckoutSummary() {
  const list = document.getElementById("checkout-summary-list");
  const subtotalElement = document.getElementById("checkout-subtotal");
  const shippingElement = document.getElementById("checkout-shipping-fee");
  const finalTotalElement = document.getElementById("checkout-final-total");
  const form = document.getElementById("checkout-form");
  if (!form) return;

  const subtotal = getCartSubtotal();
  const mode = getSelectedDeliveryMode(form);
  const shipping = mode === "delivery" && subtotal < 1000 ? 160 : 0;
  if (list) {
    list.innerHTML = cartState.map(function (item) {
      return "<p><span>" + escapeHTML(item.name) + " × " + item.qty +
        "</span><strong>NT$ " + (item.unitPrice * item.qty) + "</strong></p>";
    }).join("") || "<p>購物車沒有商品，請先選購餐點。</p>";
  }
  if (subtotalElement) subtotalElement.textContent = "NT$ " + subtotal;
  if (shippingElement) shippingElement.textContent = "NT$ " + shipping;
  if (finalTotalElement) finalTotalElement.textContent = "NT$ " + (subtotal + shipping);
}

function setCheckoutModeFields(form) {
  const pickupFields = document.getElementById("pickup-fields");
  const deliveryFields = document.getElementById("delivery-fields");
  const isPickup = getSelectedDeliveryMode(form) === "pickup";
  if (pickupFields) pickupFields.hidden = !isPickup;
  if (deliveryFields) deliveryFields.hidden = isPickup;

  if (!isPickup) {
    const cashPayment = form.querySelector('input[name="paymentMethod"][value="cash"]');
    const linePayment = form.querySelector('input[name="paymentMethod"][value="linepay"]');
    if (cashPayment && cashPayment.checked && linePayment) linePayment.checked = true;
  }
  updateCheckoutSummary();
}

function setFieldError(input, errorElement, message) {
  if (errorElement) errorElement.textContent = message;
  if (input) {
    if (message) input.setAttribute("aria-invalid", "true");
    else input.removeAttribute("aria-invalid");
  }
}

function generateOrderNumber() {
  const now = new Date();
  const datePart = String(now.getFullYear()).slice(-2) +
    String(now.getMonth() + 1).padStart(2, "0") +
    String(now.getDate()).padStart(2, "0");
  const randomPart = String(Math.floor(100000 + Math.random() * 900000));
  return "LS-" + datePart + "-" + randomPart;
}

function clearCartAfterOrder() {
  cartState = [];
  undoStack.length = 0;
  redoStack.length = 0;
  saveCartState();
  updateGlobalCartBadge();
  renderCartPage();
  updateHistoryButtons();
}

function initCheckoutPage() {
  const form = document.getElementById("checkout-form");
  if (!form) return;

  const pickupSelect = document.getElementById("pickup-location-select");
  const deliveryAddress = document.getElementById("delivery-address");
  const customerName = document.getElementById("customer-name");
  const customerPhone = document.getElementById("customer-phone");
  const status = document.getElementById("checkout-form-status");
  const modal = document.getElementById("order-receipt-modal");
  const orderIdOutput = document.getElementById("receipt-order-id");

  populatePickupOptions(pickupSelect);
  form.querySelectorAll('input[name="deliveryMode"]').forEach(function (input) {
    input.addEventListener("change", function () {
      setCheckoutModeFields(form);
    });
  });
  setCheckoutModeFields(form);

  form.addEventListener("submit", function (event) {
    event.preventDefault();
    const errors = [];
    const isPickup = getSelectedDeliveryMode(form) === "pickup";
    const pickupError = document.getElementById("pickup-location-error");
    const addressError = document.getElementById("delivery-address-error");
    const nameError = document.getElementById("customer-name-error");
    const phoneError = document.getElementById("customer-phone-error");

    setFieldError(customerName, nameError, "");
    setFieldError(customerPhone, phoneError, "");
    setFieldError(pickupSelect, pickupError, "");
    setFieldError(deliveryAddress, addressError, "");
    status.dataset.state = "";

    if (cartState.length === 0) {
      status.dataset.state = "error";
      status.textContent = "購物車目前沒有商品，請先回商品總覽選購。";
      const productsLink = document.querySelector('a[href="products.html"]');
      if (productsLink) productsLink.focus();
      return;
    }

    if (!customerName.value.trim()) {
      setFieldError(customerName, nameError, "請填寫訂購人姓名。");
      errors.push(customerName);
    }
    if (!/^09\d{8}$/.test(customerPhone.value.trim())) {
      setFieldError(customerPhone, phoneError, "請輸入 09 開頭的 10 碼台灣手機號碼。");
      errors.push(customerPhone);
    }
    if (isPickup && (!pickupSelect || !TRUCK_LOCATIONS.some(function (location) {
      return location.id === pickupSelect.value;
    }))) {
      setFieldError(pickupSelect, pickupError, "請選擇有效的餐車自取場次。");
      if (pickupSelect) errors.push(pickupSelect);
    }
    if (!isPickup && (!deliveryAddress || deliveryAddress.value.trim().length < 8)) {
      setFieldError(deliveryAddress, addressError, "請輸入至少 8 個字的完整宅配地址。");
      if (deliveryAddress) errors.push(deliveryAddress);
    }

    if (errors.length > 0) {
      status.dataset.state = "error";
      status.textContent = "訂購資料尚未完成，請檢查欄位提示。";
      errors[0].focus();
      return;
    }

    const orderNumber = generateOrderNumber();
    if (orderIdOutput) orderIdOutput.textContent = orderNumber;
    status.dataset.state = "success";
    status.textContent = "訂單已建立，編號 " + orderNumber + "。";
    clearCartAfterOrder();
    if (modal && typeof modal.showModal === "function") {
      modal.showModal();
    } else if (modal) {
      modal.setAttribute("open", "");
    }
  });

  const homeButton = document.getElementById("receipt-home-btn");
  if (homeButton) {
    homeButton.addEventListener("click", function () {
      if (modal && typeof modal.close === "function") {
        modal.close();
      } else if (modal) {
        modal.removeAttribute("open");
      }
      window.location.href = "index.html";
    });
  }
}

function initCateringForm() {
  const form = document.getElementById("catering-form");
  if (!form) return;

  const fields = [
    {
      input: document.getElementById("catering-name"),
      error: document.getElementById("catering-name-error"),
      validate: function (input) {
        return input.value.trim() ? "" : "請填寫聯絡人姓名。";
      }
    },
    {
      input: document.getElementById("catering-contact"),
      error: document.getElementById("catering-contact-error"),
      validate: function (input) {
        return input.value.trim() ? "" : "請填寫聯絡電話或 Line 聯絡方式。";
      }
    },
    {
      input: document.getElementById("catering-date"),
      error: document.getElementById("catering-date-error"),
      validate: function (input) {
        return input.value ? "" : "請選擇活動日期。";
      }
    },
    {
      input: document.getElementById("catering-guests"),
      error: document.getElementById("catering-guests-error"),
      validate: function (input) {
        const guests = Number(input.value);
        return Number.isInteger(guests) && guests > 0
          ? ""
          : "預估人數需為正整數。";
      }
    }
  ];
  const status = document.getElementById("catering-form-status");
  const note = document.getElementById("catering-note");
  const noteError = document.getElementById("catering-note-error");

  form.addEventListener("submit", function (event) {
    event.preventDefault();
    const invalidFields = [];
    fields.forEach(function (field) {
      const message = field.validate(field.input);
      setFieldError(field.input, field.error, message);
      if (message) invalidFields.push(field.input);
    });
    setFieldError(note, noteError, "");

    if (invalidFields.length > 0) {
      status.dataset.state = "error";
      status.textContent = "請修正標示欄位後再送出諮詢。";
      invalidFields[0].focus();
      return;
    }

    status.dataset.state = "success";
    status.textContent = "已收到您的活動包車／企業團訂需求，我們將儘快與您聯絡。";
    form.reset();
    fields.forEach(function (field) {
      setFieldError(field.input, field.error, "");
    });
  });
}

// === PART 2: 四大類互動動畫、粒子與音效引擎 ===

/* 模組 6：首頁開場時間軸與商品目錄 FLIP 換位動畫。 */
function initHeroIntroAnimation() {
  const hero = document.getElementById("hero-section");
  if (!hero) return;

  const logo = document.getElementById("brand-logo-svg");
  const paths = logo ? Array.from(logo.querySelectorAll(".draw-path")) : [];
  const headline = document.getElementById("hero-title");
  const revealTargets = [
    headline,
    hero.querySelector(".hero-lead"),
    hero.querySelector(".hero-actions"),
    hero.querySelector(".hero-controls")
  ].filter(Boolean);
  const replayButton = document.getElementById("replay-intro-btn");
  let activeTimeline = null;
  let activeAnimations = [];
  let animationRun = 0;

  function cancelCurrentAnimation() {
    animationRun += 1;
    if (activeTimeline) {
      activeTimeline.kill();
      activeTimeline = null;
    }
    activeAnimations.forEach(function (animation) {
      animation.cancel();
    });
    activeAnimations = [];
  }

  function setFinalState() {
    paths.forEach(function (path) {
      try {
        const pathLength = path.getTotalLength();
        path.style.strokeDasharray = String(pathLength);
        path.style.strokeDashoffset = "0";
      } catch (error) {
        console.warn("無法讀取品牌 SVG 路徑長度。", error);
      }
    });
    revealTargets.forEach(function (element) {
      element.style.opacity = "1";
      element.style.visibility = "visible";
      element.style.transform = "none";
    });
  }

  function prepareAnimation() {
    paths.forEach(function (path) {
      try {
        const pathLength = path.getTotalLength();
        path.style.strokeDasharray = String(pathLength);
        path.style.strokeDashoffset = String(pathLength);
      } catch (error) {
        console.warn("無法初始化品牌 SVG 描線動畫。", error);
      }
    });
    revealTargets.forEach(function (element) {
      element.style.opacity = "0";
      element.style.visibility = "hidden";
      element.style.transform = "translateY(18px)";
    });
  }

  function playNativeSequence(runId) {
    const pathAnimations = paths.filter(function (path) {
      return typeof path.animate === "function";
    }).map(function (path) {
      return path.animate(
        [
          { strokeDashoffset: path.style.strokeDasharray },
          { strokeDashoffset: "0" }
        ],
        { duration: 1200, easing: "ease-out", fill: "forwards" }
      );
    });
    activeAnimations = pathAnimations;

    Promise.all(pathAnimations.map(function (animation) {
      return animation.finished.catch(function () { return null; });
    })).then(function () {
      if (runId !== animationRun) return;
      activeAnimations = [];

      const titleAnimations = headline && typeof headline.animate === "function"
        ? [headline.animate(
          [
            { opacity: 0, visibility: "hidden", transform: "translateY(18px)" },
            { opacity: 1, visibility: "visible", transform: "translateY(0)" }
          ],
          { duration: 650, easing: "ease-out", fill: "forwards" }
        )]
        : [];
      activeAnimations = titleAnimations;
      return Promise.all(titleAnimations.map(function (animation) {
        return animation.finished.catch(function () { return null; });
      }));
    }).then(function () {
      if (runId !== animationRun) return;
      activeAnimations = [];
      const secondaryTargets = revealTargets.filter(function (element) {
        return element !== headline;
      });
      const secondaryAnimations = secondaryTargets.filter(function (element) {
        return typeof element.animate === "function";
      }).map(function (element) {
        return element.animate(
          [
            { opacity: 0, visibility: "hidden", transform: "translateY(18px)" },
            { opacity: 1, visibility: "visible", transform: "translateY(0)" }
          ],
          { duration: 650, easing: "ease-out", fill: "forwards", delay: 50 }
        );
      });
      activeAnimations = secondaryAnimations;
      return Promise.all(secondaryAnimations.map(function (animation) {
        return animation.finished.catch(function () { return null; });
      }));
    }).then(function () {
      if (runId === animationRun) activeAnimations = [];
    });
  }

  function playIntro() {
    cancelCurrentAnimation();
    if (prefersReducedMotion) {
      setFinalState();
      return;
    }

    prepareAnimation();
    if (window.gsap && typeof window.gsap.timeline === "function") {
      const gsap = window.gsap;
      paths.forEach(function (path) {
        gsap.set(path, {
          strokeDasharray: path.style.strokeDasharray,
          strokeDashoffset: path.style.strokeDashoffset
        });
      });
      gsap.set(revealTargets, { autoAlpha: 0, y: 18 });

      activeTimeline = gsap.timeline();
      if (paths.length > 0) {
        activeTimeline.to(paths, {
          strokeDashoffset: 0,
          duration: 1.2,
          stagger: 0.04,
          ease: "power2.out"
        });
      }
      if (headline) {
        activeTimeline.to(headline, {
          autoAlpha: 1,
          y: 0,
          duration: 0.65,
          ease: "power2.out"
        });
      }
      const secondaryTargets = revealTargets.filter(function (element) {
        return element !== headline;
      });
      if (secondaryTargets.length > 0) {
        activeTimeline.to(secondaryTargets, {
          autoAlpha: 1,
          y: 0,
          duration: 0.65,
          stagger: 0.05,
          ease: "power2.out"
        });
      }
      return;
    }

    if (typeof Element.prototype.animate !== "function") {
      setFinalState();
      return;
    }
    const runId = animationRun;
    playNativeSequence(runId);
  }

  if (replayButton) replayButton.addEventListener("click", playIntro);
  playIntro();
}

/* 模組 7：閱讀進度、工藝數據計數與出車章節捲動狀態。 */
function initReadingProgress() {
  const progress = document.getElementById("reading-progress");
  if (!progress) return;

  let frameRequested = false;
  function updateProgress() {
    frameRequested = false;
    const scrollableHeight = document.documentElement.scrollHeight - window.innerHeight;
    const currentScroll = window.scrollY || document.documentElement.scrollTop || 0;
    const percentage = scrollableHeight <= 0
      ? 0
      : Math.max(0, Math.min(100, (currentScroll / scrollableHeight) * 100));
    const roundedPercentage = Math.round(percentage);
    progress.style.width = percentage + "%";
    progress.setAttribute("aria-valuenow", String(roundedPercentage));
  }

  function scheduleProgressUpdate() {
    if (frameRequested) return;
    frameRequested = true;
    window.requestAnimationFrame(updateProgress);
  }

  window.addEventListener("scroll", scheduleProgressUpdate, { passive: true });
  window.addEventListener("resize", scheduleProgressUpdate);
  updateProgress();
}

function initCraftCounters() {
  const statsSection = document.getElementById("craft-stats");
  if (!statsSection) return;
  const counters = Array.from(statsSection.querySelectorAll(".stat-number[data-target]"));
  if (counters.length === 0) return;

  function setCounterFinalValue(counter) {
    const target = Number(counter.dataset.target);
    if (!Number.isFinite(target)) return;
    counter.textContent = String(target) + (counter.dataset.suffix || "");
  }

  function animateCounter(counter) {
    const target = Number(counter.dataset.target);
    if (!Number.isFinite(target)) {
      console.error("工藝數據計數器缺少有效的 data-target。", counter);
      return;
    }
    if (prefersReducedMotion) {
      setCounterFinalValue(counter);
      return;
    }

    const duration = 1500;
    const startTime = performance.now();
    function updateCounter(now) {
      const progress = Math.min(1, (now - startTime) / duration);
      const easedProgress = 1 - Math.pow(1 - progress, 3);
      const currentValue = Math.round(target * easedProgress);
      counter.textContent = String(currentValue) + (counter.dataset.suffix || "");
      if (progress < 1) {
        window.requestAnimationFrame(updateCounter);
      } else {
        setCounterFinalValue(counter);
      }
    }
    counter.textContent = "0" + (counter.dataset.suffix || "");
    window.requestAnimationFrame(updateCounter);
  }

  if (!("IntersectionObserver" in window)) {
    counters.forEach(animateCounter);
    return;
  }

  const counterObserver = new IntersectionObserver(function (entries) {
    entries.forEach(function (entry) {
      if (!entry.isIntersecting) return;
      counters.forEach(animateCounter);
      counterObserver.unobserve(entry.target);
    });
  }, { threshold: 0.35 });
  counterObserver.observe(statsSection);
}

function initLocationsScrollEffects() {
  const weekdayNav = document.getElementById("weekday-nav");
  const locationSections = Array.from(document.querySelectorAll(".location-day-section"));
  if (weekdayNav && locationSections.length > 0) {
    const weekdayButtons = Array.from(weekdayNav.querySelectorAll("[data-spy-target]"));
    if ("IntersectionObserver" in window) {
      const sectionObserver = new IntersectionObserver(function (entries) {
        entries.forEach(function (entry) {
          if (!entry.isIntersecting) return;
          weekdayButtons.forEach(function (button) {
            const isActive = button.getAttribute("data-spy-target") === entry.target.id;
            button.classList.toggle("is-active", isActive);
            if (isActive) button.setAttribute("aria-current", "location");
            else button.removeAttribute("aria-current");
          });
        });
      }, { rootMargin: "-25% 0px -55% 0px" });

      locationSections.forEach(function (section) {
        sectionObserver.observe(section);
      });
    }
  }

  const cateringBanner = document.getElementById("catering-cta");
  if (cateringBanner && "IntersectionObserver" in window) {
    const cateringObserver = new IntersectionObserver(function (entries) {
      entries.forEach(function (entry) {
        cateringBanner.classList.toggle("is-highlighted", entry.isIntersecting);
      });
    }, { threshold: 0.35 });
    cateringObserver.observe(cateringBanner);
  }
}

/* 模組 8：首頁視差層與煙燻熟成時間模擬。 */
function initHeroParallax() {
  const hero = document.getElementById("hero-section");
  if (!hero || prefersReducedMotion) return;
  const layers = Array.from(hero.querySelectorAll("[data-parallax-speed]"));
  if (layers.length === 0) return;

  const desktopQuery = window.matchMedia("(min-width: 1024px)");
  let pointerX = 0;
  let pointerY = 0;
  let frameRequested = false;

  function updateParallax() {
    frameRequested = false;
    if (!desktopQuery.matches) {
      layers.forEach(function (layer) {
        layer.style.transform = "";
      });
      return;
    }
    const heroRect = hero.getBoundingClientRect();
    layers.forEach(function (layer) {
      const speed = Number(layer.dataset.parallaxSpeed) || 0;
      const scrollOffset = -heroRect.top * speed * 0.12;
      const xOffset = pointerX * speed * 20;
      const yOffset = pointerY * speed * 20 + scrollOffset;
      layer.style.transform = "translate3d(" + xOffset + "px, " + yOffset + "px, 0)";
    });
  }

  function scheduleParallaxUpdate() {
    if (frameRequested) return;
    frameRequested = true;
    window.requestAnimationFrame(updateParallax);
  }

  hero.addEventListener("mousemove", function (event) {
    const rect = hero.getBoundingClientRect();
    pointerX = (event.clientX - rect.left) / Math.max(rect.width, 1) - 0.5;
    pointerY = (event.clientY - rect.top) / Math.max(rect.height, 1) - 0.5;
    scheduleParallaxUpdate();
  });
  hero.addEventListener("mouseleave", function () {
    pointerX = 0;
    pointerY = 0;
    scheduleParallaxUpdate();
  });
  window.addEventListener("scroll", scheduleParallaxUpdate, { passive: true });
  window.addEventListener("resize", scheduleParallaxUpdate);
  if (typeof desktopQuery.addEventListener === "function") {
    desktopQuery.addEventListener("change", scheduleParallaxUpdate);
  } else if (typeof desktopQuery.addListener === "function") {
    desktopQuery.addListener(scheduleParallaxUpdate);
  }
  scheduleParallaxUpdate();
}

function initSmokerSimulator() {
  const slider = document.getElementById("smoke-hours-slider");
  const visual = document.getElementById("smoke-meat-visual");
  const status = document.getElementById("smoke-status-text");
  if (!slider || !visual || !status) return;

  const output = document.getElementById("smoke-hours-val");
  const resetButton = document.getElementById("reset-smoke-btn");

  function updateSimulation() {
    const hours = Math.max(1, Math.min(12, Number(slider.value) || 1));
    slider.value = String(hours);
    if (output) output.value = String(hours);

    let description = "";
    if (hours <= 3) {
      visual.style.background = "linear-gradient(145deg, #f3a087 0%, #d97968 58%, #a34a3b 100%)";
      visual.style.borderColor = "#e49a88";
      visual.style.boxShadow = "inset 0 10px 24px rgba(255, 215, 191, 0.3), 0 0 18px rgba(217, 121, 104, 0.25)";
      description = "生鮮粉紅色澤，表層剛沾上淡淡果木煙香，口感仍緊實。";
    } else if (hours <= 7) {
      visual.style.background = "linear-gradient(145deg, #d99545 0%, #a95d31 56%, #68321f 100%)";
      visual.style.borderColor = "#e38c78";
      visual.style.boxShadow = "inset 0 9px 20px rgba(255, 207, 123, 0.34), 0 0 0 5px rgba(204, 93, 73, 0.32), 0 0 24px rgba(224, 159, 62, 0.35)";
      description = "琥珀金外層逐漸上色，切面形成粉紅 Smoke Ring，肉質開始柔軟。";
    } else {
      visual.style.background = "linear-gradient(145deg, #9b542b 0%, #653019 52%, #32150f 100%)";
      visual.style.borderColor = "#a74f31";
      visual.style.boxShadow = "inset 0 9px 24px rgba(255, 190, 107, 0.36), inset 0 -12px 20px rgba(30, 10, 5, 0.45), 0 0 25px rgba(217, 78, 31, 0.42)";
      description = "深焦糖色炭亮外皮完成，油脂融化並鎖住肉汁，口感軟嫩多汁。";
    }

    visual.setAttribute("aria-label", hours + " 小時煙燻肉塊熟度示意");
    status.textContent = hours + " 小時｜爐溫 85°C 恆溫。 " + description;
  }

  slider.addEventListener("input", updateSimulation);
  if (resetButton) {
    resetButton.addEventListener("click", function () {
      slider.value = "1";
      updateSimulation();
      slider.focus();
    });
  }
  updateSimulation();
}

/* 模組 9：使用 Web Audio API 即時合成營火環境音，不載入外部音檔。 */
function initAmbientCampfireAudio() {
  const button = document.getElementById("ambient-sound-btn");
  if (!button) return;

  const AudioContextConstructor = window.AudioContext || window.webkitAudioContext;
  if (!AudioContextConstructor) {
    button.disabled = true;
    button.textContent = "此瀏覽器不支援環境音";
    button.setAttribute("aria-pressed", "false");
    return;
  }

  let audioContext = null;
  let ambientSource = null;
  let ambientGain = null;
  let ambientEnabled = false;
  let crackleTimer = 0;
  let closeTimer = 0;

  function createBrownNoiseBuffer(context, duration) {
    const sampleCount = Math.max(1, Math.floor(context.sampleRate * duration));
    const buffer = context.createBuffer(1, sampleCount, context.sampleRate);
    const samples = buffer.getChannelData(0);
    let previousSample = 0;
    for (let index = 0; index < sampleCount; index += 1) {
      const whiteNoise = Math.random() * 2 - 1;
      previousSample = (previousSample + 0.025 * whiteNoise) / 1.025;
      samples[index] = Math.max(-1, Math.min(1, previousSample * 3.5));
    }
    return buffer;
  }

  function updateAudioButton(isEnabled) {
    button.setAttribute("aria-pressed", String(isEnabled));
    button.textContent = isEnabled ? "關閉營火環境音" : "開啟營火環境音";
  }

  function scheduleCrackle() {
    if (!ambientEnabled || !audioContext || audioContext.state === "closed") return;
    const delay = 280 + Math.random() * 920;
    crackleTimer = window.setTimeout(function () {
      if (!ambientEnabled || !audioContext || audioContext.state === "closed") return;

      const context = audioContext;
      const source = context.createBufferSource();
      const filter = context.createBiquadFilter();
      const gain = context.createGain();
      source.buffer = createBrownNoiseBuffer(context, 0.075);
      filter.type = "bandpass";
      filter.frequency.value = 1200 + Math.random() * 1600;
      filter.Q.value = 1.1 + Math.random() * 1.5;
      gain.gain.setValueAtTime(0.0001, context.currentTime);
      gain.gain.linearRampToValueAtTime(0.035 + Math.random() * 0.035, context.currentTime + 0.006);
      gain.gain.exponentialRampToValueAtTime(0.0001, context.currentTime + 0.065);
      source.connect(filter);
      filter.connect(gain);
      gain.connect(context.destination);
      source.onended = function () {
        source.disconnect();
        filter.disconnect();
        gain.disconnect();
      };
      source.start();
      source.stop(context.currentTime + 0.075);
      scheduleCrackle();
    }, delay);
  }

  async function startAmbientSound() {
    if (closeTimer) {
      window.clearTimeout(closeTimer);
      closeTimer = 0;
    }
    if (!audioContext || audioContext.state === "closed" || audioContext.state === "closing") {
      audioContext = new AudioContextConstructor();
      ambientSource = audioContext.createBufferSource();
      const lowPass = audioContext.createBiquadFilter();
      ambientGain = audioContext.createGain();
      ambientSource.buffer = createBrownNoiseBuffer(audioContext, 3);
      ambientSource.loop = true;
      lowPass.type = "lowpass";
      lowPass.frequency.value = 220;
      lowPass.Q.value = 0.7;
      ambientGain.gain.value = 0.0001;
      ambientSource.connect(lowPass);
      lowPass.connect(ambientGain);
      ambientGain.connect(audioContext.destination);
      ambientSource.start();
    }

    if (audioContext.state === "suspended") await audioContext.resume();
    const now = audioContext.currentTime;
    ambientGain.gain.cancelScheduledValues(now);
    ambientGain.gain.setValueAtTime(Math.max(ambientGain.gain.value, 0.0001), now);
    ambientGain.gain.linearRampToValueAtTime(0.12, now + 0.25);
    ambientEnabled = true;
    updateAudioButton(true);
    scheduleCrackle();
  }

  function stopAmbientSound() {
    const wasEnabled = ambientEnabled;
    ambientEnabled = false;
    updateAudioButton(false);
    if (crackleTimer) {
      window.clearTimeout(crackleTimer);
      crackleTimer = 0;
    }
    if (!wasEnabled && closeTimer) return;
    if (!audioContext || audioContext.state === "closed") return;
    if (!ambientGain || !ambientSource) {
      const incompleteContext = audioContext;
      audioContext = null;
      ambientSource = null;
      ambientGain = null;
      incompleteContext.close().catch(function (error) {
        console.warn("無法清理未完整建立的營火音效 AudioContext。", error);
      });
      return;
    }

    const contextToClose = audioContext;
    const sourceToStop = ambientSource;
    const gainToFade = ambientGain;
    const now = contextToClose.currentTime;
    gainToFade.gain.cancelScheduledValues(now);
    gainToFade.gain.setValueAtTime(Math.max(gainToFade.gain.value, 0.0001), now);
    gainToFade.gain.linearRampToValueAtTime(0.0001, now + 0.22);
    closeTimer = window.setTimeout(function () {
      if (audioContext !== contextToClose) return;
      try {
        sourceToStop.stop();
      } catch (error) {
        console.warn("營火音效來源已停止。", error);
      }
      contextToClose.close().catch(function (error) {
        console.warn("無法正常關閉營火音效 AudioContext。", error);
      });
      audioContext = null;
      ambientSource = null;
      ambientGain = null;
      closeTimer = 0;
    }, 280);
  }

  button.addEventListener("click", function () {
    if (ambientEnabled) {
      stopAmbientSound();
      return;
    }
    startAmbientSound().catch(function (error) {
      console.error("無法啟動營火環境音。", error);
      stopAmbientSound();
      const status = document.getElementById("smoke-status-text");
      if (status) status.textContent = "營火環境音無法啟動，請確認瀏覽器音訊權限後重試。";
    });
  });
  window.addEventListener("beforeunload", stopAmbientSound);
  updateAudioButton(false);
}

/* 模組 10：Canvas 餘燼與煙霧粒子，可關閉並在分頁隱藏時暫停。 */
function initEmberParticles() {
  const canvas = document.getElementById("ember-canvas");
  if (!canvas) return;
  const hero = document.getElementById("hero-section");
  const toggleButton = document.getElementById("toggle-particles-btn");
  const context = canvas.getContext("2d");
  if (!context) {
    console.error("目前瀏覽器無法建立餘燼 Canvas 繪圖環境。");
    if (toggleButton) toggleButton.disabled = true;
    return;
  }

  const maximumParticles = 45;
  const particles = [];
  let canvasWidth = 0;
  let canvasHeight = 0;
  let animationFrameId = 0;
  let enabled = !prefersReducedMotion;
  let pointer = null;
  let pointerResetTimer = 0;

  function resizeCanvas() {
    const bounds = canvas.getBoundingClientRect();
    const pixelRatio = Math.min(window.devicePixelRatio || 1, 2);
    canvasWidth = Math.max(1, bounds.width);
    canvasHeight = Math.max(1, bounds.height);
    canvas.width = Math.round(canvasWidth * pixelRatio);
    canvas.height = Math.round(canvasHeight * pixelRatio);
    context.setTransform(pixelRatio, 0, 0, pixelRatio, 0, 0);
    particles.length = 0;
    for (let index = 0; index < maximumParticles; index += 1) {
      particles.push(createParticle(index < 18 ? "smoke" : "ember", true));
    }
  }

  function createParticle(type, randomHeight) {
    const isSmoke = type === "smoke";
    return {
      type: type,
      x: Math.random() * Math.max(canvasWidth, 1),
      y: randomHeight ? Math.random() * Math.max(canvasHeight, 1) : canvasHeight + Math.random() * 30,
      radius: isSmoke ? 12 + Math.random() * 25 : 1 + Math.random() * 2.4,
      speedY: isSmoke ? 0.25 + Math.random() * 0.65 : 0.6 + Math.random() * 1.8,
      speedX: (Math.random() - 0.5) * (isSmoke ? 0.45 : 0.8),
      opacity: isSmoke ? 0.035 + Math.random() * 0.07 : 0.45 + Math.random() * 0.5,
      phase: Math.random() * Math.PI * 2,
      age: Math.random() * 240
    };
  }

  function updatePointer(clientX, clientY) {
    const bounds = canvas.getBoundingClientRect();
    pointer = {
      x: clientX - bounds.left,
      y: clientY - bounds.top
    };
    if (pointerResetTimer) window.clearTimeout(pointerResetTimer);
    pointerResetTimer = window.setTimeout(function () {
      pointer = null;
      pointerResetTimer = 0;
    }, 700);
  }

  function drawSmoke(particle) {
    const gradient = context.createRadialGradient(
      particle.x, particle.y, 0,
      particle.x, particle.y, particle.radius
    );
    gradient.addColorStop(0, "rgba(227, 220, 207, " + particle.opacity + ")");
    gradient.addColorStop(1, "rgba(227, 220, 207, 0)");
    context.fillStyle = gradient;
    context.beginPath();
    context.arc(particle.x, particle.y, particle.radius, 0, Math.PI * 2);
    context.fill();
  }

  function drawEmber(particle) {
    const flicker = 0.45 + (Math.sin(particle.phase + particle.age * 0.16) + 1) * 0.27;
    context.globalAlpha = Math.max(0.12, Math.min(1, particle.opacity * flicker));
    context.fillStyle = particle.age % 4 < 2 ? "#f05d2b" : "#e09f3e";
    context.shadowColor = "#f05d2b";
    context.shadowBlur = particle.radius * 5;
    context.beginPath();
    context.arc(particle.x, particle.y, particle.radius, 0, Math.PI * 2);
    context.fill();
    context.globalAlpha = 1;
    context.shadowBlur = 0;
  }

  function applyPointerWind(particle) {
    if (!pointer) return;
    const distanceX = particle.x - pointer.x;
    const distanceY = particle.y - pointer.y;
    const distance = Math.sqrt(distanceX * distanceX + distanceY * distanceY);
    if (distance <= 0 || distance > 110) return;
    const force = (110 - distance) / 110;
    particle.speedX += (distanceX / distance) * force * 0.045;
    particle.speedY -= (distanceY / distance) * force * 0.015;
  }

  function drawFrame() {
    animationFrameId = 0;
    if (!enabled || document.hidden) return;
    context.clearRect(0, 0, canvasWidth, canvasHeight);

    particles.forEach(function (particle) {
      particle.age += 1;
      applyPointerWind(particle);
      particle.x += particle.speedX;
      particle.y -= particle.speedY;
      particle.speedX *= 0.985;

      if (particle.type === "smoke") {
        particle.radius += 0.025;
        particle.opacity *= 0.998;
        drawSmoke(particle);
      } else {
        drawEmber(particle);
      }

      if (particle.y < -particle.radius || particle.x < -particle.radius || particle.x > canvasWidth + particle.radius) {
        const replacement = createParticle(particle.type, false);
        particle.x = replacement.x;
        particle.y = replacement.y;
        particle.radius = replacement.radius;
        particle.speedY = replacement.speedY;
        particle.speedX = replacement.speedX;
        particle.opacity = replacement.opacity;
        particle.phase = replacement.phase;
        particle.age = 0;
      }
    });
    animationFrameId = window.requestAnimationFrame(drawFrame);
  }

  function startAnimation() {
    if (!enabled || document.hidden || animationFrameId) return;
    animationFrameId = window.requestAnimationFrame(drawFrame);
  }

  function stopAnimation() {
    if (animationFrameId) {
      window.cancelAnimationFrame(animationFrameId);
      animationFrameId = 0;
    }
    context.clearRect(0, 0, canvasWidth, canvasHeight);
  }

  function updateToggleButton() {
    if (!toggleButton) return;
    toggleButton.setAttribute("aria-pressed", String(enabled));
    toggleButton.textContent = enabled ? "關閉粒子" : "開啟粒子";
  }

  resizeCanvas();
  updateToggleButton();
  if (enabled) startAnimation();

  if (toggleButton) {
    toggleButton.addEventListener("click", function () {
      enabled = !enabled;
      updateToggleButton();
      if (enabled) startAnimation();
      else stopAnimation();
    });
  }
  window.addEventListener("resize", resizeCanvas);
  window.addEventListener("resize", function () {
    if (enabled) startAnimation();
  });
  document.addEventListener("visibilitychange", function () {
    if (document.hidden) stopAnimation();
    else if (enabled) startAnimation();
  });

  const pointerArea = hero || canvas;
  pointerArea.addEventListener("mousemove", function (event) {
    updatePointer(event.clientX, event.clientY);
  });
  pointerArea.addEventListener("mouseleave", function () {
    pointer = null;
  });
  pointerArea.addEventListener("touchmove", function (event) {
    if (event.touches.length === 0) return;
    updatePointer(event.touches[0].clientX, event.touches[0].clientY);
  }, { passive: true });
}

function initializeSite() {
  initThemeToggle();
  initMobileMenu();
  updateGlobalCartBadge();
  initCartPage();
  initBudgetPlanner();
  initProductsCatalog();
  initHomePage();
  initProductDetailPage();
  renderLocationsPage();
  initLocationInteractions();
  initCheckoutPage();
  initCateringForm();
  initHeroIntroAnimation();
  initReadingProgress();
  initCraftCounters();
  initLocationsScrollEffects();
  initHeroParallax();
  initSmokerSimulator();
  initAmbientCampfireAudio();
  initEmberParticles();
}

if (document.readyState === "loading") {
  document.addEventListener("DOMContentLoaded", initializeSite, { once: true });
} else {
  initializeSite();
}
