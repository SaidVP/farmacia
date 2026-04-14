<template>
  <header class="header">
    <!-- Left: hamburger + title -->
    <div class="flex items-center gap-3">
      <button class="btn btn-ghost btn-icon mobile-menu-btn" @click="$emit('toggle-sidebar')">
        <Bars3Icon class="w-5 h-5" />
      </button>
      <div>
        <h1 class="header-title">{{ title }}</h1>
      </div>
    </div>

    <!-- Right: actions -->
    <div class="header-actions">
      <!-- Search shortcut -->
      <div class="search-bar" style="max-width: 220px;">
        <MagnifyingGlassIcon class="search-icon" />
        <input
          type="text"
          placeholder="Buscar..."
          readonly
          style="cursor: pointer"
          @click="$router.push('/products')"
        />
      </div>

      <!-- Notifications -->
      <button id="notification-btn" class="notification-btn" @click="toggleNotifications">
        <BellIcon class="w-5 h-5" />
        <span v-if="unreadCount > 0" class="notification-dot" />
      </button>

      <!-- POS cart quick access -->
      <RouterLink to="/sales/pos" class="btn btn-primary btn-sm">
        <ShoppingCartIcon class="w-4 h-4" />
        <span v-if="cartCount > 0">{{ cartCount }}</span>
        <span v-else>POS</span>
      </RouterLink>
    </div>
  </header>
</template>

<script setup lang="ts">
import { computed, ref } from 'vue';
import { RouterLink } from 'vue-router';
import {
  Bars3Icon, MagnifyingGlassIcon, BellIcon, ShoppingCartIcon,
} from '@heroicons/vue/24/outline';
import { useCartStore } from '../../stores/cart';

defineProps<{ title: string }>();
defineEmits(['toggle-sidebar']);

const cartStore = useCartStore();
const cartCount = computed(() => cartStore.totalItems);
const unreadCount = ref(3); // Will come from notification store

function toggleNotifications() {
  // Placeholder for notification panel
}
</script>

<style scoped>
@media (min-width: 1025px) {
  .mobile-menu-btn { display: none; }
}
</style>
