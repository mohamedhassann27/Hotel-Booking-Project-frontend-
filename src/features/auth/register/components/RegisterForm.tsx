"use client";

import { zodResolver } from "@hookform/resolvers/zod";
import { Controller, useForm } from "react-hook-form";
// import { toast } from "sonner";
import * as z from "zod";
import { Button } from "@/components/ui/button";
import { Field, FieldDescription, FieldError, FieldGroup, FieldLabel, FieldSeparator,
} from "@/components/ui/field";
import { Input } from "@/components/ui/input";
import GoogleSVG from "../../login/components/googleSVG";
import Link from "next/link";
import registerSchema from "../../schemas/registerSchema";
import registerAction from "@/actions/registerAction";
import { useRouter } from "next/navigation";
import { toast } from "sonner";
import {useTranslations} from 'next-intl';



export function RegisterForm() {

    const router = useRouter();

    const form = useForm<z.infer<typeof registerSchema>>({
        resolver: zodResolver(registerSchema),
        defaultValues: {
        name: "",
        email: "",
        password: "",
        },
    });

    async function onSubmit(data: z.infer<typeof registerSchema>) {
        try{
            const result= await registerAction(data);
            if(!result?.success){
                return toast.error(result.message, {position: "top-center"});
            }
            toast.success("Registration successful! You are now logged in.", {position: "top-center"});
            setTimeout(()=> router.replace("/"), 1000)
            // router.replace("/")
        }catch(error){
            console.error("Error during registration:", error);
            return toast.error("An error occurred during registration. Please try again later.", {position: "top-center"});
        }
        // console.log(data);
    }

    const t= useTranslations('auth.register')
    return (
        <div className="py-1">
            <div className="mb-6">
                <h2 className="text-3xl font-bold mb-1">{t('title')}</h2>
                <p>{t('description')}</p>
            </div>

            <form id="form-rhf-demo" onSubmit={form.handleSubmit(onSubmit)}>
            <FieldGroup className="gap-3.5">
                <Controller
                name="name"
                control={form.control}
                render={({ field, fieldState }) => (
                    <Field data-invalid={fieldState.invalid}>
                    <FieldLabel htmlFor="form-rhf-demo-name">{t('nameLabel')}</FieldLabel>
                    <Input
                        {...field}
                        id="form-rhf-demo-name"
                        aria-invalid={fieldState.invalid}
                        placeholder={t('namePlaceholder')}
                        // autoComplete="off"
                        type="text"
                        className="py-4.5 text-lg"
                    />
                    {fieldState.invalid && (
                        <FieldError errors={[fieldState.error]} />
                    )}
                    </Field>
                )}
                />
                <Controller
                name="email"
                control={form.control}
                render={({ field, fieldState }) => (
                    <Field data-invalid={fieldState.invalid}>
                    <FieldLabel htmlFor="form-rhf-demo-email">{t('emailLabel')}</FieldLabel>
                    <Input
                        {...field}
                        id="form-rhf-demo-email"
                        aria-invalid={fieldState.invalid}
                        placeholder={t('emailPlaceholder')}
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
                        <FieldLabel htmlFor="form-rhf-demo-password">{t('passwordLabel')}</FieldLabel>
                        <a href="#" className="ml-auto inline-block text-sm underline-offset-4 hover:underline">
                            {t('forgotPassword')}
                        </a>
                        </div>
                    <Input
                        {...field}
                        id="form-rhf-demo-password"
                        aria-invalid={fieldState.invalid}
                        placeholder={t('passwordPlaceholder')}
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
                        {form.formState.isSubmitting ? t('submitting') : t('submit')}
                    </Button>
                </Field>
                <FieldSeparator className="my-0.2">
                    {t('orContinueWith')}
                </FieldSeparator>
                <Field>
                    <Button variant="outline" type="button" className="py-4.5 text-lg cursor-pointer">
                        <GoogleSVG className="size-5" />
                        {t('google')}
                    </Button>
                    <FieldDescription className="text-center">
                        {t('haveAccount')}
                        <Link href="/auth/login" className="underline underline-offset-4">
                            {t('signIn')}
                        </Link>
                    </FieldDescription>
                </Field>
            </FieldGroup>
            </form>
        </div>
    );
}
