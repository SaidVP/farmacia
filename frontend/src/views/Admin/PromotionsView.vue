<template>
  <div class="animate-fade-in">
    <div class="card"><div class="card-header"><h3 class="section-title"><TagIcon class="w-5 h-5" />Promociones</h3></div>
    <div class="table-wrapper"><table><thead><tr><th>Nombre</th><th>Tipo</th><th>Valor</th><th>Código</th><th>Válida desde</th><th>Válida hasta</th><th>Estado</th></tr></thead>
    <tbody><tr v-for="p in promotions" :key="p._id">
      <td style="font-weight:600">{{ p.name }}</td>
      <td><span class="badge badge-info">{{ p.type }}</span></td>
      <td style="font-weight:700;color:var(--primary)">{{ p.type === 'percent' ? p.value + '%' : '$' + p.value }}</td>
      <td><code style="background:var(--gray-100);padding:2px 8px;border-radius:4px;font-size:12px">{{ p.code || '—' }}</code></td>
      <td style="font-size:12px">{{ formatDate(p.startDate) }}</td>
      <td style="font-size:12px">{{ formatDate(p.endDate) }}</td>
      <td><span class="badge" :class="p.isActive?'badge-success':'badge-gray'">{{ p.isActive?'Activa':'Inactiva' }}</span></td>
    </tr></tbody></table></div></div>
  </div>
</template>
<script setup lang="ts">
import { ref, onMounted } from 'vue';
import { TagIcon } from '@heroicons/vue/24/outline';
import { promotionsService } from '../../services/api';
const promotions = ref<any[]>([]);
function formatDate(d: string) { return new Intl.DateTimeFormat('es-ES', { dateStyle:'medium' }).format(new Date(d)); }
onMounted(async () => { promotions.value = await promotionsService.getAll() as unknown as any[]; });
</script>
