<template>
  <main class="orders-page">
    <section class="orders-header">
      <div>
        <p class="eyebrow">Account Orders</p>
        <h1>我的訂單</h1>
        <p>查看你的購買紀錄、商品編號、數量與訂單金額。</p>
      </div>
      <router-link class="shop-link" :to="{ name: 'ProductHome' }">繼續逛商品</router-link>
    </section>

    <section v-if="loading" class="state-card">
      訂單載入中...
    </section>

    <section v-else-if="errorMessage" class="state-card error">
      {{ errorMessage }}
    </section>

    <section v-else-if="orders.length === 0" class="state-card">
      目前沒有訂單紀錄。
    </section>

    <section v-else class="orders-list">
      <article v-for="order in orders" :key="orderKey(order)" class="order-card">
        <div class="order-top">
          <div>
            <span class="order-label">訂單日期</span>
            <strong>{{ formatDate(order.buy_date) }}</strong>
          </div>
          <span class="status-pill">已建立</span>
        </div>

        <div class="order-details">
          <div class="detail-item">
            <span>商品編號</span>
            <strong>{{ order.product_id }}</strong>
          </div>
          <div class="detail-item">
            <span>購買數量</span>
            <strong>{{ order.quantity }}</strong>
          </div>
          <div class="detail-item">
            <span>訂單金額</span>
            <strong class="price">{{ formatPrice(order.total_price) }}</strong>
          </div>
        </div>

        <div class="remark">
          <span>備註</span>
          <p>{{ order.remark || '沒有備註' }}</p>
        </div>
      </article>
    </section>
  </main>
</template>

<script setup>
import { onMounted, ref } from 'vue';
import { useRoute } from 'vue-router';

const loading = ref(true);
const orders = ref([]);
const errorMessage = ref('');
const route = useRoute();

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

const formatDate = (dateString) => {
  if (!dateString) {
    return '未提供日期';
  }

  const date = new Date(dateString);

  if (Number.isNaN(date.getTime())) {
    return dateString;
  }

  return new Intl.DateTimeFormat('zh-TW', {
    year: 'numeric',
    month: '2-digit',
    day: '2-digit',
    hour: '2-digit',
    minute: '2-digit'
  }).format(date);
};

const orderKey = (order) => `${order.buy_date}-${order.product_id}-${order.quantity}`;

onMounted(async () => {
  try {
    const phoneNumber = route.params.PhoneNumber;
    const response = await fetch(`http://localhost:8080/members/${phoneNumber}/orders`);

    if (!response.ok) {
      throw new Error('訂單資料讀取失敗');
    }

    const data = await response.json();
    orders.value = data.orders || [];
  } catch (error) {
    console.error('Error fetching account orders:', error);
    errorMessage.value = '目前無法取得訂單資料，請稍後再試。';
  } finally {
    loading.value = false;
  }
});
</script>

<style scoped>
.orders-page {
  min-height: calc(100vh - 70px);
  padding: 34px 24px 54px;
  color: #111827;
  background: #f8fafc;
}

.orders-header,
.orders-list,
.state-card {
  max-width: 980px;
  margin-left: auto;
  margin-right: auto;
}

.orders-header {
  display: flex;
  align-items: flex-end;
  justify-content: space-between;
  gap: 18px;
  margin-bottom: 24px;
}

.eyebrow {
  margin: 0 0 8px;
  color: #0f766e;
  font-size: 12px;
  font-weight: 800;
  text-transform: uppercase;
}

.orders-header h1 {
  margin: 0;
  font-size: 34px;
}

.orders-header p {
  margin: 10px 0 0;
  color: #64748b;
}

.shop-link {
  flex-shrink: 0;
  padding: 12px 16px;
  color: #ffffff;
  background: #0f766e;
  border-radius: 6px;
  font-weight: 800;
  text-decoration: none;
}

.orders-list {
  display: grid;
  gap: 16px;
}

.order-card,
.state-card {
  background: #ffffff;
  border: 1px solid #e5e7eb;
  border-radius: 8px;
  box-shadow: 0 14px 35px rgba(15, 23, 42, 0.07);
}

.order-card {
  padding: 20px;
}

.order-top {
  display: flex;
  align-items: flex-start;
  justify-content: space-between;
  gap: 14px;
  padding-bottom: 16px;
  border-bottom: 1px solid #e5e7eb;
}

.order-label,
.detail-item span,
.remark span {
  display: block;
  margin-bottom: 5px;
  color: #64748b;
  font-size: 13px;
  font-weight: 700;
}

.order-top strong {
  font-size: 18px;
}

.status-pill {
  padding: 6px 10px;
  color: #0f766e;
  background: #ccfbf1;
  border-radius: 999px;
  font-size: 13px;
  font-weight: 800;
}

.order-details {
  display: grid;
  grid-template-columns: repeat(3, 1fr);
  gap: 14px;
  padding: 18px 0;
}

.detail-item {
  padding: 14px;
  background: #f8fafc;
  border-radius: 8px;
}

.detail-item strong {
  font-size: 17px;
}

.price {
  color: #b91c1c;
}

.remark {
  padding: 14px;
  background: #f8fafc;
  border-radius: 8px;
}

.remark p {
  margin: 0;
  color: #334155;
  line-height: 1.6;
}

.state-card {
  padding: 34px;
  color: #475569;
  text-align: center;
}

.state-card.error {
  color: #b91c1c;
  background: #fff7f7;
  border-color: #fecaca;
}

@media (max-width: 720px) {
  .orders-page {
    padding: 24px 14px 42px;
  }

  .orders-header {
    align-items: flex-start;
    flex-direction: column;
  }

  .order-details {
    grid-template-columns: 1fr;
  }

  .order-top {
    flex-direction: column;
  }
}
</style>
