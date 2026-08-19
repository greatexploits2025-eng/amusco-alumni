import { headers } from "next/headers";
import { redirect } from "next/navigation";

import { auth } from "@/lib/auth";
import { prisma } from "@/lib/prisma";

export default async function PostLoginPage() {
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
      role: true,
      isActive: true,
    },
  });

  if (!member || !member.isActive) {
    redirect("/");
  }

  const adminRoles = [
    "PRESIDENT",
    "VICE_PRESIDENT",
    "GENERAL_SECRETARY",
    "ADMIN",
  ];

  if (adminRoles.includes(member.role)) {
    redirect("/admin");
  }

  redirect("/member");
}