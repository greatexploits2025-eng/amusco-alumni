import crypto from "node:crypto";
import Link from "next/link";

import SiteHeader from "@/components/site-header";
import SiteFooter from "@/components/site-footer";
import { prisma } from "@/lib/prisma";

import {
  acceptLoginInvitation,
} from "./actions";

type AcceptInvitationPageProps = {
  searchParams?: Promise<{
    token?: string;
    error?: string;
  }>;
};

function hashToken(token: string) {
  return crypto
    .createHash("sha256")
    .update(token)
    .digest("hex");
}

function formatDate(date: Date) {
  return new Intl.DateTimeFormat(
    "en-GB",
    {
      day: "2-digit",
      month: "long",
      year: "numeric",
      hour: "2-digit",
      minute: "2-digit",
    },
  ).format(date);
}

export default async function AcceptInvitationPage({
  searchParams,
}: AcceptInvitationPageProps) {
  const params = searchParams
    ? await searchParams
    : {};

  const token =
    params.token?.trim() ?? "";

  const errorMessage =
    params.error?.trim() ?? "";

  let invitation:
    | {
        id: string;
        expiresAt: Date;
        acceptedAt: Date | null;
        revokedAt: Date | null;

        member: {
          fullName: string;
          email: string;
          isActive: boolean;
          userId: string | null;
        };
      }
    | null = null;

  if (token) {
    invitation =
      await prisma.memberLoginInvitation.findUnique(
        {
          where: {
            tokenHash:
              hashToken(token),
          },

          select: {
            id: true,
            expiresAt: true,
            acceptedAt: true,
            revokedAt: true,

            member: {
              select: {
                fullName: true,
                email: true,
                isActive: true,
                userId: true,
              },
            },
          },
        },
      );
  }

  const isExpired =
    invitation
      ? invitation.expiresAt.getTime() <
        Date.now()
      : false;

  const isUsable =
    Boolean(invitation) &&
    !invitation?.acceptedAt &&
    !invitation?.revokedAt &&
    !isExpired &&
    invitation?.member.isActive &&
    !invitation?.member.userId;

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
            Member Account Setup
          </p>

          <h1 className="mt-5 text-5xl font-black leading-tight sm:text-6xl">
            Activate Your
            <span className="block text-[#f4d27a]">
              AMUSCO Member Login
            </span>
          </h1>

          <p className="mx-auto mt-6 max-w-3xl text-lg leading-8 text-white/70">
            This secure invitation allows an
            approved member of the AMUSCO Set
            of 2004 Alumni Association to
            create their own login password.
          </p>
        </div>
      </section>

      <section className="bg-[#f8f6f1]">
        <div className="mx-auto max-w-2xl px-6 py-16">
          {!token ? (
            <div className="rounded-[2rem] border border-red-200 bg-white p-8 text-center shadow-sm sm:p-10">
              <div className="mx-auto flex h-16 w-16 items-center justify-center rounded-full bg-red-100 text-2xl font-black text-red-700">
                !
              </div>

              <h2 className="mt-6 text-3xl font-black text-[#071a3d]">
                Invitation Link Required
              </h2>

              <p className="mt-4 leading-7 text-slate-600">
                This page must be opened
                using the secure invitation
                link provided by the
                association.
              </p>

              <Link
                href="/"
                className="mt-7 inline-flex rounded-full bg-[#071a3d] px-6 py-3 font-black text-white"
              >
                Return Home
              </Link>
            </div>
          ) : !invitation ? (
            <div className="rounded-[2rem] border border-red-200 bg-white p-8 text-center shadow-sm sm:p-10">
              <div className="mx-auto flex h-16 w-16 items-center justify-center rounded-full bg-red-100 text-2xl font-black text-red-700">
                ×
              </div>

              <h2 className="mt-6 text-3xl font-black text-[#071a3d]">
                Invalid Invitation
              </h2>

              <p className="mt-4 leading-7 text-slate-600">
                This invitation could not be
                found. The link may be
                incomplete or no longer valid.
              </p>

              <Link
                href="/contact"
                className="mt-7 inline-flex rounded-full bg-[#071a3d] px-6 py-3 font-black text-white"
              >
                Contact Association
              </Link>
            </div>
          ) : !isUsable ? (
            <div className="rounded-[2rem] border border-[#071a3d]/10 bg-white p-8 text-center shadow-sm sm:p-10">
              <div className="mx-auto flex h-16 w-16 items-center justify-center rounded-full bg-amber-100 text-2xl font-black text-amber-700">
                !
              </div>

              <h2 className="mt-6 text-3xl font-black text-[#071a3d]">
                Invitation Unavailable
              </h2>

              <div className="mt-5 rounded-[1.25rem] bg-[#f8f6f1] p-5 text-left">
                {invitation.acceptedAt ? (
                  <p className="leading-7 text-slate-600">
                    This invitation was
                    already accepted on{" "}
                    <strong>
                      {formatDate(
                        invitation.acceptedAt,
                      )}
                    </strong>
                    .
                  </p>
                ) : invitation.revokedAt ? (
                  <p className="leading-7 text-slate-600">
                    This invitation has been
                    revoked by the
                    association.
                  </p>
                ) : isExpired ? (
                  <p className="leading-7 text-slate-600">
                    This invitation expired
                    on{" "}
                    <strong>
                      {formatDate(
                        invitation.expiresAt,
                      )}
                    </strong>
                    .
                  </p>
                ) : invitation.member.userId ? (
                  <p className="leading-7 text-slate-600">
                    A login account is
                    already linked to this
                    member.
                  </p>
                ) : !invitation.member
                    .isActive ? (
                  <p className="leading-7 text-slate-600">
                    This membership account
                    is currently inactive.
                  </p>
                ) : (
                  <p className="leading-7 text-slate-600">
                    This invitation is not
                    currently available.
                  </p>
                )}
              </div>

              <div className="mt-7 flex flex-wrap justify-center gap-3">
                <Link
                  href="/login"
                  className="rounded-full bg-[#071a3d] px-6 py-3 font-black text-white"
                >
                  Member Login
                </Link>

                <Link
                  href="/contact"
                  className="rounded-full border border-[#071a3d]/20 px-6 py-3 font-black text-[#071a3d]"
                >
                  Contact Association
                </Link>
              </div>
            </div>
          ) : (
            <div className="rounded-[2rem] border border-[#071a3d]/10 bg-white p-7 shadow-sm sm:p-10">
              <p className="text-sm font-bold uppercase tracking-[0.2em] text-[#d9a441]">
                Invitation Confirmed
              </p>

              <h2 className="mt-3 text-3xl font-black text-[#071a3d]">
                Welcome,{" "}
                {invitation.member.fullName}
              </h2>

              <p className="mt-4 leading-7 text-slate-600">
                Your membership has already
                been approved. Create a
                password below to activate
                your online account.
              </p>

              <div className="mt-6 rounded-[1.5rem] bg-[#f8f6f1] p-5">
                <p className="text-sm font-bold text-[#071a3d]">
                  Login Email
                </p>

                <p className="mt-2 break-all text-slate-600">
                  {invitation.member.email}
                </p>

                <p className="mt-4 text-sm text-slate-500">
                  Invitation expires:{" "}
                  <span className="font-bold text-[#071a3d]">
                    {formatDate(
                      invitation.expiresAt,
                    )}
                  </span>
                </p>
              </div>

              {errorMessage && (
                <div className="mt-6 rounded-[1.25rem] border border-red-200 bg-red-50 p-4 text-sm font-semibold leading-6 text-red-700">
                  {errorMessage}
                </div>
              )}

              <form
                action={
                  acceptLoginInvitation
                }
                className="mt-8 space-y-6"
              >
                <input
                  type="hidden"
                  name="token"
                  value={token}
                />

                <div>
                  <label
                    htmlFor="password"
                    className="text-sm font-bold text-[#071a3d]"
                  >
                    Create Password
                  </label>

                  <input
                    id="password"
                    name="password"
                    type="password"
                    required
                    minLength={8}
                    maxLength={128}
                    autoComplete="new-password"
                    placeholder="At least 8 characters"
                    className="mt-2 w-full rounded-xl border border-[#071a3d]/15 px-4 py-3.5 outline-none transition focus:border-[#d9a441]"
                  />

                  <p className="mt-2 text-xs leading-6 text-slate-400">
                    Use a strong password you
                    do not share with other
                    people.
                  </p>
                </div>

                <div>
                  <label
                    htmlFor="confirmPassword"
                    className="text-sm font-bold text-[#071a3d]"
                  >
                    Confirm Password
                  </label>

                  <input
                    id="confirmPassword"
                    name="confirmPassword"
                    type="password"
                    required
                    minLength={8}
                    maxLength={128}
                    autoComplete="new-password"
                    placeholder="Enter the password again"
                    className="mt-2 w-full rounded-xl border border-[#071a3d]/15 px-4 py-3.5 outline-none transition focus:border-[#d9a441]"
                  />
                </div>

                <div className="rounded-[1.25rem] border border-[#071a3d]/10 bg-[#f8f6f1] p-5">
                  <p className="font-black text-[#071a3d]">
                    What happens next?
                  </p>

                  <p className="mt-2 text-sm leading-7 text-slate-500">
                    Your password will be
                    handled by the
                    authentication system.
                    Once setup succeeds, your
                    login account will be
                    linked to your existing
                    approved AMUSCO membership
                    record.
                  </p>
                </div>

                <button
                  type="submit"
                  className="w-full rounded-full bg-[#d9a441] px-7 py-4 font-black text-[#071a3d] transition hover:bg-[#f4d27a]"
                >
                  Activate My Login
                </button>
              </form>
            </div>
          )}
        </div>
      </section>

      <SiteFooter />
    </main>
  );
}