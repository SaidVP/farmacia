<template>
  <div class="animate-fade-in">
    <div class="card" style="max-width:760px">
      <div class="card-header">
        <h3 class="section-title">{{ isEdit ? 'Editar Producto' : 'Nuevo Producto' }}</h3>
      </div>
      <div class="card-body">
        <form @submit.prevent="handleSubmit" class="product-form">
          <div class="form-section">
            <h4 class="form-section-title">Información básica</h4>
            <div class="grid grid-cols-2 gap-4">
              <div class="form-group">
                <label class="form-label">Nombre *</label>
                <input v-model="form.name" type="text" class="form-input" placeholder="Paracetamol 500mg" required />
              </div>
              <div class="form-group">
                <label class="form-label">SKU *</label>
                <input v-model="form.sku" type="text" class="form-input" placeholder="PRD-001" required />
              </div>
              <div class="form-group">
                <label class="form-label">Categoría</label>
                <select v-model="form.category" class="form-select">
                  <option value="">Seleccionar categoría</option>
                  <option v-for="cat in categories" :key="cat._id" :value="cat._id">{{ cat.name }}</option>
                </select>
              </div>
              <div class="form-group">
                <label class="form-label">Proveedor</label>
                <select v-model="form.supplier" class="form-select">
                  <option value="">Seleccionar proveedor</option>
                  <option v-for="sup in suppliers" :key="sup._id" :value="sup._id">{{ sup.name }}</option>
                </select>
              </div>
            </div>
            <div class="form-group">
              <label class="form-label">Descripción</label>
              <textarea v-model="form.description" class="form-textarea" placeholder="Descripción del producto..." />
            </div>
          </div>

          <div class="form-section">
            <h4 class="form-section-title">Imagen del Producto</h4>
            <div class="grid grid-cols-2 gap-6" style="grid-template-columns: 1fr 150px">
              <div class="form-group">
                <div class="tabs mb-4">
                  <button type="button" class="tab-btn" :class="{ active: imageOption === 'url' }" @click="imageOption = 'url'">URL Externa</button>
                  <button type="button" class="tab-btn" :class="{ active: imageOption === 'file' }" @click="imageOption = 'file'">Subir Archivo</button>
                </div>
                
                <div v-if="imageOption === 'url'">
                  <label class="form-label">URL de la imagen</label>
                  <input v-model="form.imageUrl" type="url" class="form-input" placeholder="https://ejemplo.com/imagen.jpg" />
                </div>
                
                <div v-else>
                  <label class="form-label mb-2" style="display:block">Seleccionar archivo</label>
                  <input ref="fileInput" type="file" accept="image/*" class="form-input" @change="handleImageUpload" style="display:none" />
                  <button type="button" class="btn btn-outline w-full" @click="triggerFileInput">
                    Elegir imagen...
                  </button>
                  <p v-if="form.imageUrl && form.imageUrl.startsWith('data:image')" class="form-error-msg mt-2" style="color:var(--success)">Imagen lista para subir</p>
                </div>
              </div>

              <div class="product-preview">
                <div class="preview-box">
                  <img v-if="form.imageUrl" :src="form.imageUrl" alt="Preview" class="preview-image" />
                  <div v-else class="preview-placeholder">Sin imagen</div>
                </div>
              </div>
            </div>
          </div>

          <div class="form-section">
            <h4 class="form-section-title">Precios e Inventario</h4>
            <div class="grid grid-cols-3 gap-4">
              <div class="form-group">
                <label class="form-label">Precio Venta *</label>
                <div class="input-group">
                  <span class="input-icon" style="font-size:14px;font-weight:700">$</span>
                  <input v-model.number="form.price" type="number" step="0.01" min="0" class="form-input" required />
                </div>
              </div>
              <div class="form-group">
                <label class="form-label">Costo</label>
                <div class="input-group">
                  <span class="input-icon" style="font-size:14px;font-weight:700">$</span>
                  <input v-model.number="form.cost" type="number" step="0.01" min="0" class="form-input" />
                </div>
              </div>
              <div class="form-group">
                <label class="form-label">Descuento (%)</label>
                <input v-model.number="form.discountPercent" type="number" min="0" max="100" class="form-input" placeholder="0" />
              </div>
              <div class="form-group">
                <label class="form-label">Stock Inicial</label>
                <input v-model.number="form.stock" type="number" min="0" class="form-input" placeholder="0" />
              </div>
              <div class="form-group">
                <label class="form-label">Stock Mínimo</label>
                <input v-model.number="form.minStock" type="number" min="0" class="form-input" placeholder="5" />
              </div>
              <div class="form-group">
                <label class="form-label">Lote</label>
                <input v-model="form.lot" type="text" class="form-input" placeholder="LOT-2024-001" />
              </div>
            </div>
          </div>

          <div class="form-section">
            <h4 class="form-section-title">Control de Calidad</h4>
            <div class="grid grid-cols-2 gap-4">
              <div class="form-group">
                <label class="form-label">Fecha de Vencimiento</label>
                <input v-model="form.expiryDate" type="date" class="form-input" />
              </div>
              <div class="form-group">
                <label class="form-label">Código de Barras</label>
                <input v-model="form.barcode" type="text" class="form-input" placeholder="7501234567890" />
              </div>
            </div>
            <div class="form-group" style="flex-direction:row;align-items:center;gap:12px">
              <input id="requires-rx" v-model="form.requiresPrescription" type="checkbox" style="width:18px;height:18px;accent-color:var(--primary)" />
              <label for="requires-rx" style="font-size:14px;font-weight:500;cursor:pointer">Requiere receta médica</label>
            </div>
          </div>

          <div v-if="error" class="alert alert-danger">{{ error }}</div>
          <div v-if="success" class="alert alert-success">{{ success }}</div>

          <div class="form-actions">
            <button type="button" class="btn btn-ghost" @click="$router.back()">Cancelar</button>
            <button type="submit" class="btn btn-primary" :disabled="saving">
              <div v-if="saving" class="spinner spinner-sm" style="border-top-color:white" />
              <span v-else>{{ isEdit ? 'Guardar Cambios' : 'Crear Producto' }}</span>
            </button>
          </div>
        </form>
      </div>
    </div>
  </div>
