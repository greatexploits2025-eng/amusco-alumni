import Link from "next/link";
import { notFound } from "next/navigation";
import { GetObjectCommand } from "@aws-sdk/client-s3";
import { getSignedUrl } from "@aws-sdk/s3-request-presigner";

import { prisma } from "@/lib/prisma";
import { r2, R2_BUCKET_NAME } from "@/lib/r2";
import InviteControls from "./invite-controls";

type MemberPageProps = {
  params: Promise<{
    id: string;
  }>;
};

function formatDate(date: Date | null) {
  if (!date) {
    return "Not available";
  }

  return new Intl.DateTimeFormat("en-GB", {
    day: "2-digit",
    month: "long",
    year: "numeric",
  }).format(date);
}

function roleLabel(role: string) {
  return role
    .toLowerCase()
    .split("_")
    .map(
      (word) =>
        word.charAt(0).toUpperCase() +
        word.slice(1),
    )
    .join(" ");
}

export default async function MemberPage({
  params,
}: MemberPageProps) {
  const { id } = await params;

  const member = await prisma.member.findUnique({
    where: {
      id,
    },

    select: {
      id: true,

      fullName: true,
      schoolName: true,
      gender: true,
      dateOfBirth: true,

      phone: true,
      email: true,

      city: true,
      state: true,
      country: true,

      profession: true,
      organisation: true,

      photoUrl: true,
      shortBio: true,

      publicProfile: true,
      publicPhoto: true,

      role: true,
      isActive: true,
      approvedAt: true,

      createdAt: true,
      updatedAt: true,

      userId: true,

      membershipApplication: {
        select: {
          id: true,
          status: true,
          submittedAt: true,
          reviewedAt: true,
          approvedAt: true,

          schoolMemory: true,
          classmates: true,

          photoFileName: true,
          photoMimeType: true,
          photoFileSize: true,

          reviewedBy: {
            select: {
              fullName: true,
              role: true,
            },
          },
        },
      },

      user: {
        select: {
          id: true,
          email: true,
          emailVerified: true,
          createdAt: true,
        },
      },

      loginInvitations: {
        orderBy: {
          createdAt: "desc",
        },
        select: {
          id: true,
          expiresAt: true,
          acceptedAt: true,
          revokedAt: true,
          createdAt: true,
        },
      },
    },
  });

  if (!member) {
    notFound();
  }

  let photoSignedUrl: string | null = null;

  if (member.photoUrl) {
    try {
      photoSignedUrl = await getSignedUrl(
        r2,
        new GetObjectCommand({
          Bucket: R2_BUCKET_NAME,
          Key: member.photoUrl,
        }),
        {
          expiresIn: 60 * 5,
        },
      );
    } catch (error) {
      console.error(
        "Failed to generate signed member photo URL:",
        error,
      );
    }
  }

  const invitationHistory =
    member.loginInvitations.map((invitation) => ({
      id: invitation.id,
      expiresAt:
        invitation.expiresAt.toISOString(),
      acceptedAt:
        invitation.acceptedAt?.toISOString() ?? null,
      revokedAt:
        invitation.revokedAt?.toISOString() ?? null,
      createdAt:
        invitation.createdAt.toISOString(),
    }));

  return (
    <main className="min-h-screen bg-[#f8f6f1]">
      <section className="bg-[#071a3d] text-white">
        <div className="mx-auto max-w-7xl px-6 py-14">
          <div className="flex flex-col justify-between gap-6 lg:flex-row lg:items-end">
            <div>
              <p className="text-sm font-bold uppercase tracking-[0.25em] text-[#f4d27a]">
                Member Record
              </p>

              <h1 className="mt-4 text-4xl font-black sm:text-5xl">
                {member.fullName}
              </h1>

              <div className="mt-4 flex flex-wrap gap-3">
                <span className="rounded-full bg-white/10 px-4 py-2 text-sm font-black text-white">
                  {roleLabel(member.role)}
                </span>

                <span
                  className={
                    member.isActive
                      ? "rounded-full bg-emerald-100 px-4 py-2 text-sm font-black text-emerald-800"
                      : "rounded-full bg-red-100 px-4 py-2 text-sm font-black text-red-800"
                  }
                >
                  {member.isActive
                    ? "Active Member"
                    : "Inactive Member"}
                </span>

                {member.userId && (
                  <span className="rounded-full bg-blue-100 px-4 py-2 text-sm font-black text-blue-800">
                    Login Linked
                  </span>
                )}
              </div>
            </div>

            <Link
              href="/admin/members"
              className="inline-flex w-fit rounded-full border border-white/20 px-5 py-3 font-bold text-white hover:border-[#d9a441] hover:text-[#f4d27a]"
            >
              ← Back to Members
            </Link>
          </div>
        </div>
      </section>

      <section className="mx-auto max-w-7xl px-6 py-12">
        <div className="grid gap-8 lg:grid-cols-[0.75fr_1.25fr]">
          <aside className="space-y-6">
            <div className="overflow-hidden rounded-[2rem] border border-[#071a3d]/10 bg-white shadow-sm">
              <div className="bg-[#071a3d] p-6">
                <p className="text-sm font-bold uppercase tracking-[0.2em] text-[#f4d27a]">
                  Member Photograph
                </p>
              </div>

              <div className="p-6">
                {photoSignedUrl ? (
                  <div className="overflow-hidden rounded-[1.5rem] border border-[#071a3d]/10 bg-[#f8f6f1]">
                    <img
                      src={photoSignedUrl}
                      alt={`${member.fullName} profile`}
                      className="aspect-square w-full object-cover"
                    />
                  </div>
                ) : (
                  <div className="flex aspect-square items-center justify-center rounded-[1.5rem] bg-[#071a3d] text-center">
                    <div>
                      <p className="text-6xl font-black text-white/20">
                        ?
                      </p>

                      <p className="mt-4 text-sm font-bold text-[#f4d27a]">
                        Photograph unavailable
                      </p>
                    </div>
                  </div>
                )}
              </div>
            </div>

            <div className="rounded-[2rem] border border-[#071a3d]/10 bg-white p-6 shadow-sm">
              <p className="text-sm font-bold uppercase tracking-[0.2em] text-[#d9a441]">
                Visibility
              </p>

              <div className="mt-5 space-y-4">
                <div className="flex items-center justify-between gap-4">
                  <span className="text-slate-600">
                    Public profile
                  </span>

                  <span className="font-black text-[#071a3d]">
                    {member.publicProfile
                      ? "Allowed"
                      : "No"}
                  </span>
                </div>

                <div className="flex items-center justify-between gap-4">
                  <span className="text-slate-600">
                    Public photo
                  </span>

                  <span className="font-black text-[#071a3d]">
                    {member.publicPhoto
                      ? "Allowed"
                      : "No"}
                  </span>
                </div>
              </div>
            </div>

            <div className="rounded-[2rem] bg-[#071a3d] p-6 text-white">
              <p className="text-sm font-bold uppercase tracking-[0.2em] text-[#f4d27a]">
                Member ID
              </p>

              <p className="mt-3 break-all font-mono text-sm text-white/65">
                {member.id}
              </p>
            </div>
          </aside>

          <div className="space-y-8">
            <section className="rounded-[2rem] border border-[#071a3d]/10 bg-white p-7 shadow-sm">
              <p className="text-sm font-bold uppercase tracking-[0.2em] text-[#d9a441]">
                Personal Information
              </p>

              <div className="mt-6 grid gap-6 md:grid-cols-2">
                <div>
                  <p className="text-sm font-bold text-[#071a3d]">
                    Full Name
                  </p>

                  <p className="mt-2 text-slate-600">
                    {member.fullName}
                  </p>
                </div>

                <div>
                  <p className="text-sm font-bold text-[#071a3d]">
                    Name While at AMUSCO
                  </p>

                  <p className="mt-2 text-slate-600">
                    {member.schoolName ??
                      "Not provided"}
                  </p>
                </div>

                <div>
                  <p className="text-sm font-bold text-[#071a3d]">
                    Gender
                  </p>

                  <p className="mt-2 text-slate-600">
                    {member.gender ??
                      "Not provided"}
                  </p>
                </div>

                <div>
                  <p className="text-sm font-bold text-[#071a3d]">
                    Date of Birth
                  </p>

                  <p className="mt-2 text-slate-600">
                    {formatDate(
                      member.dateOfBirth,
                    )}
                  </p>
                </div>
              </div>
            </section>

            <section className="rounded-[2rem] border border-[#071a3d]/10 bg-white p-7 shadow-sm">
              <p className="text-sm font-bold uppercase tracking-[0.2em] text-[#d9a441]">
                Contact Information
              </p>

              <div className="mt-6 grid gap-6 md:grid-cols-2">
                <div>
                  <p className="text-sm font-bold text-[#071a3d]">
                    Email
                  </p>

                  <p className="mt-2 break-all text-slate-600">
                    {member.email}
                  </p>
                </div>

                <div>
                  <p className="text-sm font-bold text-[#071a3d]">
                    Phone
                  </p>

                  <p className="mt-2 text-slate-600">
                    {member.phone}
                  </p>
                </div>

                <div>
                  <p className="text-sm font-bold text-[#071a3d]">
                    City
                  </p>

                  <p className="mt-2 text-slate-600">
                    {member.city ??
                      "Not provided"}
                  </p>
                </div>

                <div>
                  <p className="text-sm font-bold text-[#071a3d]">
                    State
                  </p>

                  <p className="mt-2 text-slate-600">
                    {member.state ??
                      "Not provided"}
                  </p>
                </div>

                <div className="md:col-span-2">
                  <p className="text-sm font-bold text-[#071a3d]">
                    Country
                  </p>

                  <p className="mt-2 text-slate-600">
                    {member.country}
                  </p>
                </div>
              </div>
            </section>

            <section className="rounded-[2rem] border border-[#071a3d]/10 bg-white p-7 shadow-sm">
              <p className="text-sm font-bold uppercase tracking-[0.2em] text-[#d9a441]">
                Professional Information
              </p>

              <div className="mt-6 grid gap-6 md:grid-cols-2">
                <div>
                  <p className="text-sm font-bold text-[#071a3d]">
                    Profession / Occupation
                  </p>

                  <p className="mt-2 text-slate-600">
                    {member.profession ??
                      "Not provided"}
                  </p>
                </div>

                <div>
                  <p className="text-sm font-bold text-[#071a3d]">
                    Organisation / Business
                  </p>

                  <p className="mt-2 text-slate-600">
                    {member.organisation ??
                      "Not provided"}
                  </p>
                </div>
              </div>
            </section>

            <section className="rounded-[2rem] border border-[#071a3d]/10 bg-white p-7 shadow-sm">
              <p className="text-sm font-bold uppercase tracking-[0.2em] text-[#d9a441]">
                Member Introduction
              </p>

              <p className="mt-5 whitespace-pre-wrap leading-8 text-slate-600">
                {member.shortBio ??
                  "Not provided"}
              </p>
            </section>

            <section className="rounded-[2rem] border border-[#071a3d]/10 bg-white p-7 shadow-sm">
              <p className="text-sm font-bold uppercase tracking-[0.2em] text-[#d9a441]">
                Membership
              </p>

              <div className="mt-6 grid gap-6 md:grid-cols-2">
                <div>
                  <p className="text-sm font-bold text-[#071a3d]">
                    Association Role
                  </p>

                  <p className="mt-2 text-slate-600">
                    {roleLabel(member.role)}
                  </p>
                </div>

                <div>
                  <p className="text-sm font-bold text-[#071a3d]">
                    Membership Status
                  </p>

                  <p className="mt-2 text-slate-600">
                    {member.isActive
                      ? "Active"
                      : "Inactive"}
                  </p>
                </div>

                <div>
                  <p className="text-sm font-bold text-[#071a3d]">
                    Approved At
                  </p>

                  <p className="mt-2 text-slate-600">
                    {formatDate(
                      member.approvedAt,
                    )}
                  </p>
                </div>

                <div>
                  <p className="text-sm font-bold text-[#071a3d]">
                    Login Account
                  </p>

                  <p className="mt-2 text-slate-600">
                    {member.userId
                      ? "Linked"
                      : "Not linked"}
                  </p>
                </div>
              </div>
            </section>

            {member.membershipApplication && (
              <section className="rounded-[2rem] border border-[#071a3d]/10 bg-white p-7 shadow-sm">
                <p className="text-sm font-bold uppercase tracking-[0.2em] text-[#d9a441]">
                  Original Application
                </p>

                <div className="mt-6 grid gap-6 md:grid-cols-2">
                  <div>
                    <p className="text-sm font-bold text-[#071a3d]">
                      Application Status
                    </p>

                    <p className="mt-2 text-slate-600">
                      {
                        member
                          .membershipApplication
                          .status
                      }
                    </p>
                  </div>

                  <div>
                    <p className="text-sm font-bold text-[#071a3d]">
                      Submitted At
                    </p>

                    <p className="mt-2 text-slate-600">
                      {formatDate(
                        member
                          .membershipApplication
                          .submittedAt,
                      )}
                    </p>
                  </div>

                  <div>
                    <p className="text-sm font-bold text-[#071a3d]">
                      Reviewed By
                    </p>

                    <p className="mt-2 text-slate-600">
                      {member
                        .membershipApplication
                        .reviewedBy
                        ? `${member.membershipApplication.reviewedBy.fullName} (${roleLabel(
                            member
                              .membershipApplication
                              .reviewedBy.role,
                          )})`
                        : "Not available"}
                    </p>
                  </div>

                  <div>
                    <p className="text-sm font-bold text-[#071a3d]">
                      Approved At
                    </p>

                    <p className="mt-2 text-slate-600">
                      {formatDate(
                        member
                          .membershipApplication
                          .approvedAt,
                      )}
                    </p>
                  </div>
                </div>

                <div className="mt-6 border-t border-[#071a3d]/10 pt-6">
                  <p className="text-sm font-bold text-[#071a3d]">
                    School-era Memory
                  </p>

                  <p className="mt-2 whitespace-pre-wrap leading-7 text-slate-600">
                    {member
                      .membershipApplication
                      .schoolMemory ??
                      "Not provided"}
                  </p>
                </div>

                <div className="mt-6 border-t border-[#071a3d]/10 pt-6">
                  <p className="text-sm font-bold text-[#071a3d]">
                    Classmates Who May Recognise the Member
                  </p>

                  <p className="mt-2 whitespace-pre-wrap leading-7 text-slate-600">
                    {member
                      .membershipApplication
                      .classmates ??
                      "Not provided"}
                  </p>
                </div>

                <div className="mt-6">
                  <Link
                    href={`/admin/applications/${member.membershipApplication.id}`}
                    className="inline-flex rounded-full bg-[#071a3d] px-6 py-3 font-black text-white hover:bg-[#0f2b5b]"
                  >
                    View Original Application
                  </Link>
                </div>
              </section>
            )}

            <section className="rounded-[2rem] border border-[#071a3d]/10 bg-white p-7 shadow-sm">
              <p className="text-sm font-bold uppercase tracking-[0.2em] text-[#d9a441]">
                Authentication
              </p>

              {member.user ? (
                <div className="mt-6 grid gap-6 md:grid-cols-2">
                  <div>
                    <p className="text-sm font-bold text-[#071a3d]">
                      Account Email
                    </p>

                    <p className="mt-2 break-all text-slate-600">
                      {member.user.email}
                    </p>
                  </div>

                  <div>
                    <p className="text-sm font-bold text-[#071a3d]">
                      Email Verified
                    </p>

                    <p className="mt-2 text-slate-600">
                      {member.user.emailVerified
                        ? "Yes"
                        : "No"}
                    </p>
                  </div>

                  <div>
                    <p className="text-sm font-bold text-[#071a3d]">
                      Login Account Created
                    </p>

                    <p className="mt-2 text-slate-600">
                      {formatDate(
                        member.user.createdAt,
                      )}
                    </p>
                  </div>
                </div>
              ) : (
                <div className="mt-6 rounded-[1.5rem] bg-[#f8f6f1] p-6">
                  <p className="font-black text-[#071a3d]">
                    No login account linked yet
                  </p>

                  <p className="mt-3 leading-7 text-slate-600">
                    This person is an approved association member, but does not
                    yet have a Better Auth login account linked to the member
                    record.
                  </p>
                </div>
              )}
            </section>

            <InviteControls
              memberId={member.id}
              memberName={member.fullName}
              memberEmail={member.email}
              hasLoginAccount={Boolean(member.userId)}
              invitations={invitationHistory}
            />

            <section className="rounded-[2rem] bg-[#071a3d] p-7 text-white">
              <p className="text-sm font-bold uppercase tracking-[0.2em] text-[#f4d27a]">
                Member Management
              </p>

              <h2 className="mt-3 text-3xl font-black">
                Administrative Actions
              </h2>

              <p className="mt-4 max-w-3xl leading-7 text-white/65">
                Role changes and membership activation or suspension will be
                added here next. These actions should remain
                permission-controlled and recorded in the audit history.
              </p>

              <div className="mt-7 flex flex-wrap gap-3">
                <span className="rounded-full bg-white/10 px-5 py-3 text-sm font-black text-white/50">
                  Manage Role
                </span>

                <span className="rounded-full bg-white/10 px-5 py-3 text-sm font-black text-white/50">
                  Activate / Suspend
                </span>
              </div>
            </section>
          </div>
        </div>
      </section>
    </main>
  );
}