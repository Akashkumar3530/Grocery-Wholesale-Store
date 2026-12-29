const MWK_AISLES = [
  { slug: 'dairy-eggs', name: 'Dairy & Eggs', img: '/images/dairy.jpg', subs: ['All', 'Milk', 'Curd & Paneer', 'Butter & Cheese', 'Eggs'] },
  { slug: 'fruits-veg', name: 'Fresh Fruits & Veg', img: '/images/fruits.jpg', subs: ['All', 'Seasonal Fruits', 'Everyday Veg', 'Onions & Potatoes'] },
  { slug: 'rice-grains', name: 'Rice & Grains', img: '/images/grains.jpg', subs: ['All', 'Basmati Rice', 'Sona Masoori', 'Kolam & Steam', 'Idli & Brown Rice'] },
  { slug: 'flours-atta', name: 'Flours & Atta', img: '/images/flour.jpg', subs: ['All', 'Chakki Atta', 'Besan & Sooji', 'Maida & Ragi'] },
  { slug: 'pulses-dals', name: 'Dals & Pulses', img: '/images/pulses.jpg', subs: ['All', 'Toor Dal', 'Moong Dal', 'Chana & Kabuli', 'Urad & Masoor'] },
  { slug: 'oils-ghee', name: 'Edible Oils & Ghee', img: '/images/oil.jpg', subs: ['All', 'Sunflower Oil', 'Groundnut Oil', 'Mustard & Gingelly', 'Ghee'] },
  { slug: 'spices-masala', name: 'Spices & Masala', img: '/images/spices.jpg', subs: ['All', 'Whole Spices', 'Chilli & Turmeric', 'Garam & Biryani Masala'] },
  { slug: 'staples', name: 'Sugar, Salt & Staples', img: '/images/staples.jpg', subs: ['All', 'Sugar & Jaggery', 'Salt', 'Poha & Rava'] },
  { slug: 'cleaning-needs', name: 'Cleaning Needs', img: '/images/cleaning.jpg', subs: ['All', 'Washing Powder', 'Dishwash', 'Floor Cleaners', 'Bath Soaps'] },
  { slug: 'coffee-tea', name: 'Coffee, Tea & Beverages', img: '/images/snacks.jpg', subs: ['All', 'Tea', 'Coffee', 'Health Drinks', 'Juices'] },
  { slug: 'snacks-biscuits', name: 'Snacks & Biscuits', img: '/images/snacks.jpg', subs: ['All', 'Biscuits', 'Namkeen', 'Noodles & Pasta'] },
  { slug: 'pooja-personal', name: 'Personal Care & Pooja', img: '/images/household.jpg', subs: ['All', 'Hair & Skin', 'Oral Care', 'Agarbatti & Camphor'] }
];

