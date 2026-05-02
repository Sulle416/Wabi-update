"use client";

import { useState } from "react";
import { SubjectsTable } from "./_components/SubjectsTable";
import { SubjectFormModal } from "./_components/SubjectFormModal";
import { Button } from "@/components/ui/button";
import { Plus, FileText, ChevronRight } from "lucide-react";

export default function SubjectPage() {
  const [formOpen, setFormOpen] = useState(false);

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

        .notion-scroll-wrapper {
          overflow: hidden;
        }
      `}</style>

      {/* Notion Top Nav Bar - already mobile friendly */}
      <nav className="flex items-center justify-between px-4 py-3 text-sm border-b border-[#E9E9E7] dark:border-[#2F2F2F] bg-[#F7F6F3]/50 dark:bg-[#191919]/50 backdrop-blur-sm sticky top-0 z-10 transition-colors duration-200">
        <div className="flex items-center gap-1 overflow-hidden">
          <span className="hover:bg-[#EBEAEA] dark:hover:bg-[#2C2C2C] px-2 py-1 rounded cursor-pointer transition-colors text-[#787774] dark:text-[#9B9B9B] whitespace-nowrap">
            Workspace
          </span>
          <span className="text-[#D3D2D1] dark:text-[#3F3F3F] mx-1">/</span>
          <div className="flex items-center gap-2 px-2 py-1 rounded cursor-default font-medium text-[#37352f] dark:text-[#EBEBEB] min-w-0">
            <FileText className="w-4 h-4 text-[#787774] dark:text-[#9B9B9B] flex-shrink-0" />
            <span className="truncate">Subjects Management</span>
          </div>
        </div>
      </nav>

      <main className="max-w-[1200px] mx-auto px-4 sm:px-6 py-8 sm:py-12">
        {/* Page Header - now properly responsive */}
        <header className="mb-8 sm:mb-12 animate-in fade-in slide-in-from-bottom-2 duration-700 ease-out">
          <div className="text-5xl sm:text-7xl animate-wave origin-[70%_70%] inline-block cursor-default select-none transition-all duration-500 mb-4 sm:mb-6">
            📚
          </div>
          <h1 className="text-3xl sm:text-4xl font-bold tracking-tight text-[#37352f] dark:text-[#EBEBEB] mb-2">
            Subjects Management
          </h1>
          <p className="text-[#787774] dark:text-[#9B9B9B] text-base sm:text-lg font-normal leading-relaxed max-w-xl">
            Manage your school’s curriculum and available course subjects.
          </p>
        </header>

        {/* Action Bar */}
        <div className="flex justify-end mb-6 sm:mb-8">
          <Button
            onClick={() => setFormOpen(true)}
            className="bg-[#2383e2] hover:bg-[#1a66b3] text-white rounded-md h-10 sm:h-9 px-5 sm:px-4 font-bold text-xs uppercase tracking-tight transition-all active:scale-95 shadow-sm flex items-center gap-2"
          >
            <Plus className="w-4 h-4" />
            <span className="hidden sm:inline">New Subject</span>
            <span className="sm:hidden">New</span>
          </Button>
        </div>

        {/* Database Container - Mobile Optimized */}
        <section className="bg-white dark:bg-[#202020] border border-[#E9E9E7] dark:border-[#2F2F2F] rounded-2xl sm:rounded-lg shadow-sm overflow-hidden">
          {/* List Header */}
          <div className="px-4 sm:px-6 py-4 border-b border-[#E9E9E7] dark:border-[#2F2F2F] bg-[#FBFBFA] dark:bg-[#252525] flex items-center justify-between">
            <div className="flex items-center gap-2 text-xs font-bold uppercase tracking-[0.1em] text-[#9b9a97] dark:text-[#5F5E5B]">
              <ChevronRight className="w-4 h-4" /> 
              Curriculum List
            </div>
          </div>

          {/* Responsive subject list */}
          <div className="notion-scroll-wrapper">
            <SubjectsTable />
          </div>
        </section>

        <SubjectFormModal
          open={formOpen}
          onOpenChange={setFormOpen}
          subject={null}
        />

        {/* Footer - already responsive */}
        <footer className="mt-20 sm:mt-32 pt-8 border-t border-[#E9E9E7] dark:border-[#2F2F2F] flex flex-col md:flex-row justify-between items-center gap-4 text-[#9b9a97] dark:text-[#5F5E5B]">
          <p className="text-xs italic font-normal text-center md:text-left max-w-md">
            Curriculum changes are saved automatically • All subjects are visible to teachers and students instantly.
          </p>
          <div className="flex gap-6 text-xs font-medium">
            <span className="cursor-pointer hover:text-[#37352f] dark:hover:text-[#EBEBEB] transition-colors">Documentation</span>
            <span className="cursor-pointer hover:text-[#37352f] dark:hover:text-[#EBEBEB] transition-colors">Calendar</span>
          </div>
        </footer>
      </main>
    </div>
  );
}
