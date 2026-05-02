import { auth } from "@/backend/lib/auth";
import { prisma } from "@/backend/lib/prisma";
import { calculateAttendanceDuration } from "@/backend/lib/utils";
const MAX_PAGE_SIZE = 1000;
const DEFAULT_PAGE_SIZE = 10;
const DEFAULT_PAGE = 1;
function parsePositiveInt(value, fallback) {
    if (typeof value !== "string") {
        return fallback;
    }
    const parsed = Number.parseInt(value, 10);
    if (Number.isNaN(parsed) || parsed <= 0) {
        return fallback;
    }
    return parsed;
}
function toRequestHeaders(headers) {
    const requestHeaders = new Headers();
    for (const [key, value] of Object.entries(headers)) {
        if (typeof value === "string") {
            requestHeaders.set(key, value);
        }
        else if (Array.isArray(value)) {
            requestHeaders.set(key, value.join(","));
        }
    }
    return requestHeaders;
}
export async function getMyRoomAttendance(req, res) {
    try {
        const roomIdParam = req.params.roomId;
        const roomId = (Array.isArray(roomIdParam) ? roomIdParam[0] : roomIdParam ?? "").trim();
        if (!roomId) {
            return res.status(400).json({
                success: false,
                message: "roomId is required",
            });
        }
        const page = parsePositiveInt(req.query.page, DEFAULT_PAGE);
        const requestedPageSize = parsePositiveInt(req.query.pageSize, DEFAULT_PAGE_SIZE);
        const pageSize = Math.min(requestedPageSize, MAX_PAGE_SIZE);
        const skip = (page - 1) * pageSize;
        const session = await auth.api.getSession({
            headers: toRequestHeaders(req.headers),
        });
        if (!session) {
            return res.status(401).json({
                success: false,
                message: "Unauthorized",
            });
        }
        const user = await prisma.user.findUnique({
            where: { id: session.user.id },
            include: { role: true },
        });
        if (!user) {
            return res.status(404).json({
                success: false,
                message: "User not found",
            });
        }
        // Get user room association
        const userOnRoom = await prisma.userOnRoom.findUnique({
            where: {
                userId_roomId: {
                    userId: session.user.id,
                    roomId,
                },
            },
            include: {
                room: {
                    include: {
                        schedules: true,
                    },
                },
            },
        });
        if (!userOnRoom) {
            return res.status(404).json({
                success: false,
                message: "User not found in this room",
            });
        }
        const where = {
            userOnRoomId: userOnRoom.id,
        };
        const [attendances, totalCount] = await Promise.all([
            prisma.attendance.findMany({
                where,
                skip,
                take: pageSize,
                orderBy: { startAt: "desc" },
            }),
            prisma.attendance.count({ where }),
        ]);
        const data = {
            userOnRoom: {
                ...userOnRoom,
                user: {
                    id: user.id,
                    name: user.name,
                    email: user.email,
                },
            },
            attendances: attendances.map((att) => ({
                ...att,
                duration: calculateAttendanceDuration(att.startAt, userOnRoom.room.schedules),
            })),
        };
        res.json({
            success: true,
            data,
            meta: {
                page,
                pageSize,
                totalCount,
                totalPages: Math.ceil(totalCount / pageSize),
            },
        });
    }
    catch (error) {
        console.error("[GET /api/attendance/myroom]", error);
        res.status(500).json({
            success: false,
            message: "Internal Server Error",
        });
    }
}
export async function getUserAttendance(req, res) {
    try {
        const roomId = req.params.roomId;
        const userId = req.params.userId;
        if (!roomId || !userId) {
            return res.status(400).json({
                success: false,
                message: "roomId and userId are required",
            });
        }
        const session = await auth.api.getSession({
            headers: toRequestHeaders(req.headers),
        });
        if (!session) {
            return res.status(401).json({
                success: false,
                message: "Unauthorized",
            });
        }
        // Get the UserOnRoom for the target user
        const userOnRoom = await prisma.userOnRoom.findUnique({
            where: { userId_roomId: { userId, roomId } },
            include: {
                user: true,
                room: {
                    include: {
                        schedules: true,
                    },
                },
            },
        });
        if (!userOnRoom) {
            return res.status(404).json({
                success: false,
                message: "User not found in this room",
            });
        }
        const attendances = await prisma.attendance.findMany({
            where: { userOnRoomId: userOnRoom.id },
            orderBy: { startAt: "desc" },
        });
        return res.json({
            success: true,
            data: {
                userOnRoom,
                attendances: attendances.map((att) => ({
                    ...att,
                    duration: calculateAttendanceDuration(att.startAt, userOnRoom.room.schedules),
                })),
            },
        });
    }
    catch (error) {
        console.error("[GET /api/attendance/room/:roomId/user/:userId]", error);
        return res.status(500).json({
            success: false,
            message: "Internal Server Error",
        });
    }
}
export async function updateAttendance(req, res) {
    try {
        const id = req.params.id;
        const { startAt } = req.body;
        if (!id || !startAt) {
            return res.status(400).json({
                success: false,
                message: "id and startAt are required",
            });
        }
        const session = await auth.api.getSession({
            headers: toRequestHeaders(req.headers),
        });
        if (!session) {
            return res.status(401).json({
                success: false,
                message: "Unauthorized",
            });
        }
        const attendance = await prisma.attendance.update({
            where: { id },
            data: { startAt: new Date(startAt) },
        });
        return res.json({
            success: true,
            data: attendance,
        });
    }
    catch (error) {
        console.error("[PATCH /api/attendance/:id]", error);
        return res.status(500).json({
            success: false,
            message: "Internal Server Error",
        });
    }
}