const MWK_CATALOG = [
  { productId: 201, brand: 'Amul', hsn: '0401', caseQty: 12, productName: 'Taaza Toned Milk (1L)', category: 'Dairy & Eggs', sub: 'Milk', pack: '1 L Tetra', wholesalePrice: 68, retailPrice: 74, mrp: 76, quantity: 48, img: '/images/dairy.jpg' },
  { productId: 202, brand: 'Heritage', hsn: '0403', caseQty: 24, productName: 'Thick Set Curd Tub (500g)', category: 'Dairy & Eggs', sub: 'Curd & Paneer', pack: '500 g Tub', wholesalePrice: 44, retailPrice: 52, mrp: 58, quantity: 36, img: '/images/dairy.jpg' },
  { productId: 203, brand: 'Amul', hsn: '0405', caseQty: 20, productName: 'Pasteurised Butter (500g)', category: 'Dairy & Eggs', sub: 'Butter & Cheese', pack: '500 g Block', wholesalePrice: 265, retailPrice: 285, mrp: 295, quantity: 26, img: '/images/dairy.jpg' },
  { productId: 204, brand: 'Farm Tray', hsn: '0407', caseQty: 12, productName: 'Farm Fresh Eggs (30 pcs)', category: 'Dairy & Eggs', sub: 'Eggs', pack: '30 Eggs Tray', wholesalePrice: 168, retailPrice: 195, mrp: 220, quantity: 40, img: '/images/dairy.jpg' },
  { productId: 205, brand: 'Mandi Fresh', hsn: '0803', caseQty: 10, productName: 'Yelakki & Robusta Bananas', category: 'Fresh Fruits & Veg', sub: 'Seasonal Fruits', pack: '1 Dozen', wholesalePrice: 52, retailPrice: 65, mrp: 78, quantity: 30, img: '/images/fruits.jpg' },
  { productId: 206, brand: 'Mandi Select', hsn: '0703', caseQty: 1, productName: 'Nashik Red Onions (5kg)', category: 'Fresh Fruits & Veg', sub: 'Onions & Potatoes', pack: '5 kg Mesh', wholesalePrice: 175, retailPrice: 210, mrp: 240, quantity: 40, img: '/images/fruits.jpg' },
  { productId: 207, brand: 'Mandi Select', hsn: '0701', caseQty: 1, productName: 'Agra Potatoes (5kg)', category: 'Fresh Fruits & Veg', sub: 'Onions & Potatoes', pack: '5 kg Bag', wholesalePrice: 145, retailPrice: 175, mrp: 200, quantity: 50, img: '/images/fruits.jpg' },
  { productId: 208, brand: 'India Gate', hsn: '1006', caseQty: 5, productName: 'Classic Basmati Rice (5kg)', category: 'Rice & Grains', sub: 'Basmati Rice', pack: '5 kg Bag', wholesalePrice: 540, retailPrice: 615, mrp: 720, quantity: 30, img: '/images/grains.jpg' },
  { productId: 209, brand: 'Mandi Select', hsn: '1006', caseQty: 1, productName: 'Sona Masoori Aged Rice (25kg)', category: 'Rice & Grains', sub: 'Sona Masoori', pack: '25 kg Sack', wholesalePrice: 1480, retailPrice: 1650, mrp: 1890, quantity: 22, img: '/images/grains.jpg' },
  { productId: 210, brand: 'Royal Mill', hsn: '1006', caseQty: 3, productName: 'Kolam Steam Rice (10kg)', category: 'Rice & Grains', sub: 'Kolam & Steam', pack: '10 kg Bag', wholesalePrice: 620, retailPrice: 695, mrp: 790, quantity: 18, img: '/images/grains.jpg' },
  { productId: 211, brand: 'Deccan Mill', hsn: '1006', caseQty: 1, productName: 'Idli Parboiled Rice (25kg)', category: 'Rice & Grains', sub: 'Idli & Brown Rice', pack: '25 kg Sack', wholesalePrice: 1120, retailPrice: 1260, mrp: 1420, quantity: 16, img: '/images/grains.jpg' },
  { productId: 212, brand: 'Aashirvaad', hsn: '1101', caseQty: 4, productName: 'MP Sharbati Chakki Atta (10kg)', category: 'Flours & Atta', sub: 'Chakki Atta', pack: '10 kg Bag', wholesalePrice: 395, retailPrice: 445, mrp: 498, quantity: 35, img: '/images/flour.jpg' },
  { productId: 213, brand: 'Fortune', hsn: '1106', caseQty: 20, productName: 'Chana Besan Flour (1kg)', category: 'Flours & Atta', sub: 'Besan & Sooji', pack: '1 kg Pouch', wholesalePrice: 92, retailPrice: 108, mrp: 125, quantity: 60, img: '/images/flour.jpg' },
  { productId: 214, brand: '24 Mantra', hsn: '1103', caseQty: 20, productName: 'Bombay Rava / Sooji (1kg)', category: 'Flours & Atta', sub: 'Besan & Sooji', pack: '1 kg Pack', wholesalePrice: 58, retailPrice: 68, mrp: 78, quantity: 55, img: '/images/flour.jpg' },
  { productId: 215, brand: 'Latur Agro', hsn: '0713', caseQty: 1, productName: 'Unpolished Toor Dal (30kg)', category: 'Dals & Pulses', sub: 'Toor Dal', pack: '30 kg Sack', wholesalePrice: 3600, retailPrice: 4100, mrp: 4550, quantity: 30, img: '/images/pulses.jpg' },
  { productId: 216, brand: 'Maheshwari Mill', hsn: '0713', caseQty: 30, productName: 'Yellow Moong Dal (1kg)', category: 'Dals & Pulses', sub: 'Moong Dal', pack: '1 kg Pouch', wholesalePrice: 112, retailPrice: 132, mrp: 155, quantity: 75, img: '/images/pulses.jpg' },
  { productId: 217, brand: 'Maheshwari Mill', hsn: '0713', caseQty: 30, productName: 'Kabuli Chana Bold (1kg)', category: 'Dals & Pulses', sub: 'Chana & Kabuli', pack: '1 kg Pouch', wholesalePrice: 138, retailPrice: 162, mrp: 190, quantity: 50, img: '/images/pulses.jpg' },
  { productId: 218, brand: 'Fortune', hsn: '1512', caseQty: 4, productName: 'Sunlite Sunflower Oil (5L)', category: 'Edible Oils & Ghee', sub: 'Sunflower Oil', pack: '5 L Jar', wholesalePrice: 610, retailPrice: 725, mrp: 850, quantity: 28, img: '/images/oil.jpg' },
  { productId: 219, brand: 'Kachi Ghani', hsn: '1508', caseQty: 4, productName: 'Filtered Groundnut Oil (5L)', category: 'Edible Oils & Ghee', sub: 'Groundnut Oil', pack: '5 L Tin', wholesalePrice: 1180, retailPrice: 1340, mrp: 1520, quantity: 19, img: '/images/oil.jpg' },
  { productId: 220, brand: 'Gowardhan', hsn: '0405', caseQty: 12, productName: 'Desi Cow Ghee (1L)', category: 'Edible Oils & Ghee', sub: 'Ghee', pack: '1 L Jar', wholesalePrice: 560, retailPrice: 645, mrp: 740, quantity: 24, img: '/images/oil.jpg' },
  { productId: 221, brand: 'Byadgi', hsn: '0904', caseQty: 20, productName: 'Red Chilli Powder (500g)', category: 'Spices & Masala', sub: 'Chilli & Turmeric', pack: '500 g Pack', wholesalePrice: 155, retailPrice: 185, mrp: 215, quantity: 45, img: '/images/spices.jpg' },
  { productId: 222, brand: 'Everest', hsn: '0910', caseQty: 48, productName: 'Garam Masala (200g)', category: 'Spices & Masala', sub: 'Garam & Biryani Masala', pack: '200 g Box', wholesalePrice: 92, retailPrice: 110, mrp: 128, quantity: 60, img: '/images/spices.jpg' },
  { productId: 223, brand: 'Sugar Mill', hsn: '1701', caseQty: 1, productName: 'Sulphurless M-30 Sugar (50kg)', category: 'Sugar, Salt & Staples', sub: 'Sugar & Jaggery', pack: '50 kg Sack', wholesalePrice: 2050, retailPrice: 2350, mrp: 2600, quantity: 12, img: '/images/staples.jpg' },
  { productId: 224, brand: 'Tata', hsn: '2501', caseQty: 25, productName: 'Vacuum Iodized Salt (1kg)', category: 'Sugar, Salt & Staples', sub: 'Salt', pack: '1 kg Pack', wholesalePrice: 21, retailPrice: 26, mrp: 28, quantity: 120, img: '/images/staples.jpg' },
  { productId: 225, brand: 'HUL', hsn: '3402', caseQty: 6, productName: 'Surf Excel Matic (4kg)', category: 'Cleaning Needs', sub: 'Washing Powder', pack: '4 kg Bag', wholesalePrice: 640, retailPrice: 745, mrp: 860, quantity: 32, img: '/images/cleaning.jpg' },
  { productId: 226, brand: 'Vim', hsn: '3405', caseQty: 24, productName: 'Dishwash Gel Lemon (750ml)', category: 'Cleaning Needs', sub: 'Dishwash', pack: '750 ml Bottle', wholesalePrice: 124, retailPrice: 145, mrp: 165, quantity: 44, img: '/images/cleaning.jpg' },
  { productId: 227, brand: 'Lizol', hsn: '3808', caseQty: 12, productName: 'Citrus Floor Cleaner (2L)', category: 'Cleaning Needs', sub: 'Floor Cleaners', pack: '2 L Bottle', wholesalePrice: 315, retailPrice: 365, mrp: 410, quantity: 24, img: '/images/cleaning.jpg' },
  { productId: 228, brand: 'Tata Tea', hsn: '0902', caseQty: 18, productName: 'Gold Leaf Tea (1kg)', category: 'Coffee, Tea & Beverages', sub: 'Tea', pack: '1 kg Pouch', wholesalePrice: 430, retailPrice: 495, mrp: 560, quantity: 38, img: '/images/snacks.jpg' },
  { productId: 229, brand: 'Bru', hsn: '2101', caseQty: 24, productName: 'Instant Coffee Jar (200g)', category: 'Coffee, Tea & Beverages', sub: 'Coffee', pack: '200 g Jar', wholesalePrice: 285, retailPrice: 330, mrp: 375, quantity: 42, img: '/images/snacks.jpg' },
  { productId: 230, brand: 'Haldiram', hsn: '2106', caseQty: 24, productName: 'Bhujia Sev Classic (1kg)', category: 'Snacks & Biscuits', sub: 'Namkeen', pack: '1 kg Pack', wholesalePrice: 215, retailPrice: 255, mrp: 290, quantity: 44, img: '/images/snacks.jpg' },
  { productId: 231, brand: 'Britannia', hsn: '1905', caseQty: 48, productName: 'Good Day Butter Pack (12x100g)', category: 'Snacks & Biscuits', sub: 'Biscuits', pack: '12 Pack Case', wholesalePrice: 288, retailPrice: 336, mrp: 360, quantity: 30, img: '/images/snacks.jpg' },
  { productId: 232, brand: 'Mangaldeep', hsn: '3307', caseQty: 36, productName: 'Sambrani & Camphor Combo', category: 'Personal Care & Pooja', sub: 'Agarbatti & Camphor', pack: 'Combo Pack', wholesalePrice: 85, retailPrice: 108, mrp: 125, quantity: 65, img: '/images/household.jpg' }
];

