<template>
  <div class="auth-page" style="background:var(--gray-800);">
    <div style="position:fixed;inset:0;pointer-events:none">
      <div style="position:absolute;width:600px;height:600px;background:var(--secondary);border-radius:50%;filter:blur(80px);opacity:0.1;top:-200px;right:-100px" />
      <div style="position:absolute;width:400px;height:400px;background:var(--primary);border-radius:50%;filter:blur:80px);opacity:0.08;bottom:-100px;right:200px" />
    </div>

    <div class="auth-container" style="justify-content:center;align-items:center;padding:40px 20px">
      <div class="auth-card" style="max-width:480px;width:100%">
        <div class="auth-card-header" style="text-align:center;margin-bottom:28px">
          <div class="logo-icon" style="width:52px;height:52px;border-radius:14px;margin:0 auto 16px">
            <svg width="26" height="26" viewBox="0 0 24 24" fill="none" stroke="white" stroke-width="2.5">
              <path d="M12 2L2 7v10l10 5 10-5V7L12 2z"/>
              <path d="M12 12v7M12 12L2 7M12 12l10-5"/>
            </svg>
          </div>
          <h2 style="font-size:24px;font-weight:800;color:white;margin-bottom:6px">Crear Cuenta</h2>
          <p style="font-size:13px;color:rgba(255,255,255,0.5)">Únete a FarmaSystem</p>
        </div>

        <div style="background:var(--bg-surface);border-radius:var(--radius-xl);padding:32px">
          <form @submit.prevent="handleRegister" class="auth-form">
            <div class="grid grid-cols-2 gap-4">
              <div class="form-group">
                <label class="form-label">Nombre Completo</label>
                <input v-model="form.name" type="text" class="form-input" placeholder="Juan Pérez" required />
              </div>
              <div class="form-group">
                <label class="form-label">Teléfono</label>
                <input v-model="form.phone" type="tel" class="form-input" placeholder="+1 234 567 8900" />
              </div>
            </div>
            <div class="form-group">
              <label class="form-label">Email</label>
              <input v-model="form.email" type="email" class="form-input" placeholder="correo@ejemplo.com" required />
            </div>
            <div class="form-group">
              <label class="form-label">Contraseña</label>
              <input v-model="form.password" type="password" class="form-input" placeholder="Mínimo 6 caracteres" required minlength="6" />
            </div>
            <div class="form-group">
              <label class="form-label">Confirmar Contraseña</label>
              <input v-model="form.confirmPassword" type="password" class="form-input" placeholder="Repite tu contraseña" required />
            </div>

            <div v-if="error" class="alert alert-danger">{{ error }}</div>

            <button type="submit" class="btn btn-primary btn-lg w-full" :disabled="authStore.loading">
              <div v-if="authStore.loading" class="spinner spinner-sm" style="border-top-color:white" />
              <span v-else>Crear Cuenta</span>
            </button>

            <p style="text-align:center;font-size:13px;color:var(--text-muted)">
              ¿Ya tienes cuenta?
              <RouterLink to="/login" style="color:var(--primary);font-weight:600"> Inicia sesión</RouterLink>
            </p>
          </form>
        </div>
      </div>
    </div>
  </div>
</template>

<script setup lang="ts">
import { ref } from 'vue';
import { useRouter, RouterLink } from 'vue-router';
import { useAuthStore } from '../../stores/auth';

const router = useRouter();
const authStore = useAuthStore();
const error = ref('');

const form = ref({
  name: '',
  email: '',
  password: '',
  confirmPassword: '',
  phone: '',
});

async function handleRegister() {
  error.value = '';
  if (form.value.password !== form.value.confirmPassword) {
    error.value = 'Las contraseñas no coinciden';
    return;
  }
  const success = await authStore.register({
    name: form.value.name,
    email: form.value.email,
    password: form.value.password,
    phone: form.value.phone,
  } as any);
  if (success) router.push('/dashboard');
  else error.value = authStore.error || 'Error al crear cuenta';
}
</script>
