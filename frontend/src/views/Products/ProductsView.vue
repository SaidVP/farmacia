<template>
  <div class="products-view animate-fade-in">
    <!-- Toolbar -->
    <div class="products-toolbar">
      <div class="flex items-center gap-3">
        <div class="search-bar">
          <MagnifyingGlassIcon class="search-icon" />
          <input
            id="products-search"
            v-model="searchQuery"
            type="text"
            placeholder="Buscar productos..."
            @input="handleSearch"
          />
        </div>
        <select v-model="selectedCategory" class="form-select" style="width:160px" @change="loadProducts">
          <option value="">Todas las categorías</option>
          <option v-for="cat in categories" :key="cat._id" :value="cat._id">{{ cat.name }}</option>
        </select>
      </div>

      <div class="flex items-center gap-3">
        <div class="view-toggle">
          <button :class="{ active: viewMode === 'grid' }" @click="viewMode = 'grid'">
            <Squares2X2Icon class="w-4 h-4" />
          </button>
          <button :class="{ active: viewMode === 'list' }" @click="viewMode = 'list'">
            <ListBulletIcon class="w-4 h-4" />
          </button>
        </div>
        <RouterLink v-if="isEmployee" to="/products/new" class="btn btn-primary">
          <PlusIcon class="w-4 h-4" />
          Nuevo Producto
        </RouterLink>
      </div>
    </div>

    <!-- Alerts bar -->
    <div v-if="lowStockCount > 0 || expiringCount > 0" class="alerts-bar">
      <div v-if="lowStockCount > 0" class="alert-chip warning">
        <ExclamationTriangleIcon class="w-4 h-4" />
        {{ lowStockCount }} con stock bajo
      </div>
      <div v-if="expiringCount > 0" class="alert-chip danger">
        <CalendarIcon class="w-4 h-4" />
        {{ expiringCount }} próximos a vencer
      </div>
    </div>

    <!-- Loading skeleton -->
    <div v-if="productsStore.loading">
      <div v-if="viewMode === 'grid'" class="products-grid">
        <div v-for="i in 8" :key="i" class="skeleton" style="height:280px;border-radius:16px" />
      </div>
      <div v-else class="card">
        <div v-for="i in 8" :key="i" class="skeleton" style="height:56px;margin:8px 16px;border-radius:8px" />
      </div>
    </div>

    <!-- Products Grid -->
    <transition-group v-else-if="viewMode === 'grid'" name="slide-up" tag="div" class="products-grid">
      <div
        v-for="product in productsStore.products"
        :key="product._id"
        class="product-card animate-slide-up"
        @click="$router.push(`/products/${product._id}`)"
      >
        <div class="product-card-image relative" style="aspect-ratio:4/3">
          <img
            :src="product.images?.[0] || '/placeholder-product.png'"
            :alt="product.name"
            @error="($event.target as HTMLImageElement).src = `https://ui-avatars.com/api/?name=${encodeURIComponent(product.name)}&background=E8F8F2&color=00A86B&size=200`"
          />
          <span v-if="product.discountPercent > 0" class="discount-badge">-{{ product.discountPercent }}%</span>
          <span
            v-if="product.stock <= product.minStock"
            class="low-stock-badge"
          >Stock bajo</span>
        </div>
        <div class="product-card-body">
          <div class="product-badge-row">
            <span class="badge badge-primary" style="font-size:10px">{{ product.category?.name || 'Sin categoría' }}</span>
            <span v-if="product.requiresPrescription" class="badge badge-warning" style="font-size:10px">Rx</span>
          </div>
          <div class="product-card-name">{{ product.name }}</div>
          <div class="product-card-sku text-xs text-muted">SKU: {{ product.sku }}</div>
          <div class="product-price-row">
            <div>
              <span v-if="product.discountPercent" class="product-card-original">
                ${{ formatPrice(product.price) }}
              </span>
              <div class="product-card-price" :class="{ discounted: product.discountPercent > 0 }">
                ${{ formatPrice(getFinalPrice(product)) }}
              </div>
            </div>
            <div class="stock-indicator" :class="getStockClass(product)">
              <span class="stock-dot" :class="getStockClass(product)" />
              {{ product.stock }} uds
            </div>
          </div>
          <div class="product-actions" v-if="isEmployee" @click.stop>
            <button class="btn btn-outline btn-sm flex-1" @click="$router.push(`/products/${product._id}/edit`)">
              Editar
            </button>
            <button class="btn btn-primary btn-sm" @click="addToCart(product)">
              <ShoppingCartIcon class="w-4 h-4" />
            </button>
          </div>
        </div>
      </div>
    </transition-group>

    <!-- Products List -->
    <div v-else-if="productsStore.products.length" class="card">
      <div class="table-wrapper">
        <table>
          <thead>
            <tr>
              <th>Producto</th>
              <th>SKU</th>
              <th>Categoría</th>
              <th>Precio</th>
              <th>Stock</th>
              <th>Vencimiento</th>
              <th>Estado</th>
              <th v-if="isEmployee">Acciones</th>
            </tr>
          </thead>
          <tbody>
            <tr
              v-for="product in productsStore.products"
              :key="product._id"
              @click="$router.push(`/products/${product._id}`)"
              class="cursor-pointer"
            >
              <td>
                <div class="flex items-center gap-3">
                  <div class="product-mini-img">
                    <img
                      :src="product.images?.[0] || ''"
                      :alt="product.name"
                      @error="($event.target as HTMLImageElement).src = `https://ui-avatars.com/api/?name=${encodeURIComponent(product.name[0])}&background=E8F8F2&color=00A86B&size=48`"
                    />
                  </div>
                  <span style="font-weight:600;color:var(--text-primary);font-size:14px">{{ product.name }}</span>
                </div>
              </td>
              <td><code style="font-size:12px;background:var(--gray-100);padding:2px 6px;border-radius:4px">{{ product.sku }}</code></td>
              <td><span class="badge badge-primary">{{ product.category?.name || '—' }}</span></td>
              <td style="font-weight:700;color:var(--primary)">${{ formatPrice(getFinalPrice(product)) }}</td>
              <td>
                <div class="stock-indicator" :class="getStockClass(product)">
                  <span class="stock-dot" :class="getStockClass(product)" />
                  {{ product.stock }}
                </div>
              </td>
              <td style="font-size:13px">
                <span :class="isExpiringSoon(product.expiryDate) ? 'text-danger' : ''">
                  {{ formatDate(product.expiryDate) }}
                </span>
              </td>
              <td>
                <span class="badge" :class="product.isActive ? 'badge-success' : 'badge-gray'">
                  {{ product.isActive ? 'Activo' : 'Inactivo' }}
                </span>
              </td>
              <td v-if="isEmployee" @click.stop>
                <div class="flex gap-2">
                  <RouterLink :to="`/products/${product._id}/edit`" class="btn btn-ghost btn-icon-sm">
                    <PencilIcon class="w-4 h-4" />
                  </RouterLink>
                  <button class="btn btn-primary btn-icon-sm" @click="addToCart(product)">
                    <ShoppingCartIcon class="w-4 h-4" />
                  </button>
                </div>
              </td>
            </tr>
          </tbody>
        </table>
      </div>
    </div>

    <!-- Empty state -->
    <div v-else class="empty-state card" style="padding:60px">
      <div class="empty-state-icon">
        <CubeIcon class="w-10 h-10" />
      </div>
      <div class="empty-state-title">No se encontraron productos</div>
      <div class="empty-state-desc">Intenta con otros filtros o crea un nuevo producto</div>
      <RouterLink v-if="isEmployee" to="/products/new" class="btn btn-primary" style="margin-top:12px">
        <PlusIcon class="w-4 h-4" />
        Crear Producto
      </RouterLink>
    </div>

    <!-- Pagination -->
    <div v-if="productsStore.totalPages > 1" class="pagination-bar">
      <span class="text-sm text-muted">
        {{ (productsStore.page - 1) * 20 + 1 }}–{{ Math.min(productsStore.page * 20, productsStore.total) }}
        de {{ productsStore.total }} productos
      </span>
      <div class="pagination">
        <button
          class="page-btn"
          :disabled="productsStore.page === 1"
          @click="changePage(productsStore.page - 1)"
        >←</button>
        <button
          v-for="p in pageNumbers"
          :key="p"
          class="page-btn"
          :class="{ active: p === productsStore.page }"
          @click="changePage(p)"
        >{{ p }}</button>
        <button
          class="page-btn"
          :disabled="productsStore.page === productsStore.totalPages"
          @click="changePage(productsStore.page + 1)"
        >→</button>
      </div>
    </div>
  </div>