const getSessionId = () => {
  let id = sessionStorage.getItem('mwk_session_id');
  if (!id) {
    id = 'MWK-' + Math.random().toString(36).slice(2, 8).toUpperCase();
    sessionStorage.setItem('mwk_session_id', id);
  }
  return id;
};

const getMode = () => localStorage.getItem('mwk_mode') || 'wholesale';
const setMode = (m) => { localStorage.setItem('mwk_mode', m); location.reload(); };
const getBasket = () => JSON.parse(localStorage.getItem('mwk_basket') || '[]');
const saveBasket = (items) => { localStorage.setItem('mwk_basket', JSON.stringify(items)); syncBasketBadge(); };

function imgFor(p) {
  if (p.img) return p.img;
  const t = `${p.productName || ''} ${p.category || ''}`.toLowerCase();
  if (t.includes('milk') || t.includes('dairy') || t.includes('butter') || t.includes('egg') || t.includes('curd')) return '/images/dairy.jpg';
  if (t.includes('fruit') || t.includes('veg') || t.includes('onion') || t.includes('potato') || t.includes('banana')) return '/images/fruits.jpg';
  if (t.includes('atta') || t.includes('flour') || t.includes('besan') || t.includes('sooji')) return '/images/flour.jpg';
  if (t.includes('oil') || t.includes('ghee')) return '/images/oil.jpg';
  if (t.includes('dal') || t.includes('pulse') || t.includes('chana')) return '/images/pulses.jpg';
  if (t.includes('rice') || t.includes('grain')) return '/images/grains.jpg';
  if (t.includes('spice') || t.includes('masala') || t.includes('chilli')) return '/images/spices.jpg';
  if (t.includes('clean') || t.includes('surf') || t.includes('lizol') || t.includes('dishwash')) return '/images/cleaning.jpg';
  if (t.includes('tea') || t.includes('coffee') || t.includes('snack') || t.includes('bhujia') || t.includes('biscuit')) return '/images/snacks.jpg';
  if (t.includes('sugar') || t.includes('salt') || t.includes('staple')) return '/images/staples.jpg';
  return '/images/household.jpg';
}

