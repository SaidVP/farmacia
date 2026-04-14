<template>
  <div class="animate-fade-in" v-if="sale">
    <div class="card" style="max-width:800px">
      <div class="card-header">
        <div>
          <h3 style="font-weight:800;font-size:18px">Factura {{ sale.invoiceNumber }}</h3>
          <p style="font-size:13px;color:var(--text-muted)">{{ formatDateTime(sale.createdAt) }}</p>
        </div>
        <span class="badge" :class="sale.status==='completed'?'badge-success':sale.status==='cancelled'?'badge-danger':'badge-warning'" style="font-size:13px">{{ sale.status }}</span>
      </div>
      <div class="card-body">
        <div class="grid grid-cols-2 gap-6 mb-6">
          <div>
            <div class="form-label">Cliente</div>
            <div style="font-weight:600">{{ sale.client?.name || 'Cliente directo' }}</div>
            <div style="font-size:13px;color:var(--text-muted)">{{ sale.client?.email }}</div>
          </div>
          <div>
            <div class="form-label">Vendedor</div>
            <div style="font-weight:600">{{ sale.seller?.name }}</div>
            <div class="form-label" style="margin-top:12px">Método de Pago</div>
            <span class="badge badge-info">{{ sale.paymentMethod }}</span>
          </div>
        </div>
        <div class="table-wrapper">
          <table>
            <thead><tr><th>Producto</th><th>Precio Unit.</th><th>Cant.</th><th>Subtotal</th></tr></thead>
            <tbody>
              <tr v-for="item in sale.items" :key="item.product">
                <td style="font-weight:600">{{ item.productName }}</td>
                <td>${{ formatCurrency(item.unitPrice) }}</td>
                <td>{{ item.quantity }}</td>
                <td style="font-weight:700">${{ formatCurrency(item.subtotal) }}</td>
              </tr>
            </tbody>
          </table>
        </div>
        <div style="margin-top:16px;border-top:1px solid var(--border-color);padding-top:16px;max-width:300px;margin-left:auto">
          <div class="summary-row"><span>Subtotal</span><span>${{ formatCurrency(sale.subtotal) }}</span></div>
          <div class="summary-row" v-if="sale.discountAmount > 0" style="color:var(--success)"><span>Descuento</span><span>-${{ formatCurrency(sale.discountAmount) }}</span></div>
          <div class="summary-row"><span>Impuesto</span><span>${{ formatCurrency(sale.tax) }}</span></div>
          <div class="summary-row" style="font-weight:800;font-size:16px;border-top:1.5px solid var(--border-color);padding-top:8px;margin-top:6px"><span>TOTAL</span><span style="color:var(--primary)">${{ formatCurrency(sale.total) }}</span></div>
        </div>
      </div>
    </div>
  </div>
  <div v-else class="empty-state"><div class="spinner spinner-lg" /></div>
</template>

<script setup lang="ts">
import { ref, onMounted } from 'vue';
import { useRoute } from 'vue-router';
import { salesService } from '../../services/api';
const route = useRoute();
const sale = ref<any>(null);
function formatCurrency(v: number) { return new Intl.NumberFormat('es-ES', { minimumFractionDigits: 2 }).format(v || 0); }
function formatDateTime(d: string) { return new Intl.DateTimeFormat('es-ES', { dateStyle: 'long', timeStyle: 'short' }).format(new Date(d)); }
onMounted(async () => { sale.value = await salesService.getOne(route.params.id as string) as any; });
</script>
<style scoped>
.summary-row { display:flex; justify-content:space-between; font-size:14px; color:var(--text-secondary); padding:3px 0; }
</style>
