import { create } from "zustand";
import { toast } from "sonner";

export interface SubjectItem {
  id: string;
  name: string;
  description: string;
}

export interface SubjectOnRoom {
  id: string;
  subjectId: string;
  ScheduleId: string;
  subject: SubjectItem;
}

export interface ScheduleItem {
  id: string;
  roomId: string;
  day: string;
  startTime: string;
  endTime: string;
  subjectOnRooms: SubjectOnRoom[];
}

export interface RoomItem {
  id: string;
  name: string;
  zoomLink: string;
  linkCreatedAt: string | null;
  createdAt: string;
  updatedAt: string;
  schedules: ScheduleItem[];
}

interface MetaData {
  page: number;
  pageSize: number;
  totalCount: number;
  totalPages: number;
}

interface ScheduleStore {
  rooms: RoomItem[];
  meta: MetaData | null;
  isLoading: boolean;
  fetchRooms: (page?: number, pageSize?: number) => Promise<void>;
  generateZoomMeeting: (roomId: string) => Promise<void>;
}

export const useScheduleStore = create<ScheduleStore>((set, get) => ({
  rooms: [],
  meta: null,
  isLoading: false,
  fetchRooms: async (page = 1, pageSize = 100) => {
    set({ isLoading: true });
    try {
      const response = await fetch(`/api/room/teacher?page=${page}&pageSize=${pageSize}`);
      const data = await response.json();
      if (data.success) {
        set({ rooms: data.data, meta: data.meta });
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
  generateZoomMeeting: async (roomId: string) => {
    try {
      const response = await fetch("/api/room/zoom/meeting", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ roomId }),
      });
      const data = await response.json();
      if (data.success) {
        toast.success("Zoom meeting generated successfully");
        // Update local state
        const rooms = get().rooms.map(room => 
          room.id === roomId ? { ...room, zoomLink: data.data.zoomLink, linkCreatedAt: data.data.linkCreatedAt } : room
        );
        set({ rooms });
      } else {
        toast.error(data.message || "Failed to generate meeting");
      }
    } catch (error) {
      console.error(error);
      toast.error("Failed to generate Zoom meeting");
    }
  },
}));