function priceFor(p) {
  return getMode() === 'wholesale' ? Number(p.wholesalePrice || p.retailPrice || 0) : Number(p.retailPrice || 0);
}

async function fetchAllProducts() {
  let apiRows = [];
  try {
    const res = await fetch('/products');
    if (res.ok) apiRows = await res.json();
  } catch (_) {}
  const cleanedApi = (apiRows || []).filter(p => p && p.productName).map(p => ({
    ...p,
    brand: p.brand || 'Live DB',
    hsn: p.hsn || '1905',
    caseQty: p.caseQty || 1,
    pack: p.pack || 'DB Pack',
    mrp: p.mrp || Math.round(Number(p.retailPrice || 0) * 1.15),
    img: imgFor(p),
    fromDb: true
  }));
  const dbNames = new Set(cleanedApi.map(p => (p.productName || '').trim().toLowerCase()));
  const dedupCatalog = MWK_CATALOG.filter(p => !dbNames.has((p.productName || '').trim().toLowerCase()));
  return [...cleanedApi, ...dedupCatalog];
}

function stepBasket(product, delta) {
  const items = getBasket();
  const idx = items.findIndex(x => x.productId === product.productId);
  const current = idx >= 0 ? items[idx].qty : 0;
  const next = current + delta;
  if (next <= 0) {
    if (idx >= 0) items.splice(idx, 1);
  } else {
    const entry = {
      productId: product.productId,
      productName: product.productName,
      brand: product.brand || 'Kirana',
      hsn: product.hsn || '0000',
      retailPrice: Number(product.retailPrice || 0),
      wholesalePrice: Number(product.wholesalePrice || product.retailPrice || 0),
      qty: Math.min(next, Number(product.quantity || 999))
    };
    if (idx >= 0) items[idx] = entry;
    else items.push(entry);
  }
  saveBasket(items);
}

