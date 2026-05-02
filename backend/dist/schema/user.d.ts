import z from "zod";
export declare const userSchema: z.ZodObject<{
    name: z.ZodString;
    username: z.ZodOptional<z.ZodString>;
    email: z.ZodOptional<z.ZodEmail>;
    phoneNumber: z.ZodString;
    role: z.ZodString;
}, z.core.$strip>;
export type UserSchema = z.infer<typeof userSchema>;
