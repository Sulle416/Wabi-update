"use client";

import { useEffect, Suspense, useState, useCallback } from "react";
import { useRouter, useSearchParams } from "next/navigation";
import { useSalaryStore } from "../_store/salaryStore";
import { useRecordPageStore } from "./store/recordStore";
import { Button } from "@/components/ui/button";
import { z } from "zod";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { toast } from "sonner";
import {
  Form,
  FormControl,
  FormField,
  FormItem,
  FormMessage,
} from "@/components/ui/form";
import {
  ArrowLeft,
  CheckCircle2,
  Loader2,
  Trash2,
  FileText,
  User,
  Calendar,
  DollarSign,
  MoreHorizontal,
  Info,
  Sun,
  Moon,
  History,
  AlertCircle,
} from "lucide-react";

// Local Sub-components
import { TeacherProfile } from "./_components/TeacherProfile";
import { AttendanceRegistry } from "./_components/AttendanceRegistry";

/**
 * WAVE2 THEME CONSTANTS
 */
const COLORS = {
  text: "#37352f",
  muted: "#787774",
  border: "#E9E9E7",
  bg: "#ffffff",
  hover: "#F1F1F0",
  accent: "#2383e2",
  error: "#EB5757",
  success: "#529e72",
};

const salarySchema = z.object({
  userId: z.string().min(1, "Please select a teacher"),
  amount: z.coerce.number().min(0, "Amount must be a positive number"),
  month: z.string().min(1, "Month is required"),
  year: z.string().min(1, "Year is required"),
  currency: z.string().min(1, "Currency is required"),
});

type SalaryFormValues = z.infer<typeof salarySchema>;

const MONTHS = [
  "January", "February", "March", "April", "May", "June",
  "July", "August", "September", "October", "November", "December",
];

