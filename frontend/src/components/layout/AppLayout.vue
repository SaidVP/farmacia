<template>
  <div class="app-layout">
    <!-- Sidebar -->
    <aside class="app-sidebar sidebar" :class="{ open: sidebarOpen }">
      <AppSidebar @close="sidebarOpen = false" />
    </aside>

    <!-- Mobile overlay -->
    <div
      v-if="sidebarOpen"
      class="sidebar-overlay"
      @click="sidebarOpen = false"
    />

    <!-- Main content -->
    <main class="app-main">
      <AppHeader
        :title="currentTitle"
        @toggle-sidebar="sidebarOpen = !sidebarOpen"
      />

      <div class="page-content animate-fade-in">
        <RouterView />
      </div>
    </main>
  </div>
</template>

<script setup lang="ts">
import { ref, computed } from 'vue';
import { useRoute } from 'vue-router';
import AppSidebar from './AppSidebar.vue';
import AppHeader from './AppHeader.vue';

const route = useRoute();
const sidebarOpen = ref(false);

const currentTitle = computed(() => (route.meta.title as string) || 'FarmaSystem');
</script>

<style scoped>
.sidebar-overlay {
  position: fixed;
  inset: 0;
  background: rgba(0, 0, 0, 0.5);
  z-index: 99;
  backdrop-filter: blur(2px);
}
</style>
