import { create } from "zustand";
import { toast } from "sonner";

export interface Subject {
  id: string;
  name: string;
  description: string | null;
  createdAt: string;
  updatedAt: string;
}

interface SubjectStore {
  subjects: Subject[];
  isLoading: boolean;
  fetchSubjects: () => Promise<void>;
}

export const useSubjectStore = create<SubjectStore>((set) => ({
  subjects: [],
  isLoading: false,
  fetchSubjects: async () => {
    set({ isLoading: true });
    try {
      const response = await fetch("/api/subject/all");
      const data = await response.json();
      if (data.success) {
        set({ subjects: data.data });
      } else {
        toast.error(data.message || "Failed to fetch subjects");
      }
    } catch (error) {
      console.error(error);
      toast.error("Failed to fetch subjects");
    } finally {
      set({ isLoading: false });
    }
  },
}));
