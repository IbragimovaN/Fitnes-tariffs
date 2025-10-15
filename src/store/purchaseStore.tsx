"use client";

import { create } from "zustand";

interface PurchaseStore {
  isActiveSales: boolean;
  setIsActiveSales: (value: boolean) => void;
}

export const usePurchaseStore = create<PurchaseStore>((set) => ({
  isActiveSales: true,
  setIsActiveSales: (value) => set({ isActiveSales: value }),
}));
