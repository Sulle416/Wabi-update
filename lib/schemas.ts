import { z } from "zod";

export const roomSchema = z.object({
  name: z.string().min(1, "Room name is required").max(100),
  price: z.coerce.number().min(0, "Price must be positive").default(0),
  schedules: z
    .array(
      z.object({
        day: z.string().min(1, "Day is required"),
        startTime: z.string().regex(/^\d{2}:\d{2}$/, "Invalid time (HH:MM)"),
        endTime: z.string().regex(/^\d{2}:\d{2}$/, "Invalid time (HH:MM)"),
        subjectId: z.string().min(1, "Subject is required"),
      }),
    )
    .min(1, "At least one schedule is required"),
  teachers: z.array(z.string()).optional(),
  students: z.array(z.string()).optional(),
});

export const userSchema = z.object({
  name: z.string().min(1, "Name is required").max(100),
  email: z.string().email("Invalid email address"),
  type: z.enum(["teacher", "student"]),
  phone: z.string().min(10, "Invalid phone number"),
});

export const scheduleSchema = z.object({
  roomId: z.string().min(1, "Room is required"),
  roomName: z.string(),
  day: z.enum([
    "Monday",
    "Tuesday",
    "Wednesday",
    "Thursday",
    "Friday",
    "Saturday",
    "Sunday",
  ]),
  startTime: z.string().regex(/^\d{2}:\d{2}$/, "Invalid time format (HH:MM)"),
  endTime: z.string().regex(/^\d{2}:\d{2}$/, "Invalid time format (HH:MM)"),
  instructor: z.string().min(1, "Instructor is required"),
  capacity: z.coerce.number().int().positive(),
});

export const paymentSchema = z.object({
  teacherId: z.string().min(1, "Teacher is required"),
  amount: z.number().positive("Amount must be positive"),
  month: z.string().min(1, "Month is required"),
  dueDate: z.string().min(1, "Due date is required"),
});

export const attendanceSchema = z.object({
  studentId: z.string().min(1, "Student is required"),
  roomId: z.string().min(1, "Room is required"),
  date: z.string().min(1, "Date is required"),
  status: z.enum(["present", "absent", "late"]),
});

export const subjectSchema = z.object({
  name: z.string().min(1, "Subject name is required").max(100),
  description: z.string().optional(),
});

export type RoomFormData = z.infer<typeof roomSchema>;
export type UserFormData = z.infer<typeof userSchema>;
export type ScheduleFormData = z.infer<typeof scheduleSchema>;
export type PaymentFormData = z.infer<typeof paymentSchema>;
export type AttendanceFormData = z.infer<typeof attendanceSchema>;
export type SubjectFormData = z.infer<typeof subjectSchema>;
