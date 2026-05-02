import { create } from "zustand";

interface SalaryRecordStoreState {
  isEditing: boolean;
  existingId: string | null;
  selectedTeacher: any | null;
  setIsEditing: (isEditing: boolean) => void;
  setExistingId: (id: string | null) => void;
  resetState: () => void;
  
  // High-level Actions
  syncRecord: (id: string | null, records: any[], form: any) => void;
  syncData: (
    watchedUserId: string,
    watchedMonth: string,
    watchedYear: string,
    allTeachers: any[],
    records: any[],
    id: string | null,
    searchAmount: string | null,
    form: any,
    fetchTeachers: Function
  ) => void;
  
  handleSubmit: (
    values: any,
    updateRecord: Function,
    createRecord: Function,
    router: any
  ) => Promise<void>;

  handleDelete: (
    id: string,
    deleteRecord: Function,
    router: any
  ) => Promise<void>;
}

export const useRecordPageStore = create<SalaryRecordStoreState>((set, get) => ({
  isEditing: false,
  existingId: null,
  selectedTeacher: null,
  
  setIsEditing: (isEditing) => set({ isEditing }),
  setExistingId: (id) => set({ existingId: id }),
  resetState: () => set({ isEditing: false, existingId: null, selectedTeacher: null }),

  syncRecord: (id, records, form) => {
    if (!id) return;
    const record = records.find((r) => r.id === id);
    if (record) {
      set({ isEditing: true, existingId: record.id });
      form.reset({
        userId: record.userId,
        amount: Number(record.amount),
        month: record.month.toString(),
        year: record.year.toString(),
        currency: record.currency,
      });
    }
  },

  syncData: (
    watchedUserId,
    watchedMonth,
    watchedYear,
    allTeachers,
    records,
    id,
    searchAmount,
    form,
    fetchTeachers
  ) => {
    const teacher = allTeachers.find((t) => t.id === watchedUserId);
    set({ selectedTeacher: teacher || null });

    // Sync amount if not editing and no custom amount from search
    if (teacher && !id && !searchAmount) {
      form.setValue("amount", teacher.balance);
    }

    // Check existing
    if (!id && watchedUserId && watchedMonth && watchedYear) {
      const existing = records.find(
        (r) =>
          r.userId === watchedUserId &&
          r.month === parseInt(watchedMonth) &&
          r.year === parseInt(watchedYear)
      );
      if (existing) {
        set({ isEditing: true, existingId: existing.id });
      } else {
        set({ isEditing: false, existingId: null });
      }
    }

    // Refresh teachers
    fetchTeachers(watchedMonth, watchedYear);
  },

  handleSubmit: async (values, updateRecord, createRecord, router) => {
    const { isEditing, existingId } = get();
    const payload = {
      ...values,
      month: parseInt(values.month),
      year: parseInt(values.year),
    };
    const success = isEditing && existingId
        ? await updateRecord(existingId, payload)
        : await createRecord(payload);
    if (success) router.push("/staff/salary");
  },

  handleDelete: async (id, deleteRecord, router) => {
    if (confirm("Permanently remove this salary record? This action is IRREVERSIBLE.")) {
        const success = await deleteRecord(id);
        if (success) router.push("/staff/salary");
    }
  }
}));
