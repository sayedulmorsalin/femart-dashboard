"use client";

import Link from "next/link";
import { useRouter } from "next/navigation";
import { useCallback, useEffect, useState } from "react";
import {
  ArrowLeft,
  CheckCircle2,
  ChevronDown,
  Eye,
  EyeOff,
  Home,
  Loader2,
  Lock,
  Mail,
  MapPin,
  Phone,
  Send,
  ShieldCheck,
  User,
} from "lucide-react";
import {
  GoogleAuthProvider,
  createUserWithEmailAndPassword,
  isSignInWithEmailLink,
  sendSignInLinkToEmail,
  signInWithEmailLink,
  signInWithPopup,
  updateProfile,
  getAdditionalUserInfo,
} from "firebase/auth";
import { doc, setDoc } from "firebase/firestore";
import { Button } from "@/components/ui/button";
import { GoogleIcon } from "@/components/google-icon";
import { Input } from "@/components/ui/input";
import { getFirebaseAuthMessage } from "@/lib/auth-errors";
import { auth, db } from "@/lib/firebase";
import { districtToThanas } from "@/lib/districts";

const emailStorageKey = "femartEmailForSignIn";

export default function RegisterClient() {
  const [mounted, setMounted] = useState(false);
  const router = useRouter();
  const [mode, setMode] = useState<"password" | "link">("password");
  const [step, setStep] = useState<"register" | "delivery">("register");
  const [userId, setUserId] = useState<string | null>(null);
  const [registeredEmail, setRegisteredEmail] = useState("");
  const [name, setName] = useState("");
  const [phone, setPhone] = useState("");
  const [zila, setZila] = useState("");
  const [thana, setThana] = useState("");
  const [address, setAddress] = useState("");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [confirmPassword, setConfirmPassword] = useState("");
  const [showPassword, setShowPassword] = useState(false);
  const [showConfirmPassword, setShowConfirmPassword] = useState(false);
  const [needsReturnEmail, setNeedsReturnEmail] = useState(false);
  const [isLoading, setIsLoading] = useState(false);
  const [socialLoading, setSocialLoading] = useState<"google" | null>(null);
  const [message, setMessage] = useState("");
  const [error, setError] = useState("");

  useEffect(() => setMounted(true), []);

  const clearStatus = () => {
    setMessage("");
    setError("");
  };

  const handleSocialSignIn = async (providerName: "google") => {
    setSocialLoading(providerName);
    clearStatus();

    try {
      const provider = new GoogleAuthProvider();

      const credential = await signInWithPopup(auth, provider);
      const additionalInfo = getAdditionalUserInfo(credential);

      if (additionalInfo?.isNewUser) {
        setUserId(credential.user.uid);
        setRegisteredEmail(credential.user.email || "");
        setName(credential.user.displayName || "");
        setStep("delivery");
      } else {
        router.push("/");
      }
    } catch (err) {
      setError(getFirebaseAuthMessage(err));
    } finally {
      setSocialLoading(null);
    }
  };

  const completeEmailLinkSignIn = useCallback(async (signInEmail: string) => {
    setIsLoading(true);
    setError("");

    try {
      const credential = await signInWithEmailLink(auth, signInEmail, window.location.href);
      const additionalInfo = getAdditionalUserInfo(credential);

      window.localStorage.removeItem(emailStorageKey);
      setNeedsReturnEmail(false);

      if (additionalInfo?.isNewUser) {
        setUserId(credential.user.uid);
        setRegisteredEmail(credential.user.email || signInEmail);
        setStep("delivery");
      } else {
        setMessage("You are signed in. Welcome to Femart.");
        router.push("/");
      }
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

  const handlePasswordRegister = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    setIsLoading(true);
    clearStatus();

    if (password !== confirmPassword) {
      setError("Passwords do not match.");
      setIsLoading(false);
      return;
    }

    try {
      const credential = await createUserWithEmailAndPassword(
        auth,
        email.trim().toLowerCase(),
        password
      );

      setUserId(credential.user.uid);
      setRegisteredEmail(credential.user.email || email.trim().toLowerCase());
      setStep("delivery");
    } catch (err) {
      setError(getFirebaseAuthMessage(err));
    } finally {
      setIsLoading(false);
    }
  };

  const handleDeliverySubmit = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    if (!userId) return;

    setIsLoading(true);
    clearStatus();

    try {
      await setDoc(doc(db, "users", userId), {
        uid: userId,
        email: registeredEmail,
        name: name.trim(),
        phone: phone.trim(),
        addresses: [
          {
            id: crypto.randomUUID(),
            label: "Home",
            name: name.trim(),
            phone: phone.trim(),
            zila: zila.trim(),
            thana: thana.trim(),
            address: address.trim(),
            isDefault: true,
          }
        ],
        wishlist: [],
        preferences: {
          newsletter: true,
          language: "English",
          currency: "USD",
        },
        metadata: {},
        createdAt: new Date().toISOString(),
        updatedAt: new Date().toISOString(),
      });

      if (name.trim() && auth.currentUser) {
        await updateProfile(auth.currentUser, { displayName: name.trim() });
      }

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
        url: `${window.location.origin}/register`,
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

  const isLinkMode = mode === "link" || needsReturnEmail;

  return (
    <div className="flex min-h-screen items-center justify-center bg-gray-50 px-4 py-12 dark:bg-gray-950 sm:px-6 lg:px-8">
      <div className="relative w-full max-w-md space-y-8">
        <Link
          href="/"
          className="inline-flex items-center gap-2 text-sm font-medium text-gray-500 transition-colors hover:text-v-rose"
        >
          <ArrowLeft className="size-4" />
          Back to home
        </Link>

        {step === "register" ? (
          <>
            <div className="text-center">
              <div className="mx-auto mb-5 flex size-14 items-center justify-center rounded-full text-white bg-v-blue">
                <ShieldCheck className="size-7" />
              </div>
              <h2 className="text-3xl font-extrabold tracking-tight text-gray-900 dark:text-gray-100 sm:text-4xl">
                Create Account
              </h2>
              <p className="mt-2 text-sm text-gray-600 dark:text-gray-400">
                Use a password or get a secure email link.
              </p>
            </div>

            <div className="mt-8 rounded-2xl border border-gray-100 bg-white p-8 shadow-2xl shadow-purple-500/5 dark:border-gray-800 dark:bg-gray-900 sm:p-10">
              <div className="mb-6 grid grid-cols-2 rounded-xl bg-gray-100 p-1 text-sm font-bold dark:bg-gray-800">
                <button
                  type="button"
                  onClick={() => {
                    setMode("password");
                    setNeedsReturnEmail(false);
                    clearStatus();
                  }}
                  className={`rounded-lg px-3 py-2 transition-colors ${!isLinkMode
                      ? "bg-white shadow-sm dark:bg-gray-950 text-v-rose"
                      : "text-gray-500 hover:text-gray-900 dark:text-gray-400 dark:hover:text-gray-100"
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
                  className={`rounded-lg px-3 py-2 transition-colors ${isLinkMode
                      ? "bg-white shadow-sm dark:bg-gray-950 text-v-blue"
                      : "text-gray-500 hover:text-gray-900 dark:text-gray-400 dark:hover:text-gray-100"
                    }`}
                >
                  Email Link
                </button>
              </div>

              {/* Social Login */}
              <div className="grid grid-cols-1 gap-4">
                <Button
                  type="button"
                  variant="outline"
                  className="h-12 rounded-xl border-gray-100 hover:bg-gray-50 dark:border-gray-800 dark:hover:bg-gray-800"
                  disabled={isLoading || socialLoading !== null}
                  onClick={() => handleSocialSignIn("google")}
                >
                  {socialLoading === "google" ? (
                    <Loader2 className="mr-2 size-5 animate-spin" />
                  ) : (
                    <GoogleIcon className="mr-2 size-5" />
                  )}
                  Continue with Google
                </Button>
              </div>

              {/* Divider */}
              <div className="relative my-8">
                <div className="absolute inset-0 flex items-center">
                  <div className="w-full border-t border-gray-100 dark:border-gray-800"></div>
                </div>
                <div className="relative flex justify-center text-xs uppercase">
                  <span className="bg-white px-2 text-gray-500 dark:bg-gray-900">Or continue with email</span>
                </div>
              </div>

              <form
                className="space-y-5"
                onSubmit={
                  needsReturnEmail
                    ? handleCompleteSignIn
                    : isLinkMode
                      ? handleSendLink
                      : handlePasswordRegister
                }
              >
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

                {!isLinkMode ? (
                  <>
                    <div className="space-y-2">
                      <label className="text-sm font-bold text-gray-700 dark:text-gray-300" htmlFor="password">
                        Password
                      </label>
                      <div className="relative">
                        <Lock className="absolute left-3 top-1/2 size-5 -translate-y-1/2 text-gray-400" />
                        <Input
                          id="password"
                          type={showPassword ? "text" : "password"}
                          value={password}
                          onChange={(event) => setPassword(event.target.value)}
                          placeholder="Min. 6 characters"
                          className="h-12 pl-10 pr-10 border-gray-100 bg-gray-50 focus:bg-white dark:border-gray-800 dark:bg-gray-800"
                          required
                          minLength={6}
                        />
                        <button
                          type="button"
                          onClick={() => setShowPassword((visible) => !visible)}
                          className="absolute right-3 top-1/2 -translate-y-1/2 text-gray-400 hover:text-gray-600"
                        >
                          {showPassword ? <EyeOff className="size-5" /> : <Eye className="size-5" />}
                        </button>
                      </div>
                    </div>

                    <div className="space-y-2">
                      <label className="text-sm font-bold text-gray-700 dark:text-gray-300" htmlFor="confirmPassword">
                        Confirm Password
                      </label>
                      <div className="relative">
                        <Lock className="absolute left-3 top-1/2 size-5 -translate-y-1/2 text-gray-400" />
                        <Input
                          id="confirmPassword"
                          type={showConfirmPassword ? "text" : "password"}
                          value={confirmPassword}
                          onChange={(event) => setConfirmPassword(event.target.value)}
                          placeholder="Confirm password"
                          className="h-12 pl-10 pr-10 border-gray-100 bg-gray-50 focus:bg-white dark:border-gray-800 dark:bg-gray-800"
                          required
                          minLength={6}
                        />
                        <button
                          type="button"
                          onClick={() => setShowConfirmPassword((visible) => !visible)}
                          className="absolute right-3 top-1/2 -translate-y-1/2 text-gray-400 hover:text-gray-600"
                        >
                          {showConfirmPassword ? <EyeOff className="size-5" /> : <Eye className="size-5" />}
                        </button>
                      </div>
                    </div>
                  </>
                ) : null}

                {message ? (
                  <div className="flex gap-3 rounded-xl border border-emerald-200 bg-emerald-50 p-3 text-sm text-emerald-800 dark:border-emerald-900 dark:bg-emerald-950 dark:text-emerald-200">
                    <CheckCircle2 className="mt-0.5 size-4 shrink-0" />
                    <p>{message}</p>
                  </div>
                ) : null}

                {error ? (
                  <div className="rounded-xl border border-red-200 bg-red-50 p-3 text-sm text-red-700 dark:border-red-900 dark:bg-red-950 dark:text-red-200">
                    {error}
                  </div>
                ) : null}

                <Button
                  type="submit"
                  className="h-12 w-full text-base font-bold text-white shadow-xl transition-all hover:scale-[1.02] hover:shadow-lg active:scale-[0.98] dark:shadow-none bg-v-rose hover:bg-v-rose/90 shadow-v-rose/35"
                  disabled={isLoading}
                >
                  {isLoading ? (
                    <>
                      <Loader2 className="mr-2 size-5 animate-spin" />
                      {needsReturnEmail ? "Signing in..." : isLinkMode ? "Sending link..." : "Creating account..."}
                    </>
                  ) : isLinkMode ? (
                    <>
                      <Send className="mr-2 size-5" />
                      {needsReturnEmail ? "Finish Sign In" : "Send Sign-In Link"}
                    </>
                  ) : (
                    "Create Account"
                  )}
                </Button>
              </form>

              {isLinkMode ? (
                <p className="mt-6 text-center text-sm text-gray-600 dark:text-gray-400">
                  Already opened your link? Use the same browser and email address to complete sign-in.
                </p>
              ) : null}
            </div>

            <p className="text-center text-xs text-gray-500 dark:text-gray-400">
              Already have an account?{" "}
              <Link href="/login" className="font-bold transition-colors text-v-rose hover:text-v-rose/80">
                Sign in
              </Link>
            </p>
          </>
        ) : (
          <>
            <div className="text-center">
              <div className="mx-auto mb-5 flex size-14 items-center justify-center rounded-full text-white bg-v-emerald">
                <MapPin className="size-7" />
              </div>
              <h2 className="text-3xl font-extrabold tracking-tight text-gray-900 dark:text-gray-100 sm:text-4xl">
                Delivery Details
              </h2>
              <p className="mt-2 text-sm text-gray-600 dark:text-gray-400">
                Where should we send your orders?
              </p>
            </div>

            <div className="mt-8 rounded-2xl border border-gray-100 bg-white p-8 shadow-2xl shadow-purple-500/5 dark:border-gray-800 dark:bg-gray-900 sm:p-10">
              <form className="space-y-5" onSubmit={handleDeliverySubmit}>
                <div className="space-y-2">
                  <label className="text-sm font-bold text-gray-700 dark:text-gray-300" htmlFor="name">
                    Full Name
                  </label>
                  <div className="relative">
                    <User className="absolute left-3 top-1/2 size-5 -translate-y-1/2 text-gray-400" />
                    <Input
                      id="name"
                      type="text"
                      value={name}
                      onChange={(event) => setName(event.target.value)}
                      placeholder="John Doe"
                      className="h-12 pl-10 border-gray-100 bg-gray-50 focus:bg-white dark:border-gray-800 dark:bg-gray-800"
                      required
                    />
                  </div>
                </div>

                <div className="space-y-2">
                  <label className="text-sm font-bold text-gray-700 dark:text-gray-300" htmlFor="phone">
                    Phone Number
                  </label>
                  <div className="relative">
                    <Phone className="absolute left-3 top-1/2 size-5 -translate-y-1/2 text-gray-400" />
                    <Input
                      id="phone"
                      type="tel"
                      value={phone}
                      onChange={(event) => setPhone(event.target.value)}
                      placeholder="+8801700000000"
                      className="h-12 pl-10 border-gray-100 bg-gray-50 focus:bg-white dark:border-gray-800 dark:bg-gray-800"
                      required
                    />
                  </div>
                </div>

                <div className="grid grid-cols-2 gap-4">
                  <div className="space-y-2">
                    <label className="text-sm font-bold text-gray-700 dark:text-gray-300" htmlFor="zila">
                      Zila / District
                    </label>
                    <div className="relative">
                      <MapPin className="absolute left-3 top-1/2 size-5 -translate-y-1/2 text-gray-400 pointer-events-none" />
                      <select
                        id="zila"
                        value={zila}
                        onChange={(event) => {
                          setZila(event.target.value);
                          setThana(""); // Reset thana when district changes
                        }}
                        className="h-12 w-full appearance-none pl-10 pr-10 border border-gray-100 bg-gray-50 focus:bg-white dark:border-gray-800 dark:bg-gray-800 rounded-lg text-sm outline-none transition-colors"
                        required
                      >
                        <option value="" disabled>Select District</option>
                        {Object.keys(districtToThanas).sort().map((district) => (
                          <option key={district} value={district}>{district}</option>
                        ))}
                      </select>
                      <ChevronDown className="absolute right-3 top-1/2 size-5 -translate-y-1/2 text-gray-400 pointer-events-none" />
                    </div>
                  </div>

                  <div className="space-y-2">
                    <label className="text-sm font-bold text-gray-700 dark:text-gray-300" htmlFor="thana">
                      Thana / Upazila
                    </label>
                    <div className="relative">
                      <MapPin className="absolute left-3 top-1/2 size-5 -translate-y-1/2 text-gray-400 pointer-events-none" />
                      <select
                        id="thana"
                        value={thana}
                        onChange={(event) => setThana(event.target.value)}
                        className="h-12 w-full appearance-none pl-10 pr-10 border border-gray-100 bg-gray-50 focus:bg-white dark:border-gray-800 dark:bg-gray-800 rounded-lg text-sm outline-none transition-colors disabled:opacity-50 disabled:cursor-not-allowed"
                        required
                        disabled={!zila}
                      >
                        <option value="" disabled>Select Thana</option>
                        {zila && districtToThanas[zila]?.sort().map((t) => (
                          <option key={t} value={t}>{t}</option>
                        ))}
                      </select>
                      <ChevronDown className="absolute right-3 top-1/2 size-5 -translate-y-1/2 text-gray-400 pointer-events-none" />
                    </div>
                  </div>
                </div>

                <div className="space-y-2">
                  <label className="text-sm font-bold text-gray-700 dark:text-gray-300" htmlFor="address">
                    Full Address
                  </label>
                  <div className="relative">
                    <Home className="absolute left-3 top-1/2 size-5 -translate-y-1/2 text-gray-400" />
                    <Input
                      id="address"
                      type="text"
                      value={address}
                      onChange={(event) => setAddress(event.target.value)}
                      placeholder="House, Road, Block, Area"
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
                  className="h-12 w-full text-base font-bold text-white shadow-xl transition-all hover:scale-[1.02] hover:shadow-lg active:scale-[0.98] dark:shadow-none bg-v-rose hover:bg-v-rose/90 shadow-v-rose/35"
                  disabled={isLoading}
                >
                  {isLoading ? (
                    <>
                      <Loader2 className="mr-2 size-5 animate-spin" />
                      Saving...
                    </>
                  ) : (
                    "Complete Registration"
                  )}
                </Button>
              </form>
            </div>
          </>
        )}
      </div>
    </div>
  );
}
