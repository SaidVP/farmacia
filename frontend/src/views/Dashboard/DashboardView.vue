<template>
  <div class="dashboard animate-fade-in">
    <!-- Greeting -->
    <div class="dashboard-greeting">
      <div>
        <h2 class="greeting-title">¡Hola, {{ firstName }}! 👋</h2>
        <p class="greeting-sub">{{ formattedDate }} — Aquí está el resumen del día</p>
      </div>
      <RouterLink to="/sales/pos" class="btn btn-primary">
        <PlusIcon class="w-4 h-4" />
        Nueva Venta
      </RouterLink>
    </div>

    <!-- KPI Stats -->
    <div v-if="loading" class="grid grid-cols-4 gap-4 mb-6">
      <div v-for="i in 4" :key="i" class="skeleton" style="height:120px;border-radius:16px" />
    </div>

    <div v-else class="grid grid-cols-4 gap-4 mb-6">
      <div class="stat-card primary animate-slide-up" style="animation-delay:0ms">
        <div class="stat-icon primary">
          <CurrencyDollarIcon class="w-6 h-6" />
        </div>
        <div>
          <div class="stat-value">${{ formatCurrency(dashboard.todayRevenue) }}</div>
          <div class="stat-label">Ingresos Hoy</div>
          <div class="stat-trend up">↑ {{ dashboard.todaySalesCount }} ventas</div>
        </div>
      </div>

      <div class="stat-card success animate-slide-up" style="animation-delay:80ms">
        <div class="stat-icon success">
          <CubeIcon class="w-6 h-6" />
        </div>
        <div>
          <div class="stat-value">{{ dashboard.totalProducts }}</div>
          <div class="stat-label">Productos Activos</div>
          <div class="stat-trend">en catálogo</div>
        </div>
      </div>

      <div class="stat-card accent animate-slide-up" style="animation-delay:160ms">
        <div class="stat-icon warning">
          <ExclamationTriangleIcon class="w-6 h-6" />
        </div>
        <div>
          <div class="stat-value">{{ dashboard.lowStockProducts }}</div>
          <div class="stat-label">Stock Bajo</div>
          <div class="stat-trend down" v-if="dashboard.lowStockProducts > 0">⚠ Requiere atención</div>
          <div class="stat-trend up" v-else>✓ Todo OK</div>
        </div>
      </div>

      <div class="stat-card secondary animate-slide-up" style="animation-delay:240ms">
        <div class="stat-icon danger">
          <CalendarIcon class="w-6 h-6" />
        </div>
        <div>
          <div class="stat-value">{{ dashboard.expiringProducts }}</div>
          <div class="stat-label">Próx. a Vencer</div>
          <div class="stat-trend" :class="dashboard.expiringProducts > 0 ? 'down' : 'up'">
            {{ dashboard.expiringProducts > 0 ? '⚠ Próx. 30 días' : '✓ Sin vencer' }}
          </div>
        </div>
      </div>
    </div>

    <!-- Main content grid -->
    <div class="dashboard-grid">
      <!-- Recent Sales -->
      <div class="card dashboard-card-main">
        <div class="card-header">
          <h3 class="section-title">
            <ReceiptRefundIcon class="w-5 h-5" style="color:var(--primary)" />
            Ventas Recientes
          </h3>
          <RouterLink to="/sales" class="btn btn-ghost btn-sm">Ver todas →</RouterLink>
        </div>
        <div class="card-body" style="padding:0">
          <div v-if="loading">
            <div v-for="i in 5" :key="i" class="skeleton" style="height:52px;margin:8px 16px;border-radius:8px" />
          </div>
          <div v-else-if="!dashboard.recentSales?.length" class="empty-state" style="padding:40px">
            <ReceiptRefundIcon class="w-10 h-10 text-muted" />
            <p class="text-muted text-sm">No hay ventas hoy</p>
          </div>
          <div v-else class="table-wrapper">
            <table>
              <thead>
                <tr>
                  <th>Factura</th>
                  <th>Cliente</th>
                  <th>Total</th>
                  <th>Hora</th>
                  <th>Estado</th>
                </tr>
              </thead>
              <tbody>
                <tr
                  v-for="sale in dashboard.recentSales"
                  :key="sale._id"
                  class="cursor-pointer"
                  @click="$router.push(`/sales/${sale._id}`)"
                >
                  <td><span style="font-weight:600;font-size:12px">{{ sale.invoiceNumber }}</span></td>
                  <td>{{ sale.client?.name || 'Cliente directo' }}</td>
                  <td style="font-weight:700;color:var(--primary)">${{ formatCurrency(sale.total) }}</td>
                  <td style="color:var(--text-muted);font-size:13px">{{ formatTime(sale.createdAt) }}</td>
                  <td><span class="badge badge-success">{{ sale.status }}</span></td>
                </tr>
              </tbody>
            </table>
          </div>
        </div>
      </div>

      <!-- Right column -->
      <div class="dashboard-card-side">
        <!-- Top Products -->
        <div class="card mb-4">
          <div class="card-header">
            <h3 class="section-title">
              <FireIcon class="w-5 h-5" style="color:var(--accent)" />
              Más Vendidos
            </h3>
          </div>
          <div class="card-body" style="padding: 12px 16px">
            <div v-if="loading">
              <div v-for="i in 5" :key="i" class="skeleton" style="height:36px;margin-bottom:8px;border-radius:8px" />
            </div>
            <div v-else>
              <div
                v-for="(product, index) in dashboard.topProducts"
                :key="product._id"
                class="top-product-row"
                @click="$router.push(`/products/${product._id}`)"
              >
                <span class="top-product-rank">#{{ Number(index) + 1 }}</span>
                <div class="top-product-info">
                  <div class="top-product-name">{{ product.name }}</div>
                  <div class="top-product-category">{{ product.category?.name }}</div>
                </div>
                <span class="top-product-count">{{ product.soldCount }} uds</span>
              </div>
            </div>
          </div>
        </div>

        <!-- Alerts -->
        <div class="card">
          <div class="card-header">
            <h3 class="section-title">
              <BellAlertIcon class="w-5 h-5" style="color:var(--danger)" />
              Alertas
            </h3>
          </div>
          <div class="card-body" style="padding: 12px 16px; display:flex;flex-direction:column;gap:10px">
            <div v-if="dashboard.lowStockProducts > 0" class="alert-row warning">
              <ExclamationTriangleIcon class="w-4 h-4" />
              <div>
                <div class="alert-title">Stock Bajo</div>
                <div class="alert-desc">{{ dashboard.lowStockProducts }} productos por debajo del mínimo</div>
              </div>
              <RouterLink to="/inventory" class="alert-action">Ver →</RouterLink>
            </div>
            <div v-if="dashboard.expiringProducts > 0" class="alert-row danger">
              <CalendarIcon class="w-4 h-4" />
              <div>
                <div class="alert-title">Próximos a Vencer</div>
                <div class="alert-desc">{{ dashboard.expiringProducts }} productos vencen en 30 días</div>
              </div>
              <RouterLink to="/inventory" class="alert-action">Ver →</RouterLink>
            </div>
            <div v-if="dashboard.lowStockProducts === 0 && dashboard.expiringProducts === 0" class="empty-state" style="padding:20px">
              <CheckCircleIcon class="w-8 h-8" style="color:var(--success)" />
              <p style="font-size:13px;color:var(--text-muted)">Sin alertas activas</p>
            </div>
          </div>
        </div>
      </div>
    </div>
  </div>
