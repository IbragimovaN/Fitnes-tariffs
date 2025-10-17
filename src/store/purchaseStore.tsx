"use client";

import { create } from "zustand";

interface PurchaseStore {
  selectedTariffId: string | null;
  setSelectedTariffId: (id: string | null) => void;
  isActiveSales: boolean;
  setIsActiveSales: (value: boolean) => void;
  isCheckedAgreement: boolean;
  setIsCheckedAgreement: (value: boolean) => void;
  isWarningAgreement: boolean;
  setIsWarningAgreement: (value: boolean) => void;
}

export const usePurchaseStore = create<PurchaseStore>((set) => ({
  selectedTariffId: null,
  setSelectedTariffId: (id) => set({ selectedTariffId: id }),
  isActiveSales: true,
  setIsActiveSales: (value) => set({ isActiveSales: value }),
  isCheckedAgreement: false,
  setIsCheckedAgreement: (checked) => set({ isCheckedAgreement: checked }),
  isWarningAgreement: false,
  setIsWarningAgreement: (checked) => set({ isWarningAgreement: checked }),
}));
