<script setup lang="ts">
import { ref, onMounted } from 'vue';
import { useRouter } from 'vue-router';
import { useAuthStore } from '../stores/auth';
import { productsService } from '../services/api';
import { ShoppingCartIcon, BeakerIcon } from '@heroicons/vue/24/outline';

const router = useRouter();
const authStore = useAuthStore();
const products = ref<any[]>([]);
const loading = ref(true);

onMounted(async () => {
  try {
    const response: any = await productsService.getAll({ limit: 20 });
    products.value = response.data || response;
  } catch (error) {
    console.error('Error fetching products:', error);
  } finally {
    loading.value = false;
  }
});
</script>

<template>
  <div class="home-container">
    <nav class="navbar">
      <div class="logo">
        <BeakerIcon class="logo-icon" />
        <h1>FarmaSystem</h1>
      </div>
      <div class="nav-links">
        <template v-if="authStore.isAuthenticated">
          <button @click="router.push('/dashboard')" class="btn-primary">Ir al Dashboard</button>
        </template>
        <template v-else>
          <button @click="router.push('/login')" class="btn-outline">Iniciar Sesión</button>
          <button @click="router.push('/register')" class="btn-primary">Registrarse</button>
        </template>
      </div>
    </nav>

    <main class="hero">
      <div class="hero-content">
        <h2>Tu farmacia de confianza, ahora en línea</h2>
        <p>Encuentra los mejores medicamentos y productos de salud al mejor precio.</p>
      </div>
    </main>

    <section class="products-section">
      <h3 class="section-title">Productos Destacados</h3>
      
      <div v-if="loading" class="loading-state">
        <div class="spinner"></div>
        <p>Cargando catálogo...</p>
      </div>

      <div v-else-if="products.length === 0" class="empty-state">
        <p>No hay productos disponibles por el momento.</p>
      </div>

      <div v-else class="products-grid">
        <div v-for="product in products" :key="product._id" class="product-card">
          <div class="product-image-container">
            <!-- Simulated image placeholder -->
            <img
              :src="product.images?.[0] || `https://ui-avatars.com/api/?name=${encodeURIComponent(product.name || 'P')}&background=E8F8F2&color=00A86B&size=300`"
              :alt="product.name"
              class="product-image"
              @error="($event.target as HTMLImageElement).src = `https://ui-avatars.com/api/?name=${encodeURIComponent(product.name?.[0] || 'P')}&background=E8F8F2&color=00A86B&size=300`"
            />
            <div v-if="product.stock <= 0" class="badge out-of-stock">Agotado</div>
            <div v-else-if="product.promotion" class="badge promo">En Oferta</div>
          </div>
          
          <div class="product-info">
            <span class="category">{{ product.category?.name || 'Salud' }}</span>
            <h4 class="product-name">{{ product.name }}</h4>
            <div class="product-footer">
              <span class="price">${{ typeof product.price === 'number' ? product.price.toFixed(2) : '0.00' }}</span>
              <button v-if="authStore.isAuthenticated" class="btn-icon" :disabled="product.stock <= 0" title="Añadir al carrito">
                <ShoppingCartIcon class="icon" />
              </button>
            </div>
          </div>
        </div>
      </div>
    </section>

    <!-- Footer -->
    <footer class="footer">
      <p>&copy; 2026 FarmaSystem. Todos los derechos reservados.</p>
    </footer>
  </div>
</template>

<style scoped>
/* Base Styles & Typography */
.home-container {
  font-family: 'Inter', -apple-system, BlinkMacSystemFont, 'Segoe UI', Roboto, Helvetica, Arial, sans-serif;
  background-color: #f8fafc;
  min-height: 100vh;
  display: flex;
  flex-direction: column;
}

/* Navbar */
.navbar {
  display: flex;
  justify-content: space-between;
  align-items: center;
  padding: 1rem 5%;
  background: white;
  box-shadow: 0 4px 6px -1px rgba(0, 0, 0, 0.05);
  position: sticky;
  top: 0;
  z-index: 50;
}

.logo {
  display: flex;
  align-items: center;
  gap: 0.5rem;
  color: #0ea5e9;
}

.logo h1 {
  font-weight: 700;
  font-size: 1.5rem;
  margin: 0;
}

.logo-icon {
  width: 2rem;
  height: 2rem;
}

.nav-links {
  display: flex;
  gap: 1rem;
}

