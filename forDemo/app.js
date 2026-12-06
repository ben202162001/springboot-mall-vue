const mockMember = {
  userId: 1,
  userName: '示範會員',
  phoneNumber: '111',
  password: '111',
  createTime: '2026-01-01',
  editTime: '2026-12-05'
};

const mockProducts = [
  { product_id: 101, product_name: '經典運動鞋', category: '服飾', price: 2480, description: '輕量舒適，適合日常與運動穿著。', stock: 18, brand: 'Demo Run', toneA: '#2563eb', toneB: '#60a5fa', mark: 'S' },
  { product_id: 102, product_name: '智慧手錶', category: '3C', price: 3990, description: '支援通知、心率與活動紀錄。', stock: 12, brand: 'Demo Tech', toneA: '#7c3aed', toneB: '#c084fc', mark: 'W' },
  { product_id: 103, product_name: '無線耳機', category: '3C', price: 1890, description: '降噪無線耳機，提供長時間聆聽。', stock: 25, brand: 'Demo Audio', toneA: '#0891b2', toneB: '#67e8f9', mark: 'A' },
  { product_id: 104, product_name: '極簡背包', category: '配件', price: 1290, description: '可容納筆電與個人物品的多功能背包。', stock: 30, brand: 'Demo Carry', toneA: '#ea580c', toneB: '#fdba74', mark: 'B' },
  { product_id: 105, product_name: '不鏽鋼保溫瓶', category: '生活', price: 680, description: '長效保溫，方便隨身攜帶。', stock: 44, brand: 'Demo Life', toneA: '#0f766e', toneB: '#5eead4', mark: 'T' },
  { product_id: 106, product_name: '機械鍵盤', category: '3C', price: 2790, description: '完整尺寸鍵盤，適合工作與遊戲。', stock: 16, brand: 'Demo Key', toneA: '#be123c', toneB: '#fb7185', mark: 'K' },
  { product_id: 107, product_name: '純棉 T-shirt', category: '服飾', price: 590, description: '柔軟透氣，提供日常舒適穿著。', stock: 50, brand: 'Demo Wear', toneA: '#4d7c0f', toneB: '#bef264', mark: 'T' },
  { product_id: 108, product_name: '桌面檯燈', category: '生活', price: 980, description: '可調光檯燈，適合閱讀與辦公。', stock: 22, brand: 'Demo Light', toneA: '#b45309', toneB: '#fcd34d', mark: 'L' }
];

const mockOrders = [
  {
    buy_date: '2026-12-01T10:30:00.000Z',
    product_id: 101,
    product_name: '經典運動鞋',
    quantity: 2,
    total_price: 4960,
    remark: '測試訂單：送到辦公室',
    toneA: '#2563eb',
    toneB: '#60a5fa',
    mark: 'S'
  },
  {
    buy_date: '2026-11-28T15:45:00.000Z',
    product_id: 103,
    product_name: '無線耳機',
    quantity: 1,
    total_price: 1890,
    remark: '測試訂單：無線降噪款',
    toneA: '#0891b2',
    toneB: '#67e8f9',
    mark: 'A'
  },
  {
    buy_date: '2026-11-20T09:10:00.000Z',
    product_id: 105,
    product_name: '不鏽鋼保溫瓶',
    quantity: 3,
    total_price: 2040,
    remark: '測試訂單：請包裝成禮盒',
    toneA: '#0f766e',
    toneB: '#5eead4',
    mark: 'T'
  },
  {
    buy_date: '2026-11-15T14:20:00.000Z',
    product_id: 106,
    product_name: '機械鍵盤',
    quantity: 1,
    total_price: 2790,
    remark: '測試訂單：茶軸鍵盤',
    toneA: '#be123c',
    toneB: '#fb7185',
    mark: 'K'
  },
  {
    buy_date: '2026-11-08T11:05:00.000Z',
    product_id: 104,
    product_name: '極簡背包',
    quantity: 2,
    total_price: 2580,
    remark: '測試訂單：深色款優先',
    toneA: '#ea580c',
    toneB: '#fdba74',
    mark: 'B'
  }
];

const app = document.querySelector('#app');
const sessionArea = document.querySelector('#sessionArea');

const state = {
  user: null,
  orders: mockOrders.map((order) => ({ ...order })),
  productFilters: {
    category: '',
    lowPrice: 0,
    highPrice: 0,
    limit: 10,
    offset: 0,
    sort: ''
  }
};

