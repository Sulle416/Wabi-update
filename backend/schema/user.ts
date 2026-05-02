import z from "zod";

export const userSchema = z.object({
  name: z.string().min(2, "Name is too short"),
  username: z.string().trim().optional(),
  email: z
    .email({ error: "Please provide a legitimate professional email" })
    .optional(),
  phoneNumber: z.string().regex(/^[1-9]\d{8}$/, "Invalid phone number"),
  role: z.string().nonempty("A role must be assigned"),
});

export type UserSchema = z.infer<typeof userSchema>;
