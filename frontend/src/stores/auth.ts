import { defineStore } from 'pinia';
import { ref, computed } from 'vue';
import { authService } from '../services/api';

interface User {
  _id: string;
  name: string;
  email: string;
  role: 'admin' | 'employee' | 'client';
  loyaltyPoints: number;
  avatar?: string;
}

export const useAuthStore = defineStore('auth', () => {
  const user = ref<User | null>(null);
  const token = ref<string | null>(null);
  const loading = ref(false);
  const error = ref<string | null>(null);

  const isAuthenticated = computed(() => !!token.value && !!user.value);
  const isAdmin = computed(() => user.value?.role === 'admin');
  const isEmployee = computed(() => ['admin', 'employee'].includes(user.value?.role || ''));

  function initAuth() {
    const storedToken = localStorage.getItem('farma_token');
    const storedUser = localStorage.getItem('farma_user');

    if (storedToken && storedUser) {
      token.value = storedToken;
      user.value = JSON.parse(storedUser);
    }
  }

  async function login(email: string, password: string) {
    loading.value = true;
    error.value = null;

    try {
      const res: any = await authService.login({ email, password });
      token.value = res.token;
      user.value = res.user;
      localStorage.setItem('farma_token', res.token);
      localStorage.setItem('farma_user', JSON.stringify(res.user));
      return true;
    } catch (err: any) {
      error.value = err.message || 'Invalid credentials';
      return false;
    } finally {
      loading.value = false;
    }
  }

  async function register(data: { name: string; email: string; password: string; role?: string }) {
    loading.value = true;
    error.value = null;

    try {
      const res: any = await authService.register(data);
      token.value = res.token;
      user.value = res.user;
      localStorage.setItem('farma_token', res.token);
      localStorage.setItem('farma_user', JSON.stringify(res.user));
      return true;
    } catch (err: any) {
      error.value = err.message || 'Registration failed';
      return false;
    } finally {
      loading.value = false;
    }
  }

  function logout() {
    user.value = null;
    token.value = null;
    localStorage.removeItem('farma_token');
    localStorage.removeItem('farma_user');
  }

  function updateUser(updates: Partial<User>) {
    if (user.value) {
      user.value = { ...user.value, ...updates };
      localStorage.setItem('farma_user', JSON.stringify(user.value));
    }
  }

  return {
    user, token, loading, error,
    isAuthenticated, isAdmin, isEmployee,
    initAuth, login, register, logout, updateUser,
  };
});
