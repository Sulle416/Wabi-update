import { create } from "zustand";
import { toast } from "sonner";

export interface AttendanceRecord {
  id: string;
  studentId: string;
  studentName: string;
  roomId: string;
  roomName: string;
  status: "present" | "absent" | "late";
  date: string;
}

interface AttendanceStore {
  attendance: AttendanceRecord[];
  isLoading: boolean;
  addAttendance: (record: Omit<AttendanceRecord, "id">) => void;
  updateAttendance: (id: string, record: Partial<AttendanceRecord>) => void;
  deleteAttendance: (id: string) => void;
}

// Mock data
const mockAttendance: AttendanceRecord[] = [
  {
    id: "1",
    studentId: "user-1",
    studentName: "John Doe",
    roomId: "room-1",
    roomName: "Math 101",
    status: "present",
    date: new Date().toISOString(),
  },
  {
    id: "2",
    studentId: "user-2",
    studentName: "Jane Smith",
    roomId: "room-1",
    roomName: "Math 101",
    status: "late",
    date: new Date().toISOString(),
  },
  {
    id: "3",
    studentId: "user-3",
    studentName: "Bob Johnson",
    roomId: "room-2",
    roomName: "Science 202",
    status: "absent",
    date: new Date().toISOString(),
  },
];

export const useAttendanceStore = create<AttendanceStore>((set) => ({
  attendance: mockAttendance,
  isLoading: false,
  addAttendance: (record) => {
    set((state) => ({
      attendance: [
        ...state.attendance,
        { ...record, id: Math.random().toString(36).substring(7) },
      ],
    }));
    toast.success("Attendance recorded");
  },
  updateAttendance: (id, updates) => {
    set((state) => ({
      attendance: state.attendance.map((a) =>
        a.id === id ? { ...a, ...updates } : a,
      ),
    }));
    toast.success("Attendance updated");
  },
  deleteAttendance: (id) => {
    set((state) => ({
      attendance: state.attendance.filter((a) => a.id !== id),
    }));
    toast.success("Attendance record deleted");
  },
}));
