import { defineStore } from 'pinia';
import { ref, computed } from 'vue';

interface CartItem {
  product: string;
  name: string;
  price: number;
  originalPrice: number;
  discountPercent: number;
  quantity: number;
  stock: number;
  image?: string;
  sku: string;
}

export const useCartStore = defineStore('cart', () => {
  const items = ref<CartItem[]>([]);
  const promotionCode = ref<string>('');
  const promotionDiscount = ref<number>(0);
  const loyaltyPointsToUse = ref<number>(0);
  const paymentMethod = ref<string>('cash');

  const totalItems = computed(() => items.value.reduce((sum, i) => sum + i.quantity, 0));

  const subtotal = computed(() =>
    items.value.reduce((sum, i) => sum + i.price * i.quantity, 0)
  );

  const discountAmount = computed(() => {
    const promoDiscount = promotionDiscount.value;
    const loyaltyDiscount = loyaltyPointsToUse.value * 0.01;
    return promoDiscount + loyaltyDiscount;
  });

  const tax = computed(() => (subtotal.value - discountAmount.value) * 0.12);

  const total = computed(() => subtotal.value - discountAmount.value + tax.value);

  function addItem(product: any, quantity: number = 1) {
    const existing = items.value.find((i) => i.product === product._id);
    if (existing) {
      if (existing.quantity + quantity > product.stock) return false;
      existing.quantity += quantity;
    } else {
      const price = product.price * (1 - (product.discountPercent || 0) / 100);
      items.value.push({
        product: product._id,
        name: product.name,
        price,
        originalPrice: product.price,
        discountPercent: product.discountPercent || 0,
        quantity,
        stock: product.stock,
        image: product.images?.[0],
        sku: product.sku,
      });
    }
    return true;
  }

  function removeItem(productId: string) {
    items.value = items.value.filter((i) => i.product !== productId);
  }

  function updateQuantity(productId: string, qty: number) {
    const item = items.value.find((i) => i.product === productId);
    if (!item) return;
    if (qty <= 0) {
      removeItem(productId);
    } else if (qty <= item.stock) {
      item.quantity = qty;
    }
  }

  function clearCart() {
    items.value = [];
    promotionCode.value = '';
    promotionDiscount.value = 0;
    loyaltyPointsToUse.value = 0;
  }

  function applyPromotion(discount: number, code: string) {
    promotionCode.value = code;
    promotionDiscount.value = discount;
  }

  function toCheckoutPayload() {
    return {
      items: items.value.map((i) => ({ product: i.product, quantity: i.quantity })),
      paymentMethod: paymentMethod.value,
      promotionCode: promotionCode.value || undefined,
      loyaltyPointsToUse: loyaltyPointsToUse.value,
    };
  }

  return {
    items, promotionCode, promotionDiscount, loyaltyPointsToUse, paymentMethod,
    totalItems, subtotal, discountAmount, tax, total,
    addItem, removeItem, updateQuantity, clearCart, applyPromotion, toCheckoutPayload,
  };
});
