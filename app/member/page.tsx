import { headers } from "next/headers";

import { auth } from "@/lib/auth";
import { prisma } from "@/lib/prisma";

export default async function MemberDashboardPage() {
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
          profession: true,
          city: true,
          state: true,
          country: true,
          publicProfile: true,
          publicPhoto: true,
        },
      })
    : null;

  return (
    <main className="min-h-screen bg-[#f8f6f1]">
      <section className="bg-[#071a3d] text-white">
        <div className="mx-auto max-w-7xl px-6 py-16">
          <p className="text-sm font-bold uppercase tracking-[0.25em] text-[#f4d27a]">
            Member Portal
          </p>

          <h1 className="mt-4 text-4xl font-black sm:text-5xl">
            Welcome, {member?.fullName ?? "Member"}
          </h1>

          <p className="mt-4 max-w-3xl leading-8 text-white/65">
            Your private AMUSCO Set of 2004
            member area.
          </p>
        </div>
      </section>

      <section className="mx-auto max-w-7xl px-6 py-12">
        <div className="grid gap-6 md:grid-cols-2 xl:grid-cols-4">
          {[
            {
              title: "My Profile",
              description:
                "View and manage your membership information.",
            },
            {
              title: "Announcements",
              description:
                "Read official association updates and notices.",
            },
            {
              title: "Events",
              description:
                "Keep up with reunions, meetings and activities.",
            },
            {
              title: "Dues & Contributions",
              description:
                "View your association financial records when enabled.",
            },
          ].map((item) => (
            <div
              key={item.title}
              className="rounded-[1.5rem] border border-[#071a3d]/10 bg-white p-6 shadow-sm"
            >
              <h2 className="text-xl font-black text-[#071a3d]">
                {item.title}
              </h2>

              <p className="mt-3 leading-7 text-slate-600">
                {item.description}
              </p>
            </div>
          ))}
        </div>

        <div className="mt-10 rounded-[2rem] border border-[#071a3d]/10 bg-white p-8 shadow-sm">
          <p className="text-sm font-bold uppercase tracking-[0.2em] text-[#d9a441]">
            Membership
          </p>

          <h2 className="mt-3 text-3xl font-black text-[#071a3d]">
            Your Account Is Active
          </h2>

          <p className="mt-4 leading-7 text-slate-600">
            You have successfully activated
            your AMUSCO member login.
          </p>
        </div>
      </section>
    </main>
  );
}