function syncBasketBadge() {
  const el = document.getElementById('basketCount');
  if (el) el.textContent = getBasket().reduce((sum, x) => sum + x.qty, 0);
}

function renderTopbar(activePage) {
  const mode = getMode();
  const header = document.getElementById('topbar');
  if (!header) return;
  header.innerHTML = `
    <div class="announce">Maheshwari Wholesale Kiranam · A-to-Z Grocery &amp; FMCG Portal · Session ${getSessionId()} · Mode: ${mode.toUpperCase()}</div>
    <div class="nav">
      <a class="brand" href="/index.html">
        <img class="brand-logo" src="/images/logo.jpg" alt="MW Maheshwari Wholesale Logo" onerror="this.style.display='none';">
        <span>
          <strong>Maheshwari Wholesale Kiranam</strong>
          <small>A-TO-Z KIRANA STOREFRONT</small>
        </span>
      </a>
      <nav class="links">
        <a href="/index.html" class="${activePage === 'home' ? 'active' : ''}">Portal</a>
        <a href="/categories.html" class="${activePage === 'categories' ? 'active' : ''}">A-to-Z Index</a>
        <a href="/aisle.html?slug=rice-grains" class="${activePage === 'rice' ? 'active' : ''}">Rice</a>
        <a href="/aisle.html?slug=dairy-eggs" class="${activePage === 'dairy' ? 'active' : ''}">Dairy</a>
        <a href="/admin.html" class="${activePage === 'admin' ? 'active' : ''}">SKU Desk</a>
      </nav>
      <form class="search-wrap" action="/aisle.html" method="get">
        <input name="q" placeholder="Search dairy, fruits, rice, atta, dal, oil, masala, tea...">
        <button type="submit">Find</button>
      </form>
      <div class="mode">
        <button class="${mode === 'wholesale' ? 'active' : ''}" onclick="setMode('wholesale')">Wholesale</button>
        <button class="${mode === 'retail' ? 'active' : ''}" onclick="setMode('retail')">Retail</button>
      </div>
      <a class="basket-link" href="/basket.html">Bill Sheet (<span id="basketCount">0</span>)</a>
    </div>
  `;
  syncBasketBadge();
}

