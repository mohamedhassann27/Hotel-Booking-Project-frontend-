import z from "zod";

const registerSchema = z.object({
    name: z.string().min(5, "Name must be at least 5 characters long.").max(32, "Name cannot exceed 32 characters."),
    email: z.email("Please enter a valid email address."),
    password: z.string().min(5, "Password must be at least 5 characters long.").max(32, "Password cannot exceed 32 characters."),
});

export default registerSchema