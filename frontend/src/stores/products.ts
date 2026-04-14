import { defineStore } from 'pinia';
import { ref } from 'vue';
import { productsService } from '../services/api';

export const useProductsStore = defineStore('products', () => {
  const products = ref<any[]>([]);
  const product = ref<any>(null);
  const total = ref(0);
  const page = ref(1);
  const totalPages = ref(1);
  const loading = ref(false);
  const error = ref<string | null>(null);
  const categories = ref<any[]>([]);
  const lowStockProducts = ref<any[]>([]);
  const expiringProducts = ref<any[]>([]);

  async function fetchProducts(params: any = {}) {
    loading.value = true;
    error.value = null;
    try {
      const res: any = await productsService.getAll({ ...params, page: page.value });
      products.value = res.data;
      total.value = res.total;
      totalPages.value = res.totalPages;
    } catch (err: any) {
      error.value = err.message;
    } finally {
      loading.value = false;
    }
  }

  async function fetchProduct(id: string) {
    loading.value = true;
    try {
      product.value = await productsService.getOne(id);
    } catch (err: any) {
      error.value = err.message;
    } finally {
      loading.value = false;
    }
  }

  async function createProduct(data: any) {
    const result: any = await productsService.create(data);
    products.value.unshift(result);
    return result;
  }

  async function updateProduct(id: string, data: any) {
    const result: any = await productsService.update(id, data);
    const idx = products.value.findIndex((p) => p._id === id);
    if (idx !== -1) products.value[idx] = result;
    return result;
  }

  async function deleteProduct(id: string) {
    await productsService.delete(id);
    products.value = products.value.filter((p) => p._id !== id);
  }

  async function fetchLowStock() {
    try {
      lowStockProducts.value = (await productsService.getLowStock()) as unknown as any[];
    } catch (err: any) {
      error.value = err.message;
      lowStockProducts.value = [];
    }
  }

  async function fetchExpiringSoon(days = 30) {
    try {
      expiringProducts.value = (await productsService.getExpiringSoon(days)) as unknown as any[];
    } catch (err: any) {
      error.value = err.message;
      expiringProducts.value = [];
    }
  }

  function setPage(p: number) { page.value = p; }

  return {
    products, product, total, page, totalPages, loading, error,
    categories, lowStockProducts, expiringProducts,
    fetchProducts, fetchProduct, createProduct, updateProduct, deleteProduct,
    fetchLowStock, fetchExpiringSoon, setPage,
  };
});
