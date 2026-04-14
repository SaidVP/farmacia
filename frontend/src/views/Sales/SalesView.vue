<template>
  <div class="animate-fade-in">
    <div class="card" style="margin-bottom:16px">
      <div class="card-header">
        <h3 class="section-title"><ReceiptRefundIcon class="w-5 h-5" style="color:var(--primary)" />Historial de Ventas</h3>
        <RouterLink to="/sales/pos" class="btn btn-primary btn-sm">
          <PlusIcon class="w-4 h-4" />Nueva Venta
        </RouterLink>
      </div>
      <div class="card-body" style="padding:12px 16px">
        <div class="flex gap-3 flex-wrap">
          <input v-model="filters.startDate" type="date" class="form-input" style="width:160px" />
          <input v-model="filters.endDate" type="date" class="form-input" style="width:160px" />
          <button class="btn btn-outline btn-sm" @click="loadSales">Filtrar</button>
          <button class="btn btn-ghost btn-sm" @click="clearFilters">Limpiar</button>
        </div>
      </div>
    </div>
    <div class="card">
      <div class="table-wrapper">
        <div v-if="loading" style="padding:16px">
          <div v-for="i in 8" :key="i" class="skeleton" style="height:52px;margin-bottom:8px;border-radius:8px" />
        </div>
        <div v-else-if="!sales.length" class="empty-state" style="padding:48px">
          <ReceiptRefundIcon class="w-10 h-10 text-muted" />
          <p class="text-muted">No hay ventas en el período seleccionado</p>
        </div>
        <table v-else>
          <thead>
            <tr>
              <th>Factura</th>
              <th>Fecha</th>
              <th>Cliente</th>
              <th>Vendedor</th>
              <th>Items</th>
              <th>Total</th>
              <th>Pago</th>
              <th>Estado</th>
            </tr>
          </thead>
          <tbody>
            <tr v-for="sale in sales" :key="sale._id" @click="$router.push(`/sales/${sale._id}`)" class="cursor-pointer">
              <td><strong style="font-size:12px">{{ sale.invoiceNumber }}</strong></td>
              <td style="font-size:13px">{{ formatDateTime(sale.createdAt) }}</td>
              <td>{{ sale.client?.name || 'Directo' }}</td>
              <td>{{ sale.seller?.name }}</td>
              <td><span class="badge badge-secondary">{{ sale.items?.length }} items</span></td>
              <td style="font-weight:700;color:var(--primary)">${{ formatCurrency(sale.total) }}</td>
              <td><span class="badge badge-info">{{ paymentLabel(sale.paymentMethod) }}</span></td>
              <td>
                <span class="badge" :class="sale.status === 'completed' ? 'badge-success' : sale.status === 'cancelled' ? 'badge-danger' : 'badge-warning'">
                  {{ sale.status }}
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
import { ref, onMounted } from 'vue';
import { RouterLink } from 'vue-router';
import { ReceiptRefundIcon, PlusIcon } from '@heroicons/vue/24/outline';
import { salesService } from '../../services/api';

const sales = ref<any[]>([]);
const loading = ref(true);
const filters = ref({ startDate: '', endDate: '' });

const paymentLabels: Record<string, string> = { cash: 'Efectivo', card: 'Tarjeta', transfer: 'Transferencia', points: 'Puntos' };
function paymentLabel(m: string) { return paymentLabels[m] || m; }
function formatCurrency(v: number) { return new Intl.NumberFormat('es-ES', { minimumFractionDigits: 2 }).format(v || 0); }
function formatDateTime(d: string) { return new Intl.DateTimeFormat('es-ES', { day: '2-digit', month: 'short', hour: '2-digit', minute: '2-digit' }).format(new Date(d)); }

async function loadSales() {
  loading.value = true;
  try {
    const res: any = await salesService.getAll(filters.value);
    sales.value = res.data;
  } catch { sales.value = []; }
  finally { loading.value = false; }
}

function clearFilters() {
  filters.value = { startDate: '', endDate: '' };
  loadSales();
}

onMounted(loadSales);
</script>