function SalaryRecordContent() {
  const router = useRouter();
  const searchParams = useSearchParams();
  const id = searchParams.get("id");
  const [isDarkMode, setIsDarkMode] = useState(false);
  const [fetchError, setFetchError] = useState<string | null>(null);

  useEffect(() => {
    if (isDarkMode) {
      document.documentElement.classList.add("dark");
    } else {
      document.documentElement.classList.remove("dark");
    }
  }, [isDarkMode]);

  const { 
    allTeachers, 
    records, 
    fetchTeachers, 
    fetchRecords, 
    updateRecord, 
    createRecord, 
    deleteRecord, 
    isLoading 
  } = useSalaryStore();

  const { 
    isEditing, 
    existingId, 
    selectedTeacher, 
    syncRecord, 
    syncData, 
    handleSubmit, 
    handleDelete, 
    resetState 
  } = useRecordPageStore();

  const form = useForm<SalaryFormValues>({
    resolver: zodResolver(salarySchema) as never,
    defaultValues: {
      userId: searchParams.get("userId") || "",
      amount: Number(searchParams.get("amount")) || 0,
      month: searchParams.get("month") || (new Date().getMonth() + 1).toString(),
      year: searchParams.get("year") || new Date().getFullYear().toString(),
      currency: "ETB",
    },
  });

  const watched = form.watch();

  useEffect(() => { 
    const loadInitialData = async () => {
        try {
            if (records.length === 0) await fetchRecords();
        } catch (err) {
            setFetchError("Could not connect to the server. Please check your internet.");
        }
    };
    loadInitialData();
    return () => resetState(); 
  }, [records.length, fetchRecords, resetState]);

  useEffect(() => {
    const performSync = async () => {
        try {
            setFetchError(null);
            await syncData(
                watched.userId, 
                watched.month, 
                watched.year, 
                allTeachers, 
                records, 
                id, 
                searchParams.get("amount"), 
                form, 
                fetchTeachers
            );
        } catch (error) {
            console.error("Sync Data Error:", error);
            setFetchError("Failed to fetch statistics. Check API route /api/salary/stats");
        }
    };
    performSync();
  }, [watched.userId, watched.month, watched.year, allTeachers, records, id, searchParams, form, syncData, fetchTeachers]);

  useEffect(() => {
    if (id) syncRecord(id, records, form);
  }, [id, records, form, syncRecord]);

  return (
    <div className="min-h-screen bg-[#F7F6F3] dark:bg-[#191919] text-[#37352f] selection:bg-[#2383e2]/20 font-sans antialiased animate-in fade-in duration-500 transition-colors duration-200">
      <style jsx global>{`
        @keyframes wave {
          0% { transform: rotate(0deg); }
          10% { transform: rotate(14deg); }
          20% { transform: rotate(-8deg); }
          30% { transform: rotate(14deg); }
          40% { transform: rotate(-4deg); }
          50% { transform: rotate(10deg); }
          60% { transform: rotate(0deg); }
          100% { transform: rotate(0deg); }
        }
        .animate-wave {
          animation: wave 2.5s infinite;
        }
      `}</style>
      
      {fetchError && (
          <div className="fixed bottom-4 right-4 z-50 bg-[#EB5757] text-white px-4 py-3 rounded-lg shadow-lg flex items-center gap-3 animate-in slide-in-from-right duration-300">
              <AlertCircle className="w-5 h-5" />
              <div className="text-sm">
                  <p className="font-bold">Connection Error</p>
                  <p className="opacity-90">{fetchError}</p>
              </div>
              <button onClick={() => window.location.reload()} className="ml-4 underline text-xs font-bold">Retry</button>
          </div>
      )}

      <nav className="flex items-center justify-between px-4 py-3 text-sm border-b border-[#E9E9E7] dark:border-[#2f2f2f] bg-[#F7F6F3]/50 dark:bg-[#191919]/50 backdrop-blur-sm sticky top-0 z-10 transition-colors duration-200">
        <div className="flex items-center gap-1">
          <Button 
            variant="ghost" 
            size="sm" 
            onClick={() => router.back()} 
            className="h-7 px-2 hover:bg-[#F1F1F0] dark:hover:bg-[#2f2f2f] rounded transition-all text-[#787774] dark:text-[#9B9B9B] font-medium"
          >
            <ArrowLeft className="w-3.5 h-3.5 mr-1.5" /> Back
          </Button>
          <span className="text-[#D3D2D1] dark:text-[#3f3f3f] mx-1">/</span>
          <div className="flex items-center gap-2 px-2 py-1 rounded cursor-default font-medium text-[#37352f] dark:text-[#E0E0E0]">
            <FileText className="w-4 h-4 text-[#787774] dark:text-[#9B9B9B]" />
            {isEditing ? "Edit Salary" : "New Salary Voucher"}
          </div>
        </div>
        <div className="flex items-center gap-3">
          {isEditing && (
            <Button 
              variant="ghost" 
              size="sm" 
              onClick={() => handleDelete(id || existingId || "", deleteRecord, router)} 
              className="h-7 text-[#EB5757] hover:bg-[#FEECEC] dark:hover:bg-[#3d2424] font-normal px-2"
            >
              <Trash2 className="w-4 h-4 mr-1.5" /> Delete
            </Button>
          )}
        </div>
      </nav>

      <div className="max-w-[1200px] mx-auto px-6 py-12">
        <header className="mb-10 group animate-in slide-in-from-bottom-2 duration-700 ease-out">
          {/* Changed: Removed grayscale and hover grayscale classes */}
          <div className="animate-wave text-7xl inline-block cursor-default origin-[70%_70%] mb-6 select-none transition-all duration-500 w-fit">
            💸
          </div>
          <h1 className="text-4xl font-bold tracking-tight mb-2 text-[#37352f] dark:text-[#E0E0E0]">
            {isEditing ? "Update Transaction" : "New Voucher"}
          </h1>
          <div className="flex items-center gap-4 text-[11px] font-bold uppercase tracking-[0.2em] text-[#787774] dark:text-[#9B9B9B] mt-8">
            Record Properties <span className="h-[1px] flex-grow bg-[#E9E9E7] dark:bg-[#2f2f2f]" />
          </div>
        </header>

        <section className="mb-12 max-w-[700px]">
          <Form {...form}>
            <form onSubmit={form.handleSubmit((v) => handleSubmit(v, updateRecord, createRecord, router))} className="space-y-1">
              <div className="grid grid-cols-[140px_1fr] items-center group py-2 px-2 hover:bg-[#F1F1F0] dark:hover:bg-[#2f2f2f] rounded-sm transition-colors duration-200">
                <label className="flex items-center gap-2 text-sm text-[#787774] dark:text-[#9B9B9B]">
                  <User className="w-4 h-4" /> Teacher
                </label>
                <FormField
                  control={form.control}
                  name="userId"
                  render={({ field }) => (
                    <FormItem className="space-y-0">
                      <select 
                        {...field}
                        disabled={isEditing || isLoading}
                        className="w-full bg-transparent border-none text-sm focus:ring-0 cursor-pointer font-medium p-0 text-[#37352f] dark:text-[#E0E0E0] disabled:opacity-50"
                      >
                        <option value="">Select a teacher...</option>
                        {allTeachers.map(t => <option key={t.id} value={t.id}>{t.name}</option>)}
                      </select>
                      <FormMessage className="text-[10px] text-[#EB5757]" />
                    </FormItem>
                  )}
                />
              </div>

              <div className="grid grid-cols-[140px_1fr] items-center group py-2 px-2 hover:bg-[#F1F1F0] dark:hover:bg-[#2f2f2f] rounded-sm transition-colors duration-200">
                <label className="flex items-center gap-2 text-sm text-[#787774] dark:text-[#9B9B9B]">
                  <Calendar className="w-4 h-4" /> Billing Month
                </label>
                <FormField
                  control={form.control}
                  name="month"
                  render={({ field }) => (
                    <FormItem className="space-y-0">
                      <select {...field} className="w-full bg-transparent border-none text-sm focus:ring-0 cursor-pointer p-0 text-[#37352f] dark:text-[#E0E0E0]">
                        {MONTHS.map((m, i) => <option key={i} value={(i + 1).toString()}>{m}</option>)}
                      </select>
                    </FormItem>
                  )}
                />
              </div>

              <div className="grid grid-cols-[140px_1fr] items-center group py-2 px-2 hover:bg-[#F1F1F0] dark:hover:bg-[#2f2f2f] rounded-sm transition-colors border-b border-[#E9E9E7] dark:border-[#2f2f2f]">
                <label className="flex items-center gap-2 text-sm text-[#787774] dark:text-[#9B9B9B]">
                  <DollarSign className="w-4 h-4" /> Amount
                </label>
                <FormField
                  control={form.control}
                  name="amount"
                  render={({ field }) => (
                    <FormItem className="space-y-0">
                      <FormControl>
                        <input 
                          {...field} 
                          type="number" 
                          readOnly 
                          className="bg-transparent border-none focus:ring-0 p-0 w-full cursor-default tabular-nums font-bold text-[#2383e2]"
                        />
                      </FormControl>
                    </FormItem>
                  )}
                />
              </div>

              <div className="pt-10 flex items-center justify-between">
                <Button
                  type="submit"
                  disabled={isLoading || !watched.userId || form.getValues("amount") <= 0 || !!fetchError}
                  className="h-8 bg-[#2383e2] hover:bg-[#0078df] text-white text-[13px] font-medium rounded px-3 shadow-none transition-all active:scale-[0.98] flex items-center gap-2"
                >
                  {isLoading ? (
                    <Loader2 className="w-3.5 h-3.5 animate-spin" />
                  ) : (
                    <CheckCircle2 className="w-3.5 h-3.5" />
                  )}
                  {isEditing ? "Sync Changes" : "Save to Database"}
                </Button>
                <span className="text-[11px] text-[#787774] dark:text-[#9B9B9B] flex items-center gap-1.5 italic">
                   <Info className="w-3 h-3" /> Auto-sync enabled
                </span>
              </div>
            </form>
          </Form>
        </section>

        <div className="grid grid-cols-1 md:grid-cols-[1fr_788px] gap-16 border-t border-[#E9E9E7] dark:border-[#2f2f2f] pt-12 animate-in fade-in duration-1000 delay-300">
          <aside className="space-y-10 order-1">
            <div className="bg-[#FBFBFA] dark:bg-[#202020] rounded-lg p-6 border border-[#E9E9E7] dark:border-[#2f2f2f]">
               <h4 className="text-[10px] font-bold uppercase tracking-widest text-[#787774] dark:text-[#9B9B9B] mb-5">Teacher Profile</h4>
               <TeacherProfile teacher={selectedTeacher} />
            </div>
          </aside>

          <div className="space-y-12 order-2">
            <div className="prose prose-sm max-w-none">
              <h3 className="text-[11px] font-bold uppercase tracking-[0.2em] text-[#787774] dark:text-[#9B9B9B] mb-6 flex items-center gap-2">
                <FileText className="w-4 h-4" /> Technical Activity Log
              </h3>
              
              <div className="bg-[#FBFBFA] dark:bg-[#202020] border border-[#E9E9E7] dark:border-[#2f2f2f] rounded-xl p-6">
                <AttendanceRegistry teacher={selectedTeacher} />
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

export default function Page() {
  return (
    <Suspense 
      fallback={
        <div className="min-h-screen flex items-center justify-center bg-[#F7F6F3] dark:bg-[#191919]">
          <div className="text-sm text-[#787774] dark:text-[#9B9B9B] animate-pulse flex items-center gap-3 font-medium">
            <Loader2 className="w-4 h-4 animate-spin text-[#2383e2]" /> Loading Workspace...
          </div>
        </div>
      }
    >
      <SalaryRecordContent />
    </Suspense>
  );
}