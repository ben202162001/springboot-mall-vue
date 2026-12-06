<template>
  <header class="top-header">
    <router-link class="brand" :to="{ name: 'FirstPage' }">
      <span class="brand-mark">VM</span>
      <span>
        <strong>Vue Mall</strong>
        <small>Modern shopping</small>
      </span>
    </router-link>

    <nav class="nav-links" aria-label="主要導覽">
      <router-link :to="{ name: 'FirstPage' }">首頁</router-link>
      <router-link :to="{ name: 'ProductHome' }">商品</router-link>
      <button class="nav-button" type="button" @click="goToAccountOrders">我的訂單</button>
    </nav>

    <div class="user-actions">
      <div v-if="currentUser" class="user-chip">
        <button type="button" class="profile-button" @click="goToProfile">
          <span class="avatar">{{ userInitial }}</span>
          <span class="profile-name">Hi, {{ currentUser.userName || currentUser.User_Name || '會員' }}</span>
        </button>
        <button type="button" class="logout-button" @click="logout">登出</button>
      </div>
      <div v-else class="guest-actions">
        <router-link class="login-link" :to="{ name: 'Login' }">登入</router-link>
        <router-link class="register-link" :to="{ name: 'Register' }">註冊</router-link>
      </div>
    </div>
  </header>
</template>

<script setup>
import { computed } from 'vue';
import { useRouter } from 'vue-router';
import { store } from '@/store';

const router = useRouter();

const currentUser = computed(() => store.state.user);
const userInitial = computed(() => {
  const name = currentUser.value?.userName || currentUser.value?.User_Name
    || currentUser.value?.phoneNumber || currentUser.value?.Phone_Number || 'U';
  return String(name).trim().charAt(0).toUpperCase();
});

const goToProfile = () => {
  router.push({ name: 'AccountProfile' });
};

const goToAccountOrders = () => {
  const phoneNumber = currentUser.value?.phoneNumber || currentUser.value?.Phone_Number;

  if (!phoneNumber) {
    alert('請先登入');
    router.push({ name: 'Login' });
    return;
  }

  router.push({ name: 'AccountOrders', params: { PhoneNumber: phoneNumber } });
};

const logout = () => {
  store.dispatch('logoutUser');
  router.push({ name: 'FirstPage' });
};
</script>

<style scoped>
.top-header {
  position: sticky;
  top: 0;
  z-index: 20;
  display: grid;
  grid-template-columns: minmax(190px, auto) 1fr auto;
  align-items: center;
  gap: 24px;
  padding: 14px 28px;
  background: rgba(255, 255, 255, 0.94);
  border-bottom: 1px solid #e5e7eb;
  box-shadow: 0 8px 24px rgba(15, 23, 42, 0.06);
  backdrop-filter: blur(14px);
}

.brand {
  display: inline-flex;
  align-items: center;
  gap: 12px;
  color: #111827;
  text-decoration: none;
}

.brand-mark {
  display: inline-flex;
  align-items: center;
  justify-content: center;
  width: 40px;
  height: 40px;
  color: #ffffff;
  background: #0f766e;
  border-radius: 8px;
  font-size: 14px;
  font-weight: 800;
}

.brand strong,
.brand small {
  display: block;
}

.brand strong {
  font-size: 18px;
  line-height: 1.1;
}

.brand small {
  margin-top: 3px;
  color: #64748b;
  font-size: 12px;
}

.nav-links {
  display: flex;
  align-items: center;
  justify-content: center;
  gap: 8px;
}

.nav-links a,
.nav-button,
.login-link,
.register-link,
.logout-button {
  border-radius: 6px;
  color: #334155;
  font-size: 14px;
  font-weight: 700;
  text-decoration: none;
}

.nav-links a,
.nav-button {
  padding: 10px 13px;
}

.nav-links a.router-link-active,
.nav-links a:hover,
.nav-button:hover {
  color: #0f766e;
  background: #ccfbf1;
}

.nav-button,
.logout-button {
  border: 0;
  background: transparent;
  cursor: pointer;
}

.user-actions {
  display: flex;
  justify-content: flex-end;
}

.guest-actions,
.user-chip {
  display: inline-flex;
  align-items: center;
  gap: 10px;
}

.login-link {
  padding: 10px 14px;
  color: #ffffff;
  background: #111827;
}

.register-link {
  padding: 10px 12px;
  background: #f1f5f9;
}

.user-chip {
  padding: 6px 8px 6px 6px;
  background: #f8fafc;
  border: 1px solid #e5e7eb;
  border-radius: 999px;
}

.avatar {
  display: inline-flex;
  align-items: center;
  justify-content: center;
  width: 30px;
  height: 30px;
  color: #0f766e;
  background: #ccfbf1;
  border-radius: 50%;
  font-size: 13px;
  font-weight: 800;
}

.profile-button {
  display: inline-flex;
  align-items: center;
  gap: 8px;
  max-width: 150px;
  overflow: hidden;
  padding: 0;
  color: #111827;
  background: transparent;
  border: 0;
  font-size: 14px;
  font-weight: 700;
  text-overflow: ellipsis;
  white-space: nowrap;
  cursor: pointer;
}

.profile-button:hover {
  color: #0f766e;
}

.profile-name {
  overflow: hidden;
  text-overflow: ellipsis;
}

.logout-button {
  padding: 7px 10px;
  color: #64748b;
}

.logout-button:hover {
  color: #b91c1c;
  background: #fee2e2;
}

@media (max-width: 820px) {
  .top-header {
    grid-template-columns: minmax(0, 1fr) auto;
    grid-template-areas:
      "brand actions"
      "nav nav";
    gap: 12px;
    padding: 14px 16px;
  }

  .brand {
    grid-area: brand;
    min-width: 0;
  }

  .nav-links {
    grid-area: nav;
    justify-content: flex-start;
    overflow-x: auto;
  }

  .user-actions {
    grid-area: actions;
    justify-content: flex-end;
  }

  .user-chip {
    max-width: 100%;
  }

  .profile-button {
    min-width: 0;
    flex: 0 1 auto;
  }

  .logout-button {
    flex-shrink: 0;
  }
}

@media (max-width: 480px) {
  .brand small {
    display: none;
  }

  .user-chip {
    gap: 4px;
    padding: 4px;
  }

  .profile-button {
    max-width: 56px;
  }

  .logout-button {
    padding: 7px 6px;
  }
}
</style>
