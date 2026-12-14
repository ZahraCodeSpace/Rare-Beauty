
import { create } from "zustand";
import { persist } from "zustand/middleware";

export const useCartStore = create(
  persist(
    (set) => ({
      items: [],
      notification: null,

      /* ADD PRODUCT */

      addItem: (product, selectedShade = "") =>
        set((state) => {
          const shade = selectedShade || product.shade || "";
          const key = `${product.id}-${shade}`;

          const existing = state.items.find(
            (item) => item.key === key
          );

          const updatedItems = existing
            ? state.items.map((item) =>
                item.key === key
                  ? {
                      ...item,
                      quantity: item.quantity + 1,
                    }
                  : item
              )
            : [
                ...state.items,
                {
                  key,
                  product,
                  shade,
                  quantity: 1,
                },
              ];

          return {
            items: updatedItems,
            notification: {
              id: Date.now(),
              message: "Added to your bag",
            },
          };
        }),

      /* INCREASE QUANTITY */

      increaseQuantity: (key) =>
        set((state) => ({
          items: state.items.map((item) =>
            item.key === key
              ? {
                  ...item,
                  quantity: item.quantity + 1,
                }
              : item
          ),
        })),

      /* DECREASE QUANTITY
         If quantity is already 1, remove the item.
      */

      decreaseQuantity: (key) =>
        set((state) => {
          const item = state.items.find(
            (item) => item.key === key
          );

          if (!item) return state;

          if (item.quantity <= 1) {
            return {
              items: state.items.filter(
                (item) => item.key !== key
              ),
              notification: {
                id: Date.now(),
                message: "Removed from your bag",
              },
            };
          }

          return {
            items: state.items.map((item) =>
              item.key === key
                ? {
                    ...item,
                    quantity: item.quantity - 1,
                  }
                : item
            ),
          };
        }),

      /* REMOVE PRODUCT */

      removeItem: (key) =>
        set((state) => ({
          items: state.items.filter(
            (item) => item.key !== key
          ),
          notification: {
            id: Date.now(),
            message: "Removed from your bag",
          },
        })),

      /* CLEAR CART */

      clearCart: () =>
        set({
          items: [],
          notification: {
            id: Date.now(),
            message: "Your bag has been cleared",
          },
        }),

      /* GLOBAL NOTIFICATION */

      showNotification: (message) =>
        set({
          notification: {
            id: Date.now(),
            message,
          },
        }),

      clearNotification: () =>
        set({
          notification: null,
        }),
    }),
    {
      name: "summer-fridays-cart",

      // Only cart products are saved in localStorage.
      partialize: (state) => ({
        items: state.items,
      }),
    }
  )
);
