import {z} from 'zod';

export const signupPostSchema = z.object({
    firstname: z.string().min(1, "First name is required"),
    lastname: z.string().optional().min(1, "Last name is required"),
    email: z.string().email("Invalid email address"),
    password: z.string().min(6, "Password must be at least 6 characters long")
});