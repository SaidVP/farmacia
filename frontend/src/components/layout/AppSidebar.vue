<template>
  <div class="sidebar">
    <!-- Logo -->
    <div class="sidebar-logo">
      <div class="logo-icon">
        <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="white" stroke-width="2.5">
          <path d="M12 2L2 7v10l10 5 10-5V7L12 2z"/>
          <path d="M12 12v7M12 12L2 7M12 12l10-5"/>
        </svg>
      </div>
      <div>
        <div class="logo-text">Farma<span>System</span></div>
        <div style="font-size: 10px; color: rgba(255,255,255,0.3); margin-top: 1px;">v1.0 — Gestión Farmacéutica</div>
      </div>
    </div>

    <!-- Navigation -->
    <nav class="sidebar-nav">
      <!-- Main -->
      <div class="nav-section-title">Principal</div>
      <RouterLink to="/dashboard" class="nav-item" :class="{ active: isActive('/dashboard') }">
        <HomeIcon class="nav-icon" />
        <span>Dashboard</span>
      </RouterLink>

      <!-- Productos & Inventario -->
      <div class="nav-section-title" style="margin-top: 16px">Catálogo</div>
      <RouterLink to="/products" class="nav-item" :class="{ active: isActive('/products') }">
        <CubeIcon class="nav-icon" />
        <span>Productos</span>
      </RouterLink>
      <RouterLink to="/inventory" class="nav-item" :class="{ active: isActive('/inventory') }">
        <ArchiveBoxIcon class="nav-icon" />
        <span>Inventario</span>
        <span v-if="lowStockCount > 0" class="nav-badge">{{ lowStockCount }}</span>
      </RouterLink>
      <RouterLink to="/suppliers" class="nav-item" :class="{ active: isActive('/suppliers') }">
        <TruckIcon class="nav-icon" />
        <span>Proveedores</span>
      </RouterLink>

      <!-- Ventas -->
      <div class="nav-section-title" style="margin-top: 16px">Operaciones</div>
      <RouterLink to="/sales/pos" class="nav-item pos-link" :class="{ active: isActive('/sales/pos') }">
        <ShoppingCartIcon class="nav-icon" />
        <span>Punto de Venta</span>
        <span v-if="cartCount > 0" class="nav-badge">{{ cartCount }}</span>
      </RouterLink>
      <RouterLink to="/sales" class="nav-item" :class="{ active: route.path === '/sales' }">
        <ReceiptRefundIcon class="nav-icon" />
        <span>Historial Ventas</span>
      </RouterLink>
      <RouterLink to="/returns" class="nav-item" :class="{ active: isActive('/returns') }">
        <ArrowUturnLeftIcon class="nav-icon" />
        <span>Devoluciones</span>
      </RouterLink>

      <!-- Admin -->
      <template v-if="isAdmin">
        <div class="nav-section-title" style="margin-top: 16px">Administración</div>
        <RouterLink to="/reports" class="nav-item" :class="{ active: isActive('/reports') }">
          <ChartBarIcon class="nav-icon" />
          <span>Reportes</span>
        </RouterLink>
        <RouterLink to="/promotions" class="nav-item" :class="{ active: isActive('/promotions') }">
          <TagIcon class="nav-icon" />
          <span>Promociones</span>
        </RouterLink>
        <RouterLink to="/users" class="nav-item" :class="{ active: isActive('/users') }">
          <UsersIcon class="nav-icon" />
          <span>Usuarios</span>
        </RouterLink>
      </template>
    </nav>

    <!-- User Footer -->
    <div class="sidebar-footer">
      <RouterLink to="/profile" class="sidebar-user">
        <div class="user-avatar">{{ userInitials }}</div>
        <div>
          <div class="user-name">{{ user?.name }}</div>
          <div class="user-role">{{ roleLabel }}</div>
        </div>
      </RouterLink>
      <button class="nav-item" style="width:100%; margin-top: 4px;" @click="handleLogout">
        <ArrowRightOnRectangleIcon class="nav-icon" style="color: var(--danger)" />
        <span style="color: rgba(255,255,255,0.5)">Cerrar Sesión</span>
      </button>
    </div>
  </div>
</template>

<script setup lang="ts">
import { computed } from 'vue';
import { useRoute, useRouter, RouterLink } from 'vue-router';
import {
  HomeIcon, CubeIcon, ArchiveBoxIcon, TruckIcon, ShoppingCartIcon,
  ReceiptRefundIcon, ArrowUturnLeftIcon, ChartBarIcon, TagIcon,
  UsersIcon, ArrowRightOnRectangleIcon,
} from '@heroicons/vue/24/outline';
import { useAuthStore } from '../../stores/auth';
import { useCartStore } from '../../stores/cart';

const route = useRoute();
const router = useRouter();
const authStore = useAuthStore();
const cartStore = useCartStore();

const user = computed(() => authStore.user);
const isAdmin = computed(() => authStore.isAdmin);
const cartCount = computed(() => cartStore.totalItems);

const lowStockCount = 0; // Will be driven by notification store

const userInitials = computed(() => {
  const name = user.value?.name || '';
  return name
    .split(' ')
    .slice(0, 2)
    .map((n) => n[0])
    .join('')
    .toUpperCase();
});

const roleLabel = computed(() => {
  const map: Record<string, string> = { admin: 'Administrador', employee: 'Empleado', client: 'Cliente' };
  return map[user.value?.role || ''] || user.value?.role || '';
});

function isActive(path: string) {
  return route.path.startsWith(path);
}

function handleLogout() {
  authStore.logout();
  router.push('/login');
}
</script>

<style scoped>
.pos-link.active {
  background: rgba(var(--primary-rgb), 0.25);
  border: 1px solid rgba(var(--primary-rgb), 0.3);
}
</style>
