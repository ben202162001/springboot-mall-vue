<template>
  <main class="account-page">
    <section class="account-card">
      <p class="eyebrow">Member profile</p>
      <h1>會員資料</h1>

      <p v-if="loading" class="state-message">會員資料載入中...</p>
      <p v-else-if="errorMessage" class="message error" role="alert">{{ errorMessage }}</p>

      <form v-else class="account-form" @submit.prevent="saveProfile">
        <label for="phone-number">手機號碼</label>
        <input id="phone-number" :value="member.phoneNumber" type="tel" disabled>

        <label for="user-name">會員名稱</label>
        <input
          id="user-name"
          v-model.trim="userName"
          type="text"
          autocomplete="name"
          maxlength="50"
          required
        >

        <p v-if="successMessage" class="message success" role="status">{{ successMessage }}</p>
        <p v-if="formError" class="message error" role="alert">{{ formError }}</p>

        <button class="save-button" type="submit" :disabled="saving || !isDirty">
          {{ saving ? '儲存中...' : '儲存修改' }}
        </button>
        <button class="delete-button" type="button" :disabled="deleting" @click="removeAccount">
          {{ deleting ? '刪除中...' : '刪除會員帳號' }}
        </button>
      </form>
    </section>
  </main>
</template>

<script setup>
import { computed, onMounted, ref } from 'vue';
import { useRouter } from 'vue-router';
import { deleteMember, getMemberByPhone, updateMemberName } from '@/api/members';
import { store } from '@/store';

const router = useRouter();
const member = ref({});
const userName = ref('');
const originalUserName = ref('');
const loading = ref(true);
const saving = ref(false);
const deleting = ref(false);
const errorMessage = ref('');
const formError = ref('');
const successMessage = ref('');
const isDirty = computed(() => userName.value !== originalUserName.value);

onMounted(async () => {
  const phoneNumber = store.state.user?.phoneNumber || store.state.user?.Phone_Number;

  if (!phoneNumber) {
    router.replace({ name: 'Login' });
    return;
  }

  try {
    member.value = await getMemberByPhone(phoneNumber);
    userName.value = member.value.userName || '';
    originalUserName.value = userName.value;
  } catch (error) {
    errorMessage.value = error.message || '無法載入會員資料，請稍後再試。';
  } finally {
    loading.value = false;
  }
});

const saveProfile = async () => {
  if (!member.value.userId) {
    formError.value = '會員資料缺少 User_id，無法修改。';
    return;
  }

  saving.value = true;
  formError.value = '';
  successMessage.value = '';

  try {
    const updatedMember = await updateMemberName(member.value.userId, userName.value);
    member.value = { ...member.value, ...updatedMember, userName: userName.value };
    originalUserName.value = userName.value;
    store.dispatch('loginUser', {
      ...store.state.user,
      ...member.value,
      userName: userName.value
    });
    successMessage.value = '會員名稱已更新。';
  } catch (error) {
    formError.value = error.message || '修改失敗，請稍後再試。';
  } finally {
    saving.value = false;
  }
};

const removeAccount = async () => {
  if (!member.value.userId) {
    formError.value = '會員資料缺少 User_id，無法刪除。';
    return;
  }

  if (!window.confirm('刪除帳號後無法復原，確定要刪除嗎？')) {
    return;
  }

  deleting.value = true;
  formError.value = '';

  try {
    await deleteMember(member.value.userId);
    store.dispatch('logoutUser');
    await router.replace({ name: 'FirstPage' });
  } catch (error) {
    formError.value = error.message || '刪除失敗，請稍後再試。';
  } finally {
    deleting.value = false;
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
  width: min(100%, 520px);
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
  margin: 0 0 24px;
  font-size: 30px;
}

.state-message {
  color: #64748b;
}

.account-form {
  display: grid;
  gap: 10px;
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

.account-form input:disabled {
  color: #64748b;
  background: #f1f5f9;
}

.save-button,
.delete-button {
  margin-top: 8px;
  padding: 13px;
  border: 0;
  border-radius: 6px;
  font: inherit;
  font-weight: 800;
  cursor: pointer;
}

.save-button {
  color: #ffffff;
  background: #0f766e;
}

.delete-button {
  color: #b91c1c;
  background: #fee2e2;
}

.save-button:disabled,
.delete-button:disabled {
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

@media (max-width: 480px) {
  .account-page {
    padding: 24px 14px;
  }

  .account-card {
    padding: 24px;
  }
}
</style>
