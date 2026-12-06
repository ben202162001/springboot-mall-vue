<template>
  <main class="account-page">
    <section class="account-card">
      <p class="eyebrow">Create account</p>
      <h1>註冊會員</h1>
      <p class="description">建立帳號後即可開始購物。</p>

      <form class="account-form" @submit.prevent="submitRegistration">
        <label for="user-name">會員名稱</label>
        <input
          id="user-name"
          v-model.trim="form.userName"
          type="text"
          autocomplete="name"
          maxlength="50"
          required
        >

        <label for="phone-number">手機號碼</label>
        <input
          id="phone-number"
          v-model.trim="form.phoneNumber"
          type="tel"
          autocomplete="tel"
          maxlength="20"
          required
        >

        <label for="password">密碼</label>
        <input
          id="password"
          v-model="form.password"
          type="password"
          autocomplete="new-password"
          minlength="8"
          required
        >

        <p v-if="errorMessage" class="message error" role="alert">{{ errorMessage }}</p>
        <p v-if="successMessage" class="message success" role="status">{{ successMessage }}</p>

        <button type="submit" :disabled="submitting">
          {{ submitting ? '建立帳號中...' : '註冊' }}
        </button>
      </form>

      <p class="login-prompt">
        已經是會員？
        <router-link :to="{ name: 'Login' }">前往登入</router-link>
      </p>
    </section>
  </main>
</template>

<script setup>
import { reactive, ref } from 'vue';
import { useRouter } from 'vue-router';
import { registerMember } from '@/api/members';

const router = useRouter();
const form = reactive({
  userName: '',
  phoneNumber: '',
  password: ''
});
const submitting = ref(false);
const errorMessage = ref('');
const successMessage = ref('');

const submitRegistration = async () => {
  submitting.value = true;
  errorMessage.value = '';
  successMessage.value = '';

  try {
    await registerMember({ ...form });
    successMessage.value = '註冊成功，請登入。';
    form.password = '';
    window.setTimeout(() => router.push({ name: 'Login' }), 1000);
  } catch (error) {
    errorMessage.value = error.message || '註冊失敗，請稍後再試。';
  } finally {
    submitting.value = false;
  }
};
</script>

<style scoped>
.account-page {
  min-height: calc(100vh - 70px);
  display: grid;
  place-items: start center;
  padding: 48px 20px;
  color: #111827;
  background: #f8fafc;
}

.account-card {
  width: min(100%, 460px);
  padding: 32px;
  background: #ffffff;
  border: 1px solid #e5e7eb;
  border-radius: 12px;
  box-shadow: 0 14px 35px rgba(15, 23, 42, 0.07);
}

.eyebrow {
  margin: 0 0 8px;
  color: #0f766e;
  font-size: 12px;
  font-weight: 800;
  text-transform: uppercase;
}

h1 {
  margin: 0;
  font-size: 30px;
}

.description,
.login-prompt {
  color: #64748b;
}

.account-form {
  display: grid;
  gap: 10px;
  margin-top: 24px;
}

.account-form label {
  margin-top: 8px;
  color: #334155;
  font-size: 14px;
  font-weight: 700;
}

.account-form input {
  width: 100%;
  padding: 12px;
  border: 1px solid #cbd5e1;
  border-radius: 6px;
  font: inherit;
}

.account-form input:focus {
  border-color: #0f766e;
  outline: 2px solid #ccfbf1;
}

.account-form button {
  margin-top: 10px;
  padding: 13px;
  color: #ffffff;
  background: #0f766e;
  border: 0;
  border-radius: 6px;
  font: inherit;
  font-weight: 800;
  cursor: pointer;
}

.account-form button:disabled {
  opacity: 0.65;
  cursor: wait;
}

.message {
  margin: 4px 0;
  font-size: 14px;
}

.error {
  color: #b91c1c;
}

.success {
  color: #0f766e;
}

.login-prompt {
  margin: 22px 0 0;
  font-size: 14px;
}

.login-prompt a {
  color: #0f766e;
  font-weight: 700;
}

@media (max-width: 480px) {
  .account-page {
    padding: 24px 14px;
  }

  .account-card {
    padding: 24px;
  }
}
</style>
