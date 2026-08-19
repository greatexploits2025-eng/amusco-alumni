import { headers } from "next/headers";
import { redirect } from "next/navigation";

import { auth } from "@/lib/auth";
import { prisma } from "@/lib/prisma";

export default async function AdminLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  const session = await auth.api.getSession({
    headers: await headers(),
  });

  if (!session?.user) {
    redirect("/login");
  }

  const member = await prisma.member.findUnique({
    where: {
      userId: session.user.id,
    },
    select: {
      id: true,
      fullName: true,
      role: true,
      isActive: true,
    },
  });

  if (!member || !member.isActive) {
    redirect("/");
  }

  const authorisedRoles = [
    "GENERAL_SECRETARY",
    "PRESIDENT",
    "VICE_PRESIDENT",
    "ADMIN",
  ];

  if (!authorisedRoles.includes(member.role)) {
    redirect("/");
  }

  return <>{children}</>;
}