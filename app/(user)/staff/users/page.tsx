"use client";

import { useEffect } from "react";
import { UserList } from "./_components/UserList";
import { AddUserModal } from "./_components/AddUserModal";
import { EditUserModal } from "./_components/EditUserModal";
import { DeleteUserModal } from "./_components/DeleteUserModal";
import { useUserStore } from "./_store/userStore";
import { Button } from "@/components/ui/button";
import { Users, UserPlus, Search, Filter, FileText, ChevronRight } from "lucide-react";
import {
  InputGroup,
  InputGroupAddon,
  InputGroupInput,
} from "@/components/ui/input-group";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
  SelectSeparator,
} from "@/components/ui/select";

export default function UsersPage() {
  const {
    users,
    roles,
    searchQuery,
    roleFilter,
    setSearchQuery,
    setRoleFilter,
    fetchUsers,
    fetchRoles,
    isPending,
    setIsAddModalOpen,
  } = useUserStore();

  useEffect(() => {
    fetchUsers();
    fetchRoles();
  }, [fetchUsers, fetchRoles]);

  const filteredUsers = users.filter((u) => {
    const matchesSearch =
      u.name?.toLowerCase().includes(searchQuery.toLowerCase()) ||
      u.email?.toLowerCase().includes(searchQuery.toLowerCase()) ||
      u.username?.toLowerCase().includes(searchQuery.toLowerCase());
    const matchesRole = roleFilter === "all" || u.role?.name === roleFilter;
    return matchesSearch && matchesRole;
  });

  const handleAddUser = () => {
    setIsAddModalOpen(true);
  };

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

        /* Responsive Table Overrides */
        @media (max-width: 768px) {
          .user-list-wrapper table, 
          .user-list-wrapper thead, 
          .user-list-wrapper tbody, 
          .user-list-wrapper th, 
          .user-list-wrapper td, 
          .user-list-wrapper tr {
            display: block !important;
            width: 100% !important;
          }
          .user-list-wrapper thead {
            display: none !important;
          }
          .user-list-wrapper tr {
            margin-bottom: 1rem !important;
            border: 1px solid #E9E9E7 !important;
            border-radius: 8px !important;
            padding: 1rem !important;
          }
        }
      `}</style>

      {/* Notion Top Nav Bar */}
      <nav className="flex items-center justify-between px-4 py-3 text-sm border-b border-[#E9E9E7] dark:border-[#2F2F2F] bg-[#F7F6F3]/50 dark:bg-[#191919]/50 backdrop-blur-sm sticky top-0 z-10 transition-colors duration-200">
        <div className="flex items-center gap-1">
          <span className="hover:bg-[#EBEAEA] dark:hover:bg-[#2C2C2C] px-2 py-1 rounded cursor-pointer transition-colors text-[#787774] dark:text-[#9B9B9B]">Workspace</span>
          <span className="text-[#D3D2D1] dark:text-[#3F3F3F] mx-1">/</span>
          <div className="flex items-center gap-2 px-2 py-1 rounded cursor-default font-medium text-[#37352f] dark:text-[#EBEBEB]">
            <FileText className="w-4 h-4 text-[#787774] dark:text-[#9B9B9B]" /> Users Management
          </div>
        </div>
        <div className="flex items-center gap-3">
        </div>
      </nav>

      <main className="max-w-[1200px] mx-auto px-6 py-12">
        {/* Page Header */}
        <header className="mb-12 animate-in fade-in slide-in-from-bottom-2 duration-700 ease-out">
          {/* Removed 'filter grayscale' and 'hover:grayscale-0' */}
          <div className="text-7xl animate-wave origin-[70%_70%] inline-block cursor-default select-none transition-all duration-500 mb-6">
            👥
          </div>
          <h1 className="text-4xl font-bold tracking-tight text-[#37352f] dark:text-[#EBEBEB] mb-2">
            Users Management
          </h1>
          <p className="text-[#787774] dark:text-[#9B9B9B] text-lg font-normal leading-relaxed max-w-xl">
            Manage staff accounts, roles, and access across the organization.
          </p>
        </header>

        {/* Search & Filter Bar */}
        <div className="flex flex-col sm:flex-row items-center gap-3 mb-10">
          <div className="flex-1 w-full">
            <InputGroup className="bg-white dark:bg-[#252525] border border-[#E9E9E7] dark:border-[#2F2F2F] rounded-md shadow-sm focus-within:ring-1 focus-within:ring-[#2383e2] transition-all">
              <InputGroupAddon className="pl-3 text-[#9b9a97] dark:text-[#5F5E5B]">
                <Search className="w-4 h-4" />
              </InputGroupAddon>
              <InputGroupInput
                placeholder="Search by name, email, or username..."
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                className="border-0 bg-transparent focus-visible:ring-0 text-sm h-10 placeholder:text-[#9b9a97] dark:placeholder:text-[#5F5E5B] dark:text-[#EBEBEB]"
              />
            </InputGroup>
          </div>

          <div className="flex items-center gap-2 w-full sm:w-auto">
            <Select value={roleFilter} onValueChange={setRoleFilter}>
              <SelectTrigger className="w-full sm:w-[200px] bg-white dark:bg-[#252525] border border-[#E9E9E7] dark:border-[#2F2F2F] rounded-md shadow-sm h-10 text-sm text-[#37352f] dark:text-[#EBEBEB]">
                <div className="flex items-center gap-2">
                  <Filter className="w-3.5 h-3.5 text-[#9b9a97] dark:text-[#5F5E5B]" />
                  <SelectValue placeholder="All Roles" />
                </div>
              </SelectTrigger>
              <SelectContent className="bg-white dark:bg-[#252525] border-[#E9E9E7] dark:border-[#2F2F2F] text-[#37352f] dark:text-[#EBEBEB]">
                <SelectItem value="all">All Designations</SelectItem>
                <SelectSeparator className="bg-[#E9E9E7] dark:bg-[#2F2F2F]" />
                {roles.map((r) => (
                  <SelectItem key={r.id} value={r.name}>
                    {r.name}
                  </SelectItem>
                ))}
              </SelectContent>
            </Select>

            <Button 
              onClick={handleAddUser}
              className="bg-[#2383e2] hover:bg-[#1a66b3] text-white rounded-md h-10 px-4 font-bold text-xs uppercase tracking-tight transition-all active:scale-95 shadow-sm"
            >
              <UserPlus className="w-4 h-4 mr-2" />
              Add Staff
            </Button>
          </div>
        </div>

        {/* Database Style Container */}
        <section className="bg-white dark:bg-[#202020] border border-[#E9E9E7] dark:border-[#2F2F2F] rounded-lg shadow-sm overflow-hidden">
          <div className="px-6 py-4 border-b border-[#E9E9E7] dark:border-[#2F2F2F] bg-[#FBFBFA] dark:bg-[#252525] flex items-center justify-between">
            <div className="flex items-center gap-2 text-xs font-bold uppercase tracking-[0.1em] text-[#9b9a97] dark:text-[#5F5E5B]">
              <ChevronRight className="w-4 h-4" /> Staff Directory
            </div>
          </div>
          <div className="w-full user-list-wrapper">
             <UserList users={filteredUsers} isPending={isPending} />
          </div>
        </section>

        {/* Modals */}
        <AddUserModal onSuccess={() => fetchUsers()} />
        <EditUserModal onSuccess={() => fetchUsers()} />
        <DeleteUserModal />

        {/* Footer */}
        <footer className="mt-32 pt-8 border-t border-[#E9E9E7] dark:border-[#2F2F2F] flex justify-between items-center text-[#9b9a97] dark:text-[#5F5E5B]">
          <p className="text-xs italic font-normal">
            All changes are saved automatically • User data is synced in real-time.
          </p>
          <div className="flex gap-6 text-xs font-medium">
            <span className="cursor-pointer hover:text-[#37352f] dark:hover:text-[#EBEBEB] transition-colors">Directory Help</span>
            <span className="cursor-pointer hover:text-[#37352f] dark:hover:text-[#EBEBEB] transition-colors">Access Logs</span>
          </div>
        </footer>
      </main>
    </div>
  );
}