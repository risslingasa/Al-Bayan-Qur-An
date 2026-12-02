"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { ArrowRight, CheckCircle2, Eye, EyeOff } from "lucide-react";
import { supabase } from "@/lib/supabase";

export default function SignInPage() {
  const router = useRouter();
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [showPassword, setShowPassword] = useState(false);
  const [keepSignedIn, setKeepSignedIn] = useState(true);
  const [isSignUp, setIsSignUp] = useState(false);
  const [loading, setLoading] = useState(false);
  const [statusMessage, setStatusMessage] = useState("");
  const [errorMessage, setErrorMessage] = useState("");

  useEffect(() => {
    const resetLoading = () => setLoading(false);
    window.addEventListener("pageshow", resetLoading);
    window.addEventListener("focus", resetLoading);

    if (supabase) {
      supabase.auth.getUser().then(({ data }) => {
        if (data?.user) {
          router.replace("/read");
        }
      });
    }

    return () => {
      window.removeEventListener("pageshow", resetLoading);
      window.removeEventListener("focus", resetLoading);
    };
  }, [router]);

  const handleEmailAuth = async (e) => {
    e.preventDefault();
    setErrorMessage("");
    setStatusMessage("");

    if (!email.trim() || !password.trim()) {
      setErrorMessage("Please enter both your email and password.");
      return;
    }

    if (!supabase) {
      setErrorMessage("Supabase is not configured. Add NEXT_PUBLIC_SUPABASE_URL and NEXT_PUBLIC_SUPABASE_ANON_KEY.");
      return;
    }

    setLoading(true);
    try {
      if (isSignUp) {
        const { data, error } = await supabase.auth.signUp({
          email: email.trim(),
          password,
          options: {
            emailRedirectTo: `${window.location.origin}/auth/callback`,
          },
        });
        if (error) throw error;
        if (data.session) {
          setStatusMessage("Account created! Redirecting to reader...");
          setTimeout(() => router.push("/read"), 700);
        } else {
          setStatusMessage("Check your email inbox for the confirmation link to finish creating your account.");
        }
      } else {
        const { error } = await supabase.auth.signInWithPassword({
          email: email.trim(),
          password,
        });
        if (error) throw error;
        setStatusMessage("Signed in! Redirecting to reader...");
        setTimeout(() => router.push("/read"), 600);
      }
    } catch (err) {
      setErrorMessage(err?.message || "Authentication failed.");
    } finally {
      setLoading(false);
    }
  };

  const handleSocialAuth = async (provider) => {
    setErrorMessage("");
    setStatusMessage("");

    if (!supabase) {
      setErrorMessage("Supabase is not configured. Add NEXT_PUBLIC_SUPABASE_URL and NEXT_PUBLIC_SUPABASE_ANON_KEY.");
      return;
    }

    setLoading(true);
    try {
      const { error } = await supabase.auth.signInWithOAuth({
        provider,
        options: {
          redirectTo: `${window.location.origin}/auth/callback`,
        },
      });
      if (error) throw error;
    } catch (err) {
      setErrorMessage(err?.message || `Could not sign in with ${provider}. Make sure it is enabled in Supabase Authentication → Providers.`);
      setLoading(false);
    }
  };

  const handleForgotPassword = async () => {
    setErrorMessage("");
    setStatusMessage("");
    if (!email.trim()) {
      setErrorMessage("Enter your email address first, then click Forgot password.");
      return;
    }
    if (!supabase) return;
    setLoading(true);
    try {
      const { error } = await supabase.auth.resetPasswordForEmail(email.trim(), {
        redirectTo: `${window.location.origin}/auth/callback`,
      });
      if (error) throw error;
      setStatusMessage("Password reset email sent! Check your inbox.");
    } catch (err) {
      setErrorMessage(err?.message || "Could not send password reset email.");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="min-h-screen grid lg:grid-cols-2 bg-[#FAF7F2] text-[#1C1917]">
      {/* Left Column - Form */}
      <div className="flex flex-col justify-between px-6 sm:px-12 lg:px-16 py-8 sm:py-12">
        <div>
          <Link href="/" className="inline-flex items-center gap-2.5 group">
            <div className="w-9 h-9 rounded-xl bg-[#0F5132] text-white flex items-center justify-center font-arabic text-lg shadow-md shadow-[#0F5132]/20 group-hover:scale-105 transition-transform">
              ق
            </div>
            <span className="font-bold text-xl tracking-tight text-[#0F5132]">
              al-bayan
            </span>
          </Link>
        </div>

        <div className="w-full max-w-md mx-auto my-10">
          <h1 className="text-3xl sm:text-4xl font-extrabold tracking-tight text-[#181622] mb-2">
            {isSignUp ? "Create your account" : "Welcome back"}
          </h1>
          <p className="text-sm text-[#57534E] mb-7">
            {isSignUp ? "Already have an account? " : "New here? "}
            <button
              type="button"
              onClick={() => {
                setIsSignUp((v) => !v);
                setStatusMessage("");
                setErrorMessage("");
              }}
              className="underline font-medium text-[#1C1917] hover:text-[#0F5132] cursor-pointer"
            >
              {isSignUp ? "Sign in instead" : "Create a free account"}
            </button>
          </p>

          {/* Social Sign-In (Google / Gmail via Supabase) */}
          <div className="mb-6">
            <button
              type="button"
              disabled={loading}
              onClick={() => handleSocialAuth("google")}
              className="w-full flex items-center justify-center gap-2.5 px-4 py-3 rounded-xl bg-white border border-[#E8E1D5] hover:border-[#0F5132] text-sm font-semibold text-[#1C1917] shadow-2xs transition cursor-pointer disabled:opacity-60"
            >
              <svg className="w-4 h-4 shrink-0" viewBox="0 0 24 24" aria-hidden="true">
                <path
                  fill="#4285F4"
                  d="M23.745 12.27c0-.7-.06-1.4-.19-2.07H12v4.51h6.6c-.29 1.52-1.14 2.82-2.4 3.68v3.05h3.88c2.27-2.09 3.665-5.17 3.665-9.17z"
                />
                <path
                  fill="#34A853"
                  d="M12 24c3.24 0 5.95-1.08 7.93-2.91l-3.88-3.05c-1.08.72-2.45 1.16-4.05 1.16-3.12 0-5.77-2.11-6.72-4.96H1.29v3.14C3.26 21.3 7.31 24 12 24z"
                />
                <path
                  fill="#FBBC05"
                  d="M5.28 14.24c-.24-.72-.38-1.49-.38-2.24s.14-1.52.38-2.24V6.62H1.29C.47 8.24 0 10.06 0 12s.47 3.76 1.29 5.38l3.99-3.14z"
                />
                <path
                  fill="#EA4335"
                  d="M12 4.75c1.77 0 3.35.61 4.6 1.8l3.42-3.42C17.95 1.19 15.24 0 12 0 7.31 0 3.26 2.7 1.29 6.62l3.99 3.14c.95-2.85 3.6-4.96 6.72-4.96z"
                />
              </svg>
              <span>Continue with Gmail / Google</span>
            </button>
          </div>

          <div className="relative flex items-center justify-center mb-6">
            <div className="border-t border-[#E8E1D5] w-full" />
            <span className="px-3 text-xs text-[#78716C] bg-[#FAF7F2] shrink-0">
              or continue with email
            </span>
            <div className="border-t border-[#E8E1D5] w-full" />
          </div>

          <form onSubmit={handleEmailAuth} className="space-y-4">
            <div>
              <label className="block text-xs font-semibold text-[#1C1917] mb-1.5">
                Email
              </label>
              <input
                type="email"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                placeholder="you@gmail.com"
                className="w-full px-4 py-3 rounded-xl bg-white border border-[#E8E1D5] focus:border-[#0F5132] focus:ring-2 focus:ring-[#0F5132]/15 outline-none text-sm transition"
              />
            </div>

            <div>
              <div className="flex items-center justify-between mb-1.5">
                <label className="block text-xs font-semibold text-[#1C1917]">
                  Password
                </label>
                <button
                  type="button"
                  onClick={handleForgotPassword}
                  className="text-xs text-[#57534E] underline hover:text-[#0F5132] cursor-pointer"
                >
                  Forgot password?
                </button>
              </div>
              <div className="relative">
                <input
                  type={showPassword ? "text" : "password"}
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                  placeholder="••••••••"
                  className="w-full px-4 py-3 pr-11 rounded-xl bg-white border border-[#E8E1D5] focus:border-[#0F5132] focus:ring-2 focus:ring-[#0F5132]/15 outline-none text-sm transition"
                />
                <button
                  type="button"
                  onClick={() => setShowPassword((v) => !v)}
                  className="absolute right-3 top-1/2 -translate-y-1/2 text-[#78716C] hover:text-[#1C1917] cursor-pointer"
                  aria-label="Toggle password visibility"
                >
                  {showPassword ? <EyeOff className="w-4 h-4" /> : <Eye className="w-4 h-4" />}
                </button>
              </div>
            </div>

            <label className="flex items-center gap-2 text-xs text-[#57534E] cursor-pointer select-none">
              <input
                type="checkbox"
                checked={keepSignedIn}
                onChange={(e) => setKeepSignedIn(e.target.checked)}
                className="w-4 h-4 rounded accent-[#0F5132]"
              />
              Keep me signed in
            </label>

            {errorMessage && (
              <div className="px-3.5 py-2.5 rounded-xl bg-red-50 border border-red-200 text-red-700 text-xs font-medium">
                {errorMessage}
              </div>
            )}

            {statusMessage && (
              <div className="px-3.5 py-2.5 rounded-xl bg-emerald-50 border border-emerald-200 text-emerald-800 text-xs font-medium">
                {statusMessage}
              </div>
            )}

            <button
              type="submit"
              disabled={loading}
              className="w-full py-3.5 rounded-xl bg-[#0F5132] hover:bg-[#0c4128] text-white font-semibold text-sm flex items-center justify-center gap-2 shadow-lg shadow-[#0F5132]/20 transition cursor-pointer disabled:opacity-60"
            >
              <span>{loading ? "Please wait..." : isSignUp ? "Create free account" : "Sign in"}</span>
              <ArrowRight className="w-4 h-4" />
            </button>
          </form>
        </div>

        <div className="text-xs text-[#78716C]">
          &copy; 2026 Al-Bayan Qur&apos;an Workspace &bull;{" "}
          <Link href="/read" className="underline hover:text-[#0F5132]">
            Continue without signing in
          </Link>
        </div>
      </div>

      {/* Right Column - Feature Visual Panel */}
      <div className="hidden lg:flex relative overflow-hidden bg-gradient-to-br from-[#0F5132] via-[#133A2A] to-[#181622] text-white p-14 flex-col justify-end">
        <div
          className="absolute inset-0 opacity-10 pointer-events-none"
          style={{
            backgroundImage: "radial-gradient(#ffffff 1px, transparent 1px)",
            backgroundSize: "24px 24px",
          }}
        />
        <div className="relative z-10 max-w-md space-y-6">
          <p dir="rtl" className="font-arabic text-3xl text-[#C59B27]">
            بِسْمِ ٱللَّهِ ٱلرَّحْمَـٰنِ ٱلرَّحِيمِ
          </p>
          <h2 className="text-4xl font-extrabold leading-tight">
            One peaceful workspace for your daily Qur&apos;an study
          </h2>
          <ul className="space-y-3 text-sm text-white/85">
            <li className="flex items-center gap-2.5">
              <CheckCircle2 className="w-4 h-4 text-[#C59B27] shrink-0" />
              <span>Free forever across all 114 Surahs &amp; 6,236 Ayahs</span>
            </li>
            <li className="flex items-center gap-2.5">
              <CheckCircle2 className="w-4 h-4 text-[#C59B27] shrink-0" />
              <span>Slow word-by-word pronunciation &amp; 16 renowned Qaris</span>
            </li>
            <li className="flex items-center gap-2.5">
              <CheckCircle2 className="w-4 h-4 text-[#C59B27] shrink-0" />
              <span>Bookmarks, reflection notes &amp; Hifz progress tracking</span>
            </li>
          </ul>
        </div>
      </div>
    </div>
  );
}
