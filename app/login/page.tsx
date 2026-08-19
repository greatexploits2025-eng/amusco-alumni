"use client";

import { FormEvent, useState } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";

import SiteHeader from "@/components/site-header";
import SiteFooter from "@/components/site-footer";
import { authClient } from "@/lib/auth-client";

export default function LoginPage() {
  const router = useRouter();

  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [error, setError] = useState("");
  const [isSubmitting, setIsSubmitting] = useState(false);

  const handleSubmit = async (
    event: FormEvent<HTMLFormElement>,
  ) => {
    event.preventDefault();

    setError("");
    setIsSubmitting(true);

    try {
      const result = await authClient.signIn.email({
        email,
        password,
      });

      if (result.error) {
        setError(
          result.error.message ??
            "Unable to sign in.",
        );

        return;
      }

      window.location.href = "/post-login";
    } catch (loginError) {
      console.error(
        "Login failed:",
        loginError,
      );

      setError(
        "Something went wrong while signing in. Please try again.",
      );
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <main className="min-h-screen bg-[#f8f6f1]">
      <SiteHeader />

      <section className="relative overflow-hidden bg-[#071a3d] text-white">
        <div className="absolute inset-0">
          <div className="absolute -left-24 top-10 h-72 w-72 rounded-full bg-[#6f42c1]/20 blur-3xl" />
          <div className="absolute right-0 top-0 h-80 w-80 rounded-full bg-[#16a6a1]/15 blur-3xl" />
          <div className="absolute bottom-0 left-1/2 h-64 w-64 rounded-full bg-[#d9a441]/10 blur-3xl" />
        </div>

        <div className="relative mx-auto max-w-5xl px-6 py-20 text-center lg:py-24">
          <p className="text-sm font-bold uppercase tracking-[0.3em] text-[#f4d27a]">
            Member Login
          </p>

          <h1 className="mt-5 text-5xl font-black sm:text-6xl">
            Welcome Back
          </h1>

          <p className="mx-auto mt-6 max-w-2xl text-lg leading-8 text-white/70">
            Sign in to access your AMUSCO Set of
            2004 account and authorised association
            services.
          </p>
        </div>
      </section>

      <section className="bg-[#f8f6f1]">
        <div className="mx-auto max-w-xl px-6 py-20">
          <div className="rounded-[2rem] border border-[#071a3d]/10 bg-white p-7 shadow-sm sm:p-10">
            <p className="text-sm font-bold uppercase tracking-[0.2em] text-[#d9a441]">
              Sign In
            </p>

            <h2 className="mt-2 text-3xl font-black text-[#071a3d]">
              Access Your Account
            </h2>

            <p className="mt-3 text-sm leading-7 text-slate-500">
              Use the email address and password
              linked to your approved account.
            </p>

            {error && (
              <div className="mt-6 rounded-[1.25rem] border border-red-200 bg-red-50 p-4 text-sm font-semibold leading-6 text-red-700">
                {error}
              </div>
            )}

            <form
              onSubmit={handleSubmit}
              className="mt-8 space-y-6"
            >
              <div>
                <label
                  htmlFor="email"
                  className="text-sm font-bold text-[#071a3d]"
                >
                  Email Address
                </label>

                <input
                  id="email"
                  type="email"
                  required
                  autoComplete="email"
                  value={email}
                  onChange={(event) =>
                    setEmail(event.target.value)
                  }
                  placeholder="you@example.com"
                  className="mt-2 w-full rounded-xl border border-[#071a3d]/15 px-4 py-3.5 outline-none transition focus:border-[#d9a441]"
                />
              </div>

              <div>
                <label
                  htmlFor="password"
                  className="text-sm font-bold text-[#071a3d]"
                >
                  Password
                </label>

                <input
                  id="password"
                  type="password"
                  required
                  autoComplete="current-password"
                  value={password}
                  onChange={(event) =>
                    setPassword(event.target.value)
                  }
                  placeholder="Enter your password"
                  className="mt-2 w-full rounded-xl border border-[#071a3d]/15 px-4 py-3.5 outline-none transition focus:border-[#d9a441]"
                />
              </div>

              <button
                type="submit"
                disabled={isSubmitting}
                className="w-full rounded-full bg-[#d9a441] px-7 py-4 font-black text-[#071a3d] transition hover:bg-[#f4d27a] disabled:cursor-not-allowed disabled:opacity-60"
              >
                {isSubmitting
                  ? "Signing In..."
                  : "Sign In"}
              </button>
            </form>

            <div className="mt-8 border-t border-[#071a3d]/10 pt-6">
              <p className="text-center text-sm leading-7 text-slate-500">
                Not yet registered?
              </p>

              <div className="mt-3 text-center">
                <Link
                  href="/register"
                  className="font-bold text-[#071a3d] hover:text-[#d9a441]"
                >
                  Apply for Membership →
                </Link>
              </div>
            </div>
          </div>
        </div>
      </section>

      <SiteFooter />
    </main>
  );
}