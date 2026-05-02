import { prisma } from "../lib/prisma";
import { auth } from "../lib/auth";
const DEFAULT_PAGE = 1;
const DEFAULT_PAGE_SIZE = 10;
const MAX_PAGE_SIZE = 100;
function parsePositiveInt(value, defaultValue) {
    if (!value)
        return defaultValue;
    const parsed = parseInt(value, 10);
    return isNaN(parsed) || parsed <= 0 ? defaultValue : parsed;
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
export async function getAllRooms(req, res) {
    try {
        const page = parsePositiveInt(req.query.page, DEFAULT_PAGE);
        const requestedPageSize = parsePositiveInt(req.query.pageSize, DEFAULT_PAGE_SIZE);
        const pageSize = Math.min(requestedPageSize, MAX_PAGE_SIZE);
        const skip = (page - 1) * pageSize;
        const session = await auth.api.getSession({
            headers: toRequestHeaders(req.headers),
        });
        if (!session) {
            return res.status(401).json({ success: false, message: "Unauthorized" });
        }
        // 1. Get the current time in your server's environment
        const now = new Date();
        // 2. Calculate the start of "today" in UTC+3
        // We adjust the current time to UTC+3 by adding 3 hours,
        // then reset to midnight, and subtract those 3 hours back to get the UTC start.
        const startOfTodayUTC3 = new Date(now.getTime() + 3 * 60 * 60 * 1000);
        startOfTodayUTC3.setUTCHours(0, 0, 0, 0);
        const finalStart = new Date(startOfTodayUTC3.getTime() - 3 * 60 * 60 * 1000);
        // 3. Calculate the end of "today" (or start of tomorrow) in UTC+3
        const finalEnd = new Date(finalStart.getTime() + 24 * 60 * 60 * 1000);
        const [rooms, totalCount] = await Promise.all([
            prisma.room.findMany({
                skip,
                take: pageSize,
                orderBy: { createdAt: "desc" },
                include: {
                    schedules: {
                        include: {
                            subjectOnRooms: {
                                include: {
                                    subject: true,
                                },
                            },
                        },
                    },
                    userOnRooms: {
                        include: {
                            user: true,
                        },
                    },
                    links: {
                        where: { createdAt: { gte: finalStart, lt: finalEnd } },
                        orderBy: { createdAt: "asc" },
                        take: 1,
                        select: { id: true, url: true },
                    },
                },
            }),
            prisma.room.count(),
        ]);
        // Map rooms to frontend expected format
        const formattedRooms = rooms.map((room) => {
            // Find teacher(s)
            const members = room.userOnRooms.map((ur) => ({
                id: ur.user.id,
                name: ur.user.name,
                image: ur.user.image,
                role: ur.role, // TEACHER or STUDENT
            }));
            const teacherNames = members
                .filter((m) => m.role === "TEACHER")
                .map((m) => m.name);
            const studentNames = members
                .filter((m) => m.role === "STUDENT")
                .map((m) => m.name);
            // Find subject(s) from schedules
            const subjectsList = Array.from(new Set(room.schedules.flatMap((sch) => sch.subjectOnRooms.map((sor) => sor.subject.name))));
            // Count students
            const enrolled = members.filter((m) => m.role === "STUDENT").length;
            const schedules = room.schedules.map((sch) => {
                const subjects = sch.subjectOnRooms.map((sor) => sor.subject);
                return {
                    day: sch.day,
                    startTime: sch.startTime,
                    endTime: sch.endTime,
                    subjectId: subjects.map((s) => s.id).join(",") || "",
                    subjectName: subjects.map((s) => s.name).join(", ") || "No Subject",
                };
            });
            return {
                id: room.id,
                name: room.name,
                subject: subjectsList.join(", ") || "No Subject",
                subjects: subjectsList,
                teacher: teacherNames.join(", ") || "No Teacher",
                teachers: teacherNames,
                teacherIds: members
                    .filter((m) => m.role === "TEACHER")
                    .map((m) => m.id),
                students: studentNames,
                studentIds: members
                    .filter((m) => m.role === "STUDENT")
                    .map((m) => m.id),
                members: members,
                capacity: 0,
                enrolled: enrolled,
                schedule: schedules
                    .map((s) => `${s.day} ${s.startTime}-${s.endTime}`)
                    .join(", ") || "No Schedule",
                status: room.status,
                price: Number(room.price),
                createdAt: room.createdAt.toISOString(),
                zoomLink: room.links.at(0)?.url,
                schedules: schedules,
            };
        });
        res.json({
            success: true,
            data: formattedRooms,
            meta: {
                page,
                pageSize,
                totalCount,
                totalPages: Math.ceil(totalCount / pageSize),
            },
        });
    }
    catch (error) {
        console.error("[GET /api/room]", error);
        res.status(500).json({ success: false, message: "Internal Server Error" });
    }
}
export async function createRoom(req, res) {
    try {
        const { name, price, zoomLink, schedules, teachers, students } = req.body;
        if (!name) {
            return res
                .status(400)
                .json({ success: false, message: "Name is required" });
        }
        const session = await auth.api.getSession({
            headers: toRequestHeaders(req.headers),
        });
        if (!session) {
            return res.status(401).json({ success: false, message: "Unauthorized" });
        }
        const newRoom = await prisma.room.create({
            data: {
                name,
                price: price ? Number(price) : 0,
                ...(zoomLink ? { links: { create: { url: zoomLink } } } : {}),
                schedules: {
                    create: schedules?.map((s) => ({
                        day: s.day,
                        startTime: s.startTime,
                        endTime: s.endTime,
                        subjectOnRooms: {
                            create: s.subjectId
                                ? s.subjectId
                                    .split(",")
                                    .map((id) => ({ subjectId: id.trim() }))
                                : [],
                        },
                    })) || [],
                },
                userOnRooms: {
                    create: [
                        ...(teachers?.map((tid) => ({
                            userId: tid,
                            role: "TEACHER",
                        })) || []),
                        ...(students?.map((sid) => ({
                            userId: sid,
                            role: "STUDENT",
                        })) || []),
                    ],
                },
            },
        });
        res.status(201).json({ success: true, data: newRoom });
    }
    catch (error) {
        console.error("[POST /api/room]", error);
        res.status(500).json({ success: false, message: "Internal Server Error" });
    }
}
export async function updateRoom(req, res) {
    try {
        const id = String(req.params.id);
        const { name, price, zoomLink, schedules, teachers, students, status } = req.body;
        const session = await auth.api.getSession({
            headers: toRequestHeaders(req.headers),
        });
        if (!session) {
            return res.status(401).json({ success: false, message: "Unauthorized" });
        }
        // Update Room basic info
        const updateData = {};
        if (name !== undefined)
            updateData.name = name;
        if (price !== undefined)
            updateData.price = Number(price);
        if (zoomLink !== undefined)
            updateData.zoomLink = zoomLink;
        if (status !== undefined)
            updateData.status = status;
        const updatedRoom = await prisma.room.update({
            where: { id },
            data: updateData,
        });
        // Handle schedules (replace all)
        if (schedules) {
            // First delete existing schedules (cascade deletes SubjectOnSchedule)
            await prisma.schedule.deleteMany({
                where: { roomId: id },
            });
            // Create new schedules with subjects
            // We can't use createMany for nested writes (SubjectOnSchedule), so we use a loop or Promise.all
            if (schedules.length > 0) {
                await Promise.all(schedules.map((s) => prisma.schedule.create({
                    data: {
                        roomId: id,
                        day: s.day,
                        startTime: s.startTime,
                        endTime: s.endTime,
                        subjectOnRooms: {
                            create: s.subjectId
                                ? s.subjectId
                                    .split(",")
                                    .map((id) => ({ subjectId: id.trim() }))
                                : [],
                        },
                    },
                })));
            }
        }
        // Handle participants
        if (teachers || students) {
            const currentUsers = await prisma.userOnRoom.findMany({
                where: { roomId: id },
            });
            const newTeacherIds = new Set(teachers || []);
            const newStudentIds = new Set(students || []);
            const toRemoveIds = [];
            // Identify removals
            for (const u of currentUsers) {
                if (u.role === "TEACHER") {
                    if (!newTeacherIds.has(u.userId)) {
                        toRemoveIds.push(u.id);
                    }
                    else {
                        newTeacherIds.delete(u.userId); // Already exists
                    }
                }
                else if (u.role === "STUDENT") {
                    if (!newStudentIds.has(u.userId)) {
                        toRemoveIds.push(u.id);
                    }
                    else {
                        newStudentIds.delete(u.userId); // Already exists
                    }
                }
            }
            // Remove
            if (toRemoveIds.length > 0) {
                await prisma.userOnRoom.deleteMany({
                    where: { id: { in: toRemoveIds } },
                });
            }
            // Add new
            const toCreate = [
                ...Array.from(newTeacherIds).map((uid) => ({
                    userId: String(uid),
                    role: "TEACHER",
                    roomId: id,
                })),
                ...Array.from(newStudentIds).map((uid) => ({
                    userId: String(uid),
                    role: "STUDENT",
                    roomId: id,
                })),
            ];
            if (toCreate.length > 0) {
                await prisma.userOnRoom.createMany({
                    data: toCreate,
                });
            }
        }
        res.json({ success: true, data: updatedRoom });
    }
    catch (error) {
        console.error("[PATCH /api/room/:id]", error);
        res.status(500).json({ success: false, message: "Internal Server Error" });
    }
}
export async function deleteRoom(req, res) {
    try {
        const id = String(req.params.id);
        const session = await auth.api.getSession({
            headers: toRequestHeaders(req.headers),
        });
        if (!session) {
            return res.status(401).json({ success: false, message: "Unauthorized" });
        }
        await prisma.room.delete({
            where: { id },
        });
        res.json({ success: true, message: "Room deleted successfully" });
    }
    catch (error) {
        console.error("[DELETE /api/room/:id]", error);
        res.status(500).json({ success: false, message: "Internal Server Error" });
    }
}
