
import { create } from "zustand";
import { persist } from "zustand/middleware";

export const useCartStore = create(
  persist(
    (set) => ({
      items: [],

      addItem: (product, selectedShade = "") =>
        set((state) => {
          const shade = selectedShade || product.shade || "";
          const key = `${product.id}-${shade}`;

          const existing = state.items.find(
            (item) => item.key === key
          );

          if (existing) {
            return {
              items: state.items.map((item) =>
                item.key === key
                  ? { ...item, quantity: item.quantity + 1 }
                  : item
              ),
            };
          }

          return {
            items: [
              ...state.items,
              {
                key,
                product,
                shade,
                quantity: 1,
              },
            ],
          };
        }),

      removeItem: (key) =>
        set((state) => ({
          items: state.items.filter((item) => item.key !== key),
        })),

      clearCart: () => set({ items: [] }),
    }),
    {
      name: "summer-fridays-cart",
    }
  )
);