</template>

<script setup lang="ts">
import { ref, computed, onMounted } from 'vue';
import { RouterLink } from 'vue-router';
import {
  CurrencyDollarIcon, CubeIcon, ExclamationTriangleIcon, CalendarIcon,
  PlusIcon, ReceiptRefundIcon, FireIcon, BellAlertIcon, CheckCircleIcon,
} from '@heroicons/vue/24/outline';
import { reportsService } from '../../services/api';
import { useAuthStore } from '../../stores/auth';

const authStore = useAuthStore();
const loading = ref(true);
const dashboard = ref<any>({});

const firstName = computed(() => authStore.user?.name?.split(' ')[0] || 'Usuario');

const formattedDate = computed(() => {
  return new Intl.DateTimeFormat('es-ES', {
    weekday: 'long', day: 'numeric', month: 'long',
  }).format(new Date());
});

function formatCurrency(val: number) {
  return new Intl.NumberFormat('es-ES', { minimumFractionDigits: 2 }).format(val || 0);
}

function formatTime(dateStr: string) {
  return new Intl.DateTimeFormat('es-ES', { hour: '2-digit', minute: '2-digit' }).format(new Date(dateStr));
}

onMounted(async () => {
  try {
    dashboard.value = await reportsService.getDashboard() as any;
  } catch (e) {
    // Use mock data if backend not connected
    dashboard.value = {
      todayRevenue: 4280.50,
      todaySalesCount: 23,
      totalProducts: 142,
      lowStockProducts: 5,
      expiringProducts: 3,
      recentSales: [],
      topProducts: [],
    };
  } finally {
    loading.value = false;
  }
});
</script>

