<template>
  <section class="product-page">
    <aside class="filter-panel">
      <div class="filter-heading">
        <p class="eyebrow">Product Search</p>
        <h2>商品篩選</h2>
      </div>

      <form class="query-form" @submit.prevent="searchProducts">
        <div class="form-group">
          <label for="category">商品分類</label>
          <input id="category" v-model.trim="category" type="text" placeholder="例如：食品、3C">
        </div>

        <div class="price-row">
          <div class="form-group">
            <label for="lowPrice">最低價格</label>
            <input id="lowPrice" v-model.number="lowPrice" type="number" min="0">
          </div>
          <div class="form-group">
            <label for="highPrice">最高價格</label>
            <input id="highPrice" v-model.number="highPrice" type="number" min="0">
          </div>
        </div>

        <div class="price-row">
          <div class="form-group">
            <label for="limit">每頁數量</label>
            <input id="limit" v-model.number="limit" type="number" min="1">
          </div>
          <div class="form-group">
            <label for="offset">起始筆數</label>
            <input id="offset" v-model.number="offset" type="number" min="0">
          </div>
        </div>

        <div class="form-group">
          <label for="sort">排序方式</label>
          <select id="sort" v-model="sort">
            <option value="">預設排序</option>
            <option value="price">價格由低到高</option>
            <option value="-price">價格由高到低</option>
          </select>
        </div>

        <button class="search-button" type="submit" :disabled="loading">
          {{ loading ? '搜尋中...' : '搜尋商品' }}
        </button>
      </form>
    </aside>

    <main class="product-content">
      <div class="content-header">
        <div>
          <p class="eyebrow">Mall Collection</p>
          <h1>商品列表</h1>
        </div>
        <div class="result-summary">
          <span v-if="dataLoaded">共 {{ totalProductsNum }} 件商品</span>
          <span v-else>準備探索商品</span>
        </div>
      </div>

      <div v-if="loading" class="state-card">
        商品載入中...
      </div>

      <div v-else-if="dataLoaded && productResults.length === 0" class="state-card">
        找不到符合條件的商品，請調整篩選條件。
      </div>

      <div v-else-if="dataLoaded" class="product-grid">
        <article v-for="product in productResults" :key="product.product_id" class="product-card">
          <router-link class="image-link" :to="{ name: 'OrderHome', params: { productId: product.product_id } }">
            <img
              v-if="product.image_url"
              :src="product.image_url"
              :alt="product.product_name || '商品圖片'"
            >
            <div v-else class="image-placeholder">No Image</div>
          </router-link>

          <div class="product-info">
            <div class="product-meta">
              <span class="category-pill">{{ product.category || '未分類' }}</span>
              <span class="product-id">#{{ product.product_id }}</span>
            </div>
            <h3>{{ product.product_name || '未命名商品' }}</h3>
            <p class="description">{{ product.description || '目前沒有商品描述。' }}</p>
            <div class="product-footer">
              <strong class="price">{{ formatPrice(product.price) }}</strong>
              <router-link class="detail-button" :to="{ name: 'OrderHome', params: { productId: product.product_id } }">
                查看商品
              </router-link>
            </div>
          </div>
        </article>
      </div>

      <div v-else class="state-card">
        使用左側條件搜尋商品。
      </div>

      <div v-if="dataLoaded && totalPages > 0" class="pagination">
        <button @click="prevPage" :disabled="currentPage <= 1 || loading" class="pagination-btn">
          上一頁
        </button>
        <span class="pagination-info">第 {{ currentPage }} / {{ totalPages }} 頁</span>
        <button @click="nextPage" :disabled="currentPage >= totalPages || loading" class="pagination-btn">
          下一頁
        </button>
      </div>
    </main>
  </section>
</template>

<script setup>
import { computed, onMounted, ref } from 'vue';

const products = ref({ results: [], tatol: 0 });
const dataLoaded = ref(false);
const loading = ref(false);
const totalProductsNum = ref(0);
const currentPage = ref(1);
const totalPages = ref(1);

