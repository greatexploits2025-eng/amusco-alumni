"use server";

import crypto from "node:crypto";
import { redirect } from "next/navigation";

import { auth } from "@/lib/auth";
import { prisma } from "@/lib/prisma";

function hashToken(token: string) {
  return crypto
    .createHash("sha256")
    .update(token)
    .digest("hex");
}

function redirectWithError(
  token: string,
  message: string,
): never {
  const params = new URLSearchParams({
    token,
    error: message,
  });

  redirect(
    `/accept-invitation?${params.toString()}`,
  );
}

export async function acceptLoginInvitation(
  formData: FormData,
) {
  const tokenValue =
    formData.get("token");

  const passwordValue =
    formData.get("password");

  const confirmPasswordValue =
    formData.get("confirmPassword");

  if (
    typeof tokenValue !== "string" ||
    !tokenValue.trim()
  ) {
    redirect(
      "/accept-invitation?error=The invitation link is invalid.",
    );
  }

  const token = tokenValue.trim();

  if (
    typeof passwordValue !== "string" ||
    !passwordValue
  ) {
    redirectWithError(
      token,
      "Please enter a password.",
    );
  }

  if (
    typeof confirmPasswordValue !==
      "string" ||
    !confirmPasswordValue
  ) {
    redirectWithError(
      token,
      "Please confirm your password.",
    );
  }

  const password = passwordValue;
  const confirmPassword =
    confirmPasswordValue;

  if (password.length < 8) {
    redirectWithError(
      token,
      "Your password must contain at least 8 characters.",
    );
  }

  if (password.length > 128) {
    redirectWithError(
      token,
      "Your password is too long.",
    );
  }

  if (password !== confirmPassword) {
    redirectWithError(
      token,
      "The passwords do not match.",
    );
  }

  const tokenHash = hashToken(token);

  const invitation =
    await prisma.memberLoginInvitation.findUnique(
      {
        where: {
          tokenHash,
        },

        select: {
          id: true,
          expiresAt: true,
          acceptedAt: true,
          revokedAt: true,

          member: {
            select: {
              id: true,
              fullName: true,
              email: true,
              isActive: true,
              userId: true,
            },
          },
        },
      },
    );

  if (!invitation) {
    redirectWithError(
      token,
      "This invitation link is invalid.",
    );
  }

  if (invitation.revokedAt) {
    redirectWithError(
      token,
      "This invitation has been revoked. Please request a new invitation.",
    );
  }

  if (invitation.acceptedAt) {
    redirectWithError(
      token,
      "This invitation has already been used.",
    );
  }

  if (
    invitation.expiresAt.getTime() <
    Date.now()
  ) {
    redirectWithError(
      token,
      "This invitation has expired. Please request a new invitation.",
    );
  }

  if (!invitation.member.isActive) {
    redirectWithError(
      token,
      "Your membership is currently inactive. Please contact the association.",
    );
  }

  if (invitation.member.userId) {
    redirectWithError(
      token,
      "A login account is already linked to this member.",
    );
  }

  /*
   * Make sure a Better Auth user does not
   * already exist with this email.
   *
   * We do not silently attach an existing
   * account because ownership of that
   * account has not been proved here.
   */
  const existingUser =
    await prisma.user.findUnique({
      where: {
        email:
          invitation.member.email,
      },

      select: {
        id: true,
      },
    });

  if (existingUser) {
    redirectWithError(
      token,
      "A login account already exists with this email address. Please contact the association for assistance.",
    );
  }

  /*
   * Better Auth creates and hashes the
   * password credential.
   */
  let createdUserId: string;

  try {
    const result =
      await auth.api.signUpEmail({
        body: {
          name:
            invitation.member
              .fullName,

          email:
            invitation.member
              .email,

          password,
        },
      });

    if (!result?.user?.id) {
      redirectWithError(
        token,
        "Your login account could not be created. Please try again.",
      );
    }

    createdUserId =
      result.user.id;
  } catch (error) {
    console.error(
      "Better Auth invitation sign-up failed:",
      error,
    );

    redirectWithError(
      token,
      "Your login account could not be created. Please try again.",
    );
  }

  /*
   * Link the newly created Better Auth user
   * to the already-approved Member record.
   */
  try {
    await prisma.$transaction(
      async (tx) => {
        /*
         * Re-read inside the transaction so
         * we do not accept a token whose
         * state changed during account
         * creation.
         */
        const currentInvitation =
          await tx.memberLoginInvitation.findUnique(
            {
              where: {
                id: invitation.id,
              },

              select: {
                id: true,
                expiresAt: true,
                acceptedAt: true,
                revokedAt: true,
                memberId: true,

                member: {
                  select: {
                    userId: true,
                    isActive: true,
                  },
                },
              },
            },
          );

        if (
          !currentInvitation
        ) {
          throw new Error(
            "Invitation no longer exists.",
          );
        }

        if (
          currentInvitation
            .acceptedAt
        ) {
          throw new Error(
            "Invitation has already been accepted.",
          );
        }

        if (
          currentInvitation
            .revokedAt
        ) {
          throw new Error(
            "Invitation has been revoked.",
          );
        }

        if (
          currentInvitation.expiresAt.getTime() <
          Date.now()
        ) {
          throw new Error(
            "Invitation has expired.",
          );
        }

        if (
          !currentInvitation
            .member.isActive
        ) {
          throw new Error(
            "Member is inactive.",
          );
        }

        if (
          currentInvitation
            .member.userId
        ) {
          throw new Error(
            "Member already has a login account.",
          );
        }

        const acceptedAt =
          new Date();

        await tx.member.update({
          where: {
            id:
              currentInvitation.memberId,
          },

          data: {
            userId:
              createdUserId,
          },
        });

        await tx.memberLoginInvitation.update(
          {
            where: {
              id:
                currentInvitation.id,
            },

            data: {
              acceptedAt,
            },
          },
        );

        /*
         * Revoke any other outstanding
         * invitations for the same member.
         */
        await tx.memberLoginInvitation.updateMany(
          {
            where: {
              memberId:
                currentInvitation.memberId,

              id: {
                not:
                  currentInvitation.id,
              },

              acceptedAt: null,
              revokedAt: null,
            },

            data: {
              revokedAt:
                acceptedAt,
            },
          },
        );

        await tx.auditLog.create({
          data: {
            action:
              "MEMBER_LOGIN_INVITATION_ACCEPTED",

            entityType:
              "MemberLoginInvitation",

            entityId:
              currentInvitation.id,

            description:
              `${invitation.member.fullName} accepted a login invitation and activated a member login account.`,

            metadata: {
              memberId:
                currentInvitation.memberId,

              userId:
                createdUserId,

              acceptedAt:
                acceptedAt.toISOString(),
            },
          },
        });
      },
    );
  } catch (error) {
    console.error(
      "Failed to link invited login account:",
      error,
    );

    /*
     * A rare failure here could leave the
     * Better Auth user created but not linked.
     * We deliberately do NOT attempt unsafe
     * manual deletion of Better Auth records.
     * An administrator can inspect the
     * situation instead.
     */
    redirectWithError(
      token,
      "Your account was created but could not be linked completely. Please contact the association before trying again.",
    );
  }

  redirect(
    "/login?invitation=accepted",
  );
}