<template>
  <div class="auth-page">
    <!-- Background decoration -->
    <div class="auth-bg">
      <div class="auth-blob blob-1" />
      <div class="auth-blob blob-2" />
      <div class="auth-blob blob-3" />
    </div>

    <div class="auth-container">
      <!-- Left panel -->
      <div class="auth-left">
        <div class="auth-brand">
          <div class="logo-icon" style="width:56px;height:56px;border-radius:16px">
            <svg width="28" height="28" viewBox="0 0 24 24" fill="none" stroke="white" stroke-width="2.5">
              <path d="M12 2L2 7v10l10 5 10-5V7L12 2z"/>
              <path d="M12 12v7M12 12L2 7M12 12l10-5"/>
            </svg>
          </div>
          <div>
            <h1 class="brand-name">FarmaSystem</h1>
            <p class="brand-tagline">Gestión Farmacéutica Inteligente</p>
          </div>
        </div>

        <div class="auth-feature-list">
          <div v-for="feat in features" :key="feat.title" class="auth-feature">
            <div class="feat-icon">
              <component :is="feat.icon" class="w-5 h-5" />
            </div>
            <div>
              <div class="feat-title">{{ feat.title }}</div>
              <div class="feat-desc">{{ feat.desc }}</div>
            </div>
          </div>
        </div>

        <div class="auth-testimonial">
          <p>"FarmaSystem transformó nuestra gestión. El inventario en tiempo real es increíble."</p>
          <div class="testimonial-author">
            <div class="user-avatar" style="width:36px;height:36px;font-size:13px">MR</div>
            <div>
              <div style="font-weight:600;color:white;font-size:13px">María Rodríguez</div>
              <div style="font-size:11px;color:rgba(255,255,255,0.5)">Farmacia San José</div>
            </div>
          </div>
        </div>
      </div>

      <!-- Right panel — login form -->
      <div class="auth-right">
        <div class="auth-card">
          <div class="auth-card-header">
            <h2>Bienvenido de vuelta</h2>
            <p>Ingresa tus credenciales para continuar</p>
          </div>

          <form @submit.prevent="handleLogin" class="auth-form">
            <div class="form-group">
              <label class="form-label">Email</label>
              <div class="input-group">
                <EnvelopeIcon class="input-icon" />
                <input
                  id="login-email"
                  v-model="form.email"
                  type="email"
                  class="form-input"
                  placeholder="admin@farmasystem.com"
                  required
                  autocomplete="email"
                />
              </div>
            </div>

            <div class="form-group">
              <label class="form-label">Contraseña</label>
              <div class="input-group">
                <LockClosedIcon class="input-icon" />
                <input
                  id="login-password"
                  v-model="form.password"
                  :type="showPassword ? 'text' : 'password'"
                  class="form-input"
                  placeholder="••••••••"
                  required
                  autocomplete="current-password"
                  style="padding-right: 44px"
                />
                <button
                  type="button"
                  class="password-toggle"
                  @click="showPassword = !showPassword"
                >
                  <EyeIcon v-if="!showPassword" class="w-4 h-4" />
                  <EyeSlashIcon v-else class="w-4 h-4" />
                </button>
              </div>
            </div>

            <div v-if="authStore.error" class="alert alert-danger animate-slide-up">
              <ExclamationCircleIcon class="w-4 h-4 flex-shrink-0" />
              {{ authStore.error }}
            </div>

            <!-- Quick access demo -->
            <div class="demo-accounts">
              <p class="demo-label">Accesos demo:</p>
              <div class="demo-btns">
                <button type="button" class="demo-btn" @click="fillDemo('admin')">
                  👑 Admin
                </button>
                <button type="button" class="demo-btn" @click="fillDemo('employee')">
                  🧑‍💼 Empleado
                </button>
                <button type="button" class="demo-btn" @click="fillDemo('client')">
                  👤 Cliente
                </button>
              </div>
            </div>

            <button
              id="login-submit"
              type="submit"
              class="btn btn-primary btn-lg w-full"
              :disabled="authStore.loading"
            >
              <div v-if="authStore.loading" class="spinner spinner-sm" style="border-top-color:white" />
              <span v-else>Iniciar Sesión</span>
            </button>

            <p class="auth-switch">
              ¿No tienes cuenta?
              <RouterLink to="/register" class="auth-link">Regístrate aquí</RouterLink>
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
import {
  EnvelopeIcon, LockClosedIcon, EyeIcon, EyeSlashIcon, ExclamationCircleIcon,
  CubeIcon, ChartBarIcon, ShoppingCartIcon, ShieldCheckIcon,
} from '@heroicons/vue/24/outline';
import { useAuthStore } from '../../stores/auth';

const router = useRouter();
const authStore = useAuthStore();

const form = ref({ email: '', password: '' });
const showPassword = ref(false);

const features = [
  { icon: CubeIcon, title: 'Gestión de Inventario', desc: 'Control en tiempo real con alertas automáticas' },
  { icon: ShoppingCartIcon, title: 'Punto de Venta', desc: 'Ventas rápidas con carrito inteligente' },
  { icon: ChartBarIcon, title: 'Reportes Avanzados', desc: 'Dashboard con métricas y analítica' },
  { icon: ShieldCheckIcon, title: 'Seguro y Confiable', desc: 'Autenticación JWT con roles granulares' },
];