const limit = ref(10);
const offset = ref(0);
const category = ref('');
const lowPrice = ref(0);
const highPrice = ref(0);
const sort = ref('');

const productResults = computed(() => products.value.results || []);

const formatPrice = (price) => {
  const numberPrice = Number(price);

  if (Number.isNaN(numberPrice)) {
    return '$0';
  }

  return new Intl.NumberFormat('zh-TW', {
    style: 'currency',
    currency: 'TWD',
    maximumFractionDigits: 0
  }).format(numberPrice);
};

const fetchData = async () => {
  try {
    loading.value = true;

    const queryParams = new URLSearchParams({
      limit: String(limit.value || 10),
      offset: String(offset.value || 0),
      category: category.value,
      low_price: String(lowPrice.value || 0),
      high_price: String(highPrice.value || 0),
      sort: sort.value
    });

    const url = `http://localhost:8080/Products?${queryParams.toString()}`;
    const response = await fetch(url);

    if (!response.ok) {
      throw new Error('Network response was not ok');
    }

    products.value = await response.json();
    totalProductsNum.value = Number(products.value.tatol || products.value.total || productResults.value.length);
    totalPages.value = Math.max(1, Math.ceil(totalProductsNum.value / Number(limit.value || 10)));
    currentPage.value = Math.floor(Number(offset.value || 0) / Number(limit.value || 10)) + 1;
    dataLoaded.value = true;
  } catch (error) {
    console.error('Error fetching products:', error);
  } finally {
    loading.value = false;
  }
};

const searchProducts = () => {
  offset.value = Math.max(0, Number(offset.value || 0));
  fetchData();
};

const prevPage = () => {
  offset.value = Math.max(0, Number(offset.value) - Number(limit.value || 10));
  fetchData();
};

const nextPage = () => {
  offset.value = Number(offset.value || 0) + Number(limit.value || 10);
  fetchData();
};

onMounted(() => {
  fetchData();
});
</script>

<style scoped>
.product-page {
  display: grid;
  grid-template-columns: minmax(240px, 300px) minmax(0, 1fr);
  gap: 28px;
  max-width: 1180px;
  margin: 0 auto;
  padding: 32px 24px 48px;
  color: #1f2937;
  background: #f8fafc;
}

.filter-panel {
  align-self: start;
  position: sticky;
  top: 24px;
  padding: 22px;
  background: #ffffff;
  border: 1px solid #e5e7eb;
  border-radius: 8px;
  box-shadow: 0 14px 35px rgba(15, 23, 42, 0.08);
}

.filter-heading {
  margin-bottom: 20px;
}

.eyebrow {
  margin: 0 0 6px;
  color: #0f766e;
  font-size: 12px;
  font-weight: 700;
  text-transform: uppercase;
}

.filter-heading h2,
.content-header h1 {
  margin: 0;
  color: #111827;
}

.query-form {
  display: grid;
  gap: 16px;
}

.form-group {
  display: grid;
  gap: 7px;
}

.form-group label {
  font-size: 14px;
  font-weight: 700;
  color: #374151;
}

.form-group input,
.form-group select {
  width: 100%;
  box-sizing: border-box;
  padding: 11px 12px;
  color: #111827;
  background: #ffffff;
  border: 1px solid #d1d5db;
  border-radius: 6px;
  font-size: 14px;
}

.form-group input:focus,
.form-group select:focus {
  outline: 2px solid rgba(20, 184, 166, 0.24);
  border-color: #0f766e;
}

.price-row {
  display: grid;
  grid-template-columns: 1fr 1fr;
  gap: 12px;
}

.search-button,
.detail-button,
.pagination-btn {
  border: 0;
  border-radius: 6px;
  cursor: pointer;
  font-weight: 700;
  transition: transform 0.18s ease, box-shadow 0.18s ease, background 0.18s ease;
}