let sessionInitialized = false;

const formatPrice = (price) => new Intl.NumberFormat('zh-TW', {
  style: 'currency',
  currency: 'TWD',
  maximumFractionDigits: 0
}).format(price);

const escapeHtml = (value) => String(value)
  .replaceAll('&', '&amp;')
  .replaceAll('<', '&lt;')
  .replaceAll('>', '&gt;')
  .replaceAll('"', '&quot;')
  .replaceAll("'", '&#039;');

function loadSession() {
  if (sessionInitialized) {
    return;
  }

  sessionInitialized = true;
  state.user = null;
  localStorage.removeItem('forDemoUser');

  try {
    const savedOrders = JSON.parse(localStorage.getItem('forDemoOrders'));
    if (Array.isArray(savedOrders) && savedOrders.length > 0) {
      const testOrderKeys = new Set(mockOrders.map((order) => `${order.product_id}-${order.buy_date}-${order.quantity}`));
      const mergedOrders = [...mockOrders.map((order) => ({ ...order }))];

      savedOrders.forEach((order) => {
        const key = `${order.product_id}-${order.buy_date}-${order.quantity}`;
        if (!testOrderKeys.has(key)) {
          mergedOrders.unshift(order);
        }
      });

      state.orders = mergedOrders;
    } else {
      state.orders = mockOrders.map((order) => ({ ...order }));
    }
  } catch (error) {
    state.orders = mockOrders.map((order) => ({ ...order }));
  }
}

function saveSession() {
  try {
    localStorage.setItem('forDemoUser', JSON.stringify(state.user));
    localStorage.setItem('forDemoOrders', JSON.stringify(state.orders));
  } catch (error) {
    console.warn('Demo localStorage 不可用，將僅保留在目前頁面。');
  }
}

function routeTo(route) {
  const routes = {
    home: '/',
    login: '/Login',
    register: '/register',
    products: '/product',
    profile: '/members/profile',
    orders: `/members/${state.user?.phoneNumber || '111'}/orders`
  };
  window.location.hash = routes[route] || route;
}

function renderSession() {
  if (state.user) {
    sessionArea.innerHTML = `
      <div class="user-chip">
        <button type="button" class="profile-button" data-route="profile">
          <span class="avatar">${escapeHtml(state.user.userName.charAt(0).toUpperCase())}</span>
          <span class="profile-name">Hi, ${escapeHtml(state.user.userName)}</span>
        </button>
        <button type="button" class="logout-button" id="logoutButton">登出</button>
      </div>
    `;
    document.querySelector('#logoutButton').addEventListener('click', () => {
      state.user = null;
      saveSession();
      renderSession();
      routeTo('home');
    });
  } else {
    sessionArea.innerHTML = `
      <div class="guest-actions">
        <button type="button" class="login-link" data-route="login">登入</button>
        <button type="button" class="register-link" data-route="register">註冊</button>
      </div>
    `;
  }

  bindRouteButtons();
}

function setMain(content) {
  app.innerHTML = content;
  app.focus();
  bindRouteButtons();
  bindForms();
  bindInteractiveButtons();
}

function bindRouteButtons() {
  document.querySelectorAll('[data-route]').forEach((button) => {
    button.addEventListener('click', () => routeTo(button.dataset.route));
  });
}

function bindForms() {
  document.querySelectorAll('[data-submit]').forEach((form) => {
    form.addEventListener('submit', (event) => {
      event.preventDefault();
      const handler = form.dataset.submit;
      if (handler === 'login') submitLogin(form);
      if (handler === 'register') submitRegister(form);
      if (handler === 'profile') submitProfile(form);
      if (handler === 'products') submitProductSearch(form);
    });
  });
}

function bindInteractiveButtons() {
  document.querySelectorAll('[data-product-id]').forEach((button) => {
    button.addEventListener('click', () => {
      window.location.hash = `/OrderHome/${button.dataset.productId}`;
    });
  });

  document.querySelectorAll('[data-page-offset]').forEach((button) => {
    button.addEventListener('click', () => {
      state.productFilters.offset = Number(button.dataset.pageOffset);
      renderProducts();
    });
  });

  document.querySelectorAll('[data-purchase-product]').forEach((button) => {
    button.addEventListener('click', () => purchaseProduct(Number(button.dataset.purchaseProduct)));
  });

  const profileName = document.querySelector('#profileName');
  if (profileName) {
    const saveButton = document.querySelector('#saveProfileButton');
    profileName.addEventListener('input', () => {
      saveButton.disabled = profileName.value.trim() === profileName.dataset.originalName;
      const message = document.querySelector('#profileMessage');
      message.textContent = '';
      message.className = 'message';
    });
  }

  document.querySelectorAll('[data-delete-account]').forEach((button) => {
    button.addEventListener('click', deleteAccount);
  });
}

