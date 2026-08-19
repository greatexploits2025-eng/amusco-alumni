"use server";

import crypto from "node:crypto";
import { headers } from "next/headers";
import { revalidatePath } from "next/cache";

import { auth } from "@/lib/auth";
import { prisma } from "@/lib/prisma";
import { MemberRole } from "@/app/generated/prisma/client";

const INVITE_ROLES: MemberRole[] = [
  MemberRole.GENERAL_SECRETARY,
  MemberRole.PRESIDENT,
  MemberRole.VICE_PRESIDENT,
  MemberRole.ADMIN,
];

const INVITE_EXPIRY_HOURS = 72;

async function requireInvitationManager() {
  const session = await auth.api.getSession({
    headers: await headers(),
  });

  if (!session?.user) {
    throw new Error("You must be signed in.");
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
    throw new Error(
      "Your AMUSCO member account is not active.",
    );
  }

  if (!INVITE_ROLES.includes(member.role)) {
    throw new Error(
      "You are not authorised to create member login invitations.",
    );
  }

  return member;
}

function hashToken(token: string) {
  return crypto
    .createHash("sha256")
    .update(token)
    .digest("hex");
}

function generateRawToken() {
  return crypto.randomBytes(32).toString("hex");
}

function getBaseUrl() {
  const configured =
    process.env.BETTER_AUTH_URL?.trim() ||
    process.env.NEXT_PUBLIC_BETTER_AUTH_URL?.trim();

  if (!configured) {
    throw new Error(
      "BETTER_AUTH_URL or NEXT_PUBLIC_BETTER_AUTH_URL is not configured.",
    );
  }

  return configured.replace(/\/$/, "");
}

export async function createLoginInvitation(
  formData: FormData,
) {
  const creator = await requireInvitationManager();

  const memberIdValue =
    formData.get("memberId");

  if (
    typeof memberIdValue !== "string" ||
    !memberIdValue.trim()
  ) {
    throw new Error("Member ID is required.");
  }

  const memberId = memberIdValue.trim();

  const member = await prisma.member.findUnique({
    where: {
      id: memberId,
    },
    select: {
      id: true,
      fullName: true,
      email: true,
      isActive: true,
      userId: true,
    },
  });

  if (!member) {
    throw new Error("Member not found.");
  }

  if (!member.isActive) {
    throw new Error(
      "A login invitation cannot be created for an inactive member.",
    );
  }

  if (member.userId) {
    throw new Error(
      "This member already has a linked login account.",
    );
  }

  const rawToken = generateRawToken();
  const tokenHash = hashToken(rawToken);

  const now = new Date();

  const expiresAt = new Date(
    now.getTime() +
      INVITE_EXPIRY_HOURS * 60 * 60 * 1000,
  );

  const invitation =
    await prisma.$transaction(async (tx) => {
      /*
       * Revoke any previous unused invitation
       * for this member before creating a new one.
       */
      await tx.memberLoginInvitation.updateMany({
        where: {
          memberId: member.id,
          acceptedAt: null,
          revokedAt: null,
        },
        data: {
          revokedAt: now,
        },
      });

      const created =
        await tx.memberLoginInvitation.create({
          data: {
            memberId: member.id,
            tokenHash,
            expiresAt,
            createdByMemberId: creator.id,
          },
          select: {
            id: true,
            expiresAt: true,
          },
        });

      await tx.auditLog.create({
        data: {
          action:
            "MEMBER_LOGIN_INVITATION_CREATED",
          entityType:
            "MemberLoginInvitation",
          entityId: created.id,
          performedByMemberId: creator.id,
          description:
            `${creator.fullName} created a login invitation for ${member.fullName}.`,
          metadata: {
            memberId: member.id,
            memberEmail: member.email,
            expiresAt:
              created.expiresAt.toISOString(),
          },
        },
      });

      return created;
    });

  const baseUrl = getBaseUrl();

  const invitationUrl =
    `${baseUrl}/accept-invitation?token=` +
    encodeURIComponent(rawToken);

  revalidatePath(
    `/admin/members/${member.id}`,
  );

  return {
    ok: true,
    invitationId: invitation.id,
    invitationUrl,
    expiresAt:
      invitation.expiresAt.toISOString(),
  };
}

export async function revokeLoginInvitation(
  formData: FormData,
) {
  const creator = await requireInvitationManager();

  const invitationIdValue =
    formData.get("invitationId");

  if (
    typeof invitationIdValue !== "string" ||
    !invitationIdValue.trim()
  ) {
    throw new Error(
      "Invitation ID is required.",
    );
  }

  const invitationId =
    invitationIdValue.trim();

  const invitation =
    await prisma.memberLoginInvitation.findUnique({
      where: {
        id: invitationId,
      },
      select: {
        id: true,
        memberId: true,
        acceptedAt: true,
        revokedAt: true,
        member: {
          select: {
            fullName: true,
          },
        },
      },
    });

  if (!invitation) {
    throw new Error(
      "Login invitation not found.",
    );
  }

  if (invitation.acceptedAt) {
    throw new Error(
      "An accepted invitation cannot be revoked.",
    );
  }

  if (invitation.revokedAt) {
    throw new Error(
      "This invitation has already been revoked.",
    );
  }

  const revokedAt = new Date();

  await prisma.$transaction(async (tx) => {
    await tx.memberLoginInvitation.update({
      where: {
        id: invitation.id,
      },
      data: {
        revokedAt,
      },
    });

    await tx.auditLog.create({
      data: {
        action:
          "MEMBER_LOGIN_INVITATION_REVOKED",
        entityType:
          "MemberLoginInvitation",
        entityId: invitation.id,
        performedByMemberId: creator.id,
        description:
          `${creator.fullName} revoked the login invitation for ${invitation.member.fullName}.`,
        metadata: {
          memberId:
            invitation.memberId,
          revokedAt:
            revokedAt.toISOString(),
        },
      },
    });
  });

  revalidatePath(
    `/admin/members/${invitation.memberId}`,
  );

  return {
    ok: true,
  };
}