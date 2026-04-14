import { createRouter, createWebHistory } from 'vue-router';
import type { RouteRecordRaw } from 'vue-router';
import { useAuthStore } from '../stores/auth';

const routes: RouteRecordRaw[] = [
  // Auth routes
  {
    path: '/login',
    name: 'Login',
    component: () => import('../views/Auth/LoginView.vue'),
    meta: { guest: true },
  },
  {
    path: '/register',
    name: 'Register',
    component: () => import('../views/Auth/RegisterView.vue'),
    meta: { guest: true },
  },

  {
    path: '/',
    name: 'Home',
    component: () => import('../views/HomeView.vue'),
    meta: { guest: false, auth: false }
  },
  // App routes (protected)
  {
    path: '/app',
    component: () => import('../components/layout/AppLayout.vue'),
    meta: { auth: true },
    redirect: '/dashboard',
    children: [
      {
        path: '/dashboard',
        name: 'Dashboard',
        component: () => import('../views/Dashboard/DashboardView.vue'),
        meta: { title: 'Dashboard', roles: ['admin', 'employee'] },
      },
      {
        path: '/products',
        name: 'Products',
        component: () => import('../views/Products/ProductsView.vue'),
        meta: { title: 'Productos' },
      },
      {
        path: '/products/new',
        name: 'ProductNew',
        component: () => import('../views/Products/ProductFormView.vue'),
        meta: { title: 'Nuevo Producto', roles: ['admin', 'employee'] },
      },
      {
        path: '/products/:id',
        name: 'ProductDetail',
        component: () => import('../views/Products/ProductDetailView.vue'),
        meta: { title: 'Detalle de Producto' },
      },
      {
        path: '/products/:id/edit',
        name: 'ProductEdit',
        component: () => import('../views/Products/ProductFormView.vue'),
        meta: { title: 'Editar Producto', roles: ['admin', 'employee'] },
      },
      {
        path: '/inventory',
        name: 'Inventory',
        component: () => import('../views/Inventory/InventoryView.vue'),
        meta: { title: 'Inventario', roles: ['admin', 'employee'] },
      },
      {
        path: '/sales',
        name: 'Sales',
        component: () => import('../views/Sales/SalesView.vue'),
        meta: { title: 'Ventas', roles: ['admin', 'employee'] },
      },
      {
        path: '/sales/pos',
        name: 'POS',
        component: () => import('../views/Sales/POSView.vue'),
        meta: { title: 'Punto de Venta', roles: ['admin', 'employee'] },
      },
      {
        path: '/sales/:id',
        name: 'SaleDetail',
        component: () => import('../views/Sales/SaleDetailView.vue'),
        meta: { title: 'Detalle de Venta', roles: ['admin', 'employee'] },
      },
      {
        path: '/reports',
        name: 'Reports',
        component: () => import('../views/Reports/ReportsView.vue'),
        meta: { title: 'Reportes', roles: ['admin'] },
      },
      {
        path: '/users',
        name: 'Users',
        component: () => import('../views/Admin/UsersView.vue'),
        meta: { title: 'Usuarios', roles: ['admin'] },
      },
      {
        path: '/suppliers',
        name: 'Suppliers',
        component: () => import('../views/Admin/SuppliersView.vue'),
        meta: { title: 'Proveedores', roles: ['admin', 'employee'] },
      },
      {
        path: '/promotions',
        name: 'Promotions',
        component: () => import('../views/Admin/PromotionsView.vue'),
        meta: { title: 'Promociones', roles: ['admin'] },
      },
      {
        path: '/returns',
        name: 'Returns',
        component: () => import('../views/Admin/ReturnsView.vue'),
        meta: { title: 'Devoluciones', roles: ['admin', 'employee'] },
      },
      {
        path: '/profile',
        name: 'Profile',
        component: () => import('../views/ProfileView.vue'),
        meta: { title: 'Mi Perfil' },
      },
    ],
  },
  { path: '/:pathMatch(.*)*', redirect: '/dashboard' },
];

const router = createRouter({
  history: createWebHistory(),
  routes,
  scrollBehavior(_to, _from, savedPosition) {
    if (savedPosition) return savedPosition;
    return { top: 0 };
  },
});

// Navigation guards
router.beforeEach((to, _from) => {
  const authStore = useAuthStore();

  if (to.meta.auth && !authStore.isAuthenticated && to.path !== '/login') {
    return '/login';
  }

  if (to.meta.guest && authStore.isAuthenticated && to.path !== '/dashboard') {
    return '/dashboard';
  }

  // Role-based guard
  const requiredRoles = to.meta.roles as string[] | undefined;
  if (requiredRoles && authStore.user) {
    if (!requiredRoles.includes(authStore.user.role)) {
      if (to.path === '/profile') {
        return false;
      }
      return '/profile';
    }
  }

  return true;
});

// Update document title
router.afterEach((to, _from) => {
  const title = to.meta.title as string | undefined;
  document.title = title ? `${title} — FarmaSystem` : 'FarmaSystem';
});

export default router;
