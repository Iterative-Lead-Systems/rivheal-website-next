"use client";

import { create } from "zustand";

interface ContactModalState {
  open: boolean;
  openModal: () => void;
  closeModal: () => void;
}

export const useContactModal = create<ContactModalState>((set) => ({
  open: false,
  openModal: () => set({ open: true }),
  closeModal: () => set({ open: false }),
}));