function renderHome() {
  setMain(document.querySelector('#homeTemplate').innerHTML);
}

function renderLogin() {
  setMain(`
    <section class="auth-card">
      <p class="eyebrow">Member Login</p>
      <h1>會員登入</h1>
      <form class="form-grid" data-submit="login">
        <div class="form-group">
          <label for="phoneNumber">手機號碼</label>
          <input id="phoneNumber" name="phoneNumber" type="text" value="111" autocomplete="username" required>
        </div>
        <div class="form-group">
          <label for="password">密碼</label>
          <input id="password" name="password" type="password" value="111" autocomplete="current-password" required>
        </div>
        <button class="primary" type="submit">登入</button>
      </form>
      <p id="loginMessage" class="message">示範帳號：111 / 111</p>
    </section>
  `);
}

function submitLogin(form) {
  const data = new FormData(form);
  const phoneNumber = data.get('phoneNumber').trim();
  const password = data.get('password');
  const message = document.querySelector('#loginMessage');

  if (phoneNumber !== mockMember.phoneNumber || password !== mockMember.password) {
    message.className = 'message error';
    message.textContent = '登入失敗：請使用 111 / 111';
    return;
  }

  state.user = { ...mockMember };
  saveSession();
  renderSession();
  message.className = 'message success';
  message.textContent = '登入成功，正在取得會員資料...';

  window.setTimeout(() => routeTo('home'), 400);
}

function renderRegister() {
  setMain(`
    <section class="auth-card">
      <p class="eyebrow">Member Register</p>
      <h1>註冊會員</h1>
      <form class="form-grid" data-submit="register">
        <div class="form-group">
          <label for="registerName">會員名稱</label>
          <input id="registerName" name="userName" type="text" placeholder="請輸入名稱" required>
        </div>
        <div class="form-group">
          <label for="registerPhone">手機號碼</label>
          <input id="registerPhone" name="phoneNumber" type="text" placeholder="請輸入手機號碼" required>
        </div>
        <div class="form-group">
          <label for="registerPassword">密碼</label>
          <input id="registerPassword" name="password" type="password" placeholder="請輸入密碼" required>
        </div>
        <button class="primary" type="submit">註冊</button>
      </form>
      <p id="registerMessage" class="message"></p>
      <p class="login-prompt">
        已經是會員？
        <button class="text-button" type="button" data-route="login">前往登入</button>
      </p>
    </section>
  `);
}

function submitRegister(form) {
  const data = new FormData(form);
  const message = document.querySelector('#registerMessage');
  const userName = String(data.get('userName') || '').trim();
  const phoneNumber = String(data.get('phoneNumber') || '').trim();
  const password = String(data.get('password') || '');

  if (!userName || !phoneNumber || !password) {
    message.className = 'message error';
    message.textContent = '請完整填寫註冊資料';
    return;
  }

  message.className = 'message success';
  message.textContent = '註冊成功（Demo）。請使用示範帳號 111 登入。';
  form.reset();
  window.setTimeout(() => routeTo('login'), 900);
}

function getFilteredProducts() {
  const filters = state.productFilters;
  let results = [...mockProducts];

  if (filters.category) {
    results = results.filter((product) => product.category.includes(filters.category));
  }
  if (filters.lowPrice > 0) {
    results = results.filter((product) => product.price >= filters.lowPrice);
  }
  if (filters.highPrice > 0) {
    results = results.filter((product) => product.price <= filters.highPrice);
  }
  if (filters.sort === 'price') {
    results.sort((a, b) => a.price - b.price);
  } else if (filters.sort === '-price') {
    results.sort((a, b) => b.price - a.price);
  }

  return results;
}

