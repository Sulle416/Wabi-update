import express, { Router } from "express";
import { toNodeHandler } from "better-auth/node";
import { userRouter } from "./route/user";
import { roleRouter } from "./route/role";
import { prisma } from "./lib/prisma";
import { getMyRoomAttendance, getMyStudentRooms } from "./controller";
import { roomRouter } from "./route/room.route";
import { attendanceRouter } from "./route/attendance.route";
import { subjectRouter } from "./route/subject.route";
import { salaryRouter } from "./route/salary.route";
import { toRequestHeaders } from "./lib/utils";
import { auth } from "./lib/auth";
const mainRouter = Router();
// Standard middleware
mainRouter.use(express.json());
mainRouter.use(express.urlencoded({ extended: true }));
/**
 * Health check endpoint
 * Provides basic system status and connectivity confirmation.
 */
mainRouter.get("/health", (req, res) => {
    res.json({
        status: "healthy",
        uptime: process.uptime(),
        timestamp: new Date().toISOString(),
    });
});
// Resource Routers
const routes = [
    { path: "/user", router: userRouter },
    { path: "/role", router: roleRouter },
    { path: ["/room", "/rooms"], router: roomRouter },
    { path: ["/attendance", "/attendances"], router: attendanceRouter },
    { path: ["/subject", "/subjects"], router: subjectRouter },
    { path: ["/salary", "/salaries"], router: salaryRouter },
];
routes.forEach(({ path, router }) => {
    mainRouter.use(path, router);
});
/**
 * Student-specific aliases for convenience and frontend consistency.
 */
const ALIAS_PATHS = {
    rooms: ["/room/myroom", "/rooms/myroom", "/room/me", "/rooms/me"],
    attendance: [
        "/attendance/myroom/:roomId",
        "/attendances/myroom/:roomId",
        "/attendance/me/:roomId",
        "/attendances/me/:roomId",
    ],
};
ALIAS_PATHS.rooms.forEach((path) => mainRouter.get(path, getMyStudentRooms));
ALIAS_PATHS.attendance.forEach((path) => mainRouter.get(path, getMyRoomAttendance));
/**
 * Sidebar Permissions Endpoint
 * Retrieves role-based sidebar access for the authenticated user.
 */
mainRouter.get("/me/sidebar-permissions", async (req, res) => {
    try {
        const session = await auth.api.getSession({
            headers: toRequestHeaders(req.headers),
        });
        if (!session) {
            return res.status(401).json({ success: false, message: "Unauthorized" });
        }
        const user = await prisma.user.findUnique({
            where: { id: session.user.id },
            include: { role: true },
        });
        if (!user) {
            return res
                .status(404)
                .json({ success: false, message: "User not found" });
        }
        const permissions = {};
        if (user.role?.permission) {
            user.role.permission.split(",").forEach((item) => {
                const [resource, action] = item.split(":");
                if (resource && action) {
                    permissions[resource] = permissions[resource] || [];
                    permissions[resource].push(action);
                }
            });
        }
        return res.json({
            success: true,
            data: {
                role: user.role?.name,
                permissions,
            },
        });
    }
    catch (error) {
        console.error("Failed to load sidebar permissions:", error);
        return res.status(500).json({
            success: false,
            message: "Internal Server Error",
        });
    }
});
// Better Auth integration
mainRouter.all("/auth/{*any}", toNodeHandler(auth));
export { mainRouter };
