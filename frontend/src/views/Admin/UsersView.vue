<template>
  <div class="animate-fade-in">
    <div class="card"><div class="card-header"><h3 class="section-title"><UsersIcon class="w-5 h-5" />Usuarios</h3><RouterLink to="/users/new" class="btn btn-primary btn-sm"><PlusIcon class="w-4 h-4" />Nuevo Usuario</RouterLink></div>
    <div class="table-wrapper">
      <table><thead><tr><th>Usuario</th><th>Email</th><th>Rol</th><th>Puntos</th><th>Estado</th><th>Registrado</th></tr></thead>
      <tbody>
        <tr v-for="user in users" :key="user._id">
          <td><div class="flex items-center gap-3"><div class="user-avatar" style="width:36px;height:36px;font-size:12px">{{ user.name?.[0] }}</div><span style="font-weight:600">{{ user.name }}</span></div></td>
          <td style="color:var(--text-muted)">{{ user.email }}</td>
          <td><span class="badge" :class="user.role==='admin'?'badge-danger':user.role==='employee'?'badge-warning':'badge-success'">{{ user.role }}</span></td>
          <td><span class="badge badge-primary">⭐ {{ user.loyaltyPoints }}</span></td>
          <td><span class="badge" :class="user.isActive?'badge-success':'badge-gray'">{{ user.isActive ? 'Activo' : 'Inactivo' }}</span></td>
          <td style="font-size:12px;color:var(--text-muted)">{{ formatDate(user.createdAt) }}</td>
        </tr>
      </tbody></table>
    </div></div>
  </div>
</template>

<script setup lang="ts">
import { ref, onMounted } from 'vue';
import { RouterLink } from 'vue-router';
import { UsersIcon, PlusIcon } from '@heroicons/vue/24/outline';
import { usersService } from '../../services/api';
const users = ref<any[]>([]);
function formatDate(d: string) { return new Intl.DateTimeFormat('es-ES', { dateStyle:'medium' }).format(new Date(d)); }
onMounted(async () => { const res: any = await usersService.getAll(); users.value = res.data; });
</script>
