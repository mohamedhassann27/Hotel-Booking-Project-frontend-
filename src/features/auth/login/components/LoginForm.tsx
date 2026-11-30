"use client";

import { zodResolver } from "@hookform/resolvers/zod";
import { Controller, useForm } from "react-hook-form";
// import { toast } from "sonner";
import * as z from "zod";
import { Button } from "@/components/ui/button";
import { Field, FieldDescription, FieldError, FieldGroup, FieldLabel, FieldSeparator,
} from "@/components/ui/field";
import { Input } from "@/components/ui/input";
import GoogleSVG from "./googleSVG";
import Link from "next/link";
import { signIn } from "next-auth/react";
import { useRouter } from "next/navigation";
import { toast } from "sonner";
// import { toast } from "sonner"


const formSchema = z.object({
    email: z.email("Please enter a valid email address."),
    password: z.string().min(5, "Password must be at least 5 characters long.").max(32, "Password cannot exceed 32 characters."),
});

export function LoginForm() {

    const router = useRouter();

    const form = useForm<z.infer<typeof formSchema>>({
        resolver: zodResolver(formSchema),
        defaultValues: {
        email: "",
        password: "",
        },
    });

    async function onSubmit(data: z.infer<typeof formSchema>) {
        try{
            const result= await signIn("credentials", {
                email: data.email,
                password: data.password,
                redirect: false
            })
            if(result?.error){
                return toast.error("Invalid email or password.", {position: "top-center"})
                // return alert(result.error)
            }
            toast.success("Login successful!", {position: "top-center"})
            router.replace("/")
        }catch(error){
            console.error("Error during login:", error);
            return toast.error("An error occurred during login. Please try again later.", {position: "top-center"})
        }
    }
    return (
        <>
            <div className="mb-5">
                <h2 className="text-3xl font-bold">Welcome back</h2>
                <p> Enter your email below to login to your account.</p>
            </div>

            <form id="form-rhf-demo" onSubmit={form.handleSubmit(onSubmit)}>
            <FieldGroup>
                <Controller
                name="email"
                control={form.control}
                render={({ field, fieldState }) => (
                    <Field data-invalid={fieldState.invalid}>
                    <FieldLabel htmlFor="form-rhf-demo-email">Email</FieldLabel>
                    <Input
                        {...field}
                        id="form-rhf-demo-email"
                        aria-invalid={fieldState.invalid}
                        placeholder="mohamed@example.com"
                        // autoComplete="off"
                        type="email"
                        className="py-4.5 text-lg"
                    />
                    {fieldState.invalid && (
                        <FieldError errors={[fieldState.error]} />
                    )}
                    </Field>
                )}
                />
                <Controller
                name="password"
                control={form.control}
                render={({ field, fieldState }) => (
                    <Field data-invalid={fieldState.invalid}>
                    <div className="flex items-center">
                        <FieldLabel htmlFor="form-rhf-demo-password">Password</FieldLabel>
                        <a href="#" className="ml-auto inline-block text-sm underline-offset-4 hover:underline">
                            Forgot your password?
                        </a>
                        </div>
                    <Input
                        {...field}
                        id="form-rhf-demo-password"
                        aria-invalid={fieldState.invalid}
                        placeholder="Enter your password"
                        // autoComplete="off"
                        type="password"
                        className="py-4.5 text-lg"
                    />
                    {fieldState.invalid && (
                        <FieldError errors={[fieldState.error]} />
                    )}
                    </Field>
                )}
                />
                <Field>
                    <Button type="submit" disabled={form.formState.isSubmitting} className="py-5 text-lg cursor-pointer disabled:pointer-events-auto disabled:cursor-not-allowed disabled:opacity-50">
                        {form.formState.isSubmitting ? "Submitting..." : "Login"}
                    </Button>
                </Field>
                <FieldSeparator className="my-1">
                    Or continue with
                </FieldSeparator>
                <Field>
                    <Button onClick={async () => await signIn("google")} variant="outline" type="button" className="py-4.5 text-lg cursor-pointer">
                        <GoogleSVG className="size-5" />
                    Login with Google
                    </Button>
                    <FieldDescription className="text-center">
                        Don&apos;t have an account?{" "}
                        <Link href="/auth/register" className="underline underline-offset-4">
                        Sign up
                        </Link>
                    </FieldDescription>
                </Field>
            </FieldGroup>
            </form>
        {/* // </CardContent> */}
        {/* // </Card> */}
        </>
    );
}
