"use client";

import React, { useState } from "react";
import { ShieldCheck, Loader2, FileText, ChevronRight } from "lucide-react";
import { RoleList } from "./_components/role-list";
import { PermissionGrid } from "./_components/permission-grid";
import { CreateRoleModal } from "./_components/create-role-modal";
import { DeleteRoleModal } from "./_components/delete-role-modal";
import { useRoles } from "./_hooks/use-roles";

export default function AccessGovernancePage() {
  const [isCreateDialogOpen, setIsCreateDialogOpen] = useState(false);

  const {
    filteredRoles,
    isPending,
    selectedRole,
    setSelectedRole,
    isEditing,
    setIsEditing,
    searchQuery,
    setSearchQuery,
    roleToDelete,
    setRoleToDelete,
    fetchRoles,
    handleUpdatePermissions,
    confirmDeleteRole,
    handleTogglePermission,
  } = useRoles();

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
      `}</style>

      {/* Notion Top Nav Bar */}
      <nav className="flex items-center justify-between px-4 py-3 text-sm border-b border-[#E9E9E7] dark:border-[#2F2F2F] bg-[#F7F6F3]/50 dark:bg-[#191919]/50 backdrop-blur-sm sticky top-0 z-10 transition-colors duration-200">
        <div className="flex items-center gap-1">
          <span className="hover:bg-[#EBEAEA] dark:hover:bg-[#2C2C2C] px-2 py-1 rounded cursor-pointer transition-colors text-[#787774] dark:text-[#9B9B9B]">Workspace</span>
          <span className="text-[#D3D2D1] dark:text-[#3F3F3F] mx-1">/</span>
          <div className="flex items-center gap-2 px-2 py-1 rounded cursor-default font-medium text-[#37352f] dark:text-[#EBEBEB]">
            <FileText className="w-4 h-4 text-[#787774] dark:text-[#9B9B9B]" /> Access Governance
          </div>
        </div>
        <div className="flex items-center gap-3">
        </div>
      </nav>

      <main className="max-w-[1200px] mx-auto px-6 py-12">
        {/* Header Section */}
        <header className="mb-12 animate-in fade-in slide-in-from-bottom-2 duration-700 ease-out">
          {/* Removed grayscale filter to show original emoji colors */}
          <div className="text-7xl animate-wave origin-[70%_70%] inline-block cursor-default select-none transition-all duration-500 mb-6">
            🛡️
          </div>
          <h1 className="text-4xl font-bold tracking-tight text-[#37352f] dark:text-[#EBEBEB] mb-2">
            Access Governance
          </h1>
          <p className="text-[#787774] dark:text-[#9B9B9B] text-lg font-normal leading-relaxed max-w-xl">
            Define granular roles and permissions to architect your organization’s security posture.
          </p>
        </header>

        {isPending ? (
          <div className="flex h-[40vh] items-center justify-center">
            <div className="flex flex-col items-center gap-4 animate-pulse">
              <Loader2 className="w-6 h-6 animate-spin text-[#9b9a97] dark:text-[#5F5E5B]" />
              <p className="text-sm font-medium text-[#9b9a97] dark:text-[#5F5E5B]">
                Loading roles...
              </p>
            </div>
          </div>
        ) : (
          <div className="grid grid-cols-1 xl:grid-cols-[300px_1fr] gap-16 border-t border-[#E9E9E7] dark:border-[#2F2F2F] pt-12">
            {/* Roles Sidebar */}
            <aside className="space-y-6">
              <div className="flex items-center gap-2 text-xs font-bold uppercase tracking-widest text-[#9b9a97] dark:text-[#5F5E5B] px-2">
                <ChevronRight className="w-3.5 h-3.5" /> System Roles
              </div>
              <RoleList
                roles={filteredRoles}
                selectedRole={selectedRole}
                onSelectRole={(r) => {
                  setSelectedRole(r);
                  setIsEditing(false);
                }}
                onDeleteRole={(id, name) => setRoleToDelete({ id, name })}
                onAddRole={() => setIsCreateDialogOpen(true)}
                searchQuery={searchQuery}
                onSearchChange={setSearchQuery}
                isPending={isPending}
              />
            </aside>

            {/* Permission Editor Area */}
            <section className="bg-white dark:bg-[#202020] border border-[#E9E9E7] dark:border-[#2F2F2F] rounded-lg shadow-sm overflow-hidden min-h-[600px]">
              <div className="px-6 py-4 border-b border-[#E9E9E7] dark:border-[#2F2F2F] bg-[#FBFBFA] dark:bg-[#252525] flex items-center justify-between">
                 <div className="flex items-center gap-2 text-xs font-bold uppercase tracking-[0.1em] text-[#9b9a97] dark:text-[#5F5E5B]">
                    <ShieldCheck className="w-4 h-4" /> Permission Matrix
                 </div>
              </div>
              <div className="p-1">
                <PermissionGrid
                  selectedRole={selectedRole}
                  isEditing={isEditing}
                  onEditToggle={setIsEditing}
                  onUpdatePermissions={handleUpdatePermissions}
                  onTogglePermission={handleTogglePermission}
                  fetchRoles={fetchRoles}
                />
              </div>
            </section>
          </div>
        )}

        {/* Modals */}
        <CreateRoleModal
          open={isCreateDialogOpen}
          onOpenChange={setIsCreateDialogOpen}
          onSuccess={fetchRoles}
        />

        <DeleteRoleModal
          role={roleToDelete}
          onConfirm={confirmDeleteRole}
          onOpenChange={(open) => !open && setRoleToDelete(null)}
        />

        {/* Footer */}
        <footer className="mt-32 pt-8 border-t border-[#E9E9E7] dark:border-[#2F2F2F] flex justify-between items-center text-[#9b9a97] dark:text-[#5F5E5B]">
          <p className="text-xs italic font-normal">
            All changes are saved automatically • Roles apply instantly.
          </p>
          <div className="flex gap-6 text-xs font-medium">
            <span className="cursor-pointer hover:text-[#37352f] dark:hover:text-[#EBEBEB] transition-colors">Documentation</span>
            <span className="cursor-pointer hover:text-[#37352f] dark:hover:text-[#EBEBEB] transition-colors">Security Audit</span>
          </div>
        </footer>
      </main>
    </div>
  );
}