function renderProducts() {
  const filters = state.productFilters;
  const allResults = getFilteredProducts();
  const limit = Math.max(1, Number(filters.limit) || 10);
  const offset = Math.max(0, Number(filters.offset) || 0);
  const results = allResults.slice(offset, offset + limit);
  const totalPages = Math.max(1, Math.ceil(allResults.length / limit));
  const currentPage = Math.floor(offset / limit) + 1;

  setMain(`
    <section class="product-layout">
      <aside class="filter-panel">
        <p class="eyebrow">Product Search</p>
        <h2>商品篩選</h2>
        <form class="form-grid" data-submit="products">
          <div class="form-group">
            <label for="category">商品分類</label>
            <input id="category" name="category" type="text" value="${escapeHtml(filters.category)}" placeholder="例如：3C、生活">
          </div>
          <div class="price-row">
            <div class="form-group">
              <label for="lowPrice">最低價格</label>
              <input id="lowPrice" name="lowPrice" type="number" min="0" value="${filters.lowPrice}">
            </div>
            <div class="form-group">
              <label for="highPrice">最高價格</label>
              <input id="highPrice" name="highPrice" type="number" min="0" value="${filters.highPrice}">
            </div>
          </div>
          <div class="price-row">
            <div class="form-group">
              <label for="limit">每頁數量</label>
              <input id="limit" name="limit" type="number" min="1" value="${limit}">
            </div>
            <div class="form-group">
              <label for="offset">起始筆數</label>
              <input id="offset" name="offset" type="number" min="0" value="${offset}">
            </div>
          </div>
          <div class="form-group">
            <label for="sort">排序方式</label>
            <select id="sort" name="sort">
              <option value="" ${filters.sort === '' ? 'selected' : ''}>預設排序</option>
              <option value="price" ${filters.sort === 'price' ? 'selected' : ''}>價格由低到高</option>
              <option value="-price" ${filters.sort === '-price' ? 'selected' : ''}>價格由高到低</option>
            </select>
          </div>
          <button class="primary search-button" type="submit">搜尋商品</button>
        </form>
      </aside>

      <div>
        <div class="content-header">
          <div>
            <p class="eyebrow">Mall Collection</p>
            <h1>商品列表</h1>
          </div>
          <div class="result-summary">共 ${allResults.length} 件商品</div>
        </div>

        ${results.length ? `
          <div class="product-grid">
            ${results.map((product) => `
              <article class="product-card">
                <div class="product-image" style="--tone-a:${product.toneA};--tone-b:${product.toneB}">${escapeHtml(product.mark)}</div>
                <div class="product-info">
                  <div class="product-meta">
                    <span class="category-pill">${escapeHtml(product.category)}</span>
                    <span>#${product.product_id}</span>
                  </div>
                  <h3>${escapeHtml(product.product_name)}</h3>
                  <p>${escapeHtml(product.description)}</p>
                  <div class="product-footer">
                    <strong class="price">${formatPrice(product.price)}</strong>
                    <button class="outline" type="button" data-product-id="${product.product_id}">查看商品</button>
                  </div>
                </div>
              </article>
            `).join('')}
          </div>
        ` : `<div class="empty-state">找不到符合條件的商品，請調整篩選條件。</div>`}

        ${allResults.length ? `
          <div class="pagination">
            <button class="outline" type="button" data-page-offset="${Math.max(0, offset - limit)}" ${offset === 0 ? 'disabled' : ''}>上一頁</button>
            <span>第 ${currentPage} / ${totalPages} 頁</span>
            <button class="outline" type="button" data-page-offset="${offset + limit}" ${offset + limit >= allResults.length ? 'disabled' : ''}>下一頁</button>
          </div>
        ` : ''}
      </div>
    </section>
  `);
}

function submitProductSearch(form) {
  const data = new FormData(form);
  state.productFilters.category = data.get('category').trim();
  state.productFilters.lowPrice = Number(data.get('lowPrice') || 0);
  state.productFilters.highPrice = Number(data.get('highPrice') || 0);
  state.productFilters.limit = Math.max(1, Number(data.get('limit')) || 10);
  state.productFilters.offset = Math.max(0, Number(data.get('offset')) || 0);
  state.productFilters.sort = data.get('sort');
  renderProducts();
}

