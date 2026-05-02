import { auth } from "@/backend/lib/auth";
import { prisma } from "@/backend/lib/prisma";
import { toRequestHeaders } from "../lib/utils";
const MAX_PAGE_SIZE = 1000;
const DEFAULT_PAGE_SIZE = 1000;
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
export async function getMyStudentRooms(req, res) {
    try {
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
        const where = {
            userOnRooms: {
                some: {
                    userId: session.user.id,
                    role: "STUDENT",
                },
            },
        };
        const [rooms, totalCount] = await Promise.all([
            prisma.room.findMany({
                where,
                skip,
                take: pageSize,
                orderBy: { createdAt: "desc" },
                include: {
                    links: { orderBy: { createdAt: "desc" }, take: 1 },
                    schedules: {
                        include: {
                            subjectOnRooms: {
                                include: {
                                    subject: true,
                                },
                            },
                        },
                    },
                },
            }),
            prisma.room.count({ where }),
        ]);
        const mappedRooms = rooms.map((room) => ({
            ...room,
            zoomLink: room.links?.[0]?.url || "",
            linkCreatedAt: room.links?.[0]?.createdAt || null,
            links: undefined,
        }));
        res.json({
            success: true,
            data: mappedRooms,
            meta: {
                page,
                pageSize,
                totalCount,
                totalPages: Math.ceil(totalCount / pageSize),
            },
        });
    }
    catch (error) {
        console.error("[GET /api/room/myroom]", error);
        res.status(500).json({
            success: false,
            message: "Internal Server Error",
        });
    }
}
export async function getMyTeacherRooms(req, res) {
    try {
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
        const where = {
            userOnRooms: {
                some: {
                    userId: session.user.id,
                    role: "TEACHER",
                },
            },
        };
        const [rooms, totalCount] = await Promise.all([
            prisma.room.findMany({
                where,
                skip,
                take: pageSize,
                orderBy: { createdAt: "desc" },
                include: {
                    links: { orderBy: { createdAt: "desc" }, take: 1 },
                    schedules: {
                        include: {
                            subjectOnRooms: {
                                include: {
                                    subject: true,
                                },
                            },
                        },
                    },
                },
            }),
            prisma.room.count({ where }),
        ]);
        const mappedRooms = rooms.map((room) => ({
            ...room,
            zoomLink: room.links?.[0]?.url || "",
            linkCreatedAt: room.links?.[0]?.createdAt || null,
            links: undefined,
        }));
        res.json({
            success: true,
            data: mappedRooms,
            meta: {
                page,
                pageSize,
                totalCount,
                totalPages: Math.ceil(totalCount / pageSize),
            },
        });
    }
    catch (error) {
        console.error("[GET /api/room/teacher]", error);
        res.status(500).json({
            success: false,
            message: "Internal Server Error",
        });
    }
}
