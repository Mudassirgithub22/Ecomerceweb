import {z} from 'zod';

export const zSchema =z.object({
    email: z
    .string()
    .email("Invalid email format")
    .min(5, "Email is too short"),

    name: z
    .string()
    .min(3, "Name must be at least 3 characters")
    .max(50, "Name must be less than 50 characters"),
    
    confirmPassword: z
    .string()
    .min(6, "Confirm Password must be at least 6 characters"),

  password: z
    .string()
    .min(8, "Password must be at least 8 characters long")
    .max(20, "Password must not exceed 20 characters")
    .regex(/[A-Z]/, "Password must contain at least one uppercase letter")
    .regex(/[a-z]/, "Password must contain at least one lowercase letter")
    .regex(/[0-9]/, "Password must contain at least one number")
    .regex(/[^A-Za-z0-9]/, "Password must contain one special character"),
})