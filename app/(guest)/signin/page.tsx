"use client";

import { useState } from "react";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { z } from "zod";
import { useRouter, useSearchParams } from "next/navigation";
import { toast } from "sonner";
import { Loader2, Mail, Lock, ArrowRight, Eye, EyeOff } from "lucide-react";
import { authClient } from "@/lib/auth-client";
import { Button } from "@/components/ui/button";
import { Form } from "@/components/ui/form";
import { InputField } from "@/components/ui/input-field";
import {
  Card,
  CardContent,
  CardDescription,
  CardFooter,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";

const signInSchema = z.object({
  email: z.email("Please enter a valid email address"),
  password: z.string().min(6, "Password must be at least 6 characters"),
});

type SignInFormValues = z.infer<typeof signInSchema>;

const portalCredentials = {
  staff: {
    label: "Staff Dashboard",
    email: "manager@wabi.com",
    password: "password123",
  },
  teacher: {
    label: "Tutor Portal",
    email: "at.abdelkerim@gmail.com",
    password: "password123",
  },
  student: {
    label: "Student Portal",
    email: "student@wabi.com",
    password: "password123",
  },
};

export default function SignInPage() {
  const router = useRouter();
  const searchParams = useSearchParams();
  const portal = searchParams.get("portal");
  const suggestedCredentials =
    portal === "staff" || portal === "teacher" || portal === "student"
      ? portalCredentials[portal]
      : null;
  const [isLoading, setIsLoading] = useState(false);
  const [showPassword, setShowPassword] = useState(false);

  const form = useForm<SignInFormValues>({
    resolver: zodResolver(signInSchema),
    defaultValues: {
      email: suggestedCredentials?.email ?? "",
      password: suggestedCredentials?.password ?? "",
    },
  });

  async function onSubmit(data: SignInFormValues) {
    setIsLoading(true);

    try {
      const { error } = await authClient.signIn.email({ ...data });
      if (error) {
        toast.error(
          error.message || "Failed to sign in. Please check your credentials.",
        );
        return;
      }
      toast.success("Signed in successfully!");
      router.refresh();
    } catch {
      toast.error("An unexpected error occurred. Please try again.");
    } finally {
      setIsLoading(false);
    }
  }

  return (
    <div className="min-h-screen flex items-center justify-center bg-zinc-50 dark:bg-zinc-950 p-4 relative overflow-hidden">
      {/* Abstract Background Decoration */}
      <div className="absolute inset-0 bg-[linear-gradient(to_right,#80808012_1px,transparent_1px),linear-gradient(to_bottom,#80808012_1px,transparent_1px)] bg-[size:24px_24px]"></div>
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[600px] h-[600px] bg-blue-500/10 dark:bg-blue-500/20 rounded-full blur-[100px] pointer-events-none"></div>

      <div className="w-full max-w-md relative z-10 animate-in fade-in zoom-in-95 duration-500">
        <Card className="border shadow-2xl bg-white/60 dark:bg-zinc-900/60 backdrop-blur-xl">
          <CardHeader className="space-y-3 pb-6 text-center">
            <div className="w-14 h-14 mx-auto bg-zinc-900 dark:bg-zinc-100 rounded-2xl flex items-center justify-center shadow-lg">
              <Lock className="w-7 h-7 text-white dark:text-zinc-900" />
            </div>
            <div>
              <CardTitle className="text-3xl font-bold tracking-tight text-zinc-900 dark:text-zinc-50">
                Welcome back
              </CardTitle>
              <CardDescription className="text-zinc-500 dark:text-zinc-400 mt-2 text-sm leading-relaxed">
                Enter your credentials to securely access your account
              </CardDescription>
            </div>
          </CardHeader>

          <CardContent>
            <Form {...form}>
              <form
                onSubmit={form.handleSubmit(onSubmit)}
                className="space-y-5"
              >
                <InputField
                  control={form.control}
                  name="email"
                  placeholder="name@example.com"
                  startContent={<Mail />}
                />
                <InputField
                  control={form.control}
                  name="password"
                  type={showPassword ? "text" : "password"}
                  placeholder="••••••••"
                  startContent={<Lock />}
                  endContent={
                    <Button
                      variant="ghost"
                      size={"icon-sm"}
                      type="button"
                      onClick={() => setShowPassword((prev) => !prev)}
                    >
                      {showPassword ? <EyeOff /> : <Eye />}
                    </Button>
                  }
                />

                <Button
                  type="submit"
                  className="w-full mt-4"
                  disabled={isLoading}
                >
                  {isLoading ? (
                    <Loader2 className="mr-2 h-5 w-5 animate-spin" />
                  ) : (
                    <>
                      Sign In
                      <ArrowRight className="ml-2 h-4 w-4" />
                    </>
                  )}
                </Button>

                <div className="py-2 flex gap-2 items-center ">
                  <hr className="flex-1" />
                  <span className="">or</span>
                  <hr className="flex-1" />
                </div>

                <Button
                  type="button"
                  className="w-full bg-sky-500/10 hover:bg-sky-500/10 text-sky-500 hover:text-sky-500 "
                  onClick={async () => {
                    await authClient.signIn.social({
                      provider: "zoom",
                      callbackURL: window.location.href,
                    });
                  }}
                >
                  Signin With Zoom
                </Button>
              </form>
            </Form>
          </CardContent>

          <CardFooter className="pt-2 pb-6 justify-center text-sm text-zinc-500 dark:text-zinc-400">
            Don&apos;t have an account?{" "}
            <a
              href="/signup"
              className="ml-1 text-blue-600 hover:text-blue-700 dark:text-blue-400 dark:hover:text-blue-300 font-semibold hover:underline transition-all"
            >
              Sign up
            </a>
          </CardFooter>
        </Card>
      </div>
    </div>
  );
}
