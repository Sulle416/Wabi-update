import { Router } from "express";
import { 
  getMyStudentRooms, 
  getMyTeacherRooms,
  getAllRooms, 
  createRoom, 
  updateRoom, 
  deleteRoom,
  createZoomMeeting
} from "@/backend/controller";

const roomRouter = Router();

// Staff endpoints
roomRouter.get("/all", getAllRooms);
roomRouter.post("/", createRoom);
roomRouter.patch("/:id", updateRoom);
roomRouter.delete("/:id", deleteRoom);

// Main endpoint: /api/room/myroom (Student)
roomRouter.get("/", getMyStudentRooms);
roomRouter.get("/myroom", getMyStudentRooms);

// Main endpoint: /api/room/teacher (Teacher)
roomRouter.get("/teacher", getMyTeacherRooms);
roomRouter.post("/zoom/meeting", createZoomMeeting);

// Backward compatibility
roomRouter.get("/me", getMyStudentRooms);

export { roomRouter };
