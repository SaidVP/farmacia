<template>
  <div class="pos-view animate-fade-in">
    <!-- Left: Product search panel -->
    <div class="pos-left">
      <div class="pos-search-bar">
        <div class="search-bar" style="flex:1">
          <MagnifyingGlassIcon class="search-icon" />
          <input
            id="pos-search"
            v-model="searchQuery"
            type="text"
            placeholder="Buscar producto por nombre, SKU o categoría..."
            @input="handleSearch"
            autofocus
          />
        </div>
        <select v-model="selectedCategory" class="form-select" style="width:160px" @change="loadProducts">
          <option value="">Todas</option>
          <option v-for="cat in categories" :key="cat._id" :value="cat._id">{{ cat.name }}</option>
        </select>
      </div>

      <!-- Product grid -->
      <div v-if="loading" class="pos-product-grid">
        <div v-for="i in 12" :key="i" class="skeleton" style="height:140px;border-radius:12px" />
      </div>

      <div v-else-if="products.length" class="pos-product-grid">
        <div
          v-for="product in products"
          :key="product._id"
          class="pos-product-card"
          :class="{ 'out-of-stock': product.stock === 0 }"
          @click="addToCart(product)"
        >
          <div class="pos-product-img">
            <img
              :src="product.images?.[0] || ''"
              :alt="product.name"
              @error="($event.target as HTMLImageElement).src = `https://ui-avatars.com/api/?name=${encodeURIComponent(product.name[0])}&background=E8F8F2&color=00A86B&size=80`"
            />
            <span v-if="product.stock === 0" class="oos-overlay">Sin stock</span>
          </div>
          <div class="pos-product-info">
            <div class="pos-product-name">{{ product.name }}</div>
            <div class="pos-product-price">${{ formatPrice(getFinalPrice(product)) }}</div>
            <div class="pos-product-stock" :class="product.stock <= product.minStock ? 'low' : ''">
              {{ product.stock }} disp.
            </div>
          </div>
        </div>
      </div>

      <div v-else class="empty-state">
        <CubeIcon class="w-12 h-12 text-muted" />
        <p class="text-muted">No se encontraron productos</p>
      </div>
    </div>

    <!-- Right: Cart -->
    <div class="pos-right">
      <div class="pos-cart">
        <!-- Cart header -->
        <div class="pos-cart-header">
          <div class="flex items-center gap-2">
            <ShoppingCartIcon class="w-5 h-5" style="color:var(--primary)" />
            <span style="font-weight:700;font-size:16px">Carrito</span>
            <span v-if="cartStore.totalItems > 0" class="cart-count-badge">{{ cartStore.totalItems }}</span>
          </div>
          <button v-if="cartStore.items.length" class="btn btn-ghost btn-sm" @click="cartStore.clearCart()">
            Limpiar
          </button>
        </div>

        <!-- Client selector -->
        <div class="pos-client-section">
          <label class="form-label">Cliente</label>
          <div class="input-group">
            <UserIcon class="input-icon" />
            <input
              v-model="clientSearch"
              type="text"
              class="form-input"
              placeholder="Cliente directo (walk-in)"
              style="font-size:13px"
            />
          </div>
        </div>

        <!-- Cart items -->
        <div class="pos-cart-items">
          <div v-if="!cartStore.items.length" class="empty-cart">
            <ShoppingCartIcon class="w-12 h-12" style="color:var(--gray-300)" />
            <p style="color:var(--text-muted);font-size:13px;margin-top:8px">El carrito está vacío</p>
            <p style="color:var(--text-muted);font-size:12px">Haz clic en un producto para agregarlo</p>
          </div>

          <transition-group name="slide-up" tag="div">
            <div v-for="item in cartStore.items" :key="item.product" class="cart-item">
              <div class="cart-item-img">
                <img
                  :src="item.image || ''"
                  @error="($event.target as HTMLImageElement).src = `https://ui-avatars.com/api/?name=${encodeURIComponent(item.name[0])}&background=E8F8F2&color=00A86B&size=48`"
                  :alt="item.name"
                />
              </div>
              <div class="cart-item-details">
                <div class="cart-item-name">{{ item.name }}</div>
                <div class="cart-item-price">${{ formatPrice(item.price) }}</div>
              </div>
              <div class="qty-control">
                <button class="qty-btn" @click="cartStore.updateQuantity(item.product, item.quantity - 1)">−</button>
                <span class="qty-value">{{ item.quantity }}</span>
                <button class="qty-btn" @click="cartStore.updateQuantity(item.product, item.quantity + 1)">+</button>
              </div>
              <div class="cart-item-subtotal">${{ formatPrice(item.price * item.quantity) }}</div>
              <button class="cart-item-remove" @click="cartStore.removeItem(item.product)">
                <XMarkIcon class="w-4 h-4" />
              </button>
            </div>
          </transition-group>
        </div>

        <!-- Promotion code -->
        <div class="pos-promo-section" v-if="cartStore.items.length">
          <div class="flex gap-2">
            <input
              v-model="promoCode"
              type="text"
              class="form-input"
              placeholder="Código de promoción"
              style="font-size:13px"
              @keyup.enter="validatePromo"
            />
            <button class="btn btn-outline btn-sm" @click="validatePromo" :disabled="!promoCode">
              Aplicar
            </button>
          </div>
          <div v-if="cartStore.promotionCode" class="promo-applied">
            ✓ Código {{ cartStore.promotionCode }} aplicado
          </div>
        </div>

        <!-- Summary -->
        <div class="pos-summary" v-if="cartStore.items.length">
          <div class="summary-row">
            <span>Subtotal</span>
            <span>${{ formatPrice(cartStore.subtotal) }}</span>
          </div>
          <div class="summary-row" v-if="cartStore.discountAmount > 0" style="color:var(--success)">
            <span>Descuento</span>
            <span>-${{ formatPrice(cartStore.discountAmount) }}</span>
          </div>
          <div class="summary-row">
            <span>Impuesto (12%)</span>
            <span>${{ formatPrice(cartStore.tax) }}</span>
          </div>
          <div class="summary-row total">
            <span>TOTAL</span>
            <span>${{ formatPrice(cartStore.total) }}</span>
          </div>
        </div>

        <!-- Payment method -->
        <div class="pos-payment" v-if="cartStore.items.length">
          <label class="form-label">Método de Pago</label>
          <div class="payment-methods">
            <button
              v-for="method in paymentMethods"
              :key="method.value"
              class="payment-btn"
              :class="{ active: cartStore.paymentMethod === method.value }"
              @click="cartStore.paymentMethod = method.value"
            >
              <span>{{ method.icon }}</span>
              <span>{{ method.label }}</span>
            </button>
          </div>
        </div>

        <!-- Checkout button -->
        <button
          id="checkout-btn"
          class="btn btn-primary btn-lg w-full"
          :disabled="!cartStore.items.length || checkingOut"
          @click="handleCheckout"
          style="margin-top: auto"
        >
          <div v-if="checkingOut" class="spinner spinner-sm" style="border-top-color:white" />
          <template v-else>
            <CheckIcon class="w-5 h-5" />
            Cobrar ${{ formatPrice(cartStore.total) }}
          </template>
        </button>
      </div>
    </div>

    <!-- Success Modal -->
    <div v-if="saleSuccess" class="modal-overlay" @click.self="saleSuccess = false">
      <div class="modal success-modal animate-scale-in">
        <div class="success-icon">✅</div>
        <h3 style="font-size:20px;font-weight:800;margin-bottom:8px">¡Venta Completada!</h3>
        <p style="color:var(--text-muted);font-size:14px">Factura: <strong>{{ lastInvoice }}</strong></p>
        <p style="font-size:24px;font-weight:800;color:var(--primary);margin:8px 0">
          ${{ formatPrice(lastTotal) }}
        </p>
        <div class="flex gap-3" style="margin-top:16px;width:100%">
          <button class="btn btn-outline flex-1" @click="saleSuccess = false">Nueva Venta</button>
          <RouterLink :to="`/sales/${lastSaleId}`" class="btn btn-primary flex-1" @click="saleSuccess = false">
            Ver Factura
          </RouterLink>
        </div>
      </div>
    </div>
  </div>