</template>

<script setup lang="ts">
import { ref, computed, onMounted } from 'vue';
import { RouterLink } from 'vue-router';
import {
  MagnifyingGlassIcon, PlusIcon, Squares2X2Icon, ListBulletIcon,
  ShoppingCartIcon, PencilIcon, CubeIcon, ExclamationTriangleIcon, CalendarIcon,
} from '@heroicons/vue/24/outline';
import { useProductsStore } from '../../stores/products';
import { useCartStore } from '../../stores/cart';
import { useAuthStore } from '../../stores/auth';
import { categoriesService } from '../../services/api';
import { toast } from 'vue3-toastify';
import { useDebounceFn } from '@vueuse/core';

const productsStore = useProductsStore();
const cartStore = useCartStore();
const authStore = useAuthStore();

const searchQuery = ref('');
const selectedCategory = ref('');
const viewMode = ref<'grid' | 'list'>('grid');
const categories = ref<any[]>([]);
const lowStockCount = ref(0);
const expiringCount = ref(0);

const isEmployee = computed(() => authStore.isEmployee);

const pageNumbers = computed(() => {
  const total = productsStore.totalPages;
  const current = productsStore.page;
  const pages = [];
  for (let i = Math.max(1, current - 2); i <= Math.min(total, current + 2); i++) {
    pages.push(i);
  }
  return pages;
});

