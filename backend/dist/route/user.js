import { Router } from "express";
import { validate } from "../lib/utils";
import { userSchema } from "../schema/user";
import { auth } from "@/backend/lib/auth";
import { prisma } from "../lib/prisma";
const userRouter = Router();
// GET /user - Get all users
userRouter.get("/", async (req, res) => {
    try {
        const users = await prisma.user.findMany({
            include: {
                role: true,
            },
        });
        res.json({ success: true, data: users });
    }
    catch (err) {
        console.error("[GET /user]", err);
        const errorMessage = err instanceof Error ? err.message : "Failed to fetch users";
        res.status(500).json({ error: errorMessage });
    }
});
// POST /user - Create a new staff member
userRouter.post("/", validate(userSchema, "body"), async (req, res) => {
    try {
        const { name, username, email, phoneNumber, role } = req.body;
        const signUpEmail = email ?? `251${phoneNumber}@gmail.com`;
        const signUpPhone = phoneNumber ? `251${phoneNumber}` : undefined;
        const { user } = await auth.api.signUpEmail({
            body: {
                name,
                email: signUpEmail,
                username,
                phoneNumber: signUpPhone,
                displayUsername: name,
                password: crypto.randomUUID(), // Random password - user can reset via magic link
            },
        });
        // Find the role by name and assign it to the user
        const targetRole = await prisma.role.findFirst({
            where: { name: role },
        });
        if (!targetRole) {
            return res.status(404).json({ error: "Role not found" });
        }
        await prisma.user.update({
            where: { id: user.id },
            data: { roleId: targetRole.id },
        });
        res.status(201).json({ success: true, userId: user.id });
    }
    catch (err) {
        console.error("[POST /user]", err);
        const errorMessage = err instanceof Error ? err.message : "Failed to add staff member.";
        res.status(500).json({ error: errorMessage });
    }
});
// PATCH /user - Update staff member role
userRouter.patch("/:id", async (req, res) => {
    try {
        const { role, ...data } = req.body;
        // Update user fields
        if (Object.keys(data).length > 0) {
            await prisma.user.update({
                where: { id: req.params.id },
                data: { ...data },
            });
        }
        // Update role if provided
        if (role) {
            const targetRole = await prisma.role.findFirst({
                where: { name: role },
            });
            if (!targetRole) {
                return res.status(404).json({ error: "Role not found" });
            }
            await prisma.user.update({
                where: { id: req.params.id },
                data: { roleId: targetRole.id },
            });
        }
        res.status(201).json({ success: true });
    }
    catch (err) {
        console.error("[PATCH /user]", err);
        const errorMessage = err instanceof Error ? err.message : "Failed to update role.";
        res.status(500).json({ error: errorMessage });
    }
});
// DELETE /user - delete a staff member
userRouter.delete("/:id", async (req, res) => {
    try {
        await prisma.user.delete({ where: { id: req.params.id } });
        res.json({ success: true });
    }
    catch (err) {
        console.error("[DELETE /user/<id>]", err);
        const errorMessage = err instanceof Error ? err.message : "Failed to delete user";
        res.status(500).json({ error: errorMessage });
    }
});
export { userRouter };
