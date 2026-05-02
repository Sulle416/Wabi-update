import { create } from "zustand";
import { toast } from "sonner";

export interface RoomSchedule {
  day:
    | "MONDAY"
    | "TUESDAY"
    | "WEDNESDAY"
    | "THURSDAY"
    | "FRIDAY"
    | "SATURDAY"
    | "SUNDAY";
  startTime: string;
  endTime: string;
  subjectId: string;
  subjectName?: string;
}

export interface Room {
  id: string;
  name: string;
  price: number;
  subject: string;
  subjects?: string[];
  teacher: string;
  teachers?: string[]; // Names
  teacherIds?: string[]; // IDs
  capacity: number;
  enrolled: number;
  students?: string[]; // Names
  studentIds?: string[]; // IDs
  schedule: string;
  status: "active" | "inactive";
  createdAt: string;
  zoomLink?: string;
  schedules?: RoomSchedule[];
  members?: {
    id: string;
    name: string;
    image?: string | null;
    role: "TEACHER" | "STUDENT";
  }[];
}

interface RoomStore {
  rooms: Room[];
  isLoading: boolean;
  fetchRooms: () => Promise<void>;
  addRoom: (room: Partial<Room>) => Promise<void>;
  updateRoom: (id: string, room: Partial<Room>) => Promise<void>;
  deleteRoom: (id: string) => Promise<void>;
}

export const useRoomStore = create<RoomStore>((set, get) => ({
  rooms: [],
  isLoading: false,
  fetchRooms: async () => {
    set({ isLoading: true });
    try {
      const response = await fetch("/api/room/all");
      const data = await response.json();
      if (data.success) {
        set({ rooms: data.data });
      } else {
        toast.error(data.message || "Failed to fetch rooms");
      }
    } catch (error) {
      console.error(error);
      toast.error("Failed to fetch rooms");
    } finally {
      set({ isLoading: false });
    }
  },
  addRoom: async (room) => {
    try {
      const response = await fetch("/api/room", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(room),
      });
      const data = await response.json();
      if (data.success) {
        toast.success("Room created successfully");
        await get().fetchRooms();
      } else {
        toast.error(data.message || "Failed to create room");
        throw new Error(data.message);
      }
    } catch (error) {
      console.error(error);
      // toast.error("Failed to create room") // Already toasted in else block or let UI handle it
      throw error;
    }
  },
  updateRoom: async (id, updates) => {
    try {
      const response = await fetch(`/api/room/${id}`, {
        method: "PATCH",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(updates),
      });
      const data = await response.json();
      if (data.success) {
        toast.success("Room updated successfully");
        await get().fetchRooms();
      } else {
        toast.error(data.message || "Failed to update room");
        throw new Error(data.message);
      }
    } catch (error) {
      console.error(error);
      throw error;
    }
  },
  deleteRoom: async (id) => {
    try {
      const response = await fetch(`/api/room/${id}`, {
        method: "DELETE",
      });
      const data = await response.json();
      if (data.success) {
        toast.success("Room deleted successfully");
        await get().fetchRooms();
      } else {
        toast.error(data.message || "Failed to delete room");
        throw new Error(data.message);
      }
    } catch (error) {
      console.error(error);
      throw error;
    }
  },
}));
