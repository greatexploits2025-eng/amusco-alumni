import Link from "next/link";
import { headers } from "next/headers";

import { auth } from "@/lib/auth";
import { prisma } from "@/lib/prisma";

export default async function AdminPage() {
  const session = await auth.api.getSession({
    headers: await headers(),
  });

  const member = session?.user
    ? await prisma.member.findUnique({
        where: {
          userId: session.user.id,
        },
        select: {
          fullName: true,
          role: true,
        },
      })
    : null;

  const pendingApplications =
    await prisma.membershipApplication.count({
      where: {
        status: "PENDING",
      },
    });

  const underReviewApplications =
    await prisma.membershipApplication.count({
      where: {
        status: "UNDER_REVIEW",
      },
    });

  const approvedMembers =
    await prisma.member.count({
      where: {
        isActive: true,
      },
    });

  return (
    <main className="min-h-screen bg-[#f8f6f1]">
      <section className="bg-[#071a3d] text-white">
        <div className="mx-auto max-w-7xl px-6 py-16">
          <p className="text-sm font-bold uppercase tracking-[0.25em] text-[#f4d27a]">
            AMUSCO Administration
          </p>

          <h1 className="mt-4 text-4xl font-black sm:text-5xl">
            Welcome, {member?.fullName ?? "Executive"}
          </h1>

          <p className="mt-3 text-white/60">
            Role: {member?.role ?? "Authorised Officer"}
          </p>
        </div>
      </section>

      <section className="mx-auto max-w-7xl px-6 py-12">
        <div className="grid gap-6 md:grid-cols-3">
          <div className="rounded-[1.5rem] border border-[#071a3d]/10 bg-white p-6 shadow-sm">
            <p className="text-sm font-bold uppercase tracking-[0.15em] text-[#d9a441]">
              Pending
            </p>

            <p className="mt-3 text-4xl font-black text-[#071a3d]">
              {pendingApplications}
            </p>

            <p className="mt-2 text-sm text-slate-500">
              Awaiting verification
            </p>
          </div>

          <div className="rounded-[1.5rem] border border-[#071a3d]/10 bg-white p-6 shadow-sm">
            <p className="text-sm font-bold uppercase tracking-[0.15em] text-[#d9a441]">
              Under Review
            </p>

            <p className="mt-3 text-4xl font-black text-[#071a3d]">
              {underReviewApplications}
            </p>

            <p className="mt-2 text-sm text-slate-500">
              Currently being assessed
            </p>
          </div>

          <div className="rounded-[1.5rem] border border-[#071a3d]/10 bg-white p-6 shadow-sm">
            <p className="text-sm font-bold uppercase tracking-[0.15em] text-[#d9a441]">
              Members
            </p>

            <p className="mt-3 text-4xl font-black text-[#071a3d]">
              {approvedMembers}
            </p>

            <p className="mt-2 text-sm text-slate-500">
              Active approved members
            </p>
          </div>
        </div>

        <div className="mt-10 grid gap-6 lg:grid-cols-2">
          <Link
            href="/admin/applications"
            className="rounded-[1.75rem] bg-[#071a3d] p-8 text-white transition hover:-translate-y-1"
          >
            <p className="text-sm font-bold uppercase tracking-[0.2em] text-[#f4d27a]">
              Membership
            </p>

            <h2 className="mt-3 text-3xl font-black">
              Review Applications
            </h2>

            <p className="mt-4 leading-7 text-white/65">
              View pending applications, inspect verification details and
              approve or reject applicants.
            </p>
          </Link>

          <div className="rounded-[1.75rem] border border-[#071a3d]/10 bg-white p-8">
            <p className="text-sm font-bold uppercase tracking-[0.2em] text-[#d9a441]">
              Coming Next
            </p>

            <h2 className="mt-3 text-3xl font-black text-[#071a3d]">
              Association Administration
            </h2>

            <p className="mt-4 leading-7 text-slate-600">
              Executive records, documents, dues, announcements and other
              management tools will be added here later.
            </p>
          </div>
        </div>
      </section>
    </main>
  );
}