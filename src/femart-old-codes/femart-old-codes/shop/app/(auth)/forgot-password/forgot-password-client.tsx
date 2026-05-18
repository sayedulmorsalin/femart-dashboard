"use client";

import Link from "next/link";
import { useState, useEffect } from "react";
import { ArrowLeft, Mail, ChevronRight, CheckCircle2, Loader2 } from "lucide-react";
import { sendPasswordResetEmail } from "firebase/auth";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { getFirebaseAuthMessage } from "@/lib/auth-errors";
import { auth } from "@/lib/firebase";

export default function ForgotPasswordClient() {
  const [mounted, setMounted] = useState(false);
  const [email, setEmail] = useState("");
  const [isLoading, setIsLoading] = useState(false);
  const [isSubmitted, setIsSubmitted] = useState(false);
  const [error, setError] = useState("");

  useEffect(() => setMounted(true), []);

  if (!mounted) {
    return (
      <div className="flex min-h-screen items-center justify-center bg-background">
        <Loader2 className="size-8 animate-spin text-primary/20" />
      </div>
    );
  }

  const handleSubmit = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    setIsLoading(true);
    setError("");

    try {
      await sendPasswordResetEmail(auth, email.trim().toLowerCase(), {
        url: `${window.location.origin}/login`,
      });
      setIsSubmitted(true);
    } catch (err) {
      setError(getFirebaseAuthMessage(err));
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <div className="flex min-h-screen items-center justify-center bg-gray-50 px-4 py-12 dark:bg-gray-950 sm:px-6 lg:px-8">
      {/* Background Decorative Elements */}
      <div className="absolute inset-0 overflow-hidden pointer-events-none">
        <div className="absolute top-[10%] left-[20%] size-[30%] rounded-full bg-orange-500/5 blur-[100px]" />
        <div className="absolute bottom-[20%] right-[10%] size-[40%] rounded-full bg-purple-500/10 blur-[120px]" />
      </div>

      <div className="relative w-full max-w-md space-y-8">
        {/* Back Link */}
        <Link 
          href="/login" 
          className="inline-flex items-center gap-2 text-sm font-medium text-gray-500 transition-colors hover:text-purple-600 dark:text-gray-400 dark:hover:text-purple-400"
        >
          <ArrowLeft className="size-4" />
          Back to login
        </Link>

        {/* Card */}
        <div className="rounded-3xl border border-gray-100 bg-white p-8 shadow-2xl shadow-purple-500/5 dark:border-gray-800 dark:bg-gray-900 sm:p-10">
          {!isSubmitted ? (
            <>
              <div className="text-center">
                <h2 className="text-2xl font-extrabold tracking-tight text-gray-900 dark:text-gray-100 sm:text-3xl">
                  Forgot Password?
                </h2>
                <p className="mt-3 text-sm text-gray-600 dark:text-gray-400">
                  Enter your email address and we&apos;ll send you a link to reset your password.
                </p>
              </div>

              <form className="mt-8 space-y-6" onSubmit={handleSubmit}>
                <div className="space-y-2">
                  <label className="text-sm font-bold text-gray-700 dark:text-gray-300" htmlFor="email">
                    Email Address
                  </label>
                  <div className="relative">
                    <Mail className="absolute left-3 top-1/2 size-5 -translate-y-1/2 text-gray-400" />
                    <Input 
                      id="email"
                      type="email" 
                      value={email}
                      onChange={(event) => setEmail(event.target.value)}
                      placeholder="name@example.com"
                      className="h-12 pl-10 border-gray-100 bg-gray-50 focus:bg-white dark:border-gray-800 dark:bg-gray-800"
                      required
                    />
                  </div>
                </div>

                {error ? (
                  <div className="rounded-xl border border-red-200 bg-red-50 p-3 text-sm text-red-700 dark:border-red-900 dark:bg-red-950 dark:text-red-200">
                    {error}
                  </div>
                ) : null}

                <Button 
                  type="submit" 
                  className="group h-12 w-full bg-v-rose text-base font-bold text-white shadow-xl shadow-v-rose/20 transition-all hover:scale-[1.02] hover:bg-v-rose/90 active:scale-[0.98] dark:shadow-none"
                  disabled={isLoading}
                >
                  {isLoading ? (
                    <>
                      <Loader2 className="mr-2 size-5 animate-spin" />
                      Sending link...
                    </>
                  ) : (
                    "Send Reset Link"
                  )}
                  {!isLoading && <ChevronRight className="ml-1 size-4 transition-transform group-hover:translate-x-1" />}
                </Button>
              </form>
            </>
          ) : (
            <div className="text-center">
              <div className="mx-auto flex size-20 items-center justify-center rounded-full bg-green-50 dark:bg-green-900/20">
                <CheckCircle2 className="size-10 text-green-500" />
              </div>
              <h2 className="mt-6 text-2xl font-extrabold tracking-tight text-gray-900 dark:text-gray-100">
                Check Your Email
              </h2>
              <p className="mt-3 text-sm text-gray-600 dark:text-gray-400">
                We&apos;ve sent a password reset link to {email}. Please check your inbox and spam folder.
              </p>
              <Link href="/login">
                <Button variant="outline" className="mt-8 h-12 w-full rounded-xl border-gray-100 hover:bg-gray-50 dark:border-gray-800 dark:hover:bg-gray-800">
                  Return to Login
                </Button>
              </Link>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
