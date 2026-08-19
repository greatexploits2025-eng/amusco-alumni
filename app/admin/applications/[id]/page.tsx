import Link from "next/link";
import { notFound } from "next/navigation";
import { GetObjectCommand } from "@aws-sdk/client-s3";
import { getSignedUrl } from "@aws-sdk/s3-request-presigner";

import { prisma } from "@/lib/prisma";
import { r2, R2_BUCKET_NAME } from "@/lib/r2";

import {
  approveApplication,
  markApplicationUnderReview,
  rejectApplication,
} from "../actions";

type ReviewApplicationPageProps = {
  params: Promise<{
    id: string;
  }>;
};

function formatDate(date: Date | null) {
  if (!date) {
    return "Not provided";
  }

  return new Intl.DateTimeFormat("en-GB", {
    day: "2-digit",
    month: "short",
    year: "numeric",
    hour: "2-digit",
    minute: "2-digit",
  }).format(date);
}

function formatSimpleDate(date: Date | null) {
  if (!date) {
    return "Not provided";
  }

  return new Intl.DateTimeFormat("en-GB", {
    day: "2-digit",
    month: "long",
    year: "numeric",
  }).format(date);
}

function getStatusClasses(status: string) {
  switch (status) {
    case "PENDING":
      return "bg-amber-100 text-amber-800";

    case "UNDER_REVIEW":
      return "bg-blue-100 text-blue-800";

    case "APPROVED":
      return "bg-emerald-100 text-emerald-800";

    case "REJECTED":
      return "bg-red-100 text-red-800";

    default:
      return "bg-slate-100 text-slate-700";
  }
}

function getStatusLabel(status: string) {
  switch (status) {
    case "PENDING":
      return "Pending";

    case "UNDER_REVIEW":
      return "Under Review";

    case "APPROVED":
      return "Approved";

    case "REJECTED":
      return "Rejected";

    default:
      return status;
  }
}

