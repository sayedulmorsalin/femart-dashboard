"use client";

import Link from "next/link";
import { useRouter } from "next/navigation";
import { useCallback, useEffect, useState } from "react";
import { ArrowLeft, CheckCircle2, Mail, Lock, Eye, EyeOff, Loader2, Send } from "lucide-react";
import {
  GoogleAuthProvider,
  isSignInWithEmailLink,
  sendSignInLinkToEmail,
  signInWithEmailAndPassword,
  signInWithEmailLink,
  signInWithPopup,
} from "firebase/auth";
import { Button } from "@/components/ui/button";
import { GoogleIcon } from "@/components/google-icon";
import { Input } from "@/components/ui/input";
import { getFirebaseAuthMessage } from "@/lib/auth-errors";
import { auth } from "@/lib/firebase";
import { motion } from "framer-motion";

const emailStorageKey = "femartEmailForSignIn";

export default function LoginClient() {
  const [mounted, setMounted] = useState(false);
  const router = useRouter();
  const [mode, setMode] = useState<"password" | "link">("password");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [showPassword, setShowPassword] = useState(false);
  const [isLoading, setIsLoading] = useState(false);
  const [socialLoading, setSocialLoading] = useState<"google" | null>(null);
  const [needsReturnEmail, setNeedsReturnEmail] = useState(false);
  const [message, setMessage] = useState("");
  const [error, setError] = useState("");

  useEffect(() => setMounted(true), []);

  const clearStatus = () => {
    setMessage("");
    setError("");
  };

  const completeEmailLinkSignIn = useCallback(async (signInEmail: string) => {
    setIsLoading(true);
    setError("");

    try {
      await signInWithEmailLink(auth, signInEmail, window.location.href);
      window.localStorage.removeItem(emailStorageKey);
      setNeedsReturnEmail(false);
      router.push("/");
    } catch (err) {
      setError(getFirebaseAuthMessage(err));
    } finally {
      setIsLoading(false);
    }
  }, [router]);

  useEffect(() => {
    if (!isSignInWithEmailLink(auth, window.location.href)) {
      return;
    }

    const storedEmail = window.localStorage.getItem(emailStorageKey);

    queueMicrotask(() => {
      setMode("link");

      if (!storedEmail) {
        setNeedsReturnEmail(true);
        setMessage("Enter the same email you used so we can finish signing you in.");
        return;
      }

      completeEmailLinkSignIn(storedEmail);
    });
  }, [completeEmailLinkSignIn]);

  if (!mounted) {
    return (
      <div className="flex min-h-screen items-center justify-center bg-background">
        <Loader2 className="size-8 animate-spin text-primary/20" />
      </div>
    );
  }

  const handlePasswordSignIn = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    setIsLoading(true);
    clearStatus();

    try {
      await signInWithEmailAndPassword(auth, email.trim().toLowerCase(), password);
      router.push("/");
    } catch (err) {
      setError(getFirebaseAuthMessage(err));
    } finally {
      setIsLoading(false);
    }
  };

  const handleSendLink = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    setIsLoading(true);
    clearStatus();

    try {
      const normalizedEmail = email.trim().toLowerCase();

      await sendSignInLinkToEmail(auth, normalizedEmail, {
        url: `${window.location.origin}/login`,
        handleCodeInApp: true,
      });

      window.localStorage.setItem(emailStorageKey, normalizedEmail);
      setMessage("Check your inbox. We sent you a secure sign-in link.");
    } catch (err) {
      setError(getFirebaseAuthMessage(err));
    } finally {
      setIsLoading(false);
    }
  };

  const handleCompleteSignIn = (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    completeEmailLinkSignIn(email.trim().toLowerCase());
  };

  const handleSocialSignIn = async (providerName: "google") => {
    setSocialLoading(providerName);
    clearStatus();

    try {
      const provider = new GoogleAuthProvider();

      await signInWithPopup(auth, provider);
      router.push("/");
    } catch (err) {
      setError(getFirebaseAuthMessage(err));
    } finally {
      setSocialLoading(null);
    }
  };

  const isLinkMode = mode === "link" || needsReturnEmail;

  return (
    <div className="relative flex min-h-[100dvh] items-center justify-center bg-background px-4 py-12">
      {/* Background Elements */}
      <div className="absolute inset-0 overflow-hidden pointer-events-none">
        <div className="absolute -top-[10%] -left-[10%] size-[50%] rounded-full bg-primary/20 blur-[120px]" />
        <div className="absolute -bottom-[10%] -right-[10%] size-[50%] rounded-full bg-accent/20 blur-[120px]" />
      </div>

      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.8, ease: "easeOut" }}
        className="relative w-full max-w-[420px] space-y-10"
      >
        {/* Header Section */}
        <div className="text-center space-y-4">
          <Link
            href="/"
            className="group inline-flex items-center gap-3 text-[10px] font-bold uppercase tracking-[0.3em] text-muted-foreground transition-colors hover:text-primary mb-4"
          >
            <ArrowLeft className="size-4 transition-transform group-hover:-translate-x-1" />
            Return to boutique
          </Link>

          <h2 className="font-serif text-2xl font-bold tracking-tight text-primary leading-tight">
            Welcome back
          </h2>
          <p className="text-sm font-medium text-foreground/70">
            Sign in to access your curated collection.
          </p>
        </div>

        {/* Card */}
        <div className="rounded-[2.5rem] border border-border/50 bg-background p-10 shadow-[0_32px_64px_-16px_rgba(0,0,0,0.08)]">
          {/* Auth Mode Toggle */}
          <div className="mb-10 grid grid-cols-2 rounded-2xl bg-secondary/50 p-1.5">
            <button
              type="button"
              onClick={() => {
                setMode("password");
                setNeedsReturnEmail(false);
                clearStatus();
              }}
              className={`rounded-xl py-3 text-[10px] font-bold uppercase tracking-widest transition-all ${!isLinkMode
                ? "bg-background text-primary shadow-sm"
                : "text-foreground/60 hover:text-primary"
                }`}
            >
              Password
            </button>
            <button
              type="button"
              onClick={() => {
                setMode("link");
                clearStatus();
              }}
              className={`rounded-xl py-3 text-[10px] font-bold uppercase tracking-widest transition-all ${isLinkMode
                ? "bg-background text-primary shadow-sm"
                : "text-foreground/60 hover:text-primary"
                }`}
            >
              Start With Link
            </button>
          </div>


          {/* Social Login - Primary */}
          <Button
            type="button"
            variant="outline"
            className="h-14 w-full rounded-2xl border-border/50  text-[11px] font-bold uppercase tracking-[0.2em] transition-all  bg-secondary/70 active:scale-95"
            disabled={isLoading || socialLoading !== null}
            onClick={() => handleSocialSignIn("google")}
          >
            {socialLoading === "google" ? (
              <Loader2 className="mr-2 size-4 animate-spin" />
            ) : (
              <GoogleIcon className="mr-3 size-4" />
            )}
            Continue with Google
          </Button>

          {/* Divider */}
          <div className="relative my-10">
            <div className="absolute inset-0 flex items-center">
              <div className="w-full border-t border-border/50"></div>
            </div>
            <div className="relative flex justify-center text-[9px] font-bold uppercase tracking-[0.3em]">
              <span className="bg-background px-4 text-foreground/70">Or use email</span>
            </div>
          </div>


          <form
            className="space-y-8"
            onSubmit={
              needsReturnEmail ? handleCompleteSignIn : isLinkMode ? handleSendLink : handlePasswordSignIn
            }
          >
            <div className="space-y-6">
              {/* Email */}
              <div className="space-y-3">
                <label className="text-[10px] font-bold uppercase tracking-[0.2em] text-primary/70 pl-1" htmlFor="email">
                  Email Address
                </label>
                <div className="relative group">
                  <Mail className="absolute left-4 top-1/2 size-4 -translate-y-1/2 text-muted-foreground group-focus-within:text-primary transition-colors" />
                  <Input
                    id="email"
                    type="email"
                    value={email}
                    onChange={(event) => setEmail(event.target.value)}
                    placeholder="your@email.com"
                    className="h-14 rounded-2xl border-border bg-secondary/50 pl-12 focus:bg-background focus:ring-1 focus:ring-primary/50 transition-all"
                    required
                  />
                </div>
              </div>

              {!isLinkMode ? (
                <div className="space-y-3">
                  <div className="flex items-center justify-between pl-1">
                    <label className="text-[10px] font-bold uppercase tracking-[0.2em] text-primary/70" htmlFor="password">
                      Password
                    </label>
                    <Link href="/forgot-password" title="Forgot password" className="text-[9px] font-bold uppercase tracking-widest text-primary/70 transition-colors hover:text-primary">
                      Forgot?
                    </Link>
                  </div>
                  <div className="relative group">
                    <Lock className="absolute left-4 top-1/2 size-4 -translate-y-1/2 text-muted-foreground group-focus-within:text-primary transition-colors" />
                    <Input
                      id="password"
                      type={showPassword ? "text" : "password"}
                      value={password}
                      onChange={(event) => setPassword(event.target.value)}
                      placeholder="••••••••"
                      className="h-14 rounded-2xl border-border bg-secondary/50 pl-12 pr-12 focus:bg-background focus:ring-1 focus:ring-primary/50 transition-all"
                      required
                    />
                    <button
                      type="button"
                      onClick={() => setShowPassword(!showPassword)}
                      className="absolute right-4 top-1/2 -translate-y-1/2 text-muted-foreground/40 hover:text-primary transition-colors"
                    >
                      {showPassword ? <EyeOff className="size-4" /> : <Eye className="size-4" />}
                    </button>
                  </div>
                </div>
              ) : null}
            </div>

            {message ? (
              <div className="flex gap-3 rounded-2xl border border-primary/50 bg-primary/20 p-4 text-[11px] font-medium leading-relaxed text-primary">
                <CheckCircle2 className="mt-0.5 size-4 shrink-0" />
                <p>{message}</p>
              </div>
            ) : null}

            {error ? (
              <div className="rounded-2xl border border-red-200 bg-red-50 p-4 text-[11px] font-medium text-red-700">
                {error}
              </div>
            ) : null}

            <Button
              type="submit"
              className="h-16 w-full rounded-2xl bg-primary text-[11px] font-bold uppercase tracking-[0.3em] text-primary-foreground shadow-2xl transition-all hover:scale-[1.02] active:scale-95 disabled:opacity-50"
              disabled={isLoading || socialLoading !== null}
            >
              {isLoading ? (
                <Loader2 className="size-5 animate-spin" />
              ) : isLinkMode ? (
                needsReturnEmail ? "Complete Sign In" : "Get Magic Link"
              ) : (
                "Sign In"
              )}
            </Button>
          </form>
        </div>

        {/* Footer */}
        <div className="text-center space-y-6">
          <p className="text-sm font-medium text-foreground/70">
            New to the boutique?{" "}
            <Link href="/register" className="font-bold text-primary underline underline-offset-4 transition-opacity hover:opacity-70">
              Join for free
            </Link>
          </p>
          <div className="text-[10px] font-medium leading-relaxed tracking-wide text-foreground/40 px-10">
            By accessing the platform, you agree to our <br />
            <Link href="/terms" className="hover:text-primary transition-colors underline">Terms</Link> and <Link href="/privacy" className="hover:text-primary transition-colors underline">Privacy</Link>
          </div>
        </div>
      </motion.div>
    </div>
  );
}