</template>

<script setup lang="ts">
import { ref, onMounted } from 'vue';
import { RouterLink } from 'vue-router';
import {
  MagnifyingGlassIcon, ShoppingCartIcon, XMarkIcon, CheckIcon, CubeIcon, UserIcon,
} from '@heroicons/vue/24/outline';
import { useCartStore } from '../../stores/cart';
import { productsService, categoriesService, salesService, promotionsService } from '../../services/api';
import { useDebounceFn } from '@vueuse/core';
import { toast } from 'vue3-toastify';

const cartStore = useCartStore();

const products = ref<any[]>([]);
const categories = ref<any[]>([]);
const searchQuery = ref('');
const selectedCategory = ref('');
const loading = ref(false);
const promoCode = ref('');
const clientSearch = ref('');
const checkingOut = ref(false);
const saleSuccess = ref(false);
const lastInvoice = ref('');
const lastTotal = ref(0);
const lastSaleId = ref('');

const paymentMethods = [
  { value: 'cash', label: 'Efectivo', icon: '💵' },
  { value: 'card', label: 'Tarjeta', icon: '💳' },
  { value: 'transfer', label: 'Transferencia', icon: '🏦' },
  { value: 'points', label: 'Puntos', icon: '⭐' },
];

function formatPrice(val: number) {
  return new Intl.NumberFormat('es-ES', { minimumFractionDigits: 2 }).format(val || 0);
}

