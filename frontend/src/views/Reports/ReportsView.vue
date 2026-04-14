<template>
  <div class="animate-fade-in">
    <div class="grid grid-cols-2 gap-6" style="margin-bottom:20px">
      <div class="card">
        <div class="card-header"><h3 class="section-title"><ChartBarIcon class="w-5 h-5" />Ventas por Período</h3></div>
        <div class="card-body">
          <div class="flex gap-3 mb-4">
            <input v-model="startDate" type="date" class="form-input" style="flex:1" />
            <input v-model="endDate" type="date" class="form-input" style="flex:1" />
            <button class="btn btn-primary btn-sm" @click="loadReport">Filtrar</button>
          </div>
          <div v-if="loading" class="skeleton" style="height:200px;border-radius:8px" />
          <div v-else>
            <div class="grid grid-cols-3 gap-4 mb-4">
              <div class="stat-card primary"><div class="stat-icon primary"><CurrencyDollarIcon class="w-5 h-5" /></div><div><div class="stat-value" style="font-size:20px">${{ formatCurrency(summary.totalRevenue) }}</div><div class="stat-label">Ingresos</div></div></div>
              <div class="stat-card success"><div class="stat-icon success"><ShoppingCartIcon class="w-5 h-5" /></div><div><div class="stat-value" style="font-size:20px">{{ summary.totalSales }}</div><div class="stat-label">Ventas</div></div></div>
              <div class="stat-card secondary"><div class="stat-icon secondary"><ReceiptRefundIcon class="w-5 h-5" /></div><div><div class="stat-value" style="font-size:20px">${{ formatCurrency(summary.totalTax) }}</div><div class="stat-label">IVA</div></div></div>
            </div>
            <div class="table-wrapper">
              <table>
                <thead><tr><th>Fecha</th><th>Ventas</th><th>Ingresos</th><th>Ticket Prom.</th></tr></thead>
                <tbody>
                  <tr v-for="row in dailyData" :key="row._id">
                    <td>{{ row._id }}</td>
                    <td>{{ row.totalSales }}</td>
                    <td style="font-weight:700;color:var(--primary)">${{ formatCurrency(row.totalRevenue) }}</td>
                    <td>${{ formatCurrency(row.averageTicket) }}</td>
                  </tr>
                </tbody>
              </table>
            </div>
          </div>
        </div>
      </div>
      <div class="card">
        <div class="card-header"><h3 class="section-title"><FireIcon class="w-5 h-5" style="color:var(--accent)" />Productos más Vendidos</h3></div>
        <div class="card-body" style="padding:0">
          <div v-if="loading" style="padding:16px"><div v-for="i in 10" :key="i" class="skeleton" style="height:36px;margin-bottom:8px;border-radius:8px" /></div>
          <table v-else>
            <thead><tr><th>#</th><th>Producto</th><th>Unidades</th><th>Ingresos</th></tr></thead>
            <tbody>
              <tr v-for="(p, i) in topProducts" :key="p._id">
                <td style="font-weight:800;color:var(--primary)">#{{ i+1 }}</td>
                <td style="font-weight:600">{{ p.productName }}</td>
                <td><span class="badge badge-secondary">{{ p.totalQuantity }}</span></td>
                <td style="font-weight:700;color:var(--success)">${{ formatCurrency(p.totalRevenue) }}</td>
              </tr>
            </tbody>
          </table>
        </div>
      </div>
    </div>
  </div>
</template>

<script setup lang="ts">
import { ref, onMounted } from 'vue';
import { ChartBarIcon, CurrencyDollarIcon, ShoppingCartIcon, ReceiptRefundIcon } from '@heroicons/vue/24/outline';
import { FireIcon } from '@heroicons/vue/24/solid';
import { reportsService } from '../../services/api';
const loading = ref(false);
const startDate = ref(new Date(Date.now() - 30 * 24 * 60 * 60 * 1000).toISOString().split('T')[0]);
const endDate = ref(new Date().toISOString().split('T')[0]);
const dailyData = ref<any[]>([]);
const summary = ref<any>({});
const topProducts = ref<any[]>([]);
function formatCurrency(v: number) { return new Intl.NumberFormat('es-ES', { minimumFractionDigits: 2 }).format(v || 0); }
async function loadReport() {
  loading.value = true;
  try {
    const [salesReport, top]: any = await Promise.all([
      reportsService.getSalesReport(startDate.value, endDate.value),
      reportsService.getTopProducts({ startDate: startDate.value, endDate: endDate.value }),
    ]);
    dailyData.value = salesReport.dailyData;
    summary.value = salesReport.summary;
    topProducts.value = top;
  } finally { loading.value = false; }
}
onMounted(loadReport);
</script>
