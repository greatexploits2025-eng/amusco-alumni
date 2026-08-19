import Link from "next/link";

import { prisma } from "@/lib/prisma";

type MembersPageProps = {
  searchParams?: Promise<{
    q?: string;
    status?: string;
    role?: string;
  }>;
};

function formatDate(date: Date | null) {
  if (!date) {
    return "Not available";
  }

  return new Intl.DateTimeFormat("en-GB", {
    day: "2-digit",
    month: "short",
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

export default async function MembersPage({
  searchParams,
}: MembersPageProps) {
  const params = searchParams
    ? await searchParams
    : {};

  const query = params.q?.trim() ?? "";

  const requestedStatus =
    params.status?.toUpperCase() ?? "ALL";

  const requestedRole =
    params.role?.toUpperCase() ?? "ALL";

  const validStatuses = [
    "ALL",
    "ACTIVE",
    "INACTIVE",
  ];

  const validRoles = [
    "ALL",
    "MEMBER",
    "PRESIDENT",
    "VICE_PRESIDENT",
    "GENERAL_SECRETARY",
    "ASSISTANT_SECRETARY",
    "TREASURER",
    "FINANCIAL_SECRETARY",
    "PUBLIC_RELATIONS_OFFICER",
    "WELFARE_OFFICER",
    "SOCIAL_SECRETARY",
    "ADMIN",
  ];

  const activeStatus =
    validStatuses.includes(requestedStatus)
      ? requestedStatus
      : "ALL";

  const activeRole =
    validRoles.includes(requestedRole)
      ? requestedRole
      : "ALL";

  const members = await prisma.member.findMany({
    where: {
      AND: [
        query
          ? {
              OR: [
                {
                  fullName: {
                    contains: query,
                    mode: "insensitive",
                  },
                },
                {
                  schoolName: {
                    contains: query,
                    mode: "insensitive",
                  },
                },
                {
                  email: {
                    contains: query,
                    mode: "insensitive",
                  },
                },
                {
                  phone: {
                    contains: query,
                  },
                },
                {
                  profession: {
                    contains: query,
                    mode: "insensitive",
                  },
                },
              ],
            }
          : {},
        activeStatus === "ALL"
          ? {}
          : {
              isActive:
                activeStatus === "ACTIVE",
            },
        activeRole === "ALL"
          ? {}
          : {
              role:
                activeRole as
                  | "MEMBER"
                  | "PRESIDENT"
                  | "VICE_PRESIDENT"
                  | "GENERAL_SECRETARY"
                  | "ASSISTANT_SECRETARY"
                  | "TREASURER"
                  | "FINANCIAL_SECRETARY"
                  | "PUBLIC_RELATIONS_OFFICER"
                  | "WELFARE_OFFICER"
                  | "SOCIAL_SECRETARY"
                  | "ADMIN",
            },
      ],
    },

    orderBy: [
      {
        role: "asc",
      },
      {
        fullName: "asc",
      },
    ],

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
      photoUrl: true,
      publicProfile: true,
      publicPhoto: true,
      role: true,
      isActive: true,
      approvedAt: true,
      createdAt: true,
      userId: true,
    },
  });

  const totalMembers =
    await prisma.member.count();

  const activeMembers =
    await prisma.member.count({
      where: {
        isActive: true,
      },
    });

  const inactiveMembers =
    await prisma.member.count({
      where: {
        isActive: false,
      },
    });

  const linkedAccounts =
    await prisma.member.count({
      where: {
        userId: {
          not: null,
        },
      },
    });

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
                Members
              </h1>

              <p className="mt-4 max-w-3xl leading-8 text-white/65">
                View approved members, search the
                alumni directory, review account
                status and manage association
                membership records.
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
        <div className="grid gap-5 sm:grid-cols-2 xl:grid-cols-4">
          <div className="rounded-[1.5rem] border border-[#071a3d]/10 bg-white p-5 shadow-sm">
            <p className="text-sm font-bold uppercase tracking-[0.15em] text-slate-400">
              Total Members
            </p>

            <p className="mt-3 text-3xl font-black text-[#071a3d]">
              {totalMembers}
            </p>
          </div>

          <div className="rounded-[1.5rem] border border-[#071a3d]/10 bg-white p-5 shadow-sm">
            <p className="text-sm font-bold uppercase tracking-[0.15em] text-emerald-600">
              Active
            </p>

            <p className="mt-3 text-3xl font-black text-[#071a3d]">
              {activeMembers}
            </p>
          </div>

          <div className="rounded-[1.5rem] border border-[#071a3d]/10 bg-white p-5 shadow-sm">
            <p className="text-sm font-bold uppercase tracking-[0.15em] text-red-600">
              Inactive
            </p>

            <p className="mt-3 text-3xl font-black text-[#071a3d]">
              {inactiveMembers}
            </p>
          </div>

          <div className="rounded-[1.5rem] border border-[#071a3d]/10 bg-white p-5 shadow-sm">
            <p className="text-sm font-bold uppercase tracking-[0.15em] text-blue-600">
              Login Accounts
            </p>

            <p className="mt-3 text-3xl font-black text-[#071a3d]">
              {linkedAccounts}
            </p>

            <p className="mt-2 text-xs text-slate-400">
              Members linked to Better Auth
            </p>
          </div>
        </div>

        <form
          method="GET"
          className="mt-10 rounded-[1.75rem] border border-[#071a3d]/10 bg-white p-6 shadow-sm"
        >
          <div className="grid gap-5 lg:grid-cols-[1.4fr_0.8fr_0.8fr_auto]">
            <div>
              <label
                htmlFor="q"
                className="text-sm font-bold text-[#071a3d]"
              >
                Search Members
              </label>

              <input
                id="q"
                name="q"
                type="search"
                defaultValue={query}
                placeholder="Name, email, phone, profession..."
                className="mt-2 w-full rounded-xl border border-[#071a3d]/15 px-4 py-3.5 outline-none focus:border-[#d9a441]"
              />
            </div>

            <div>
              <label
                htmlFor="status"
                className="text-sm font-bold text-[#071a3d]"
              >
                Status
              </label>

              <select
                id="status"
                name="status"
                defaultValue={activeStatus}
                className="mt-2 w-full rounded-xl border border-[#071a3d]/15 bg-white px-4 py-3.5 outline-none focus:border-[#d9a441]"
              >
                <option value="ALL">
                  All
                </option>
                <option value="ACTIVE">
                  Active
                </option>
                <option value="INACTIVE">
                  Inactive
                </option>
              </select>
            </div>

            <div>
              <label
                htmlFor="role"
                className="text-sm font-bold text-[#071a3d]"
              >
                Role
              </label>

              <select
                id="role"
                name="role"
                defaultValue={activeRole}
                className="mt-2 w-full rounded-xl border border-[#071a3d]/15 bg-white px-4 py-3.5 outline-none focus:border-[#d9a441]"
              >
                {validRoles.map((role) => (
                  <option
                    key={role}
                    value={role}
                  >
                    {role === "ALL"
                      ? "All Roles"
                      : roleLabel(role)}
                  </option>
                ))}
              </select>
            </div>

            <div className="flex items-end">
              <button
                type="submit"
                className="w-full rounded-full bg-[#071a3d] px-6 py-3.5 font-black text-white hover:bg-[#0f2b5b]"
              >
                Apply Filters
              </button>
            </div>
          </div>

          {(query ||
            activeStatus !== "ALL" ||
            activeRole !== "ALL") && (
            <div className="mt-5">
              <Link
                href="/admin/members"
                className="text-sm font-bold text-[#071a3d] hover:text-[#d9a441]"
              >
                Clear Filters
              </Link>
            </div>
          )}
        </form>

        <div className="mt-10">
          {members.length === 0 ? (
            <div className="rounded-[2rem] border border-dashed border-[#071a3d]/20 bg-white p-12 text-center">
              <h2 className="text-2xl font-black text-[#071a3d]">
                No Members Found
              </h2>

              <p className="mt-3 text-slate-500">
                No member records match the
                selected search or filters.
              </p>
            </div>
          ) : (
            <div className="grid gap-6">
              {members.map((member) => (
                <article
                  key={member.id}
                  className="rounded-[1.75rem] border border-[#071a3d]/10 bg-white p-6 shadow-sm transition hover:shadow-md sm:p-7"
                >
                  <div className="flex flex-col gap-6 xl:flex-row xl:items-center xl:justify-between">
                    <div className="min-w-0 flex-1">
                      <div className="flex flex-wrap items-center gap-3">
                        <h2 className="text-2xl font-black text-[#071a3d]">
                          {member.fullName}
                        </h2>

                        <span className="rounded-full bg-[#071a3d]/5 px-3 py-1 text-xs font-black text-[#071a3d]">
                          {roleLabel(member.role)}
                        </span>

                        <span
                          className={
                            member.isActive
                              ? "rounded-full bg-emerald-100 px-3 py-1 text-xs font-black text-emerald-800"
                              : "rounded-full bg-red-100 px-3 py-1 text-xs font-black text-red-800"
                          }
                        >
                          {member.isActive
                            ? "Active"
                            : "Inactive"}
                        </span>

                        {member.userId && (
                          <span className="rounded-full bg-blue-100 px-3 py-1 text-xs font-black text-blue-800">
                            Login Linked
                          </span>
                        )}
                      </div>

                      {member.schoolName && (
                        <p className="mt-2 text-sm font-semibold text-[#d9a441]">
                          School name:{" "}
                          {member.schoolName}
                        </p>
                      )}

                      <div className="mt-5 grid gap-4 text-sm sm:grid-cols-2 lg:grid-cols-4">
                        <div>
                          <p className="font-bold text-[#071a3d]">
                            Email
                          </p>

                          <p className="mt-1 break-all text-slate-500">
                            {member.email}
                          </p>
                        </div>

                        <div>
                          <p className="font-bold text-[#071a3d]">
                            Phone
                          </p>

                          <p className="mt-1 text-slate-500">
                            {member.phone}
                          </p>
                        </div>

                        <div>
                          <p className="font-bold text-[#071a3d]">
                            Profession
                          </p>

                          <p className="mt-1 text-slate-500">
                            {member.profession ??
                              "Not provided"}
                          </p>
                        </div>

                        <div>
                          <p className="font-bold text-[#071a3d]">
                            Location
                          </p>

                          <p className="mt-1 text-slate-500">
                            {[
                              member.city,
                              member.state,
                              member.country,
                            ]
                              .filter(Boolean)
                              .join(", ") ||
                              "Not provided"}
                          </p>
                        </div>
                      </div>

                      <div className="mt-5 flex flex-wrap gap-x-6 gap-y-2 text-xs text-slate-400">
                        <span>
                          Approved:{" "}
                          {formatDate(
                            member.approvedAt,
                          )}
                        </span>

                        <span>
                          Public profile:{" "}
                          {member.publicProfile
                            ? "Allowed"
                            : "No"}
                        </span>

                        <span>
                          Public photo:{" "}
                          {member.publicPhoto
                            ? "Allowed"
                            : "No"}
                        </span>
                      </div>
                    </div>

                    <div className="shrink-0">
                      <Link
                        href={`/admin/members/${member.id}`}
                        className="inline-flex rounded-full bg-[#d9a441] px-6 py-3 font-black text-[#071a3d] hover:bg-[#f4d27a]"
                      >
                        View Member
                      </Link>
                    </div>
                  </div>
                </article>
              ))}
            </div>
          )}
        </div>
      </section>
    </main>
  );
}