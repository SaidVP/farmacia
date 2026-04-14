<template>
  <div class="animate-fade-in">
    <div class="card">
      <div class="card-header">
        <h3 class="section-title">
          <ArchiveBoxIcon class="w-5 h-5" style="color:var(--primary)" />
          Control de Inventario
        </h3>
        <div class="flex gap-2">
          <span v-if="lowStockProducts.length" class="badge badge-warning">{{ lowStockProducts.length }} bajo stock</span>
          <span v-if="expiringProducts.length" class="badge badge-danger">{{ expiringProducts.length }} por vencer</span>
        </div>
      </div>
      <div style="padding:16px;display:flex;gap:12px;border-bottom:1px solid var(--border-color)">
        <div class="tabs" style="width:auto">
          <button class="tab-btn" :class="{active: activeTab==='all'}" @click="activeTab='all'">Todos</button>
          <button class="tab-btn" :class="{active: activeTab==='low'}" @click="activeTab='low'">Stock Bajo</button>
          <button class="tab-btn" :class="{active: activeTab==='expiring'}" @click="activeTab='expiring'">Por Vencer</button>
          <button class="tab-btn" :class="{active: activeTab==='movements'}" @click="activeTab='movements'">Movimientos</button>
        </div>
      </div>
      <div class="table-wrapper">
        <div v-if="loading" style="padding:16px">
          <div v-for="i in 8" :key="i" class="skeleton" style="height:48px;margin-bottom:8px;border-radius:8px" />
        </div>
        <div v-else-if="currentList.length === 0" class="empty-state" style="padding:48px">
          <ArchiveBoxIcon class="w-10 h-10 text-muted" />
          <p class="text-muted">No hay productos en esta categoría</p>
        </div>
        <table v-else>
          <thead>
            <tr>
              <th>Producto</th>
              <th>SKU</th>
              <th>Categoría</th>
              <th>Stock Actual</th>
              <th>Stock Mínimo</th>
              <th>Vencimiento</th>
              <th>Estado</th>
            </tr>
          </thead>
          <tbody>
            <tr v-for="product in currentList" :key="product._id" @click="$router.push(`/products/${product._id}`)" class="cursor-pointer">
              <td style="font-weight:600">{{ product.name }}</td>
              <td><code style="font-size:12px;background:var(--gray-100);padding:2px 6px;border-radius:4px">{{ product.sku }}</code></td>
              <td><span class="badge badge-primary">{{ product.category?.name || '—' }}</span></td>
              <td>
                <div class="flex items-center gap-6">
                  <span style="font-weight:700" :style="{ color: product.stock <= product.minStock ? 'var(--danger)' : 'var(--success)' }">{{ product.stock }}</span>
                  <div class="progress-bar" style="width:80px;height:6px">
                    <div class="progress-fill" :class="product.stock <= product.minStock ? 'danger' : 'primary'" :style="{ width: Math.min(100, (product.stock / Math.max(product.minStock * 3, 1)) * 100) + '%' }" />
                  </div>
                </div>
              </td>
              <td>{{ product.minStock }}</td>
              <td :style="{ color: isExpiringSoon(product.expiryDate) ? 'var(--danger)' : '' }">
                {{ formatDate(product.expiryDate) }}
              </td>
              <td>
                <span class="badge" :class="product.stock === 0 ? 'badge-danger' : product.stock <= product.minStock ? 'badge-warning' : 'badge-success'">
                  {{ product.stock === 0 ? 'Sin stock' : product.stock <= product.minStock ? 'Stock bajo' : 'OK' }}
                </span>
              </td>
            </tr>
          </tbody>
        </table>
      </div>
    </div>
  </div>
</template>

<script setup lang="ts">
import { ref, computed, onMounted } from 'vue';
import { ArchiveBoxIcon } from '@heroicons/vue/24/outline';
import { useProductsStore } from '../../stores/products';

const productsStore = useProductsStore();
const activeTab = ref('all');
const loading = ref(true);

const lowStockProducts = computed(() => productsStore.lowStockProducts);
const expiringProducts = computed(() => productsStore.expiringProducts);

const currentList = computed(() => {
  if (activeTab.value === 'low') return lowStockProducts.value;
  if (activeTab.value === 'expiring') return expiringProducts.value;
  return productsStore.products;
});

function formatDate(dateStr: string) {
  if (!dateStr) return '—';
  return new Intl.DateTimeFormat('es-ES', { day: '2-digit', month: 'short', year: 'numeric' }).format(new Date(dateStr));
}

function isExpiringSoon(expiryDate: string) {
  if (!expiryDate) return false;
  const diff = new Date(expiryDate).getTime() - Date.now();
  return diff > 0 && diff < 30 * 24 * 60 * 60 * 1000;
}

onMounted(async () => {
  try {
    await Promise.allSettled([
      productsStore.fetchProducts({ limit: 100 }),
      productsStore.fetchLowStock(),
      productsStore.fetchExpiringSoon(),
    ]);
  } catch (e) {
    // Silently handle — each store action has its own error handling
  }
  loading.value = false;
});
</script>
