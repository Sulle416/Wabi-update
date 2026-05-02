import { prisma } from "../lib/prisma";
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
export async function getAllSubjects(req, res) {
    try {
        const session = await auth.api.getSession({
            headers: toRequestHeaders(req.headers),
        });
        if (!session) {
            return res.status(401).json({ success: false, message: "Unauthorized" });
        }
        const subjects = await prisma.subject.findMany({
            orderBy: { name: "asc" },
        });
        res.json({ success: true, data: subjects });
    }
    catch (error) {
        console.error("[GET /api/subject]", error);
        res.status(500).json({ success: false, message: "Internal Server Error" });
    }
}
export async function createSubject(req, res) {
    try {
        const session = await auth.api.getSession({
            headers: toRequestHeaders(req.headers),
        });
        if (!session) {
            return res.status(401).json({ success: false, message: "Unauthorized" });
        }
        const { name, description } = req.body;
        if (!name) {
            return res
                .status(400)
                .json({ success: false, message: "Name is required" });
        }
        const subject = await prisma.subject.create({
            data: {
                name,
                description: description || "",
            },
        });
        res.json({ success: true, data: subject });
    }
    catch (error) {
        console.error("[POST /api/subject]", error);
        res.status(500).json({ success: false, message: "Internal Server Error" });
    }
}
export async function updateSubject(req, res) {
    try {
        const session = await auth.api.getSession({
            headers: toRequestHeaders(req.headers),
        });
        if (!session) {
            return res.status(401).json({ success: false, message: "Unauthorized" });
        }
        const id = String(req.params.id);
        const { name, description } = req.body;
        const subject = await prisma.subject.update({
            where: { id },
            data: {
                name,
                description,
            },
        });
        res.json({ success: true, data: subject });
    }
    catch (error) {
        console.error("[PUT /api/subject]", error);
        res.status(500).json({ success: false, message: "Internal Server Error" });
    }
}
export async function deleteSubject(req, res) {
    try {
        const session = await auth.api.getSession({
            headers: toRequestHeaders(req.headers),
        });
        if (!session) {
            return res.status(401).json({ success: false, message: "Unauthorized" });
        }
        const id = String(req.params.id);
        await prisma.subject.delete({
            where: { id },
        });
        res.json({ success: true, message: "Subject deleted successfully" });
    }
    catch (error) {
        console.error("[DELETE /api/subject]", error);
        res.status(500).json({ success: false, message: "Internal Server Error" });
    }
}
