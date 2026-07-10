import { create } from 'zustand';
import { persist } from 'zustand/middleware';
import { Product } from '@/data/products';

export interface CartItem extends Product {
  cartItemId: string;
  quantity: number;
  selectedWeight?: { label: string; ratio: number };
  removedIngredients?: string[];
  finalPrice: number;
}

interface CartState {
  items: CartItem[];
  isDrawerOpen: boolean;
  addItem: (product: Product, options?: { selectedWeight?: { label: string; ratio: number }; removedIngredients?: string[] }) => void;
  removeItem: (cartItemId: string) => void;
  updateQuantity: (cartItemId: string, quantity: number) => void;
  updateItem: (oldCartItemId: string, newProduct: Product, options?: { selectedWeight?: { label: string; ratio: number }; removedIngredients?: string[] }) => void;
  clearCart: () => void;
  toggleDrawer: () => void;
  setDrawerOpen: (isOpen: boolean) => void;
}

export const useCartStore = create<CartState>()(
  persist(
    (set) => ({
      items: [],
      isDrawerOpen: false,
      addItem: (product, options) =>
        set((state) => {
          const cartItemId = `${product.id}-${options?.selectedWeight?.label || ''}-${options?.removedIngredients?.sort().join(',') || ''}`;
          const existingItem = state.items.find((item) => item.cartItemId === cartItemId);
          
          if (existingItem) {
            return {
              items: state.items.map((item) =>
                item.cartItemId === cartItemId
                  ? { ...item, quantity: item.quantity + 1 }
                  : item
              ),
              isDrawerOpen: true,
            };
          }
          
          const finalPrice = options?.selectedWeight 
            ? product.price * options.selectedWeight.ratio 
            : product.price;

          return {
            items: [...state.items, { 
              ...product, 
              cartItemId,
              quantity: 1,
              selectedWeight: options?.selectedWeight,
              removedIngredients: options?.removedIngredients,
              finalPrice
            }],
            isDrawerOpen: true,
          };
        }),
      removeItem: (cartItemId) =>
        set((state) => ({
          items: state.items.filter((item) => item.cartItemId !== cartItemId),
        })),
      updateItem: (oldCartItemId, newProduct, options) =>
        set((state) => {
          const newCartItemId = `${newProduct.id}-${options?.selectedWeight?.label || ''}-${options?.removedIngredients?.sort().join(',') || ''}`;
          const existingItemIndex = state.items.findIndex((item) => item.cartItemId === oldCartItemId);
          
          if (existingItemIndex === -1) return state; // Item not found
          
          const oldItem = state.items[existingItemIndex];
          
          // Check if the new configuration already exists elsewhere in the cart
          const duplicateItemIndex = state.items.findIndex((item) => item.cartItemId === newCartItemId);
          
          const finalPrice = options?.selectedWeight 
            ? newProduct.price * options.selectedWeight.ratio 
            : newProduct.price;

          let newItems = [...state.items];
          
          if (duplicateItemIndex !== -1 && duplicateItemIndex !== existingItemIndex) {
            // If the updated item matches an existing different item in the cart, merge them
            newItems[duplicateItemIndex] = {
              ...newItems[duplicateItemIndex],
              quantity: newItems[duplicateItemIndex].quantity + oldItem.quantity
            };
            // Remove the old item
            newItems = newItems.filter((_, index) => index !== existingItemIndex);
          } else {
            // Otherwise, just update the item in place
            newItems[existingItemIndex] = {
              ...newProduct,
              cartItemId: newCartItemId,
              quantity: oldItem.quantity, // Keep the same quantity
              selectedWeight: options?.selectedWeight,
              removedIngredients: options?.removedIngredients,
              finalPrice
            };
          }
          
          return { items: newItems };
        }),
      updateQuantity: (cartItemId, quantity) =>
        set((state) => {
          if (quantity <= 0) {
            return {
              items: state.items.filter((item) => item.cartItemId !== cartItemId),
            };
          }
          return {
            items: state.items.map((item) =>
              item.cartItemId === cartItemId ? { ...item, quantity } : item
            ),
          };
        }),
      clearCart: () => set({ items: [] }),
      toggleDrawer: () => set((state) => ({ isDrawerOpen: !state.isDrawerOpen })),
      setDrawerOpen: (isOpen) => set({ isDrawerOpen: isOpen }),
    }),
    {
      name: 'cart-storage',
      partialize: (state) => ({ items: state.items }), // Only persist items, not drawer state
    }
  )
);