function getFinalPrice(product: any) {
  return product.price * (1 - (product.discountPercent || 0) / 100);
}

function addToCart(product: any) {
  if (product.stock === 0) {
    toast.error('Producto sin stock disponible');
    return;
  }
  const added = cartStore.addItem(product);
  if (!added) {
    toast.warning('Stock insuficiente para más unidades');
  }
}

async function loadProducts() {
  loading.value = true;
  try {
    const params: any = { limit: 30 };
    if (searchQuery.value?.trim()) params.search = searchQuery.value.trim();
    if (selectedCategory.value) params.category = selectedCategory.value;
    const res: any = await productsService.getAll(params);
    products.value = res.data;
  } catch {
    toast.error('Error al cargar productos');
  } finally {
    loading.value = false;
  }
}

const handleSearch = useDebounceFn(loadProducts, 350);

async function validatePromo() {
  if (!promoCode.value) return;
  try {
    const promo: any = await promotionsService.validateCode(promoCode.value);
    if (promo) {
      const discount = promo.type === 'percent'
        ? (cartStore.subtotal * promo.value) / 100
        : promo.value;
      cartStore.applyPromotion(discount, promoCode.value);
      toast.success(`Promoción "${promo.name}" aplicada`);
    } else {
      toast.error('Código inválido o vencido');
    }
  } catch {
    toast.error('Código inválido');
  }
}

async function handleCheckout() {
  if (!cartStore.items.length) return;
  checkingOut.value = true;
  try {
    const payload = cartStore.toCheckoutPayload();
    const sale: any = await salesService.create(payload);
    lastInvoice.value = sale.invoiceNumber;
    lastTotal.value = sale.total;
    lastSaleId.value = sale._id;
    cartStore.clearCart();
    saleSuccess.value = true;
  } catch (err: any) {
    toast.error(err.message || 'Error al procesar la venta');
  } finally {
    checkingOut.value = false;
  }
}

onMounted(async () => {
  await loadProducts();
  categories.value = (await categoriesService.getAll()) as unknown as any[];
});
</script>

<style scoped>
.pos-view {
  display: grid;
  grid-template-columns: 1fr 380px;
  gap: 20px;
  height: calc(100vh - var(--header-height) - 48px);
}

.pos-left {
  display: flex;
  flex-direction: column;
  gap: 16px;
  overflow-y: auto;
  padding-right: 4px;
}

.pos-search-bar {
  display: flex;
  gap: 12px;
  position: sticky;
  top: 0;
  background: var(--bg-body);
  padding-bottom: 4px;
  z-index: 10;
}

.pos-product-grid {
  display: grid;
  grid-template-columns: repeat(auto-fill, minmax(140px, 1fr));
  gap: 10px;
}

.pos-product-card {
  background: var(--bg-card);
  border: 1.5px solid var(--border-color);
  border-radius: var(--radius-md);
  overflow: hidden;
  cursor: pointer;
  transition: all var(--transition-fast);
  position: relative;
}

.pos-product-card:hover:not(.out-of-stock) {
  border-color: var(--primary);
  transform: translateY(-2px);
  box-shadow: var(--shadow-md);
}

.pos-product-card.out-of-stock {
  opacity: 0.5;
  cursor: not-allowed;
}

.pos-product-img {
  width: 100%;
  aspect-ratio: 1;
  background: var(--gray-100);
  overflow: hidden;
  position: relative;
}

.pos-product-img img {
  width: 100%;
  height: 100%;
  object-fit: cover;
  transition: transform var(--transition-base);
}

.pos-product-card:hover .pos-product-img img { transform: scale(1.05); }

.oos-overlay {
  position: absolute;
  inset: 0;
  background: rgba(0,0,0,0.5);
  color: white;
  display: flex;
  align-items: center;
  justify-content: center;
  font-size: 11px;
  font-weight: 700;
}

