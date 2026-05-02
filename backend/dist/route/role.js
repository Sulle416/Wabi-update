import { Router } from "express";
import { prisma } from "../lib/prisma";
const roleRouter = Router();
// GET /role- Get all roles
roleRouter.get("/", async (req, res) => {
    try {
        const roles = await prisma.role.findMany({
            orderBy: { name: "asc" },
        });
        res.json({ success: true, data: roles });
    }
    catch (err) {
        console.error("[GET /role]", err);
        const errorMessage = err instanceof Error ? err.message : "Failed to fetch roles";
        res.status(500).json({ error: errorMessage });
    }
});
// POST /role - Create a new role
roleRouter.post("/", async (req, res) => {
    try {
        const { name, permission } = req.body;
        if (!name || !name.trim()) {
            return res.status(400).json({ error: "Role name is required" });
        }
        // Check if role already exists
        const existingRole = await prisma.role.findFirst({
            where: { name },
        });
        if (existingRole) {
            return res.status(409).json({ error: "Role already exists" });
        }
        const role = await prisma.role.create({
            data: {
                name,
                permission: permission || "",
            },
        });
        res.status(201).json({ success: true, data: role });
    }
    catch (err) {
        console.error("[POST /role]", err);
        const errorMessage = err instanceof Error ? err.message : "Failed to create role";
        res.status(500).json({ error: errorMessage });
    }
});
// PATCH /role/:id - Update a role
roleRouter.patch("/:id", async (req, res) => {
    try {
        const { id } = req.params;
        const { name, permission } = req.body;
        const role = await prisma.role.update({
            where: { id },
            data: {
                name,
                permission,
            },
        });
        res.json({ success: true, data: role });
    }
    catch (err) {
        console.error("[PATCH /role/:id]", err);
        const errorMessage = err instanceof Error ? err.message : "Failed to update role";
        res.status(500).json({ error: errorMessage });
    }
});
// DELETE /role/:id - Delete a role
roleRouter.delete("/:id", async (req, res) => {
    try {
        const { id } = req.params;
        // Check if role is assigned to any users
        const usersWithRole = await prisma.user.findFirst({
            where: { roleId: id },
        });
        if (usersWithRole) {
            return res.status(400).json({
                error: "Cannot delete role: It is assigned to one or more users",
            });
        }
        await prisma.role.delete({
            where: { id },
        });
        res.json({ success: true });
    }
    catch (err) {
        console.error("[DELETE /role/:id]", err);
        const errorMessage = err instanceof Error ? err.message : "Failed to delete role";
        res.status(500).json({ error: errorMessage });
    }
});
export { roleRouter };
