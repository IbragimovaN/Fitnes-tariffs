"use client";

import { create } from "zustand";

interface PurchaseStore {
  selectedTariffId: string | null;
  setSelectedTariffId: (id: string | null) => void;
  isActiveSales: boolean;
  setIsActiveSales: (value: boolean) => void;
}

export const usePurchaseStore = create<PurchaseStore>((set) => ({
  selectedTariffId: null,
  setSelectedTariffId: (id) => set({ selectedTariffId: id }),
  isActiveSales: true,
  setIsActiveSales: (value) => set({ isActiveSales: value }),
}));