.pos-product-info { padding: 8px 10px; }
.pos-product-name {
  font-size: 12px;
  font-weight: 600;
  color: var(--text-primary);
  overflow: hidden;
  display: -webkit-box;
  -webkit-line-clamp: 2;
  line-clamp: 2;
  -webkit-box-orient: vertical;
  line-height: 1.3;
  margin-bottom: 4px;
}
.pos-product-price { font-size: 14px; font-weight: 800; color: var(--primary); }
.pos-product-stock { font-size: 10px; color: var(--text-muted); margin-top: 2px; }
.pos-product-stock.low { color: var(--warning); font-weight: 600; }

/* Cart */
.pos-right { height: 100%; overflow: hidden; }

.pos-cart {
  background: var(--bg-card);
  border: 1px solid var(--border-color);
  border-radius: var(--radius-lg);
  height: 100%;
  display: flex;
  flex-direction: column;
  overflow: hidden;
  box-shadow: var(--shadow-md);
}

.pos-cart-header {
  padding: 16px 20px;
  border-bottom: 1px solid var(--border-color);
  display: flex;
  align-items: center;
  justify-content: space-between;
  background: var(--gray-50);
}

.cart-count-badge {
  background: var(--primary);
  color: white;
  font-size: 10px;
  font-weight: 700;
  padding: 2px 7px;
  border-radius: var(--radius-full);
}

.pos-client-section { padding: 12px 16px; border-bottom: 1px solid var(--border-color); }

.pos-cart-items {
  flex: 1;
  overflow-y: auto;
  padding: 4px 0;
}

.empty-cart {
  display: flex;
  flex-direction: column;
  align-items: center;
  justify-content: center;
  height: 100%;
  padding: 32px;
  text-align: center;
}

.cart-item {
  display: flex;
  align-items: center;
  gap: 8px;
  padding: 10px 16px;
  border-bottom: 1px solid var(--border-color);
  transition: background var(--transition-fast);
}

.cart-item:hover { background: var(--gray-50); }

.cart-item-img {
  width: 40px;
  height: 40px;
  border-radius: var(--radius-sm);
  overflow: hidden;
  flex-shrink: 0;
  background: var(--gray-100);
}

.cart-item-img img { width: 100%; height: 100%; object-fit: cover; }

.cart-item-details { flex: 1; min-width: 0; }
.cart-item-name { font-size: 12px; font-weight: 600; color: var(--text-primary); overflow: hidden; text-overflow: ellipsis; white-space: nowrap; }
.cart-item-price { font-size: 11px; color: var(--text-muted); }
.cart-item-subtotal { font-size: 13px; font-weight: 700; color: var(--text-primary); flex-shrink: 0; }
.cart-item-remove { color: var(--text-muted); padding: 4px; border-radius: 4px; transition: color var(--transition-fast); }
.cart-item-remove:hover { color: var(--danger); }

.pos-promo-section { padding: 10px 16px; border-top: 1px solid var(--border-color); }
.promo-applied { font-size: 12px; color: var(--success); font-weight: 600; margin-top: 6px; }

.pos-summary { padding: 12px 16px; border-top: 1px solid var(--border-color); }
.summary-row {
  display: flex;
  justify-content: space-between;
  font-size: 13px;
  color: var(--text-secondary);
  padding: 3px 0;
}
.summary-row.total {
  font-size: 16px;
  font-weight: 800;
  color: var(--text-primary);
  border-top: 1.5px solid var(--border-color);
  margin-top: 6px;
  padding-top: 8px;
}

.pos-payment { padding: 10px 16px; border-top: 1px solid var(--border-color); }
.payment-methods { display: flex; gap: 6px; margin-top: 6px; flex-wrap: wrap; }
.payment-btn {
  flex: 1;
  min-width: 70px;
  display: flex;
  flex-direction: column;
  align-items: center;
  gap: 3px;
  padding: 8px 6px;
  border: 1.5px solid var(--border-color);
  border-radius: var(--radius-sm);
  font-size: 11px;
  font-weight: 600;
  color: var(--text-secondary);
  cursor: pointer;
  transition: all var(--transition-fast);
  background: var(--bg-surface);
}
.payment-btn:hover { border-color: var(--primary); color: var(--primary); }
.payment-btn.active { border-color: var(--primary); background: var(--primary-light); color: var(--primary); }

#checkout-btn {
  margin: 12px 16px;
  border-radius: var(--radius-md);
}

.success-modal {
  text-align: center;
  padding: 40px;
  display: flex;
  flex-direction: column;
  align-items: center;
}

.success-icon { font-size: 56px; margin-bottom: 16px; }

@media (max-width: 1024px) {
  .pos-view { grid-template-columns: 1fr; height: auto; }
  .pos-right { height: auto; }
  .pos-cart { height: auto; max-height: 600px; }
}
</style>