.search-button {
  padding: 12px 16px;
  color: #ffffff;
  background: #0f766e;
  box-shadow: 0 10px 20px rgba(15, 118, 110, 0.18);
}

.search-button:hover,
.detail-button:hover,
.pagination-btn:hover:not(:disabled) {
  transform: translateY(-1px);
}

.search-button:disabled,
.pagination-btn:disabled {
  cursor: not-allowed;
  opacity: 0.55;
  transform: none;
  box-shadow: none;
}

.product-content {
  min-width: 0;
}

.content-header {
  display: flex;
  align-items: flex-end;
  justify-content: space-between;
  gap: 16px;
  margin-bottom: 20px;
}

.result-summary {
  flex-shrink: 0;
  padding: 8px 12px;
  color: #475569;
  background: #ffffff;
  border: 1px solid #e5e7eb;
  border-radius: 999px;
  font-size: 14px;
}

.product-grid {
  display: grid;
  grid-template-columns: repeat(auto-fill, minmax(220px, 1fr));
  gap: 18px;
}

.product-card {
  overflow: hidden;
  display: flex;
  flex-direction: column;
  min-height: 100%;
  background: #ffffff;
  border: 1px solid #e5e7eb;
  border-radius: 8px;
  box-shadow: 0 10px 25px rgba(15, 23, 42, 0.06);
}

.image-link {
  display: block;
  aspect-ratio: 4 / 3;
  background: #eef2f7;
  overflow: hidden;
}

.image-link img {
  width: 100%;
  height: 100%;
  object-fit: cover;
  transition: transform 0.2s ease;
}

.product-card:hover .image-link img {
  transform: scale(1.04);
}

.image-placeholder {
  display: flex;
  align-items: center;
  justify-content: center;
  height: 100%;
  color: #64748b;
  font-weight: 700;
}

.product-info {
  display: flex;
  flex: 1;
  flex-direction: column;
  gap: 12px;
  padding: 16px;
}

.product-meta,
.product-footer {
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 10px;
}

.category-pill {
  max-width: 130px;
  overflow: hidden;
  padding: 5px 9px;
  color: #0f766e;
  background: #ccfbf1;
  border-radius: 999px;
  font-size: 12px;
  font-weight: 700;
  text-overflow: ellipsis;
  white-space: nowrap;
}

.product-id {
  color: #94a3b8;
  font-size: 12px;
}

.product-info h3 {
  min-height: 48px;
  margin: 0;
  color: #111827;
  font-size: 18px;
  line-height: 1.35;
}

.description {
  display: -webkit-box;
  min-height: 66px;
  margin: 0;
  overflow: hidden;
  color: #64748b;
  font-size: 14px;
  line-height: 1.55;
  -webkit-box-orient: vertical;
  -webkit-line-clamp: 3;
}

.price {
  color: #b91c1c;
  font-size: 20px;
}

.detail-button {
  flex-shrink: 0;
  padding: 9px 12px;
  color: #ffffff;
  background: #111827;
  font-size: 14px;
  text-decoration: none;
}

.state-card {
  padding: 28px;
  color: #475569;
  background: #ffffff;
  border: 1px dashed #cbd5e1;
  border-radius: 8px;
  text-align: center;
}

.pagination {
  display: flex;
  align-items: center;
  justify-content: center;
  gap: 14px;
  margin-top: 28px;
}

.pagination-btn {
  padding: 10px 16px;
  color: #111827;
  background: #ffffff;
  border: 1px solid #d1d5db;
}

.pagination-info {
  color: #475569;
  font-weight: 700;
}

@media (max-width: 820px) {
  .product-page {
    grid-template-columns: 1fr;
    padding: 20px 14px 36px;
  }

  .filter-panel {
    position: static;
  }

  .content-header {
    align-items: flex-start;
    flex-direction: column;
  }
}

@media (max-width: 520px) {
  .price-row {
    grid-template-columns: 1fr;
  }

  .product-grid {
    grid-template-columns: 1fr;
  }

  .pagination {
    flex-wrap: wrap;
  }
}
</style>
