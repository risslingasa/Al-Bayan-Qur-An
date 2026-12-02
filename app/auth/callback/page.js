"use client";

import { useEffect, useState } from "react";
import { useRouter } from "next/navigation";
import Link from "next/link";
import { supabase } from "@/lib/supabase";

export default function AuthCallbackPage() {
  const router = useRouter();
  const [errorMsg, setErrorMsg] = useState("");

  useEffect(() => {
    async function finishAuth() {
      if (!supabase) {
        setErrorMsg("Supabase is not configured.");
        return;
      }

      const params = new URLSearchParams(window.location.search);
      const code = params.get("code");
      const errDesc = params.get("error_description") || params.get("error");

      if (errDesc) {
        setErrorMsg(errDesc);
        return;
      }

      if (code) {
        const { error } = await supabase.auth.exchangeCodeForSession(code);
        if (error) {
          setErrorMsg(error.message);
          return;
        }
      } else {
        await supabase.auth.getSession();
      }

      router.replace("/read");
    }

    finishAuth();
  }, [router]);

  return (
    <div className="min-h-screen flex items-center justify-center bg-[#FAF7F2] text-[#1C1917] px-4">
      <div className="max-w-md w-full rounded-2xl bg-white border border-[#E8E1D5] p-8 text-center shadow-sm space-y-4">
        <div className="w-10 h-10 rounded-xl bg-[#0F5132] text-white flex items-center justify-center font-arabic text-xl mx-auto">
          ق
        </div>
        {errorMsg ? (
          <>
            <h1 className="text-lg font-bold text-red-700">Sign-in could not be completed</h1>
            <p className="text-sm text-[#57534E]">{errorMsg}</p>
            <Link
              href="/signin"
              className="inline-block px-5 py-2.5 rounded-xl bg-[#0F5132] text-white text-sm font-semibold hover:bg-[#0c4128] transition"
            >
              Back to Sign in
            </Link>
          </>
        ) : (
          <>
            <h1 className="text-lg font-bold">Completing sign in...</h1>
            <p className="text-sm text-[#57534E]">
              Redirecting you to the Al-Bayan Qur&apos;an Reader.
            </p>
          </>
        )}
      </div>
    </div>
  );
}