/* Hero Section */
.hero {
  background: linear-gradient(135deg, #0ea5e9 0%, #0284c7 100%);
  color: white;
  padding: 4rem 5%;
  text-align: center;
}

.hero-content h2 {
  font-size: 2.5rem;
  font-weight: 800;
  margin-bottom: 1rem;
}

.hero-content p {
  font-size: 1.2rem;
  opacity: 0.9;
  max-width: 600px;
  margin: 0 auto;
}

/* Products Section */
.products-section {
  padding: 4rem 5%;
  flex-grow: 1;
}

.section-title {
  font-size: 1.8rem;
  color: #1e293b;
  margin-bottom: 2rem;
  text-align: left;
  font-weight: 700;
}

.products-grid {
  display: grid;
  grid-template-columns: repeat(auto-fill, minmax(280px, 1fr));
  gap: 2rem;
}

/* Product Card */
.product-card {
  background: white;
  border-radius: 1rem;
  overflow: hidden;
  box-shadow: 0 4px 6px -1px rgba(0, 0, 0, 0.05);
  transition: transform 0.2s, box-shadow 0.2s;
  display: flex;
  flex-direction: column;
}

.product-card:hover {
  transform: translateY(-5px);
  box-shadow: 0 10px 15px -3px rgba(0, 0, 0, 0.1);
}

.product-image-container {
  position: relative;
  height: 200px;
  background: #f1f5f9;
}

.product-image {
  width: 100%;
  height: 100%;
  object-fit: cover;
}

.badge {
  position: absolute;
  top: 1rem;
  right: 1rem;
  padding: 0.25rem 0.75rem;
  border-radius: 9999px;
  font-size: 0.75rem;
  font-weight: 600;
  color: white;
}

.badge.promo {
  background: #ef4444;
}

.badge.out-of-stock {
  background: #64748b;
}

.product-info {
  padding: 1.5rem;
  display: flex;
  flex-direction: column;
  flex-grow: 1;
}

.category {
  font-size: 0.75rem;
  color: #64748b;
  text-transform: uppercase;
  letter-spacing: 0.05em;
  font-weight: 600;
  margin-bottom: 0.5rem;
}

.product-name {
  font-size: 1.1rem;
  color: #0f172a;
  font-weight: 600;
  margin: 0 0 1rem 0;
  flex-grow: 1;
}

.product-footer {
  display: flex;
  justify-content: space-between;
  align-items: center;
  margin-top: auto;
}

.price {
  font-size: 1.25rem;
  font-weight: 700;
  color: #0ea5e9;
}

/* Buttons */
.btn-primary {
  background: #0ea5e9;
  color: white;
  border: none;
  padding: 0.5rem 1.25rem;
  border-radius: 0.5rem;
  font-weight: 600;
  cursor: pointer;
  transition: background 0.2s;
}

.btn-primary:hover {
  background: #0284c7;
}

.btn-outline {
  background: transparent;
  color: #0ea5e9;
  border: 2px solid #0ea5e9;
  padding: 0.5rem 1.25rem;
  border-radius: 0.5rem;
  font-weight: 600;
  cursor: pointer;
  transition: all 0.2s;
}

.btn-outline:hover {
  background: #f0f9ff;
}

.btn-icon {
  background: #f1f5f9;
  color: #0ea5e9;
  border: none;
  width: 2.5rem;
  height: 2.5rem;
  border-radius: 50%;
  display: flex;
  align-items: center;
  justify-content: center;
  cursor: pointer;
  transition: all 0.2s;
}

.btn-icon:hover:not(:disabled) {
  background: #0ea5e9;
  color: white;
}

.btn-icon:disabled {
  opacity: 0.5;
  cursor: not-allowed;
}

.icon {
  width: 1.25rem;
  height: 1.25rem;
}

/* Loading & Empty States */
.loading-state, .empty-state {
  text-align: center;
  padding: 4rem 0;
  color: #64748b;
  font-size: 1.1rem;
}

.spinner {
  border: 4px solid #f3f3f3;
  border-top: 4px solid #0ea5e9;
  border-radius: 50%;
  width: 40px;
  height: 40px;
  animation: spin 1s linear infinite;
  margin: 0 auto 1rem auto;
}

@keyframes spin {
  0% { transform: rotate(0deg); }
  100% { transform: rotate(360deg); }
}

/* Footer */
.footer {
  background: #1e293b;
  color: #94a3b8;
  text-align: center;
  padding: 2rem;
  margin-top: auto;
}
</style>
