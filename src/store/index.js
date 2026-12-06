// src/store/index.js
import { createStore } from 'vuex';

const USER_STORAGE_KEY = 'vue_mall_user';

const loadSavedUser = () => {
  try {
    const savedUser = localStorage.getItem(USER_STORAGE_KEY);
    return savedUser ? JSON.parse(savedUser) : null;
  } catch (error) {
    console.error('Failed to load saved user:', error);
    localStorage.removeItem(USER_STORAGE_KEY);
    return null;
  }
};

const saveUser = (user) => {
  if (user) {
    localStorage.setItem(USER_STORAGE_KEY, JSON.stringify(user));
    return;
  }

  localStorage.removeItem(USER_STORAGE_KEY);
};

export const store = createStore({
  state: {
    user: loadSavedUser()
  },
  mutations: {
    setUser(state, user) {
      state.user = user;
      saveUser(user);
    }
  },
  actions: {
    loginUser({ commit }, user) {
      commit('setUser', user);
    },
    logoutUser({ commit }) {
      commit('setUser', null);
    }
  },
  getters: {
    currentUser(state) {
      return state.user;
    },
    isLoggedIn(state) {
      return Boolean(state.user);
    }
  }
});
