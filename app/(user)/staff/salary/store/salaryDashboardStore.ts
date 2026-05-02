import { create } from "zustand";

interface SalaryDashboardState {
  month: string;
  year: string;
  setMonth: (month: string) => void;
  setYear: (year: string) => void;
  
  // Computed helpers (derived in component but can be central)
  months: string[];
  years: string[];
}

export const useSalaryDashboardStore = create<SalaryDashboardState>((set) => ({
  month: (new Date().getMonth() + 1).toString(),
  year: new Date().getFullYear().toString(),
  setMonth: (month) => set({ month }),
  setYear: (year) => set({ year }),
  
  months: [
    "January", "February", "March", "April", "May", "June",
    "July", "August", "September", "October", "November", "December"
  ],
  years: ["2024", "2025", "2026"]
}));
