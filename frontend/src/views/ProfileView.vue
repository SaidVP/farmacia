<template>
  <div class="animate-fade-in">
    <div class="card" style="max-width:600px">
      <div class="card-header"><h3 class="section-title"><UserCircleIcon class="w-5 h-5" />Mi Perfil</h3></div>
      <div class="card-body" v-if="user">
        <div class="profile-header">
          <div class="user-avatar" style="width:72px;height:72px;font-size:24px;border-radius:20px">{{ user.name?.[0] }}</div>
          <div><div style="font-size:20px;font-weight:800">{{ user.name }}</div><div style="color:var(--text-muted)">{{ user.email }}</div><span class="badge badge-primary" style="margin-top:6px">{{ user.role }}</span></div>
        </div>
        <div class="loyalty-card">
          <div><div style="font-size:12px;color:rgba(255,255,255,0.7);font-weight:600">PUNTOS DE FIDELIZACIÓN</div><div style="font-size:36px;font-weight:800;color:white">⭐ {{ user.loyaltyPoints }}</div><div style="font-size:12px;color:rgba(255,255,255,0.6)">≈ ${{ (user.loyaltyPoints * 0.01).toFixed(2) }} de descuento</div></div>
        </div>
        <form @submit.prevent="handleUpdate" style="margin-top:20px;display:flex;flex-direction:column;gap:16px">
          <div class="form-group"><label class="form-label">Nombre</label><input v-model="form.name" type="text" class="form-input" /></div>
          <div class="form-group"><label class="form-label">Teléfono</label><input v-model="form.phone" type="tel" class="form-input" /></div>
          <div class="form-group"><label class="form-label">Dirección</label><input v-model="form.address" type="text" class="form-input" /></div>
          <div v-if="msg" class="alert alert-success">{{ msg }}</div>
          <button type="submit" class="btn btn-primary w-full" :disabled="saving"><div v-if="saving" class="spinner spinner-sm" style="border-top-color:white" /><span v-else>Guardar Cambios</span></button>
        </form>
      </div>
    </div>
  </div>
</template>

<script setup lang="ts">
import { ref, computed, onMounted } from 'vue';
import { UserCircleIcon } from '@heroicons/vue/24/outline';
import { useAuthStore } from '../stores/auth';
import { usersService } from '../services/api';
import { toast } from 'vue3-toastify';
const authStore = useAuthStore();
const user = computed(() => authStore.user);
const saving = ref(false);
const msg = ref('');
const form = ref({ name: '', phone: '', address: '' });
const handleUpdate = async () => {
  saving.value = true;
  try {
    const updated: any = await usersService.updateMe(form.value);
    authStore.updateUser(updated);
    msg.value = 'Perfil actualizado correctamente';
    toast.success('Perfil actualizado');
  } finally { saving.value = false; }
};
onMounted(() => {
  if (user.value) { form.value = { name: user.value.name || '', phone: (user.value as any).phone || '', address: (user.value as any).address || '' }; }
});
</script>

<style scoped>
.profile-header { display:flex; align-items:center; gap:20px; margin-bottom:24px; padding-bottom:24px; border-bottom:1px solid var(--border-color); }
.loyalty-card { background:linear-gradient(135deg, var(--primary), var(--secondary)); border-radius:var(--radius-lg); padding:20px 24px; }
</style>
