import { z } from "zod";
import { roleEnum } from "../../db/schema.ts";

export const createUserSchema = z.object({
    name: z.string().min(1).max(150),
    lastname: z.string().min(1).max(150),
    username: z.string().min(1).max(30),
    password: z.string().min(6).max(255),
    role: z.enum(roleEnum.enumValues).optional(),
})


export const updateUserSchema = createUserSchema.partial();

export const userIdSchema = z.object({
    id: z.uuidv7(),
})