<style scoped>
.dashboard { max-width: 1400px; }

.dashboard-greeting {
  display: flex;
  align-items: center;
  justify-content: space-between;
  margin-bottom: 24px;
}

.greeting-title {
  font-size: 24px;
  font-weight: 800;
  color: var(--text-primary);
  margin-bottom: 4px;
}

.greeting-sub { font-size: 14px; color: var(--text-muted); }

.section-title {
  display: flex;
  align-items: center;
  gap: 8px;
  font-size: 15px;
  font-weight: 700;
  color: var(--text-primary);
  font-family: var(--font-display);
}

.dashboard-grid {
  display: grid;
  grid-template-columns: 1fr 340px;
  gap: 20px;
}

.dashboard-card-side { display: flex; flex-direction: column; }

.top-product-row {
  display: flex;
  align-items: center;
  gap: 10px;
  padding: 8px 0;
  border-bottom: 1px solid var(--border-color);
  cursor: pointer;
  transition: background var(--transition-fast);
  border-radius: 6px;
  padding: 8px 6px;
}
.top-product-row:last-child { border-bottom: none; }
.top-product-row:hover { background: var(--gray-50); }

.top-product-rank {
  width: 24px;
  font-size: 11px;
  font-weight: 700;
  color: var(--text-muted);
  flex-shrink: 0;
}

.top-product-info { flex: 1; min-width: 0; }
.top-product-name {
  font-size: 13px;
  font-weight: 600;
  color: var(--text-primary);
  overflow: hidden;
  text-overflow: ellipsis;
  white-space: nowrap;
}
.top-product-category { font-size: 11px; color: var(--text-muted); }
.top-product-count { font-size: 12px; font-weight: 700; color: var(--primary); flex-shrink: 0; }

.alert-row {
  display: flex;
  align-items: center;
  gap: 10px;
  padding: 10px 12px;
  border-radius: var(--radius-md);
  border: 1px solid;
  font-size: 13px;
}

.alert-row.warning {
  background: var(--warning-light);
  color: #92400E;
  border-color: #FCD34D;
}
.alert-row.danger {
  background: var(--danger-light);
  color: #991B1B;
  border-color: #FECACA;
}

.alert-title { font-weight: 700; font-size: 13px; }
.alert-desc { font-size: 11px; opacity: 0.8; }
.alert-action {
  margin-left: auto;
  font-weight: 700;
  font-size: 12px;
  flex-shrink: 0;
  text-decoration: underline;
}

@media (max-width: 1024px) {
  .dashboard-grid { grid-template-columns: 1fr; }
  .grid-cols-4 { grid-template-columns: repeat(2, 1fr); }
}
</style>