function formatPrice(val: number) {
  return new Intl.NumberFormat('es-ES', { minimumFractionDigits: 2 }).format(val || 0);
}

function getFinalPrice(product: any) {
  return product.price * (1 - (product.discountPercent || 0) / 100);
}

function getStockClass(product: any) {
  if (product.stock === 0) return 'out-of-stock';
  if (product.stock <= product.minStock) return 'low-stock';
  return 'in-stock';
}

function isExpiringSoon(expiryDate: string) {
  if (!expiryDate) return false;
  const diff = new Date(expiryDate).getTime() - Date.now();
  return diff > 0 && diff < 30 * 24 * 60 * 60 * 1000;
}

function formatDate(dateStr: string) {
  if (!dateStr) return '—';
  return new Intl.DateTimeFormat('es-ES', { day: '2-digit', month: 'short', year: 'numeric' }).format(new Date(dateStr));
}

function addToCart(product: any) {
  const added = cartStore.addItem(product);
  if (added) {
    toast.success(`${product.name} agregado al carrito`);
  } else {
    toast.error('Stock insuficiente');
  }
}

async function loadProducts() {
  await productsStore.fetchProducts({
    search: searchQuery.value,
    category: selectedCategory.value,
  });
}

const handleSearch = useDebounceFn(() => {
  productsStore.setPage(1);
  loadProducts();
}, 400);

async function changePage(p: number) {
  productsStore.setPage(p);
  await loadProducts();
  window.scrollTo({ top: 0, behavior: 'smooth' });
}

onMounted(async () => {
  await loadProducts();
  try {
    categories.value = (await categoriesService.getAll()) as unknown as any[];
    const lowStock = (await productsStore.fetchLowStock(), productsStore.lowStockProducts);
    lowStockCount.value = lowStock.length;
    await productsStore.fetchExpiringSoon();
    expiringCount.value = productsStore.expiringProducts.length;
  } catch {}
});
</script>

<style scoped>
.products-toolbar {
  display: flex;
  align-items: center;
  justify-content: space-between;
  flex-wrap: wrap;
  gap: 12px;
  margin-bottom: 16px;
}

.view-toggle {
  display: flex;
  background: var(--gray-100);
  border-radius: var(--radius-sm);
  padding: 3px;
  gap: 2px;
}

.view-toggle button {
  padding: 6px 10px;
  border-radius: 6px;
  color: var(--text-muted);
  transition: all var(--transition-fast);
}

.view-toggle button.active {
  background: var(--bg-surface);
  color: var(--primary);
  box-shadow: var(--shadow-xs);
}

.alerts-bar {
  display: flex;
  gap: 8px;
  margin-bottom: 16px;
  flex-wrap: wrap;
}

.alert-chip {
  display: flex;
  align-items: center;
  gap: 6px;
  padding: 6px 12px;
  border-radius: var(--radius-full);
  font-size: 12px;
  font-weight: 600;
  cursor: pointer;
}

.alert-chip.warning {
  background: var(--warning-light);
  color: #92400E;
  border: 1px solid #FCD34D;
}

.alert-chip.danger {
  background: var(--danger-light);
  color: #991B1B;
  border: 1px solid #FECACA;
}

.products-grid {
  display: grid;
  grid-template-columns: repeat(auto-fill, minmax(220px, 1fr));
  gap: 16px;
  margin-bottom: 24px;
}

.product-badge-row {
  display: flex;
  gap: 6px;
  margin-bottom: 6px;
  flex-wrap: wrap;
}

.product-price-row {
  display: flex;
  align-items: flex-end;
  justify-content: space-between;
  margin-top: 8px;
}

.product-actions {
  display: flex;
  gap: 8px;
  margin-top: 12px;
}

.low-stock-badge {
  position: absolute;
  top: 10px;
  left: 10px;
  background: var(--warning);
  color: white;
  font-size: 10px;
  font-weight: 700;
  padding: 2px 8px;
  border-radius: var(--radius-full);
}

.product-mini-img {
  width: 40px;
  height: 40px;
  border-radius: var(--radius-sm);
  overflow: hidden;
  background: var(--gray-100);
  flex-shrink: 0;
}

.product-mini-img img {
  width: 100%;
  height: 100%;
  object-fit: cover;
}

.product-card-sku { margin-bottom: 4px; }

.pagination-bar {
  display: flex;
  align-items: center;
  justify-content: space-between;
  margin-top: 24px;
  padding-top: 16px;
  border-top: 1px solid var(--border-color);
}

.text-danger { color: var(--danger); }
</style>