function productCardHtml(p) {
  const mode = getMode();
  const price = priceFor(p);
  const mrp = Math.max(price, Number(p.mrp || Math.round(Number(p.retailPrice || price) * 1.15)));
  const off = mrp > price ? Math.round(((mrp - price) / mrp) * 100) : 0;
  const qty = getBasket().find(x => x.productId === p.productId)?.qty || 0;
  const encoded = encodeURIComponent(JSON.stringify({
    productId: p.productId, productName: p.productName, brand: p.brand, hsn: p.hsn,
    retailPrice: p.retailPrice, wholesalePrice: p.wholesalePrice, quantity: p.quantity
  }));
  const action = qty === 0
    ? `<button class="add-btn" onclick="stepBasket(JSON.parse(decodeURIComponent('${encoded}')),1); location.reload();">+ Add to Bill (${mode === 'wholesale' ? 'WS' : 'RET'})</button>`
    : `<div class="stepper"><button onclick="stepBasket(JSON.parse(decodeURIComponent('${encoded}')),-1); location.reload();">-</button><span>${qty}</span><button onclick="stepBasket(JSON.parse(decodeURIComponent('${encoded}')),1); location.reload();">+</button></div>`;
  return `
    <article class="card">
      <a href="/product.html?id=${p.productId}">
        <img src="${imgFor(p)}" alt="${p.productName}" onerror="this.onerror=null;this.src='/images/default.png';">
        <div class="meta-top"><span class="badge">${p.category || 'Kirana'}</span><span class="brand-tag">${p.fromDb ? 'DB #' + p.productId : (p.brand || 'Kirana')}</span></div>
        <div class="title">${p.productName}</div>
        <div class="pack">${p.pack || 'Standard Pack'} · HSN ${p.hsn || '0000'} · Stock ${p.quantity ?? 0}</div>
        <div class="slab"><span>WS: ₹${p.wholesalePrice}</span><span>RET: ₹${p.retailPrice}</span><span>Case: ${p.caseQty || 1}</span></div>
        <div class="prices">
          <span class="price">₹${price}</span>
          <span class="mrp">₹${mrp}</span>
          ${off ? `<span class="off">${off}% off</span>` : ''}
        </div>
      </a>
      ${action}
    </article>
  `;
}

function reorderFromOrder(order) {
  const current = getBasket();
  for (const item of (order.items || [])) {
    const idx = current.findIndex(x => x.productId === item.productId);
    const addQty = Number(item.quantity || 1);
    if (idx >= 0) {
      current[idx].qty += addQty;
    } else {
      current.push({
        productId: item.productId,
        productName: item.productName,
        brand: 'DB Reorder',
        hsn: '0000',
        retailPrice: Number(item.unitPrice || 0),
        wholesalePrice: Number(item.unitPrice || 0),
        qty: addQty
      });
    }
  }
  saveBasket(current);
  location.href = '/basket.html';
}

const MWK_CATEGORY_ALIASES = {
  'grains': 'Rice & Grains',
  'pulses': 'Dals & Pulses',
  'oils': 'Edible Oils & Ghee',
  'staples': 'Sugar, Salt & Staples'
};

function normalizeCategory(cat) {
  const raw = (cat || '').trim();
  return MWK_CATEGORY_ALIASES[raw.toLowerCase()] || raw || 'Uncategorized';
}

function gstRateForCategory(cat) {
  const c = normalizeCategory(cat).toLowerCase();
  if (c.includes('dairy') || c.includes('fresh') || c.includes('rice') || c.includes('flour') || c.includes('dal') || c.includes('sugar')) return 0.0;
  if (c.includes('oil') || c.includes('spice') || c.includes('tea') || c.includes('coffee') || c.includes('snack')) return 0.05;
  return 0.18;
}

