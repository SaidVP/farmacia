<template>
  <div class="animate-fade-in" v-if="product">
    <div class="product-detail">
      <div class="card detail-main">
        <div class="product-detail-img">
          <img :src="product.images?.[0] || ''" @error="($event.target as HTMLImageElement).src = `https://ui-avatars.com/api/?name=${encodeURIComponent(product.name)}&background=E8F8F2&color=00A86B&size=400`" :alt="product.name" />
          <span v-if="product.discountPercent > 0" class="discount-badge">-{{ product.discountPercent }}%</span>
        </div>
        <div class="product-detail-info card-body">
          <div class="flex gap-2 mb-4 flex-wrap">
            <span class="badge badge-primary">{{ product.category?.name }}</span>
            <span v-if="product.requiresPrescription" class="badge badge-warning">Requiere Receta</span>
            <span class="badge" :class="product.stock>product.minStock?'badge-success':product.stock>0?'badge-warning':'badge-danger'">
              {{ product.stock > product.minStock ? 'En stock' : product.stock > 0 ? 'Stock bajo' : 'Sin stock' }}
            </span>
          </div>
          <h2 style="font-size:24px;font-weight:800;margin-bottom:8px">{{ product.name }}</h2>
          <p style="color:var(--text-muted);font-size:14px;margin-bottom:16px">{{ product.description }}</p>
          <div style="display:flex;align-items:baseline;gap:12px;margin-bottom:20px">
            <span style="font-size:32px;font-weight:800;color:var(--primary)">${{ formatPrice(getFinalPrice(product)) }}</span>
            <span v-if="product.discountPercent > 0" style="font-size:16px;color:var(--text-muted);text-decoration:line-through">${{ formatPrice(product.price) }}</span>
          </div>
          <div class="detail-specs">
            <div class="spec-row"><span>SKU</span><span>{{ product.sku }}</span></div>
            <div class="spec-row"><span>Proveedor</span><span>{{ product.supplier?.name || '—' }}</span></div>
            <div class="spec-row"><span>Stock</span><span style="font-weight:700">{{ product.stock }} unidades</span></div>
            <div class="spec-row"><span>Stock Mínimo</span><span>{{ product.minStock }} unidades</span></div>
            <div class="spec-row"><span>Lote</span><span>{{ product.lot || '—' }}</span></div>
            <div class="spec-row" v-if="product.expiryDate"><span>Vencimiento</span><span :style="{ color: isExpiringSoon(product.expiryDate) ? 'var(--danger)' : '' }">{{ formatDate(product.expiryDate) }}</span></div>
            <div class="spec-row"><span>Costo</span><span>${{ formatPrice(product.cost) }}</span></div>
          </div>
          <div class="flex gap-3 mt-4" v-if="isEmployee">
            <RouterLink :to="`/products/${product._id}/edit`" class="btn btn-outline flex-1">Editar Producto</RouterLink>
            <button class="btn btn-primary flex-1" @click="addToCart" :disabled="product.stock === 0">
              <ShoppingCartIcon class="w-4 h-4" />
              Agregar al Carrito
            </button>
          </div>
        </div>
      </div>
    </div>
  </div>
  <div v-else class="empty-state"><div class="spinner spinner-lg" /></div>
</template>

<script setup lang="ts">
import { computed, onMounted } from 'vue';
import { useRoute, RouterLink } from 'vue-router';
import { ShoppingCartIcon } from '@heroicons/vue/24/outline';
import { useProductsStore } from '../../stores/products';
import { useCartStore } from '../../stores/cart';
import { useAuthStore } from '../../stores/auth';
import { toast } from 'vue3-toastify';
const route = useRoute();
const productsStore = useProductsStore();
const cartStore = useCartStore();
const authStore = useAuthStore();
const product = computed(() => productsStore.product);
const isEmployee = computed(() => authStore.isEmployee);
function formatPrice(v: number) { return new Intl.NumberFormat('es-ES', { minimumFractionDigits: 2 }).format(v || 0); }
function getFinalPrice(p: any) { return p.price * (1 - (p.discountPercent || 0) / 100); }
function formatDate(d: string) { return new Intl.DateTimeFormat('es-ES', { day: '2-digit', month: 'long', year: 'numeric' }).format(new Date(d)); }
function isExpiringSoon(d: string) { const diff = new Date(d).getTime() - Date.now(); return diff > 0 && diff < 30 * 24 * 60 * 60 * 1000; }
function addToCart() { const added = cartStore.addItem(product.value); toast[added ? 'success' : 'error'](added ? `${product.value?.name} agregado` : 'Stock insuficiente'); }
onMounted(() => productsStore.fetchProduct(route.params.id as string));
</script>

<style scoped>
.product-detail { display:grid; grid-template-columns:1fr; gap:20px; }
.detail-main { display:grid; grid-template-columns:380px 1fr; }
.product-detail-img { position:relative; overflow:hidden; background:var(--gray-100); aspect-ratio:1; }
.product-detail-img img { width:100%; height:100%; object-fit:cover; }
.detail-specs { display:flex; flex-direction:column; gap:8px; }
.spec-row { display:flex; justify-content:space-between; font-size:14px; padding:8px 0; border-bottom:1px solid var(--border-color); color:var(--text-secondary); }
.spec-row span:last-child { font-weight:600; color:var(--text-primary); }
@media (max-width:768px) { .detail-main { grid-template-columns:1fr; } }
</style>
