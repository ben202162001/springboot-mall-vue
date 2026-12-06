<template>
  <main class="home-page">
    <section class="hero-section">
      <div class="hero-copy">
        <p class="eyebrow">Vue Mall</p>
        <h1>為日常生活挑選更好的商品</h1>
        <p class="hero-text">
          探索精選商品、快速完成下單，並在會員中心追蹤你的每一筆訂單。
        </p>
        <div class="hero-actions">
          <router-link class="primary-action" :to="{ name: 'ProductHome' }">開始逛商品</router-link>
          <button class="secondary-action" type="button" @click="goToOrders">查看我的訂單</button>
        </div>
      </div>

      <div class="hero-visual" aria-label="精選商品展示">
        <img
          src="https://images.unsplash.com/photo-1542291026-7eec264c27ff?auto=format&fit=crop&w=900&q=80"
          alt="精選運動鞋商品"
        >
        <div class="floating-card">
          <span>本週精選</span>
          <strong>快速搜尋與下單</strong>
        </div>
      </div>
    </section>

    <section class="feature-grid" aria-label="商城特色">
      <article class="feature-item">
        <span class="feature-number">01</span>
        <h2>商品瀏覽</h2>
        <p>用分類、價格與排序快速找到想買的商品。</p>
      </article>
      <article class="feature-item">
        <span class="feature-number">02</span>
        <h2>會員購買</h2>
        <p>登入後即可建立訂單，頁面重新整理也會保留登入狀態。</p>
      </article>
      <article class="feature-item">
        <span class="feature-number">03</span>
        <h2>訂單追蹤</h2>
        <p>在我的訂單頁查看購買時間、數量與金額。</p>
      </article>
    </section>

    <section class="collection-section">
      <div>
        <p class="eyebrow">Popular Picks</p>
        <h2>熱門選購方向</h2>
      </div>
      <div class="collection-list">
        <router-link class="collection-item" :to="{ name: 'ProductHome' }">
          <img
            src="https://images.unsplash.com/photo-1523275335684-37898b6baf30?auto=format&fit=crop&w=600&q=80"
            alt="生活用品"
          >
          <span>生活用品</span>
        </router-link>
        <router-link class="collection-item" :to="{ name: 'ProductHome' }">
          <img
            src="https://images.unsplash.com/photo-1517336714731-489689fd1ca8?auto=format&fit=crop&w=600&q=80"
            alt="科技商品"
          >
          <span>科技商品</span>
        </router-link>
        <router-link class="collection-item" :to="{ name: 'ProductHome' }">
          <img
            src="https://images.unsplash.com/photo-1483985988355-763728e1935b?auto=format&fit=crop&w=600&q=80"
            alt="流行選物"
          >
          <span>流行選物</span>
        </router-link>
      </div>
    </section>
  </main>
</template>

<script setup>
import { useRouter } from 'vue-router';
import { store } from '@/store';

const router = useRouter();

const goToOrders = () => {
  const phoneNumber = store.state.user?.phoneNumber;

  if (!phoneNumber) {
    alert('請先登入');
    router.push({ name: 'Login' });
    return;
  }

  router.push({ name: 'AccountOrders', params: { PhoneNumber: phoneNumber } });
};
</script>

<style scoped>
.home-page {
  color: #111827;
  background: #f8fafc;
}

.hero-section {
  display: grid;
  grid-template-columns: minmax(0, 0.9fr) minmax(320px, 1.1fr);
  align-items: center;
  gap: 42px;
  max-width: 1180px;
  margin: 0 auto;
  padding: 56px 24px 38px;
}

.eyebrow {
  margin: 0 0 8px;
  color: #0f766e;
  font-size: 12px;
  font-weight: 800;
  text-transform: uppercase;
}

.hero-copy h1 {
  margin: 0;
  max-width: 560px;
  font-size: 48px;
  line-height: 1.12;
}

.hero-text {
  max-width: 520px;
  margin: 18px 0 0;
  color: #475569;
  font-size: 18px;
  line-height: 1.7;
}

.hero-actions {
  display: flex;
  flex-wrap: wrap;
  gap: 12px;
  margin-top: 28px;
}

.primary-action,
.secondary-action {
  display: inline-flex;
  align-items: center;
  justify-content: center;
  min-height: 46px;
  padding: 0 18px;
  border-radius: 6px;
  font-size: 15px;
  font-weight: 800;
  text-decoration: none;
}

.primary-action {
  color: #ffffff;
  background: #0f766e;
  box-shadow: 0 12px 24px rgba(15, 118, 110, 0.2);
}

.secondary-action {
  color: #334155;
  background: #ffffff;
  border: 1px solid #d1d5db;
  cursor: pointer;
}

.hero-visual {
  position: relative;
  min-height: 420px;
  overflow: hidden;
  border-radius: 8px;
  box-shadow: 0 24px 60px rgba(15, 23, 42, 0.16);
}

.hero-visual img {
  width: 100%;
  height: 100%;
  min-height: 420px;
  object-fit: cover;
}

.floating-card {
  position: absolute;
  right: 24px;
  bottom: 24px;
  display: grid;
  gap: 4px;
  padding: 16px 18px;
  background: rgba(255, 255, 255, 0.92);
  border: 1px solid rgba(255, 255, 255, 0.7);
  border-radius: 8px;
  box-shadow: 0 16px 32px rgba(15, 23, 42, 0.14);
}

.floating-card span {
  color: #0f766e;
  font-size: 12px;
  font-weight: 800;
}

.floating-card strong {
  font-size: 18px;
}

.feature-grid,
.collection-section {
  max-width: 1180px;
  margin: 0 auto;
  padding: 28px 24px;
}

.feature-grid {
  display: grid;
  grid-template-columns: repeat(3, 1fr);
  gap: 16px;
}

.feature-item {
  padding: 22px;
  background: #ffffff;
  border: 1px solid #e5e7eb;
  border-radius: 8px;
}

.feature-number {
  color: #0f766e;
  font-weight: 900;
}

.feature-item h2 {
  margin: 12px 0 8px;
  font-size: 20px;
}

.feature-item p {
  margin: 0;
  color: #64748b;
  line-height: 1.6;
}

.collection-section {
  padding-bottom: 54px;
}

.collection-section h2 {
  margin: 0 0 18px;
  font-size: 28px;
}

.collection-list {
  display: grid;
  grid-template-columns: repeat(3, 1fr);
  gap: 16px;
}

.collection-item {
  position: relative;
  display: block;
  min-height: 190px;
  overflow: hidden;
  border-radius: 8px;
  color: #ffffff;
  text-decoration: none;
}

.collection-item img {
  width: 100%;
  height: 100%;
  min-height: 190px;
  object-fit: cover;
  transition: transform 0.2s ease;
}

.collection-item::after {
  content: "";
  position: absolute;
  inset: 0;
  background: rgba(15, 23, 42, 0.28);
}

.collection-item:hover img {
  transform: scale(1.05);
}

.collection-item span {
  position: absolute;
  left: 18px;
  bottom: 16px;
  z-index: 1;
  font-size: 20px;
  font-weight: 900;
}

@media (max-width: 880px) {
  .hero-section,
  .feature-grid,
  .collection-list {
    grid-template-columns: 1fr;
  }

  .hero-copy h1 {
    font-size: 36px;
  }
}

@media (max-width: 520px) {
  .hero-section {
    padding: 34px 14px 24px;
  }

  .feature-grid,
  .collection-section {
    padding-left: 14px;
    padding-right: 14px;
  }

  .hero-visual,
  .hero-visual img {
    min-height: 300px;
  }
}
</style>