function exportProductsCsv(rows) {
  const header = ['productId', 'productName', 'category', 'quantity', 'wholesalePrice', 'retailPrice'];
  const esc = v => `"${String(v ?? '').replaceAll('"', '""')}"`;
  const lines = [header.join(','), ...rows.map(p => header.map(k => esc(p[k])).join(','))];
  const blob = new Blob([lines.join('\n')], { type: 'text/csv;charset=utf-8;' });
  const url = URL.createObjectURL(blob);
  const a = document.createElement('a');
  a.href = url;
  a.download = 'maheshwari-inventory.csv';
  a.click();
  URL.revokeObjectURL(url);
}

window.mwkImageForProduct = mwkImageForProduct;

function mwkSafeImgAttrs(product) {
  const src = typeof mwkImageForProduct === 'function' ? mwkImageForProduct(product) : '/images/default.png';
  return `src="${src}" onerror="this.onerror=null;this.src='/images/default.png';"`;
}
window.mwkSafeImgAttrs = mwkSafeImgAttrs;

const MWK_CATEGORY_IMAGES = {
  'dairy & eggs': '/images/dairy.jpg',
  'dairy': '/images/dairy.jpg',
  'milk': '/images/dairy.jpg',
  'egg': '/images/dairy.jpg',
  'fresh fruits & veg': '/images/fruits.jpg',
  'fruits': '/images/fruits.jpg',
  'veg': '/images/fruits.jpg',
  'onion': '/images/fruits.jpg',
  'flours & atta': '/images/flour.jpg',
  'flour': '/images/flour.jpg',
  'atta': '/images/flour.jpg',
  'spices & masala': '/images/spices.jpg',
  'spices': '/images/spices.jpg',
  'masala': '/images/spices.jpg',
  'cleaning needs': '/images/cleaning.jpg',
  'cleaning': '/images/cleaning.jpg',
  'snacks & biscuits': '/images/snacks.jpg',
  'snacks': '/images/snacks.jpg',
  'personal care & pooja': '/images/household.jpg',
  'household': '/images/household.jpg',
  'sugar, salt & staples': '/images/sugar.jpg',
  'sugar': '/images/sugar.jpg',
  'salt': '/images/sugar.jpg',
  'rice & grains': '/images/basmati-rice.jpg',
  'grains': '/images/grains.jpg',
  'dals & pulses': '/images/toor-dal.jpg',
  'pulses': '/images/pulses.jpg',
  'edible oils & ghee': '/images/oil.jpg',
  'oil': '/images/oil.jpg'
};

function mwkImageForProduct(p) {
  const cat = normalizeCategory(p?.category || '').toLowerCase();
  const name = String(p?.productName || '').toLowerCase();
  const hay = `${cat} ${name}`.trim();
  for (const [k, src] of Object.entries(MWK_CATEGORY_IMAGES)) {
    if (hay.includes(k)) return src;
  }
  return p?.imageUrl || '/images/default.png';
}
window.mwkImageForProduct = mwkImageForProduct;


const MWK_AISLE_IMAGES = {
  'dairy-eggs': '/images/dairy.jpg',
  'fresh-fruits-veg': '/images/fruits.jpg',
  'rice-grains': '/images/basmati-rice.jpg',
  'flours-atta': '/images/flour.jpg',
  'dals-pulses': '/images/toor-dal.jpg',
  'edible-oils-ghee': '/images/oil.jpg',
  'spices-masala': '/images/spices.jpg',
  'sugar-salt-staples': '/images/sugar.jpg',
  'cleaning-needs': '/images/cleaning.jpg',
  'coffee-tea-beverages': '/images/snacks.jpg',
  'snacks-biscuits': '/images/snacks.jpg',
  'personal-care-pooja': '/images/household.jpg'
};

function mwkImageForAisle(slugOrName) {
  const key = String(slugOrName || '').toLowerCase().trim()
    .replace(/[^a-z0-9]+/g, '-').replace(/^-|-$/g, '');
  if (MWK_AISLE_IMAGES[key]) return MWK_AISLE_IMAGES[key];
  for (const [k, src] of Object.entries(MWK_AISLE_IMAGES)) {
    if (key.includes(k) || k.includes(key)) return src;
  }
  return '/images/default.png';
}
window.mwkImageForAisle = mwkImageForAisle;


