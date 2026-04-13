"use client";
import { Controller, useForm } from "react-hook-form";
import { Button } from "@/components/ui/button";
import {
    Card,
    CardContent,
    CardDescription,
    CardFooter,
    CardHeader,
    CardTitle,
} from "@/components/ui/card";
import { Field, FieldGroup, FieldLabel } from "@/components/ui/field";
import { Input } from "@/components/ui/input";
import { signIn } from "next-auth/react";
import { useRouter } from "next/navigation";
import { useState } from "react";

export default function SignIn() {
    const form = useForm({
    defaultValues: {
    email: "",
    password: "",
    },
});
    const router = useRouter();
    const [isLoading, setIsLoading] = useState(false);
    const [error, setError] = useState<string | null>(null);

    async function onSubmit(data: any) {
    console.log(data);
    setIsLoading(true);
    setError(null);

    const response = await signIn("credentials", {
    email: data.email,
    password: data.password,
    redirect: false,
    });

    console.log(response);

    if (response?.ok) {
    router.push("/");
    } else{
    setError( response?.error || "Something went wrong");
    }
    setIsLoading(false);
    }

    return (
        <div className="container mx-auto py-10">
    <Card className="w-full sm:max-w-md mx-auto">
    <CardHeader>
        <CardTitle>Welcome Back!</CardTitle>
        <CardDescription>Sign In Using ur credentials.</CardDescription>
    </CardHeader>
    <CardContent>
        <form id="signin-form" onSubmit={form.handleSubmit(onSubmit)}>
        <FieldGroup>
            <Controller
            name="email"
            control={form.control}
            render={({ field, fieldState }) => (
                <Field data-invalid={fieldState.invalid}>
                <FieldLabel htmlFor="email">Email</FieldLabel>
                <Input
                    {...field}
                    id="email"
                    aria-invalid={fieldState.invalid}
                    placeholder="your-email@example.com"
                    // autoComplete="off"
                    type="email"
                />
                </Field>
            )}
            />
            <Controller
            name="password"
            control={form.control}
            render={({ field, fieldState }) => (
                <Field data-invalid={fieldState.invalid}>
                <FieldLabel htmlFor="password">
                    Password
                </FieldLabel>
                <Input
                    {...field}
                    id="password"
                    aria-invalid={fieldState.invalid}
                    placeholder="****************"
                    autoComplete="off"
                    type="password"
                />
                </Field>
            )}
            />
        </FieldGroup>
        </form>
    </CardContent>
    {error && (
                <p className="text-red-500 text-sm ps-5">{error}</p>
                )}
    <CardFooter>
        <Field orientation="horizontal" >
        <Button disabled={isLoading} type="submit" form="signin-form">
            {isLoading ? "Loading..." : "Submit"}
        </Button>
        </Field>
    </CardFooter>
    </Card>
    </div>
    );
}
