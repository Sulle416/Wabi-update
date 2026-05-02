"use client";

import { useEffect } from "react";
import { useSalaryStore } from "../salary/_store/salaryStore";
import { 
  Clock, 
  CreditCard, 
  AlertCircle, 
  CheckCircle2,
  ArrowRight,
  FileText,
  ChevronRight
} from "lucide-react";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import Link from "next/link";

export default function AdminDashboard() {
  const { records, allTeachers, fetchRecords, fetchTeachers } = useSalaryStore();

  const month = (new Date().getMonth() + 1).toString().padStart(2, '0');
  const year = new Date().getFullYear().toString();

  useEffect(() => {
    fetchRecords(month, year);
    fetchTeachers(month, year);
  }, [month, year, fetchRecords, fetchTeachers]);

  const totalDistributed = records.reduce((acc, r) => acc + r.amount, 0);
  const paidTeachersCount = records.length;
  const totalActiveHours = Math.round(
    allTeachers.reduce((acc, t) => acc + t.totalMinutes, 0) / 60
  );
  const pendingTeachers = allTeachers.filter(
    t => t.totalMinutes > 0 && !records.some(r => r.userId === t.id)
  );

  return (
    <main className="min-h-screen bg-[#F7F6F3] dark:bg-[#191919] text-[#37352f] dark:text-[#EBEBEB] selection:bg-[#2383e2]/20 font-sans transition-colors duration-200">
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
      
      {/* Notion Top Nav Bar */}
      <nav className="flex items-center justify-between px-4 py-2 text-sm text-[#787774] dark:text-[#9B9B9B] bg-[#F7F6F3]/50 dark:bg-[#191919]/50 backdrop-blur-sm border-b border-[#E9E9E7] dark:border-[#2F2F2F] sticky top-0 z-10 transition-colors duration-200">
        <div className="flex items-center gap-2">
          <span className="hover:bg-[#EBEAEA] dark:hover:bg-[#2C2C2C] px-2 py-1 rounded cursor-pointer transition-colors">Workspace</span>
          <span className="text-[#D3D2D1] dark:text-[#3F3F3F]">/</span>
          <span className="flex items-center gap-1.5 font-medium text-[#37352f] dark:text-[#EBEBEB] px-2 py-1">
            <FileText className="w-4 h-4 text-[#787774] dark:text-[#9B9B9B]" /> Admin Dashboard
          </span>
        </div>
      </nav>

      <div className="max-w-[1000px] mx-auto px-12 py-16">
        {/* Header Section */}
        <header className="mb-14 group">
          <div className="mb-6 inline-block">
            {/* Removed 'grayscale' and 'hover:grayscale-0' to keep the natural yellow color */}
            <div className="text-6xl animate-wave origin-[70%_70%] inline-block cursor-default select-none transition-all duration-500">
              👋
            </div>
          </div>
          <h1 className="text-4xl font-bold tracking-tight text-[#37352f] dark:text-[#EBEBEB] mb-3">
            Good morning, Staff
          </h1>
          <p className="text-[#787774] dark:text-[#9B9B9B] text-xl font-normal leading-relaxed">
            Here’s what’s happening with payroll this month • <span className="underline decoration-[#D3D2D1] dark:decoration-[#3F3F3F] underline-offset-4">{new Date().toLocaleDateString('en-US', { month: 'long', year: 'numeric' })}</span>
          </p>
        </header>

        {/* Stats Section */}
        <section className="grid grid-cols-1 md:grid-cols-3 gap-12 mb-16 border-y border-[#E9E9E7] dark:border-[#2F2F2F] py-12">
          <div className="space-y-3">
            <div className="flex items-center gap-2 text-xs font-bold uppercase tracking-widest text-[#9b9a97] dark:text-[#5F5E5B]">
              <CreditCard className="w-3.5 h-3.5" /> Total Payout
            </div>
            <div className="text-3xl font-semibold tabular-nums text-[#37352f] dark:text-[#EBEBEB]">
              {totalDistributed.toLocaleString()} <span className="text-sm font-normal text-[#9b9a97] dark:text-[#5F5E5B]">ETB</span>
            </div>
            <Link href="/staff/salary" className="inline-flex items-center gap-1 text-[#2383e2] hover:bg-[#2383e2]/10 px-1 py-0.5 rounded transition-colors text-sm font-medium">
              View all {paidTeachersCount} vouchers <ArrowRight className="w-3 h-3" />
            </Link>
          </div>

          <div className="space-y-3 border-l border-[#E9E9E7] dark:border-[#2F2F2F] pl-10">
            <div className="flex items-center gap-2 text-xs font-bold uppercase tracking-widest text-[#9b9a97] dark:text-[#5F5E5B]">
              <Clock className="w-3.5 h-3.5" /> Teaching Volume
            </div>
            <div className="text-3xl font-semibold tabular-nums text-[#37352f] dark:text-[#EBEBEB]">
              {totalActiveHours} <span className="text-sm font-normal text-[#9b9a97] dark:text-[#5F5E5B]">hrs</span>
            </div>
            <p className="text-sm text-[#787774] dark:text-[#9B9B9B]">Instructional time recorded</p>
          </div>

          <div className="space-y-3 border-l border-[#E9E9E7] dark:border-[#2F2F2F] pl-10">
            <div className="flex items-center gap-2 text-xs font-bold uppercase tracking-widest text-[#9b9a97] dark:text-[#5F5E5B]">
              <AlertCircle className="w-3.5 h-3.5 text-[#eb5757]" /> Pending Action
            </div>
            <div className="text-3xl font-semibold tabular-nums text-[#eb5757]">
              {pendingTeachers.length}
            </div>
            <Link href="/staff/salary/record" className="inline-flex items-center gap-1 text-[#eb5757] hover:bg-[#eb5757]/10 px-1 py-0.5 rounded transition-colors text-sm font-medium">
              Process pending <ArrowRight className="w-3 h-3" />
            </Link>
          </div>
        </section>

        {/* Database List Style Section */}
        <section className="bg-white dark:bg-[#202020] border border-[#E9E9E7] dark:border-[#2F2F2F] rounded-lg shadow-[0_1px_2px_rgba(0,0,0,0.02)] overflow-hidden">
          <div className="px-6 py-4 border-b border-[#E9E9E7] dark:border-[#2F2F2F] flex items-center justify-between bg-[#FBFBFA] dark:bg-[#252525]">
            <div className="flex items-center gap-2 text-xs font-bold uppercase tracking-[0.1em] text-[#9b9a97] dark:text-[#5F5E5B]">
              <ChevronRight className="w-4 h-4" /> Pending Action Items
            </div>
            <Link href="/staff/salary/record">
              <Button variant="ghost" className="text-[#2383e2] hover:bg-[#2383e2]/10 h-7 text-xs font-bold">
                Process All
              </Button>
            </Link>
          </div>

          <div className="bg-white dark:bg-[#202020]">
            {pendingTeachers.length > 0 ? (
              <div className="divide-y divide-[#F1F1F0] dark:divide-[#2F2F2F]">
                {pendingTeachers.slice(0, 8).map((teacher) => (
                  <Link
                    key={teacher.id}
                    href="/staff/salary"
                    className="px-6 py-3.5 flex items-center justify-between hover:bg-[#F7F6F3] dark:hover:bg-[#2C2C2C] transition-colors group cursor-pointer"
                  >
                    <div className="flex items-center gap-4">
                      <div className="w-8 h-8 rounded-md bg-[#f1f1ef] dark:bg-[#2F2F2F] border border-[#E9E9E7] dark:border-[#3F3F3F] flex items-center justify-center text-xs font-bold text-[#37352f] dark:text-[#EBEBEB]">
                        {teacher.name.substring(0, 2).toUpperCase()}
                      </div>
                      <div>
                        <p className="text-sm font-semibold text-[#37352f] dark:text-[#EBEBEB]">{teacher.name}</p>
                        <p className="text-[11px] text-[#9b9a97] dark:text-[#5F5E5B] tracking-tight">{teacher.totalMinutes} minutes tracked</p>
                      </div>
                    </div>
                    
                    <div className="flex items-center gap-3">
                      <Badge variant="secondary" className="bg-[#faebdd] dark:bg-[#3E2B1A] text-[#d9730d] dark:text-[#E7964B] border-none px-2 py-0.5 text-[10px] font-bold rounded-sm uppercase">
                        UNPAID
                      </Badge>
                      <ChevronRight className="w-4 h-4 text-[#D3D2D1] dark:text-[#3F3F3F] group-hover:text-[#9b9a97] dark:group-hover:text-[#9B9B9B]" />
                    </div>
                  </Link>
                ))}
              </div>
            ) : (
              <div className="py-24 flex flex-col items-center justify-center text-center">
                <div className="w-14 h-14 bg-[#F1F1F0] dark:bg-[#2F2F2F] rounded-full flex items-center justify-center mb-4">
                  <CheckCircle2 className="w-7 h-7 text-[#529e72] dark:text-[#43805D]" />
                </div>
                <p className="text-base font-semibold text-[#37352f] dark:text-[#EBEBEB]">All caught up!</p>
                <p className="text-sm text-[#787774] dark:text-[#9B9B9B] mt-1">No pending salary distributions this month.</p>
              </div>
            )}
          </div>
        </section>

        {/* Footer */}
        <footer className="mt-32 pt-8 border-t border-[#E9E9E7] dark:border-[#2F2F2F] flex justify-between items-center">
          <p className="text-xs text-[#9b9a97] dark:text-[#5F5E5B] italic font-normal">
            Last synced: {new Date().toLocaleTimeString()} • Automatic payroll calculation enabled.
          </p>
          <div className="flex gap-6 text-xs font-medium text-[#9b9a97] dark:text-[#5F5E5B]">
            <span className="cursor-pointer hover:text-[#37352f] dark:hover:text-[#EBEBEB] transition-colors">Documentation</span>
            <span className="cursor-pointer hover:text-[#37352f] dark:hover:text-[#EBEBEB] transition-colors">Support</span>
          </div>
        </footer>
      </div>
    </main>
  );
}