const MWK_SKU_IMAGES = {
  'amul taaza': '/images/dairy.jpg',
  'curd': '/images/dairy.jpg',
  'butter': '/images/dairy.jpg',
  'eggs': '/images/dairy.jpg',
  'onions': '/images/fruits.jpg',
  'atta': '/images/flour.jpg',
  'garam masala': '/images/spices.jpg',
  'surf excel': '/images/cleaning.jpg',
  'tea': '/images/snacks.jpg',
  'bhujia': '/images/snacks.jpg'
};

function mwkResolveSkuImage(product) {
  if (product && typeof product.imageUrl === 'string' && product.imageUrl.trim()) {
    return product.imageUrl.trim();
  }
  const name = String(product?.productName || '').toLowerCase();
  for (const [needle, src] of Object.entries(MWK_SKU_IMAGES)) {
    if (name.includes(needle)) return src;
  }
  return typeof mwkImageForProduct === 'function'
    ? mwkImageForProduct(product)
    : '/images/default.png';
}
window.mwkResolveSkuImage = mwkResolveSkuImage;

window.mwkPrintKhataBill = function () {
  const mode = (typeof getMode === 'function' ? getMode() : (localStorage.getItem('mwk_mode') || 'wholesale')).toLowerCase();
  const items = typeof getBasket === 'function' ? getBasket() : [];
  const rowsHtml = items.length
    ? items.map(it => {
        const unit = mode === 'wholesale' ? Number(it.wholesalePrice || it.retailPrice || 0) : Number(it.retailPrice || 0);
        const line = unit * Number(it.qty || 0);
        return `<tr><td>${it.productName}</td><td>${it.hsn || '-'}</td><td>${it.qty}</td><td>₹${unit}</td><td>₹${line}</td></tr>`;
      }).join('')
    : '<tr><td colspan="5">Basket is empty — add items before printing Khata bill.</td></tr>';
  const total = items.reduce((s, it) => {
    const unit = mode === 'wholesale' ? Number(it.wholesalePrice || it.retailPrice || 0) : Number(it.retailPrice || 0);
    return s + unit * Number(it.qty || 0);
  }, 0);
  const w = window.open('', '_blank', 'width=520,height=700');
  if (!w) return;
  w.document.write(`<!doctype html><html><head><title>Khata Bill</title><style>
    body{font-family:monospace;padding:16px;color:#111}table{width:100%;border-collapse:collapse;margin-top:10px}
    th,td{border-bottom:1px dashed #666;padding:6px 4px;text-align:left;font-size:12px}
    @media print{button{display:none}}
  </style></head><body>
    <h3>Maheshwari Wholesale Kiranam</h3>
    <div>Mode: ${mode.toUpperCase()} · ${new Date().toLocaleString()}</div>
    <table><thead><tr><th>Item</th><th>HSN</th><th>Qty</th><th>Rate</th><th>Amt</th></tr></thead><tbody>${rowsHtml}</tbody></table>
    <h4>Total: ₹${total}</h4>
    <button onclick="window.print()">Print / Save PDF</button>
  </body></html>`);
  w.document.close();
};

window.mwkToggleSlab = function () {
  const cur = (localStorage.getItem('mwk_mode') || 'wholesale').toLowerCase();
  const next = cur === 'wholesale' ? 'retail' : 'wholesale';
  localStorage.setItem('mwk_mode', next);
  if (typeof renderTopbar === 'function') {
    const active = document.body.dataset.page || 'home';
    renderTopbar(active);
  }
  document.dispatchEvent(new CustomEvent('mwk:mode-change', { detail: { mode: next } }));
};

window.mwkMarginBadge = function (p) {
  const ws = Number(p.wholesalePrice || p.retailPrice || 0);
  const ret = Number(p.retailPrice || ws || 0);
  if (!ws || !ret || ret <= ws) return '';
  const diff = (ret - ws).toFixed(0);
  const pct = Math.round(((ret - ws) / ret) * 100);
  return `Save \u20B9${diff} (${pct}%)`;
};