export default async function ReviewApplicationPage({
  params,
}: ReviewApplicationPageProps) {
  const { id } = await params;

  const application =
    await prisma.membershipApplication.findUnique({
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

        schoolMemory: true,
        classmates: true,
        shortBio: true,

        photoUrl: true,
        photoFileName: true,
        photoMimeType: true,
        photoFileSize: true,

        publicProfile: true,
        publicPhoto: true,

        consentConfirmed: true,
        consentConfirmedAt: true,

        status: true,

        submittedAt: true,
        reviewedAt: true,
        approvedAt: true,
        rejectedAt: true,

        reviewNotes: true,
        rejectionReason: true,

        reviewedBy: {
          select: {
            fullName: true,
            role: true,
          },
        },

        member: {
          select: {
            id: true,
            fullName: true,
            role: true,
            isActive: true,
          },
        },
      },
    });

  if (!application) {
    notFound();
  }

  let photoSignedUrl: string | null = null;

  if (application.photoUrl) {
    try {
      photoSignedUrl = await getSignedUrl(
        r2,
        new GetObjectCommand({
          Bucket: R2_BUCKET_NAME,
          Key: application.photoUrl,
        }),
        {
          expiresIn: 60 * 5,
        },
      );
    } catch (error) {
      console.error(
        "Failed to generate signed applicant photo URL:",
        error,
      );
    }
  }

  const canMarkUnderReview =
    application.status === "PENDING";

  const canApprove =
    application.status === "PENDING" ||
    application.status === "UNDER_REVIEW";

  const canReject =
    application.status === "PENDING" ||
    application.status === "UNDER_REVIEW";

  const isFinished =
    application.status === "APPROVED" ||
    application.status === "REJECTED";

  return (
    <main className="min-h-screen bg-[#f8f6f1]">
      <section className="bg-[#071a3d] text-white">
        <div className="mx-auto max-w-7xl px-6 py-14">
          <div className="flex flex-col justify-between gap-6 lg:flex-row lg:items-end">
            <div>
              <p className="text-sm font-bold uppercase tracking-[0.25em] text-[#f4d27a]">
                Membership Review
              </p>

              <h1 className="mt-4 text-4xl font-black sm:text-5xl">
                {application.fullName}
              </h1>

              <div className="mt-4 flex flex-wrap items-center gap-3">
                <span
                  className={`rounded-full px-4 py-2 text-sm font-black ${getStatusClasses(
                    application.status,
                  )}`}
                >
                  {getStatusLabel(application.status)}
                </span>

                <span className="text-sm text-white/55">
                  Submitted {formatDate(application.submittedAt)}
                </span>
              </div>
            </div>

            <Link
              href="/admin/applications"
              className="inline-flex w-fit rounded-full border border-white/20 px-5 py-3 font-bold text-white hover:border-[#d9a441] hover:text-[#f4d27a]"
            >
              ← Back to Applications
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
                  Applicant Photograph
                </p>
              </div>

              <div className="p-6">
                {photoSignedUrl ? (
                  <div className="overflow-hidden rounded-[1.5rem] border border-[#071a3d]/10 bg-[#f8f6f1]">
                    <img
                      src={photoSignedUrl}
                      alt={`${application.fullName} membership photograph`}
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

                <div className="mt-5 space-y-2 text-sm text-slate-500">
                  <p>
                    <span className="font-bold text-[#071a3d]">
                      File:
                    </span>{" "}
                    {application.photoFileName ?? "Not available"}
                  </p>

                  <p>
                    <span className="font-bold text-[#071a3d]">
                      Type:
                    </span>{" "}
                    {application.photoMimeType ?? "Not available"}
                  </p>

                  <p>
                    <span className="font-bold text-[#071a3d]">
                      Size:
                    </span>{" "}
                    {application.photoFileSize
                      ? `${(
                          application.photoFileSize /
                          (1024 * 1024)
                        ).toFixed(2)} MB`
                      : "Not available"}
                  </p>
                </div>
              </div>
            </div>

            <div className="rounded-[2rem] border border-[#071a3d]/10 bg-white p-6 shadow-sm">
              <p className="text-sm font-bold uppercase tracking-[0.2em] text-[#d9a441]">
                Public Visibility
              </p>

              <div className="mt-5 space-y-4">
                <div className="flex items-center justify-between gap-4">
                  <span className="text-slate-600">
                    Public profile
                  </span>

                  <span className="font-black text-[#071a3d]">
                    {application.publicProfile ? "Allowed" : "No"}
                  </span>
                </div>

                <div className="flex items-center justify-between gap-4">
                  <span className="text-slate-600">
                    Public photograph
                  </span>

                  <span className="font-black text-[#071a3d]">
                    {application.publicPhoto ? "Allowed" : "No"}
                  </span>
                </div>
              </div>
            </div>

            <div className="rounded-[2rem] bg-[#071a3d] p-6 text-white">
              <p className="text-sm font-bold uppercase tracking-[0.2em] text-[#f4d27a]">
                Application Reference
              </p>

              <p className="mt-3 break-all font-mono text-sm text-white/65">
                {application.id}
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
                    {application.fullName}
                  </p>
                </div>

                <div>
                  <p className="text-sm font-bold text-[#071a3d]">
                    Name While at AMUSCO
                  </p>

                  <p className="mt-2 text-slate-600">
                    {application.schoolName ?? "Not provided"}
                  </p>
                </div>

                <div>
                  <p className="text-sm font-bold text-[#071a3d]">
                    Gender
                  </p>

                  <p className="mt-2 text-slate-600">
                    {application.gender ?? "Not provided"}
                  </p>
                </div>

                <div>
                  <p className="text-sm font-bold text-[#071a3d]">
                    Date of Birth
                  </p>

                  <p className="mt-2 text-slate-600">
                    {formatSimpleDate(application.dateOfBirth)}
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
                    {application.email}
                  </p>
                </div>

                <div>
                  <p className="text-sm font-bold text-[#071a3d]">
                    Phone
                  </p>

                  <p className="mt-2 text-slate-600">
                    {application.phone}
                  </p>
                </div>

                <div>
                  <p className="text-sm font-bold text-[#071a3d]">
                    City
                  </p>

                  <p className="mt-2 text-slate-600">
                    {application.city ?? "Not provided"}
                  </p>
                </div>

                <div>
                  <p className="text-sm font-bold text-[#071a3d]">
                    State
                  </p>

                  <p className="mt-2 text-slate-600">
                    {application.state ?? "Not provided"}
                  </p>
                </div>

                <div className="md:col-span-2">
                  <p className="text-sm font-bold text-[#071a3d]">
                    Country
                  </p>

                  <p className="mt-2 text-slate-600">
                    {application.country}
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
                    {application.profession ?? "Not provided"}
                  </p>
                </div>

                <div>
                  <p className="text-sm font-bold text-[#071a3d]">
                    Organisation / Business
                  </p>

                  <p className="mt-2 text-slate-600">
                    {application.organisation ?? "Not provided"}
                  </p>
                </div>
              </div>
            </section>

            <section className="rounded-[2rem] border border-[#071a3d]/10 bg-white p-7 shadow-sm">
              <p className="text-sm font-bold uppercase tracking-[0.2em] text-[#d9a441]">
                Verification Information
              </p>

              <div className="mt-6 space-y-6">
                <div>
                  <p className="text-sm font-bold text-[#071a3d]">
                    School-era Memory
                  </p>

                  <p className="mt-2 whitespace-pre-wrap leading-7 text-slate-600">
                    {application.schoolMemory ?? "Not provided"}
                  </p>
                </div>

                <div className="border-t border-[#071a3d]/10 pt-6">
                  <p className="text-sm font-bold text-[#071a3d]">
                    Classmates Who May Recognise the Applicant
                  </p>

                  <p className="mt-2 whitespace-pre-wrap leading-7 text-slate-600">
                    {application.classmates ?? "Not provided"}
                  </p>
                </div>
              </div>
            </section>

            <section className="rounded-[2rem] border border-[#071a3d]/10 bg-white p-7 shadow-sm">
              <p className="text-sm font-bold uppercase tracking-[0.2em] text-[#d9a441]">
                Member Introduction
              </p>

              <p className="mt-5 whitespace-pre-wrap leading-8 text-slate-600">
                {application.shortBio ?? "Not provided"}
              </p>
            </section>

            <section className="rounded-[2rem] border border-[#071a3d]/10 bg-white p-7 shadow-sm">
              <p className="text-sm font-bold uppercase tracking-[0.2em] text-[#d9a441]">
                Consent
              </p>

              <div className="mt-5">
                <p className="font-black text-[#071a3d]">
                  {application.consentConfirmed
                    ? "Consent confirmed"
                    : "Consent not confirmed"}
                </p>

                <p className="mt-2 text-sm text-slate-500">
                  {application.consentConfirmedAt
                    ? `Confirmed ${formatDate(
                        application.consentConfirmedAt,
                      )}`
                    : "No confirmation timestamp available"}
                </p>
              </div>
            </section>

            <section className="rounded-[2rem] border border-[#071a3d]/10 bg-white p-7 shadow-sm">
              <p className="text-sm font-bold uppercase tracking-[0.2em] text-[#d9a441]">
                Review History
              </p>

              <div className="mt-6 grid gap-5 md:grid-cols-2">
                <div>
                  <p className="text-sm font-bold text-[#071a3d]">
                    Reviewed By
                  </p>

                  <p className="mt-2 text-slate-600">
                    {application.reviewedBy
                      ? `${application.reviewedBy.fullName} (${application.reviewedBy.role})`
                      : "Not reviewed yet"}
                  </p>
                </div>

                <div>
                  <p className="text-sm font-bold text-[#071a3d]">
                    Reviewed At
                  </p>

                  <p className="mt-2 text-slate-600">
                    {application.reviewedAt
                      ? formatDate(application.reviewedAt)
                      : "Not reviewed yet"}
                  </p>
                </div>

                <div>
                  <p className="text-sm font-bold text-[#071a3d]">
                    Approved At
                  </p>

                  <p className="mt-2 text-slate-600">
                    {application.approvedAt
                      ? formatDate(application.approvedAt)
                      : "Not approved"}
                  </p>
                </div>

                <div>
                  <p className="text-sm font-bold text-[#071a3d]">
                    Rejected At
                  </p>

                  <p className="mt-2 text-slate-600">
                    {application.rejectedAt
                      ? formatDate(application.rejectedAt)
                      : "Not rejected"}
                  </p>
                </div>
              </div>

              {application.reviewNotes && (
                <div className="mt-6 border-t border-[#071a3d]/10 pt-6">
                  <p className="text-sm font-bold text-[#071a3d]">
                    Review Notes
                  </p>

                  <p className="mt-2 whitespace-pre-wrap leading-7 text-slate-600">
                    {application.reviewNotes}
                  </p>
                </div>
              )}

              {application.rejectionReason && (
                <div className="mt-6 rounded-[1.25rem] border border-red-200 bg-red-50 p-5">
                  <p className="text-sm font-bold text-red-800">
                    Rejection Reason
                  </p>

                  <p className="mt-2 whitespace-pre-wrap leading-7 text-red-700">
                    {application.rejectionReason}
                  </p>
                </div>
              )}
            </section>

            {application.member && (
              <section className="rounded-[2rem] border border-emerald-200 bg-emerald-50 p-7">
                <p className="text-sm font-bold uppercase tracking-[0.2em] text-emerald-700">
                  Approved Member Record
                </p>

                <h2 className="mt-3 text-2xl font-black text-[#071a3d]">
                  {application.member.fullName}
                </h2>

                <div className="mt-5 grid gap-4 sm:grid-cols-2">
                  <div>
                    <p className="text-sm font-bold text-[#071a3d]">
                      Role
                    </p>

                    <p className="mt-1 text-slate-600">
                      {application.member.role}
                    </p>
                  </div>

                  <div>
                    <p className="text-sm font-bold text-[#071a3d]">
                      Active
                    </p>

                    <p className="mt-1 text-slate-600">
                      {application.member.isActive ? "Yes" : "No"}
                    </p>
                  </div>
                </div>
              </section>
            )}

            <section className="rounded-[2rem] bg-[#071a3d] p-7 text-white">
              <p className="text-sm font-bold uppercase tracking-[0.2em] text-[#f4d27a]">
                Review Actions
              </p>

              <h2 className="mt-3 text-3xl font-black">
                Decision Area
              </h2>

              {!isFinished ? (
                <>
                  <p className="mt-4 max-w-3xl leading-7 text-white/65">
                    Review the application carefully before making a decision.
                    Notes are optional, but they can help preserve the reasoning
                    behind the review.
                  </p>

                  <div className="mt-8 rounded-[1.5rem] border border-white/10 bg-white/[0.05] p-6">
                    <form
                      action={markApplicationUnderReview}
                      className="space-y-4"
                    >
                      <input
                        type="hidden"
                        name="applicationId"
                        value={application.id}
                      />

                      <div>
                        <label
                          htmlFor="under-review-notes"
                          className="text-sm font-bold text-white"
                        >
                          Review Notes
                        </label>

                        <textarea
                          id="under-review-notes"
                          name="reviewNotes"
                          rows={3}
                          defaultValue={application.reviewNotes ?? ""}
                          placeholder="Optional note about what still needs to be verified..."
                          className="mt-2 w-full resize-none rounded-xl border border-white/15 bg-white/[0.08] px-4 py-3.5 text-white outline-none placeholder:text-white/35 focus:border-[#d9a441]"
                        />
                      </div>

                      <button
                        type="submit"
                        disabled={!canMarkUnderReview}
                        className="rounded-full bg-blue-500 px-6 py-3 font-black text-white transition hover:bg-blue-400 disabled:cursor-not-allowed disabled:opacity-40"
                      >
                        Mark Under Review
                      </button>
                    </form>
                  </div>

                  <div className="mt-6 rounded-[1.5rem] border border-white/10 bg-white/[0.05] p-6">
                    <form
                      action={approveApplication}
                      className="space-y-4"
                    >
                      <input
                        type="hidden"
                        name="applicationId"
                        value={application.id}
                      />

                      <div>
                        <label
                          htmlFor="approval-notes"
                          className="text-sm font-bold text-white"
                        >
                          Approval Notes
                        </label>

                        <textarea
                          id="approval-notes"
                          name="reviewNotes"
                          rows={3}
                          defaultValue={application.reviewNotes ?? ""}
                          placeholder="Optional note about the verification or approval..."
                          className="mt-2 w-full resize-none rounded-xl border border-white/15 bg-white/[0.08] px-4 py-3.5 text-white outline-none placeholder:text-white/35 focus:border-[#d9a441]"
                        />
                      </div>

                      <div className="rounded-xl border border-emerald-400/20 bg-emerald-500/10 p-4 text-sm leading-6 text-emerald-100">
                        Approving this application will create an active AMUSCO
                        Member record using the verified applicant details.
                      </div>

                      <button
                        type="submit"
                        disabled={!canApprove}
                        className="rounded-full bg-emerald-500 px-6 py-3 font-black text-white transition hover:bg-emerald-400 disabled:cursor-not-allowed disabled:opacity-40"
                      >
                        Approve Membership
                      </button>
                    </form>
                  </div>

                  <div className="mt-6 rounded-[1.5rem] border border-red-400/20 bg-red-500/[0.06] p-6">
                    <form
                      action={rejectApplication}
                      className="space-y-4"
                    >
                      <input
                        type="hidden"
                        name="applicationId"
                        value={application.id}
                      />

                      <div>
                        <label
                          htmlFor="rejection-reason"
                          className="text-sm font-bold text-white"
                        >
                          Rejection Reason
                        </label>

                        <textarea
                          id="rejection-reason"
                          name="rejectionReason"
                          rows={4}
                          required
                          minLength={5}
                          placeholder="Explain clearly why the application is being rejected..."
                          className="mt-2 w-full resize-none rounded-xl border border-red-300/20 bg-white/[0.08] px-4 py-3.5 text-white outline-none placeholder:text-white/35 focus:border-red-300"
                        />
                      </div>

                      <div>
                        <label
                          htmlFor="rejection-notes"
                          className="text-sm font-bold text-white"
                        >
                          Internal Review Notes
                        </label>

                        <textarea
                          id="rejection-notes"
                          name="reviewNotes"
                          rows={3}
                          defaultValue={application.reviewNotes ?? ""}
                          placeholder="Optional internal notes..."
                          className="mt-2 w-full resize-none rounded-xl border border-white/15 bg-white/[0.08] px-4 py-3.5 text-white outline-none placeholder:text-white/35 focus:border-red-300"
                        />
                      </div>

                      <button
                        type="submit"
                        disabled={!canReject}
                        className="rounded-full bg-red-500 px-6 py-3 font-black text-white transition hover:bg-red-400 disabled:cursor-not-allowed disabled:opacity-40"
                      >
                        Reject Application
                      </button>
                    </form>
                  </div>
                </>
              ) : (
                <div className="mt-7 rounded-[1.5rem] border border-white/10 bg-white/[0.05] p-6">
                  <p className="text-xl font-black">
                    Decision completed
                  </p>

                  <p className="mt-3 leading-7 text-white/65">
                    This application is already{" "}
                    <span className="font-black text-[#f4d27a]">
                      {getStatusLabel(application.status)}
                    </span>
                    . Further review actions are disabled to protect the
                    membership record and preserve the decision history.
                  </p>
                </div>
              )}
            </section>
          </div>
        </div>
      </section>
    </main>
  );
}