function renderProductDetail(productId) {
  const product = mockProducts.find((item) => item.product_id === productId);
  if (!product) {
    setMain('<div class="empty-state"><h1>找不到商品</h1><button class="outline" type="button" data-route="products">返回商品列表</button></div>');
    return;
  }

  setMain(`
    <section class="detail-layout">
      <div class="detail-image" style="--tone-a:${product.toneA};--tone-b:${product.toneB}">${escapeHtml(product.mark)}</div>
      <div class="detail-info">
        <p class="eyebrow">${escapeHtml(product.category)} #${product.product_id}</p>
        <h1>${escapeHtml(product.product_name)}</h1>
        <p class="description">${escapeHtml(product.description)}</p>
        <div class="detail-specs">
          <div><span>品牌</span><strong>${escapeHtml(product.brand)}</strong></div>
          <div><span>庫存</span><strong>${product.stock} 件</strong></div>
          <div><span>分類</span><strong>${escapeHtml(product.category)}</strong></div>
          <div><span>商品編號</span><strong>${product.product_id}</strong></div>
        </div>
        <h2 class="price">${formatPrice(product.price)}</h2>
        ${state.user ? `
          <div class="purchase-row">
            <div class="form-group">
              <label for="quantity">購買數量</label>
              <input id="quantity" type="number" min="1" max="${product.stock}" value="1">
            </div>
            <button class="primary" type="button" data-purchase-product="${product.product_id}">下單</button>
          </div>
        ` : `
          <p>尚未登入，請先 <button class="outline" type="button" data-route="login">登入</button></p>
        `}
        <p id="purchaseMessage" class="message"></p>
        <button class="secondary" type="button" data-route="products">返回商品列表</button>
      </div>
    </section>
  `);
}

function purchaseProduct(productId) {
  if (!state.user) {
    routeTo('login');
    return;
  }

  const product = mockProducts.find((item) => item.product_id === productId);
  const quantityInput = document.querySelector('#quantity');
  const quantity = Math.min(product.stock, Math.max(1, Number(quantityInput.value || 1)));
  const order = {
    buy_date: new Date().toISOString(),
    product_id: product.product_id,
    product_name: product.product_name,
    quantity,
    total_price: product.price * quantity,
    remark: 'Demo purchase',
    toneA: product.toneA,
    toneB: product.toneB,
    mark: product.mark
  };

  state.orders.unshift(order);
  saveSession();
  quantityInput.value = quantity;
  const message = document.querySelector('#purchaseMessage');
  message.className = 'message success';
  message.innerHTML = `購買成功！<br><button class="outline" type="button" data-route="orders">查看訂單</button>`;
  bindRouteButtons();
}

function renderOrders() {
  if (!state.user) {
    setMain(`
      <div class="auth-card">
        <h1>請先登入</h1>
        <p class="message">登入後才能查看會員訂單。</p>
        <button class="primary" type="button" data-route="login">前往登入</button>
      </div>
    `);
    return;
  }

  setMain(`
    <section class="orders-page">
      <div class="orders-header">
        <div>
          <p class="eyebrow">Account Orders</p>
          <h1>我的訂單</h1>
          <p>查看你的購買紀錄、商品編號、數量與訂單金額。</p>
        </div>
        <button class="shop-link" type="button" data-route="products">繼續逛商品</button>
      </div>
      ${state.orders.length ? `
        <div class="order-list">
          ${state.orders.map((order) => `
            <article class="order-card">
              <div class="order-top">
                <div>
                  <span class="order-label">訂單日期</span>
                  <strong>${escapeHtml(new Date(order.buy_date).toLocaleString('zh-TW', {
                    year: 'numeric',
                    month: '2-digit',
                    day: '2-digit',
                    hour: '2-digit',
                    minute: '2-digit'
                  }))}</strong>
                </div>
                <span class="status-pill">已建立</span>
              </div>

              <div class="order-details">
                <div class="detail-item">
                  <span>商品編號</span>
                  <strong>${order.product_id}</strong>
                </div>
                <div class="detail-item">
                  <span>購買數量</span>
                  <strong>${order.quantity}</strong>
                </div>
                <div class="detail-item">
                  <span>訂單金額</span>
                  <strong class="price">${formatPrice(order.total_price)}</strong>
                </div>
              </div>

              <div class="remark">
                <span>備註</span>
                <p>${escapeHtml(order.remark || '沒有備註')}</p>
              </div>
            </article>
          `).join('')}
        </div>
      ` : `<div class="state-card">目前沒有訂單紀錄。</div>`}
    </section>
  `);
}

