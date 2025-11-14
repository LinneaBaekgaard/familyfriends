// src/store/basket.js
import { create } from "zustand";
import { persist } from "zustand/middleware";

const useBasketStore = create(
  persist(
    (set, get) => ({
      basket: [],
      addToBasket: (product) => {
        const current = get().basket;
        const existing = current.find((item) => item.id === product.id);

        if (existing) {
          set({
            basket: current.map((item) =>
              item.id === product.id
                ? { ...item, quantity: item.quantity + 1 }
                : item
            ),
          });
        } else {
          set({ basket: [...current, { ...product, quantity: 1 }] });
        }
      },
      removeFromBasket: (id) => {
        set({ basket: get().basket.filter((item) => item.id !== id) });
      },
      clearBasket: () => set({ basket: [] }),
    }),
    { name: "basket-storage" }
  )
);

export default useBasketStore;
