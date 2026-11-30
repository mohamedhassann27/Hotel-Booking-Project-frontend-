import z from "zod";
import registerSchema from "../../schemas/registerSchema";

type RegisterFormData = z.infer<typeof registerSchema>;

export default RegisterFormData;