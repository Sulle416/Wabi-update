import { Router } from "express";
import { getMyRoomAttendance, getUserAttendance, updateAttendance } from "@/backend/controller";

const attendanceRouter = Router();

attendanceRouter.get("/myroom/:roomId", getMyRoomAttendance);
attendanceRouter.get("/room/:roomId/user/:userId", getUserAttendance);
attendanceRouter.patch("/:id", updateAttendance);

// Backward compatibility
attendanceRouter.get("/me/:roomId", getMyRoomAttendance);

export { attendanceRouter };
