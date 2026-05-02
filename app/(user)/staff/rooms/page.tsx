"use client";

import { useState, useEffect } from "react";
import { useRoomStore, type Room } from "./_store/roomStore";
import { RoomCards } from "./_components/RoomCards";
import { RoomFormSheet } from "./_components/RoomFormSheet";
import { Button } from "@/components/ui/button";
import { Plus, SlidersHorizontal, Search, FileText, ChevronRight } from "lucide-react";
import {
  AlertDialog,
  AlertDialogAction,
  AlertDialogCancel,
  AlertDialogContent,
  AlertDialogDescription,
  AlertDialogHeader,
  AlertDialogTitle,
} from "@/components/ui/alert-dialog";
import {
  InputGroup,
  InputGroupAddon,
  InputGroupInput,
} from "@/components/ui/input-group";

export default function RoomsPage() {
  const fetchRooms = useRoomStore((state) => state.fetchRooms);
  const deleteRoom = useRoomStore((state) => state.deleteRoom);

  const [formOpen, setFormOpen] = useState(false);
  const [selectedRoom, setSelectedRoom] = useState<Room | null>(null);
  const [deleteOpen, setDeleteOpen] = useState(false);
  const [roomToDelete, setRoomToDelete] = useState<Room | null>(null);

  useEffect(() => {
    fetchRooms();
  }, [fetchRooms]);

  const handleEdit = (room: Room) => {
    setSelectedRoom(room);
    setFormOpen(true);
  };

  const handleDeleteClick = (room: Room) => {
    setRoomToDelete(room);
    setDeleteOpen(true);
  };

  const handleDelete = async () => {
    if (roomToDelete) {
      await deleteRoom(roomToDelete.id);
      setDeleteOpen(false);
      setRoomToDelete(null);
    }
  };

  const handleFormOpenChange = (open: boolean) => {
    setFormOpen(open);
    if (!open) setSelectedRoom(null);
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
      `}</style>

      {/* Notion Top Nav Bar */}
      <nav className="flex items-center justify-between px-4 py-3 text-sm border-b border-[#E9E9E7] dark:border-[#2F2F2F] bg-[#F7F6F3]/50 dark:bg-[#191919]/50 backdrop-blur-sm sticky top-0 z-10 transition-colors duration-200">
        <div className="flex items-center gap-1">
          <span className="hover:bg-[#EBEAEA] dark:hover:bg-[#2C2C2C] px-2 py-1 rounded cursor-pointer transition-colors text-[#787774] dark:text-[#9B9B9B]">Workspace</span>
          <span className="text-[#D3D2D1] dark:text-[#3F3F3F] mx-1">/</span>
          <div className="flex items-center gap-2 px-2 py-1 rounded cursor-default font-medium text-[#37352f] dark:text-[#EBEBEB]">
            <FileText className="w-4 h-4 text-[#787774] dark:text-[#9B9B9B]" /> Classroom Hub
          </div>
        </div>
        <div className="flex items-center gap-3">
        </div>
      </nav>

      <main className="max-w-[1200px] mx-auto px-6 py-12">
        {/* Page Header */}
        <header className="mb-12 animate-in fade-in slide-in-from-bottom-2 duration-700 ease-out">
          {/* Removed grayscale filter and hover states to keep original emoji colors */}
          <div className="text-7xl animate-wave origin-[70%_70%] inline-block cursor-default select-none transition-all duration-500 mb-6">
            🏫
          </div>
          <h1 className="text-4xl font-bold tracking-tight text-[#37352f] dark:text-[#EBEBEB] mb-2">
            Classroom Hub
          </h1>
          <p className="text-[#787774] dark:text-[#9B9B9B] text-lg font-normal leading-relaxed max-w-xl">
            Manage classrooms, assign subjects, and oversee room usage.
          </p>
        </header>

        {/* Search & Action Bar */}
        <div className="flex flex-col sm:flex-row items-center gap-3 mb-10">
          <div className="flex-1 w-full">
            <InputGroup className="bg-white dark:bg-[#252525] border border-[#E9E9E7] dark:border-[#2F2F2F] rounded-md shadow-sm focus-within:ring-1 focus-within:ring-[#2383e2] transition-all">
              <InputGroupAddon className="pl-3 text-[#9b9a97] dark:text-[#5F5E5B]">
                <Search className="w-4 h-4" />
              </InputGroupAddon>
              <InputGroupInput
                placeholder="Filter by room name or subject..."
                className="border-0 bg-transparent focus-visible:ring-0 text-sm h-10 placeholder:text-[#9b9a97] dark:placeholder:text-[#5F5E5B] dark:text-[#EBEBEB]"
              />
            </InputGroup>
          </div>

          <div className="flex items-center gap-2 w-full sm:w-auto">
            <Button variant="outline" className="bg-white dark:bg-[#252525] border-[#E9E9E7] dark:border-[#2F2F2F] rounded-md h-10 px-4 text-sm text-[#37352f] dark:text-[#EBEBEB] hover:bg-[#FBFBFA] dark:hover:bg-[#2F2F2F] shadow-sm">
              <SlidersHorizontal className="w-3.5 h-3.5 mr-2 text-[#9b9a97] dark:text-[#5F5E5B]" />
              Filter
            </Button>

            <Button 
              onClick={() => setFormOpen(true)}
              className="bg-[#2383e2] hover:bg-[#1a66b3] text-white rounded-md h-10 px-4 font-bold text-xs uppercase tracking-tight shadow-sm transition-all active:scale-95"
            >
              <Plus className="w-4 h-4 mr-2" />
              Add Room
            </Button>
          </div>
        </div>

        {/* Database Container */}
        <section className="bg-white dark:bg-[#202020] border border-[#E9E9E7] dark:border-[#2F2F2F] rounded-lg shadow-sm overflow-hidden">
          <div className="px-6 py-4 border-b border-[#E9E9E7] dark:border-[#2F2F2F] bg-[#FBFBFA] dark:bg-[#252525] flex items-center justify-between">
            <div className="flex items-center gap-2 text-xs font-bold uppercase tracking-[0.1em] text-[#9b9a97] dark:text-[#5F5E5B]">
              <ChevronRight className="w-4 h-4" /> All Classrooms
            </div>
          </div>
          <div className="p-8">
            <RoomCards onEdit={handleEdit} onDelete={handleDeleteClick} />
          </div>
        </section>

        <RoomFormSheet
          open={formOpen}
          onOpenChange={handleFormOpenChange}
          room={selectedRoom}
        />

        <AlertDialog open={deleteOpen} onOpenChange={setDeleteOpen}>
          <AlertDialogContent className="rounded-lg border-[#E9E9E7] dark:border-[#2F2F2F] bg-white dark:bg-[#202020] text-[#37352f] dark:text-[#EBEBEB] shadow-2xl">
            <AlertDialogHeader>
              <AlertDialogTitle className="text-xl font-bold">
                Decommission Room
              </AlertDialogTitle>
              <AlertDialogDescription className="text-[#787774] dark:text-[#9B9B9B]">
                Are you sure you want to permanently delete{" "}
                <span className="font-semibold text-[#37352f] dark:text-[#EBEBEB]">
                  “{roomToDelete?.name}”
                </span>
                ? This will dissolve all active associations for{" "}
                {roomToDelete?.enrolled || 0} enrolled students.
              </AlertDialogDescription>
            </AlertDialogHeader>

            <div className="flex gap-3 justify-end mt-6">
              <AlertDialogCancel className="rounded-md h-9 px-4 border-[#E9E9E7] dark:border-[#2F2F2F] text-sm hover:bg-[#F7F6F3] dark:hover:bg-[#2F2F2F] dark:text-[#EBEBEB]">
                Keep Room
              </AlertDialogCancel>
              <AlertDialogAction
                onClick={handleDelete}
                className="rounded-md h-9 px-4 font-bold bg-[#eb5757] hover:bg-[#cf4040] text-white text-xs uppercase tracking-tight"
              >
                Confirm Deletion
              </AlertDialogAction>
            </div>
          </AlertDialogContent>
        </AlertDialog>

        {/* Footer */}
        <footer className="mt-32 pt-8 border-t border-[#E9E9E7] dark:border-[#2F2F2F] flex justify-between items-center text-[#9b9a97] dark:text-[#5F5E5B]">
          <p className="text-xs italic font-normal">
            All room changes are saved automatically • Schedule updates reflect instantly.
          </p>
          <div className="flex gap-6 text-xs font-medium">
            <span className="cursor-pointer hover:text-[#37352f] dark:hover:text-[#EBEBEB] transition-colors">Documentation</span>
            <span className="cursor-pointer hover:text-[#37352f] dark:hover:text-[#EBEBEB] transition-colors">Facility Map</span>
          </div>
        </footer>
      </main>
    </div>
  );
}