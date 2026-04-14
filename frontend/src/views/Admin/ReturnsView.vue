<template>
  <div class="animate-fade-in">
    <div class="card"><div class="card-header"><h3 class="section-title"><ArrowUturnLeftIcon class="w-5 h-5" />Devoluciones</h3></div>
    <div class="table-wrapper"><table><thead><tr><th>ID</th><th>Venta</th><th>Cliente</th><th>Motivo</th><th>Rembolso</th><th>Estado</th><th>Acciones</th></tr></thead>
    <tbody><tr v-for="r in returns" :key="r._id">
      <td style="font-size:11px;font-weight:600">{{ r._id?.slice(-8) }}</td>
      <td style="font-size:12px">{{ r.sale?.invoiceNumber || r.sale }}</td>
      <td>{{ r.client?.name || '—' }}</td>
      <td style="font-size:13px;max-width:200px;overflow:hidden;text-overflow:ellipsis;white-space:nowrap">{{ r.reason }}</td>
      <td style="font-weight:700;color:var(--success)">${{ r.refundAmount?.toFixed(2) || '—' }}</td>
      <td><span class="badge" :class="r.status==='approved'?'badge-success':r.status==='rejected'?'badge-danger':r.status==='completed'?'badge-info':'badge-warning'">{{ r.status }}</span></td>
      <td>
        <div class="flex gap-2" v-if="r.status==='pending'">
          <button class="btn btn-primary btn-sm" @click="approveReturn(r._id)">✓ Aprobar</button>
          <button class="btn btn-danger btn-sm" @click="rejectReturn(r._id)">✕ Rechazar</button>
        </div>
      </td>
    </tr></tbody></table></div></div>
  </div>
</template>
<script setup lang="ts">
import { ref, onMounted } from 'vue';
import { ArrowUturnLeftIcon } from '@heroicons/vue/24/outline';
import { returnsService } from '../../services/api';
import { toast } from 'vue3-toastify';
const returns = ref<any[]>([]);
async function load() { const res: any = await returnsService.getAll(); returns.value = res.data; }
async function approveReturn(id: string) { await returnsService.approve(id); toast.success('Devolución aprobada'); await load(); }
async function rejectReturn(id: string) { await returnsService.reject(id); toast.info('Devolución rechazada'); await load(); }
onMounted(load);
</script>
