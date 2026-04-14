<template>
  <div class="animate-fade-in">
    <div class="card"><div class="card-header"><h3 class="section-title"><TruckIcon class="w-5 h-5" />Proveedores</h3></div>
    <div class="table-wrapper"><table><thead><tr><th>Nombre</th><th>Contacto</th><th>Email</th><th>Teléfono</th><th>Estado</th></tr></thead>
    <tbody><tr v-for="s in suppliers" :key="s._id">
      <td style="font-weight:600">{{ s.name }}</td><td>{{ s.contactName }}</td><td>{{ s.email }}</td><td>{{ s.phone }}</td>
      <td><span class="badge" :class="s.isActive?'badge-success':'badge-gray'">{{ s.isActive?'Activo':'Inactivo' }}</span></td>
    </tr></tbody></table></div></div>
  </div>
</template>
<script setup lang="ts">
import { ref, onMounted } from 'vue';
import { TruckIcon } from '@heroicons/vue/24/outline';
import { suppliersService } from '../../services/api';
const suppliers = ref<any[]>([]);
onMounted(async () => { suppliers.value = await suppliersService.getAll() as unknown as any[]; });
</script>