const demoAccounts: Record<string, { email: string; password: string }> = {
  admin: { email: 'admin@farmasystem.com', password: 'Admin123!' },
  employee: { email: 'empleado@farmasystem.com', password: 'Emp123!' },
  client: { email: 'cliente@farmasystem.com', password: 'Client123!' },
};

function fillDemo(role: string) {
  const acc = demoAccounts[role];
  form.value.email = acc.email;
  form.value.password = acc.password;
}

async function handleLogin() {
  const success = await authStore.login(form.value.email, form.value.password);
  if (success) {
    router.push('/dashboard');
  }
}
</script>

<style scoped>
.auth-page {
  min-height: 100vh;
  background: var(--gray-800);
  display: flex;
  align-items: stretch;
  position: relative;
  overflow: hidden;
}

.auth-bg {
  position: absolute;
  inset: 0;
  pointer-events: none;
}

.auth-blob {
  position: absolute;
  border-radius: 50%;
  filter: blur(80px);
  opacity: 0.15;
}

.blob-1 {
  width: 600px;
  height: 600px;
  background: var(--primary);
  top: -200px;
  left: -100px;
}

.blob-2 {
  width: 400px;
  height: 400px;
  background: var(--secondary);
  bottom: -100px;
  left: 200px;
}

.blob-3 {
  width: 300px;
  height: 300px;
  background: var(--accent);
  top: 50%;
  left: 40%;
  opacity: 0.08;
}

.auth-container {
  display: flex;
  width: 100%;
  min-height: 100vh;
  position: relative;
  z-index: 1;
}

.auth-left {
  flex: 1;
  padding: 48px;
  display: flex;
  flex-direction: column;
  justify-content: space-between;
  gap: 40px;
}

.auth-brand {
  display: flex;
  align-items: center;
  gap: 16px;
}

.brand-name {
  font-family: var(--font-display);
  font-size: 28px;
  font-weight: 800;
  color: white;
  margin: 0;
}

.brand-tagline {
  font-size: 13px;
  color: rgba(255,255,255,0.5);
  margin: 0;
}

.auth-feature-list {
  display: flex;
  flex-direction: column;
  gap: 24px;
  flex: 1;
  justify-content: center;
}

.auth-feature {
  display: flex;
  align-items: flex-start;
  gap: 16px;
}

.feat-icon {
  width: 44px;
  height: 44px;
  background: rgba(var(--primary-rgb), 0.2);
  border-radius: var(--radius-md);
  display: flex;
  align-items: center;
  justify-content: center;
  color: var(--primary);
  flex-shrink: 0;
  border: 1px solid rgba(var(--primary-rgb), 0.3);
}

.feat-title {
  font-weight: 600;
  color: white;
  font-size: 15px;
  margin-bottom: 4px;
}

.feat-desc {
  font-size: 13px;
  color: rgba(255,255,255,0.5);
}

.auth-testimonial {
  background: rgba(255,255,255,0.06);
  border: 1px solid rgba(255,255,255,0.1);
  border-radius: var(--radius-lg);
  padding: 24px;
}

.auth-testimonial p {
  font-size: 15px;
  color: rgba(255,255,255,0.8);
  font-style: italic;
  line-height: 1.7;
  margin-bottom: 16px;
}

.testimonial-author {
  display: flex;
  align-items: center;
  gap: 10px;
}

.auth-right {
  width: 480px;
  background: var(--bg-surface);
  display: flex;
  align-items: center;
  justify-content: center;
  padding: 40px;
  overflow-y: auto;
}

.auth-card {
  width: 100%;
  max-width: 380px;
}

.auth-card-header {
  margin-bottom: 32px;
}

.auth-card-header h2 {
  font-size: 26px;
  font-weight: 800;
  color: var(--text-primary);
  margin-bottom: 6px;
}

.auth-card-header p {
  font-size: 14px;
  color: var(--text-muted);
}

.auth-form {
  display: flex;
  flex-direction: column;
  gap: 20px;
}

.password-toggle {
  position: absolute;
  right: 12px;
  top: 50%;
  transform: translateY(-50%);
  color: var(--text-muted);
  padding: 4px;
  border-radius: 4px;
  transition: color var(--transition-fast);
}

.password-toggle:hover { color: var(--text-primary); }

.demo-accounts {
  background: var(--gray-50);
  border: 1px dashed var(--gray-300);
  border-radius: var(--radius-md);
  padding: 12px;
}

.demo-label {
  font-size: 11px;
  color: var(--text-muted);
  font-weight: 600;
  text-transform: uppercase;
  letter-spacing: 0.5px;
  margin-bottom: 8px;
}

.demo-btns {
  display: flex;
  gap: 8px;
}

.demo-btn {
  flex: 1;
  padding: 7px 10px;
  background: white;
  border: 1px solid var(--border-color);
  border-radius: var(--radius-sm);
  font-size: 12px;
  font-weight: 600;
  color: var(--text-secondary);
  cursor: pointer;
  transition: all var(--transition-fast);
}

.demo-btn:hover {
  background: var(--primary-light);
  border-color: var(--primary);
  color: var(--primary);
}

.auth-switch {
  text-align: center;
  font-size: 13px;
  color: var(--text-muted);
}

.auth-link {
  color: var(--primary);
  font-weight: 600;
}

.auth-link:hover { text-decoration: underline; }

@media (max-width: 768px) {
  .auth-left { display: none; }
  .auth-right { width: 100%; padding: 24px; }
}
</style>
