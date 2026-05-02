"use client";

import { useEffect, useMemo } from "react";
import { useSalaryStore } from "./_store/salaryStore";
import { useSalaryDashboardStore } from "./store/salaryDashboardStore";
import {
  Card,
  CardHeader,
  CardTitle,
  CardDescription,
} from "@/components/ui/card";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { FileText, Landmark, History } from "lucide-react";

import { SalaryStats } from "./_components/SalaryStats";
import { PayrollTable } from "./_components/PayrollTable";
import { HistoryTable } from "./_components/HistoryTable";

export default function SalaryCRUDPage() {
  const {
    records,
    allTeachers,
    isLoading,
    fetchRecords,
    fetchTeachers,
    deleteRecord,
  } = useSalaryStore();

  const { month, year, setMonth, setYear, months, years } =
    useSalaryDashboardStore();

  useEffect(() => {
    fetchRecords(month, year);
    fetchTeachers(month, year);
  }, [month, year, fetchRecords, fetchTeachers]);

  const handleDelete = async (id: string) => {
    if (confirm("Permanently remove this payout record?")) {
      const success = await deleteRecord(id);
      if (success) fetchRecords(month, year);
    }
  };

  const stats = useMemo(() => {
    const totalCalculated = allTeachers.reduce((acc, t) => acc + t.calculatedSalary, 0);
    const totalPaid = allTeachers.reduce((acc, t) => acc + t.paidSalary, 0);

    return {
      totalCalculated,
      totalPaid,
      totalBalance: totalCalculated - totalPaid,
      staffCount: allTeachers.length,
    };
  }, [allTeachers]);

  return (
    <div className="min-h-screen bg-[#F7F6F3] dark:bg-[#191919] text-[#37352f] dark:text-[#EBEBEB] selection:bg-[#2383e2]/20 font-sans antialiased transition-colors duration-200">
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
        /* Fixed: Responsive tables should scroll, not stack as blocks */
        .notion-table-wrapper {
          overflow-x: auto;
          width: 100%;
        }
      `}</style>
      
      {/* Notion Top Navigation Bar */}
      <nav className="flex items-center justify-between px-4 py-3 text-sm border-b border-[#E9E9E7] dark:border-[#2F2F2F] bg-[#F7F6F3]/50 dark:bg-[#191919]/50 backdrop-blur-sm sticky top-0 z-10 transition-colors duration-200">
        <div className="flex items-center gap-1">
          <span className="hover:bg-[#EBEAEA] dark:hover:bg-[#2C2C2C] px-2 py-1 rounded cursor-pointer transition-colors text-[#787774] dark:text-[#9B9B9B]">Workspace</span>
          <span className="text-[#D3D2D1] dark:text-[#3F3F3F] mx-1">/</span>
          <div className="flex items-center gap-2 px-2 py-1 rounded cursor-default font-medium text-[#37352f] dark:text-[#EBEBEB]">
            <FileText className="w-4 h-4 text-[#787774] dark:text-[#9B9B9B]" /> Staff Payroll Hub
          </div>
        </div>
        <div className="flex items-center gap-3">
        </div>
      </nav>

      <main className="max-w-[1200px] mx-auto px-6 py-12">
        {/* Page Header */}
        <header className="mb-12 animate-in fade-in slide-in-from-bottom-2 duration-700 ease-out">
          {/* Changed: Removed grayscale and hover classes to keep 💰 in full color */}
          <div className="text-7xl animate-wave origin-[70%_70%] inline-block cursor-default select-none mb-6">
            💰
          </div>
          <h1 className="text-4xl font-bold tracking-tight text-[#37352f] dark:text-[#EBEBEB] mb-2">
            Staff Payroll Hub
          </h1>
          <p className="text-[#787774] dark:text-[#9B9B9B] text-lg font-normal leading-relaxed max-w-xl">
            Precision tracking for educator productivity and verified payouts.
          </p>
        </header>

        {/* Date Selector Bar */}
        <div className="flex justify-start mb-10">
          <div className="flex items-center gap-1 bg-white dark:bg-[#252525] border border-[#E9E9E7] dark:border-[#2F2F2F] rounded-md shadow-sm p-1">
            <Select value={month} onValueChange={setMonth}>
              <SelectTrigger className="w-40 border-0 bg-transparent focus:ring-0 text-sm font-medium hover:bg-[#F7F6F3] dark:hover:bg-[#2F2F2F] text-[#37352f] dark:text-[#EBEBEB]">
                <SelectValue />
              </SelectTrigger>
              <SelectContent className="bg-white dark:bg-[#252525] border-[#E9E9E7] dark:border-[#2F2F2F] text-[#37352f] dark:text-[#EBEBEB]">
                {months.map((m, i) => (
                  <SelectItem key={i} value={(i + 1).toString()}>
                    {m}
                  </SelectItem>
                ))}
              </SelectContent>
            </Select>

            <div className="w-[1px] h-4 bg-[#E9E9E7] dark:bg-[#2F2F2F]" />

            <Select value={year} onValueChange={setYear}>
              <SelectTrigger className="w-28 border-0 bg-transparent focus:ring-0 text-sm font-medium hover:bg-[#F7F6F3] dark:hover:bg-[#2F2F2F] text-[#37352f] dark:text-[#EBEBEB]">
                <SelectValue />
              </SelectTrigger>
              <SelectContent className="bg-white dark:bg-[#252525] border-[#E9E9E7] dark:border-[#2F2F2F] text-[#37352f] dark:text-[#EBEBEB]">
                {years.map((y) => (
                  <SelectItem key={y} value={y}>
                    {y}
                  </SelectItem>
                ))}
              </SelectContent>
            </Select>
          </div>
        </div>

        {/* Stats Section */}
        <section className="mb-12 animate-in fade-in duration-700 delay-300">
          <SalaryStats {...stats} />
        </section>

        {/* Tabbed Interface */}
        <Tabs defaultValue="payroll" className="w-full">
          <TabsList className="bg-transparent border-b border-[#E9E9E7] dark:border-[#2F2F2F] w-full justify-start rounded-none h-auto p-0 mb-8 gap-6">
            <TabsTrigger 
              value="payroll" 
              className="rounded-none border-b-2 border-transparent data-[state=active]:border-[#37352f] dark:data-[state=active]:border-[#EBEBEB] data-[state=active]:bg-transparent px-0 py-2 text-sm font-medium text-[#787774] dark:text-[#9B9B9B] data-[state=active]:text-[#37352f] dark:data-[state=active]:text-[#EBEBEB] transition-all"
            >
              Live Payroll
            </TabsTrigger>
            <TabsTrigger 
              value="history" 
              className="rounded-none border-b-2 border-transparent data-[state=active]:border-[#37352f] dark:data-[state=active]:border-[#EBEBEB] data-[state=active]:bg-transparent px-0 py-2 text-sm font-medium text-[#787774] dark:text-[#9B9B9B] data-[state=active]:text-[#37352f] dark:data-[state=active]:text-[#EBEBEB] transition-all"
            >
              History Logs
            </TabsTrigger>
          </TabsList>

          <TabsContent value="payroll" className="mt-0 outline-none animate-in fade-in duration-500">
            <div className="bg-white dark:bg-[#202020] border border-[#E9E9E7] dark:border-[#2F2F2F] rounded-lg shadow-sm overflow-hidden">
              <div className="px-6 py-4 border-b border-[#E9E9E7] dark:border-[#2F2F2F] bg-[#FBFBFA] dark:bg-[#252525] flex items-center justify-between">
                <div className="flex items-center gap-2 text-xs font-bold uppercase tracking-[0.1em] text-[#9b9a97] dark:text-[#5F5E5B]">
                  <Landmark className="w-4 h-4" /> Current Period: {months[parseInt(month) - 1]} {year}
                </div>
              </div>
              {/* Added scroll wrapper to ensure text doesn't overlap on small screens */}
              <div className="p-1 notion-table-wrapper">
                <PayrollTable
                  allTeachers={allTeachers}
                  isLoading={isLoading}
                  month={month}
                  year={year}
                  months={months}
                />
              </div>
            </div>
          </TabsContent>

          <TabsContent value="history" className="mt-0 outline-none animate-in fade-in duration-500">
            <div className="bg-white dark:bg-[#202020] border border-[#E9E9E7] dark:border-[#2F2F2F] rounded-lg shadow-sm overflow-hidden">
              <div className="px-6 py-4 border-b border-[#E9E9E7] dark:border-[#2F2F2F] bg-[#FBFBFA] dark:bg-[#252525] flex items-center justify-between">
                <div className="flex items-center gap-2 text-xs font-bold uppercase tracking-[0.1em] text-[#9b9a97] dark:text-[#5F5E5B]">
                  <History className="w-4 h-4" /> Payout Archive
                </div>
              </div>
              <div className="p-1 notion-table-wrapper">
                <HistoryTable
                  records={records}
                  isLoading={isLoading}
                  onDelete={handleDelete}
                  month={month}
                  year={year}
                  months={months}
                />
              </div>
            </div>
          </TabsContent>
        </Tabs>

        {/* Footer */}
        <footer className="mt-32 pt-8 border-t border-[#E9E9E7] dark:border-[#2F2F2F] flex flex-col sm:flex-row justify-between items-center gap-4 text-[#9b9a97] dark:text-[#5F5E5B]">
          <p className="text-xs italic font-normal text-center sm:text-left">
            Automated Payout Ledger • Changes are synced across the financial department.
          </p>
          <div className="flex gap-6 text-xs font-medium">
            <span className="cursor-pointer hover:text-[#37352f] dark:hover:text-[#EBEBEB] transition-colors">Tax Compliance</span>
            <span className="cursor-pointer hover:text-[#37352f] dark:hover:text-[#EBEBEB] transition-colors">Export CSV</span>
          </div>
        </footer>
      </main>
    </div>
  );
}