function renderProfile() {
  if (!state.user) {
    setMain(`
      <div class="auth-card">
        <h1>請先登入</h1>
        <p class="message">登入後才能查看會員資料。</p>
        <button class="primary" type="button" data-route="login">前往登入</button>
      </div>
    `);
    return;
  }

  setMain(`
    <section class="account-page">
      <section class="account-card">
        <p class="eyebrow">Member profile</p>
        <h1>會員資料</h1>

        <form class="account-form" data-submit="profile">
          <label for="profilePhone">手機號碼</label>
          <input id="profilePhone" value="${escapeHtml(state.user.phoneNumber)}" type="tel" disabled>

          <label for="profileName">會員名稱</label>
          <input
            id="profileName"
            name="userName"
            type="text"
            value="${escapeHtml(state.user.userName)}"
            data-original-name="${escapeHtml(state.user.userName)}"
            autocomplete="name"
            maxlength="50"
            required
          >

          <p id="profileMessage" class="message" role="status"></p>
          <button id="saveProfileButton" class="save-button" type="submit" disabled>儲存修改</button>
          <button class="delete-button" type="button" data-delete-account="true">刪除會員帳號</button>
        </form>
      </section>
    </section>
  `);
}

function submitProfile(form) {
  const data = new FormData(form);
  const userName = String(data.get('userName') || '').trim();
  const message = document.querySelector('#profileMessage');
  const nameInput = document.querySelector('#profileName');

  if (!userName) {
    message.className = 'message error';
    message.textContent = '會員名稱不可為空';
    return;
  }

  state.user.userName = userName;
  saveSession();
  renderSession();
  nameInput.value = userName;
  nameInput.dataset.originalName = userName;
  document.querySelector('#saveProfileButton').disabled = true;
  message.className = 'message success';
  message.textContent = '會員名稱已更新。';
}

function deleteAccount() {
  if (!window.confirm('刪除帳號後無法復原，確定要刪除嗎？')) {
    return;
  }

  state.user = null;
  state.orders = [];
  localStorage.removeItem('forDemoUser');
  localStorage.removeItem('forDemoOrders');
  renderSession();
  routeTo('home');
}

function resolveRoute() {
  loadSession();
  renderSession();

  const hash = window.location.hash.replace(/^#/, '') || '/';
  if (hash === '/' || hash === 'home') renderHome();
  else if (hash === '/Login' || hash === 'login') renderLogin();
  else if (hash === '/register' || hash === 'register') renderRegister();
  else if (hash === '/product' || hash === 'products') renderProducts();
  else if (hash === '/members/profile' || hash === 'profile') renderProfile();
  else if (/^\/members\/[^/]+\/orders$/.test(hash) || hash === 'orders') renderOrders();
  else if (hash.startsWith('/OrderHome/')) {
    renderProductDetail(Number(hash.split('/')[2]));
  } else {
    renderHome();
  }
}

window.addEventListener('hashchange', resolveRoute);
resolveRoute();

const demoToggle = document.querySelector('#demoToggle');
const demoArchitecture = document.querySelector('#demoArchitecture');
const demoClose = document.querySelector('#demoClose');
const architectureTitle = document.querySelector('#architectureTitle');
const architectureTabs = [
  {
    button: document.querySelector('#flowTab'),
    image: document.querySelector('#flowDiagram'),
    title: '前後端呼叫架構'
  },
  {
    button: document.querySelector('#databaseTab'),
    image: document.querySelector('#databaseDiagram'),
    title: '資料庫架構'
  }
];

function setDemoArchitecture(open) {
  demoArchitecture.hidden = !open;
  demoToggle.setAttribute('aria-expanded', String(open));

  if (open) {
    demoArchitecture.querySelector('.architecture-scroll').scrollTop = 0;
  }
}

architectureTabs.forEach(({ button, image, title }) => {
  button.addEventListener('click', () => {
    architectureTabs.forEach((tab) => {
      const selected = tab.button === button;
      tab.button.classList.toggle('active', selected);
      tab.button.setAttribute('aria-selected', String(selected));
      tab.image.hidden = !selected;
    });

    architectureTitle.textContent = title;
    demoArchitecture.querySelector('.architecture-scroll').scrollTop = 0;
  });
});

demoToggle.addEventListener('click', () => {
  setDemoArchitecture(demoArchitecture.hidden);
});

demoClose.addEventListener('click', () => {
  setDemoArchitecture(false);
});
