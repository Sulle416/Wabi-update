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
  addSubject: (subject: { name: string; description: string }) => Promise<void>;
  updateSubject: (
    id: string,
    subject: { name: string; description: string },
  ) => Promise<void>;
  deleteSubject: (id: string) => Promise<void>;
}

export const useSubjectStore = create<SubjectStore>((set, get) => ({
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
  addSubject: async (subject) => {
    try {
      const response = await fetch("/api/subject", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(subject),
      });
      const data = await response.json();
      if (data.success) {
        toast.success("Subject created successfully");
        await get().fetchSubjects();
      } else {
        toast.error(data.message || "Failed to create subject");
        throw new Error(data.message);
      }
    } catch (error) {
      console.error(error);
      throw error;
    }
  },
  updateSubject: async (id, subject) => {
    try {
      const response = await fetch(`/api/subject/${id}`, {
        method: "PUT",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(subject),
      });
      const data = await response.json();
      if (data.success) {
        toast.success("Subject updated successfully");
        await get().fetchSubjects();
      } else {
        toast.error(data.message || "Failed to update subject");
        throw new Error(data.message);
      }
    } catch (error) {
      console.error(error);
      throw error;
    }
  },
  deleteSubject: async (id) => {
    try {
      const response = await fetch(`/api/subject/${id}`, {
        method: "DELETE",
      });
      const data = await response.json();
      if (data.success) {
        toast.success("Subject deleted successfully");
        await get().fetchSubjects();
      } else {
        toast.error(data.message || "Failed to delete subject");
        throw new Error(data.message);
      }
    } catch (error) {
      console.error(error);
      throw error;
    }
  },
}));
