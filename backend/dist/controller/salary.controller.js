import { prisma } from "../lib/prisma";
import { calculateAttendanceDuration } from "../lib/utils";
import { auth } from "../lib/auth";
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
export const createSalary = async (req, res) => {
    try {
        const { userId, amount, month, year, currency } = req.body;
        console.log("Creating salary record:", {
            userId,
            amount,
            month,
            year,
            currency,
        });
        const salary = await prisma.salary.create({
            data: {
                userId,
                amount: parseFloat(amount.toString()),
                month: parseInt(month.toString()),
                year: parseInt(year.toString()),
                currency: currency || "ETB",
            },
        });
        return res.json({ success: true, data: salary });
    }
    catch (error) {
        console.error("Salary creation error:", error);
        return res
            .status(500)
            .json({ success: false, message: "Failed to record payment" });
    }
};
export const getSalaries = async (req, res) => {
    try {
        const { userId, month, year } = req.query;
        const where = {};
        if (userId)
            where.userId = userId;
        if (month)
            where.month = parseInt(month);
        if (year)
            where.year = parseInt(year);
        const salaries = await prisma.salary.findMany({
            where,
            include: {
                teacher: {
                    select: {
                        id: true,
                        name: true,
                        email: true,
                        image: true,
                    },
                },
            },
            orderBy: {
                createdAt: "desc",
            },
        });
        return res.json({ success: true, data: salaries });
    }
    catch (error) {
        console.error("Fetch salaries error:", error);
        return res
            .status(500)
            .json({ success: false, message: "Failed to fetch salary records" });
    }
};
export const updateSalary = async (req, res) => {
    try {
        const id = String(req.params.id);
        const { amount, month, year, currency } = req.body;
        const salary = await prisma.salary.update({
            where: { id },
            data: {
                amount: amount !== undefined ? parseFloat(amount.toString()) : undefined,
                month: month !== undefined ? parseInt(month.toString()) : undefined,
                year: year !== undefined ? parseInt(year.toString()) : undefined,
                currency,
            },
        });
        return res.json({ success: true, data: salary });
    }
    catch (error) {
        console.error("Salary update error:", error);
        return res
            .status(500)
            .json({ success: false, message: "Failed to update salary record" });
    }
};
export const deleteSalary = async (req, res) => {
    try {
        const id = String(req.params.id);
        await prisma.salary.delete({
            where: { id },
        });
        return res.json({
            success: true,
            message: "Salary record deleted",
        });
    }
    catch (error) {
        console.error("Salary deletion error:", error);
        return res
            .status(500)
            .json({ success: false, message: "Failed to delete salary record" });
    }
};
export const getSalaryStats = async (req, res) => {
    try {
        const monthQuery = req.query.month;
        const yearQuery = req.query.year;
        // Normalize to 0-indexed for Date operations
        // If monthQuery exists, we assume it's 1-indexed from UI
        const month = monthQuery ? parseInt(monthQuery) - 1 : new Date().getMonth();
        const year = yearQuery ? parseInt(yearQuery) : new Date().getFullYear();
        // Calculate dates for the month
        const startOfMonth = new Date(year, month, 1);
        const endOfMonth = new Date(year, month + 1, 0, 23, 59, 59, 999);
        // Fetch all teachers and their attendance for the month
        const teachers = await prisma.user.findMany({
            where: {
                role: {
                    name: {
                        in: ["teacher", "TEACHER", "Teacher"],
                    },
                },
            },
            include: {
                userOnRooms: {
                    where: {
                        role: "TEACHER",
                    },
                    include: {
                        room: {
                            include: {
                                schedules: true,
                            },
                        },
                        attendances: {
                            where: {
                                startAt: {
                                    gte: startOfMonth,
                                    lte: endOfMonth,
                                },
                            },
                        },
                    },
                },
                salaries: {
                    where: {
                        month: month + 1,
                        year: year,
                    },
                },
            },
        });
        const teacherSalaries = teachers.map((teacher) => {
            let totalMinutes = 0;
            let calculatedSalary = 0;
            const attendances = [];
            teacher.userOnRooms.forEach((uor) => {
                const roomPrice = Number(uor.room.price);
                const roomAttendanceCount = uor.attendances.length;
                calculatedSalary += roomPrice * roomAttendanceCount;
                uor.attendances.forEach((attendance) => {
                    const duration = calculateAttendanceDuration(attendance.startAt, uor.room.schedules);
                    totalMinutes += duration;
                    attendances.push({
                        id: attendance.id,
                        roomName: uor.room.name,
                        roomPrice: roomPrice,
                        startAt: attendance.startAt,
                        duration: parseFloat(duration.toFixed(2)),
                    });
                });
            });
            const totalHours = totalMinutes / 60;
            const paidSalary = teacher.salaries.reduce((acc, s) => acc + Number(s.amount), 0);
            return {
                id: teacher.id,
                name: teacher.name,
                email: teacher.email,
                image: teacher.image,
                totalHours: parseFloat(totalHours.toFixed(2)),
                totalMinutes: parseFloat(totalMinutes.toFixed(2)),
                calculatedSalary: parseFloat(calculatedSalary.toFixed(2)),
                paidSalary: parseFloat(paidSalary.toFixed(2)),
                balance: parseFloat((calculatedSalary - paidSalary).toFixed(2)),
                attendances: attendances.sort((a, b) => new Date(b.startAt).getTime() - new Date(a.startAt).getTime()),
            };
        });
        const showAll = req.query.all === "true";
        const filteredTeachers = showAll
            ? teacherSalaries
            : teacherSalaries.filter((t) => t.totalMinutes > 0 || t.paidSalary > 0);
        return res.json({
            success: true,
            data: filteredTeachers,
            stats: {
                totalHours: parseFloat(filteredTeachers.reduce((acc, t) => acc + t.totalHours, 0).toFixed(2)),
                totalProjected: parseFloat(filteredTeachers
                    .reduce((acc, t) => acc + t.calculatedSalary, 0)
                    .toFixed(2)),
                totalPaid: parseFloat(filteredTeachers.reduce((acc, t) => acc + t.paidSalary, 0).toFixed(2)),
            },
        });
    }
    catch (error) {
        console.error("Salary calculation error:", error);
        return res
            .status(500)
            .json({ success: false, message: "Failed to calculate salaries" });
    }
};
export const getMeYearlySalary = async (req, res) => {
    try {
        const year = req.query.year ? parseInt(req.query.year) : new Date().getFullYear();
        const session = await auth.api.getSession({
            headers: toRequestHeaders(req.headers),
        });
        if (!session) {
            return res.status(401).json({ success: false, message: "Unauthorized" });
        }
        const userId = session.user.id;
        // Fetch all salaries for the year
        const salaries = await prisma.salary.findMany({
            where: { userId, year },
        });
        // Fetch all attendance for the year
        const attendanceRecords = await prisma.userOnRoom.findMany({
            where: { userId },
            include: {
                room: { include: { schedules: true } },
                attendances: {
                    where: {
                        startAt: {
                            gte: new Date(year, 0, 1),
                            lte: new Date(year, 11, 31, 23, 59, 59),
                        },
                    },
                },
            },
        });
        const months = Array.from({ length: 12 }, (_, i) => {
            const monthNum = i + 1;
            const monthSalaries = salaries.filter((s) => s.month === monthNum);
            const paid = monthSalaries.reduce((acc, s) => acc + Number(s.amount), 0);
            let totalMinutes = 0;
            let earned = 0;
            attendanceRecords.forEach((uor) => {
                const roomPrice = Number(uor.room.price);
                const monthlyAttendances = uor.attendances.filter((att) => new Date(att.startAt).getMonth() === i);
                earned += roomPrice * monthlyAttendances.length;
                monthlyAttendances.forEach((att) => {
                    totalMinutes += calculateAttendanceDuration(att.startAt, uor.room.schedules);
                });
            });
            return {
                month: monthNum,
                earned: parseFloat(earned.toFixed(2)),
                paid: parseFloat(paid.toFixed(2)),
                minutes: parseFloat(totalMinutes.toFixed(2)),
                status: paid > 0 ? "PAID" : "NOT PAID",
            };
        });
        return res.json({ success: true, data: months, year });
    }
    catch (error) {
        console.error("Fetch yearly salary error:", error);
        return res.status(500).json({ success: false, message: "Internal Server Error" });
    }
};
