import Link from "next/link";

import { prisma } from "@/lib/prisma";

type ApplicationsPageProps = {
  searchParams?: Promise<{
    status?: string;
  }>;
};

const statusOptions = [
  {
    label: "All",
    value: "ALL",
  },
  {
    label: "Pending",
    value: "PENDING",
  },
  {
    label: "Under Review",
    value: "UNDER_REVIEW",
  },
  {
    label: "Approved",
    value: "APPROVED",
  },
  {
    label: "Rejected",
    value: "REJECTED",
  },
];

function formatDate(date: Date) {
  return new Intl.DateTimeFormat("en-GB", {
    day: "2-digit",
    month: "short",
    year: "numeric",
    hour: "2-digit",
    minute: "2-digit",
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

export default async function ApplicationsPage({
  searchParams,
}: ApplicationsPageProps) {
  const params = searchParams
    ? await searchParams
    : {};

  const requestedStatus =
    params.status?.toUpperCase() ?? "ALL";

  const allowedStatuses = [
    "PENDING",
    "UNDER_REVIEW",
    "APPROVED",
    "REJECTED",
  ];

  const activeStatus =
    requestedStatus === "ALL" ||
    allowedStatuses.includes(requestedStatus)
      ? requestedStatus
      : "ALL";

  const applications =
    await prisma.membershipApplication.findMany({
      where:
        activeStatus === "ALL"
          ? undefined
          : {
              status:
                activeStatus as
                  | "PENDING"
                  | "UNDER_REVIEW"
                  | "APPROVED"
                  | "REJECTED",
            },

      orderBy: {
        submittedAt: "desc",
      },

      select: {
        id: true,
        fullName: true,
        schoolName: true,
        email: true,
        phone: true,
        profession: true,
        city: true,
        state: true,
        country: true,
        status: true,
        submittedAt: true,
        photoUrl: true,
        publicProfile: true,
        publicPhoto: true,
      },
    });

  const counts = await prisma.membershipApplication.groupBy({
    by: ["status"],
    _count: {
      _all: true,
    },
  });

  const countMap = {
    PENDING: 0,
    UNDER_REVIEW: 0,
    APPROVED: 0,
    REJECTED: 0,
  };

  for (const item of counts) {
    countMap[item.status] =
      item._count._all;
  }

  const totalApplications =
    countMap.PENDING +
    countMap.UNDER_REVIEW +
    countMap.APPROVED +
    countMap.REJECTED;

  return (
    <main className="min-h-screen bg-[#f8f6f1]">
      <section className="bg-[#071a3d] text-white">
        <div className="mx-auto max-w-7xl px-6 py-14">
          <div className="flex flex-col justify-between gap-6 lg:flex-row lg:items-end">
            <div>
              <p className="text-sm font-bold uppercase tracking-[0.25em] text-[#f4d27a]">
                Membership Administration
              </p>

              <h1 className="mt-4 text-4xl font-black sm:text-5xl">
                Membership Applications
              </h1>

              <p className="mt-4 max-w-3xl leading-8 text-white/65">
                Review applications from members of the AMUSCO Set of 2004,
                inspect verification details and manage each application
                through the approval process.
              </p>
            </div>

            <Link
              href="/admin"
              className="inline-flex w-fit rounded-full border border-white/20 px-5 py-3 font-bold text-white hover:border-[#d9a441] hover:text-[#f4d27a]"
            >
              ← Back to Dashboard
            </Link>
          </div>
        </div>
      </section>

      <section className="mx-auto max-w-7xl px-6 py-12">
        <div className="grid gap-5 sm:grid-cols-2 xl:grid-cols-5">
          <div className="rounded-[1.5rem] border border-[#071a3d]/10 bg-white p-5 shadow-sm">
            <p className="text-sm font-bold uppercase tracking-[0.15em] text-slate-400">
              Total
            </p>

            <p className="mt-3 text-3xl font-black text-[#071a3d]">
              {totalApplications}
            </p>
          </div>

          <div className="rounded-[1.5rem] border border-[#071a3d]/10 bg-white p-5 shadow-sm">
            <p className="text-sm font-bold uppercase tracking-[0.15em] text-amber-600">
              Pending
            </p>

            <p className="mt-3 text-3xl font-black text-[#071a3d]">
              {countMap.PENDING}
            </p>
          </div>

          <div className="rounded-[1.5rem] border border-[#071a3d]/10 bg-white p-5 shadow-sm">
            <p className="text-sm font-bold uppercase tracking-[0.15em] text-blue-600">
              Under Review
            </p>

            <p className="mt-3 text-3xl font-black text-[#071a3d]">
              {countMap.UNDER_REVIEW}
            </p>
          </div>

          <div className="rounded-[1.5rem] border border-[#071a3d]/10 bg-white p-5 shadow-sm">
            <p className="text-sm font-bold uppercase tracking-[0.15em] text-emerald-600">
              Approved
            </p>

            <p className="mt-3 text-3xl font-black text-[#071a3d]">
              {countMap.APPROVED}
            </p>
          </div>

          <div className="rounded-[1.5rem] border border-[#071a3d]/10 bg-white p-5 shadow-sm">
            <p className="text-sm font-bold uppercase tracking-[0.15em] text-red-600">
              Rejected
            </p>

            <p className="mt-3 text-3xl font-black text-[#071a3d]">
              {countMap.REJECTED}
            </p>
          </div>
        </div>

        <div className="mt-10 flex flex-wrap gap-3">
          {statusOptions.map((option) => {
            const isActive =
              activeStatus === option.value;

            return (
              <Link
                key={option.value}
                href={
                  option.value === "ALL"
                    ? "/admin/applications"
                    : `/admin/applications?status=${option.value}`
                }
                className={
                  isActive
                    ? "rounded-full bg-[#071a3d] px-5 py-2.5 text-sm font-bold text-white"
                    : "rounded-full border border-[#071a3d]/10 bg-white px-5 py-2.5 text-sm font-bold text-[#071a3d] hover:border-[#d9a441]"
                }
              >
                {option.label}
              </Link>
            );
          })}
        </div>

        <div className="mt-10">
          {applications.length === 0 ? (
            <div className="rounded-[2rem] border border-dashed border-[#071a3d]/20 bg-white p-12 text-center">
              <h2 className="text-2xl font-black text-[#071a3d]">
                No Applications Found
              </h2>

              <p className="mt-3 text-slate-500">
                There are currently no applications in this category.
              </p>
            </div>
          ) : (
            <div className="grid gap-6">
              {applications.map(
                (application) => (
                  <article
                    key={application.id}
                    className="rounded-[1.75rem] border border-[#071a3d]/10 bg-white p-6 shadow-sm transition hover:shadow-md sm:p-7"
                  >
                    <div className="flex flex-col gap-6 xl:flex-row xl:items-center xl:justify-between">
                      <div className="min-w-0">
                        <div className="flex flex-wrap items-center gap-3">
                          <h2 className="text-2xl font-black text-[#071a3d]">
                            {application.fullName}
                          </h2>

                          <span
                            className={`rounded-full px-3 py-1 text-xs font-black ${getStatusClasses(
                              application.status,
                            )}`}
                          >
                            {getStatusLabel(
                              application.status,
                            )}
                          </span>

                          {application.photoUrl && (
                            <span className="rounded-full bg-[#071a3d]/5 px-3 py-1 text-xs font-bold text-[#071a3d]">
                              Photo uploaded
                            </span>
                          )}
                        </div>

                        {application.schoolName && (
                          <p className="mt-2 text-sm font-semibold text-[#d9a441]">
                            School name:{" "}
                            {application.schoolName}
                          </p>
                        )}

                        <div className="mt-5 grid gap-4 text-sm sm:grid-cols-2 lg:grid-cols-4">
                          <div>
                            <p className="font-bold text-[#071a3d]">
                              Email
                            </p>

                            <p className="mt-1 break-all text-slate-500">
                              {application.email}
                            </p>
                          </div>

                          <div>
                            <p className="font-bold text-[#071a3d]">
                              Phone
                            </p>

                            <p className="mt-1 text-slate-500">
                              {application.phone}
                            </p>
                          </div>

                          <div>
                            <p className="font-bold text-[#071a3d]">
                              Profession
                            </p>

                            <p className="mt-1 text-slate-500">
                              {application.profession ??
                                "Not provided"}
                            </p>
                          </div>

                          <div>
                            <p className="font-bold text-[#071a3d]">
                              Location
                            </p>

                            <p className="mt-1 text-slate-500">
                              {[
                                application.city,
                                application.state,
                                application.country,
                              ]
                                .filter(Boolean)
                                .join(", ") ||
                                "Not provided"}
                            </p>
                          </div>
                        </div>

                        <div className="mt-5 flex flex-wrap gap-x-6 gap-y-2 text-xs text-slate-400">
                          <span>
                            Submitted:{" "}
                            {formatDate(
                              application.submittedAt,
                            )}
                          </span>

                          <span>
                            Public profile:{" "}
                            {application.publicProfile
                              ? "Allowed"
                              : "No"}
                          </span>

                          <span>
                            Public photo:{" "}
                            {application.publicPhoto
                              ? "Allowed"
                              : "No"}
                          </span>
                        </div>
                      </div>

                      <div className="shrink-0">
                        <Link
                          href={`/admin/applications/${application.id}`}
                          className="inline-flex rounded-full bg-[#d9a441] px-6 py-3 font-black text-[#071a3d] hover:bg-[#f4d27a]"
                        >
                          Review Application
                        </Link>
                      </div>
                    </div>
                  </article>
                ),
              )}
            </div>
          )}
        </div>
      </section>
    </main>
  );
}