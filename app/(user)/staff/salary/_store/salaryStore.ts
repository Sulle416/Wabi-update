import { create } from "zustand";
import { toast } from "sonner";

export interface SalaryRecord {
  id: string;
  userId: string;
  amount: number;
  month: number;
  year: number;
  currency: string;
  createdAt: string;
  teacher: {
    id: string;
    name: string;
    email: string;
    image?: string | null;
  };
}

export interface TeacherAttendance {
  id: string;
  roomName: string;
  roomPrice: number;
  startAt: string;
  duration: number;
}

export interface Teacher {
  id: string;
  name: string;
  email: string;
  image?: string | null;
  totalMinutes: number;
  totalHours: number;
  calculatedSalary: number;
  paidSalary: number;
  balance: number;
  attendances: TeacherAttendance[];
}

interface SalaryState {
  records: SalaryRecord[];
  allTeachers: Teacher[];
  isLoading: boolean;
  
  fetchRecords: (month?: string, year?: string) => Promise<void>;
  fetchTeachers: (month?: string, year?: string) => Promise<void>;
  createRecord: (data: any) => Promise<boolean>;
  updateRecord: (id: string, data: any) => Promise<boolean>;
  deleteRecord: (id: string) => Promise<boolean>;
  updateAttendance: (id: string, data: { startAt: string }) => Promise<boolean>;
}

export const useSalaryStore = create<SalaryState>((set, get) => ({
  records: [],
  allTeachers: [],
  isLoading: false,

  fetchRecords: async (month, year) => {
    set({ isLoading: true });
    try {
      let url = "/api/salary";
      const params = new URLSearchParams();
      if (month) params.append("month", month);
      if (year) params.append("year", year);
      
      const res = await fetch(`${url}?${params.toString()}`);
      const json = await res.json();
      if (json.success) {
        set({ records: json.data });
      }
    } catch (error) {
      toast.error("Failed to fetch salary records");
    } finally {
      set({ isLoading: false });
    }
  },

  fetchTeachers: async (month, year) => {
    try {
      const params = new URLSearchParams();
      params.append("all", "true");
      if (month) params.append("month", month);
      if (year) params.append("year", year);

      const res = await fetch(`/api/salary/stats?${params.toString()}`);
      const json = await res.json();
      if (json.success) {
        set({ 
          allTeachers: json.data.map((t: any) => ({
            id: t.id,
            name: t.name,
            email: t.email,
            image: t.image,
            totalMinutes: t.totalMinutes || 0,
            totalHours: t.totalHours || 0,
            calculatedSalary: t.calculatedSalary || 0,
            paidSalary: t.paidSalary || 0,
            balance: t.balance || 0,
            attendances: t.attendances || []
          }))
        });
      }
    } catch (error) {
      console.error("Failed to fetch teachers:", error);
    }
  },

  createRecord: async (data) => {
    try {
      const res = await fetch("/api/salary", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(data),
      });
      const json = await res.json();
      if (json.success) {
        toast.success("Salary record created");
        return true;
      }
      toast.error(json.message || "Failed to create record");
      return false;
    } catch (error) {
      toast.error("Error creating record");
      return false;
    }
  },

  updateRecord: async (id, data) => {
    try {
      const res = await fetch(`/api/salary/${id}`, {
        method: "PATCH",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(data),
      });
      const json = await res.json();
      if (json.success) {
        toast.success("Salary record updated");
        return true;
      }
      toast.error(json.message || "Failed to update record");
      return false;
    } catch (error) {
      toast.error("Error updating record");
      return false;
    }
  },

  deleteRecord: async (id) => {
    try {
      const res = await fetch(`/api/salary/${id}`, { method: "DELETE" });
      const json = await res.json();
      if (json.success) {
        toast.success("Salary record deleted");
        return true;
      }
      toast.error(json.message || "Failed to delete record");
      return false;
    } catch (error) {
      toast.error("Error deleting record");
      return false;
    }
  },

  updateAttendance: async (id, data) => {
    try {
      const res = await fetch(`/api/attendance/${id}`, {
        method: "PATCH",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(data),
      });
      const json = await res.json();
      if (json.success) {
        toast.success("Attendance updated");
        return true;
      }
      toast.error(json.message || "Failed to update attendance");
      return false;
    } catch (error) {
      toast.error("Error updating attendance");
      return false;
    }
  },
}));