</template>

<script setup lang="ts">
import { ref, onMounted, computed } from 'vue';
import { useRoute, useRouter } from 'vue-router';
import { useProductsStore } from '../../stores/products';
import { categoriesService, suppliersService } from '../../services/api';
import { toast } from 'vue3-toastify';

const route = useRoute();
const router = useRouter();
const productsStore = useProductsStore();

const isEdit = computed(() => !!route.params.id);
const saving = ref(false);
const error = ref('');
const success = ref('');
const categories = ref<any[]>([]);
const suppliers = ref<any[]>([]);

const form = ref({
  name: '',
  sku: '',
  description: '',
  category: '',
  supplier: '',
  price: 0,
  cost: 0,
  discountPercent: 0,
  stock: 0,
  minStock: 5,
  lot: '',
  expiryDate: '',
  barcode: '',
  requiresPrescription: false,
  imageUrl: '',
});

const imageOption = ref<'url' | 'file'>('url');
const fileInput = ref<HTMLInputElement | null>(null);

function handleImageUpload(e: Event) {
  const target = e.target as HTMLInputElement;
  if (target.files && target.files[0]) {
    const file = target.files[0];
    const reader = new FileReader();
    reader.onload = (e) => {
      form.value.imageUrl = e.target?.result as string;
    };
    reader.readAsDataURL(file);
  }
}

function triggerFileInput() {
  fileInput.value?.click();
}

async function handleSubmit() {
  saving.value = true;
  error.value = '';
  try {
    // Sanitize payload to remove empty strings for ObjectIds
    const payload = { ...form.value };
    if (!payload.category) delete (payload as any).category;
    if (!payload.supplier) delete (payload as any).supplier;
    
    if (isEdit.value) {
      await productsStore.updateProduct(route.params.id as string, payload);
      success.value = 'Producto actualizado exitosamente';
      toast.success('Producto actualizado');
    } else {
      await productsStore.createProduct(payload);
      success.value = 'Producto creado exitosamente';
      toast.success('Producto creado');
    }
    setTimeout(() => router.push('/products'), 1000);
  } catch (err: any) {
    // Better error message formatting
    if (err.message && err.message.includes('E11000 duplicate key error')) {
      error.value = 'El SKU y/o código de barras ya existe en el sistema.';
    } else {
      error.value = err.message || 'Error al guardar producto';
    }
    toast.error(error.value);
  } finally {
    saving.value = false;
  }
}

onMounted(async () => {
  [categories.value, suppliers.value] = await Promise.all([
    categoriesService.getAll() as any,
    suppliersService.getAll() as any,
  ]);

  if (isEdit.value) {
    await productsStore.fetchProduct(route.params.id as string);
    const p = productsStore.product;
    if (p) {
      form.value = {
        name: p.name, sku: p.sku, description: p.description || '',
        category: p.category?._id || '', supplier: p.supplier?._id || '',
        price: p.price, cost: p.cost, discountPercent: p.discountPercent,
        stock: p.stock, minStock: p.minStock, lot: p.lot || '',
        expiryDate: p.expiryDate ? p.expiryDate.split('T')[0] : '',
        barcode: p.barcode || '', requiresPrescription: p.requiresPrescription,
        imageUrl: p.imageUrl || '',
      };
      if (p.imageUrl && p.imageUrl.startsWith('data:image')) {
        imageOption.value = 'file';
      }
    }
  }
});
</script>

<style scoped>
.form-section { margin-bottom: 28px; }
.form-section-title {
  font-size: 13px;
  font-weight: 700;
  color: var(--primary);
  text-transform: uppercase;
  letter-spacing: 0.5px;
  padding-bottom: 12px;
  border-bottom: 1px solid var(--border-color);
  margin-bottom: 16px;
}
.form-actions {
  display: flex;
  justify-content: flex-end;
  gap: 12px;
  padding-top: 16px;
  border-top: 1px solid var(--border-color);
}

.preview-box {
  width: 150px;
  height: 150px;
  border: 1px dashed var(--gray-400);
  border-radius: var(--radius-md);
  display: flex;
  align-items: center;
  justify-content: center;
  overflow: hidden;
  background: var(--bg-input);
}
.preview-image {
  width: 100%;
  height: 100%;
  object-fit: cover;
}
.preview-placeholder {
  color: var(--text-muted);
  font-size: 13px;
  font-weight: 600;
}
</style>
