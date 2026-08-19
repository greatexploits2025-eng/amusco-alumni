"use server";

import { headers } from "next/headers";
import { revalidatePath } from "next/cache";

import {
  MemberRole,
  MembershipApplicationStatus,
} from "@/app/generated/prisma/client";
import { auth } from "@/lib/auth";
import { prisma } from "@/lib/prisma";

const REVIEW_ROLES: MemberRole[] = [
  MemberRole.GENERAL_SECRETARY,
  MemberRole.PRESIDENT,
  MemberRole.VICE_PRESIDENT,
  MemberRole.ADMIN,
];

async function requireReviewer() {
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

  if (!REVIEW_ROLES.includes(member.role)) {
    throw new Error(
      "You are not authorised to review membership applications.",
    );
  }

  return member;
}

function getRequiredFormValue(
  formData: FormData,
  key: string,
) {
  const value = formData.get(key);

  if (typeof value !== "string") {
    throw new Error(`${key} is required.`);
  }

  const cleaned = value.trim();

  if (!cleaned) {
    throw new Error(`${key} is required.`);
  }

  return cleaned;
}

function getOptionalFormValue(
  formData: FormData,
  key: string,
) {
  const value = formData.get(key);

  if (typeof value !== "string") {
    return null;
  }

  const cleaned = value.trim();

  return cleaned || null;
}

function refreshApplicationPages(
  applicationId: string,
) {
  revalidatePath("/admin");
  revalidatePath("/admin/applications");
  revalidatePath(
    `/admin/applications/${applicationId}`,
  );
}

export async function markApplicationUnderReview(
  formData: FormData,
) {
  const reviewer = await requireReviewer();

  const applicationId =
    getRequiredFormValue(
      formData,
      "applicationId",
    );

  const reviewNotes =
    getOptionalFormValue(
      formData,
      "reviewNotes",
    );

  const application =
    await prisma.membershipApplication.findUnique(
      {
        where: {
          id: applicationId,
        },
        select: {
          id: true,
          fullName: true,
          status: true,
        },
      },
    );

  if (!application) {
    throw new Error(
      "Membership application not found.",
    );
  }

  if (
    application.status ===
    MembershipApplicationStatus.APPROVED
  ) {
    throw new Error(
      "An approved application cannot be moved back to review.",
    );
  }

  if (
    application.status ===
    MembershipApplicationStatus.REJECTED
  ) {
    throw new Error(
      "A rejected application cannot be moved back to review.",
    );
  }

  await prisma.$transaction(async (tx) => {
    await tx.membershipApplication.update({
      where: {
        id: applicationId,
      },
      data: {
        status:
          MembershipApplicationStatus.UNDER_REVIEW,
        reviewedById: reviewer.id,
        reviewedAt: new Date(),
        reviewNotes,
      },
    });

    await tx.auditLog.create({
      data: {
        action:
          "MEMBERSHIP_APPLICATION_MARKED_UNDER_REVIEW",
        entityType:
          "MembershipApplication",
        entityId: applicationId,
        performedByMemberId:
          reviewer.id,
        description:
          `${reviewer.fullName} marked ${application.fullName}'s membership application as under review.`,
        metadata: {
          previousStatus:
            application.status,
          newStatus:
            MembershipApplicationStatus.UNDER_REVIEW,
          reviewNotes,
        },
      },
    });
  });

  refreshApplicationPages(applicationId);
}

export async function approveApplication(
  formData: FormData,
) {
  const reviewer = await requireReviewer();

  const applicationId =
    getRequiredFormValue(
      formData,
      "applicationId",
    );

  const reviewNotes =
    getOptionalFormValue(
      formData,
      "reviewNotes",
    );

  await prisma.$transaction(async (tx) => {
    const application =
      await tx.membershipApplication.findUnique({
        where: {
          id: applicationId,
        },
      });

    if (!application) {
      throw new Error(
        "Membership application not found.",
      );
    }

    if (
      application.status ===
      MembershipApplicationStatus.APPROVED
    ) {
      throw new Error(
        "This application has already been approved.",
      );
    }

    if (
      application.status ===
      MembershipApplicationStatus.REJECTED
    ) {
      throw new Error(
        "A rejected application cannot be approved directly.",
      );
    }

    const existingLinkedMember =
      await tx.member.findUnique({
        where: {
          membershipApplicationId:
            application.id,
        },
        select: {
          id: true,
        },
      });

    if (existingLinkedMember) {
      throw new Error(
        "A member record already exists for this application.",
      );
    }

    const existingMemberByEmail =
      await tx.member.findUnique({
        where: {
          email: application.email,
        },
        select: {
          id: true,
          fullName: true,
        },
      });

    if (existingMemberByEmail) {
      throw new Error(
        `A member already exists with this email address: ${existingMemberByEmail.fullName}.`,
      );
    }

    const existingMemberByPhone =
      await tx.member.findUnique({
        where: {
          phone: application.phone,
        },
        select: {
          id: true,
          fullName: true,
        },
      });

    if (existingMemberByPhone) {
      throw new Error(
        `A member already exists with this phone number: ${existingMemberByPhone.fullName}.`,
      );
    }

    const approvedAt = new Date();

    const member = await tx.member.create({
      data: {
        fullName:
          application.fullName,
        schoolName:
          application.schoolName,

        gender:
          application.gender,
        dateOfBirth:
          application.dateOfBirth,

        phone:
          application.phone,
        email:
          application.email,

        city:
          application.city,
        state:
          application.state,
        country:
          application.country,

        profession:
          application.profession,
        organisation:
          application.organisation,

        photoUrl:
          application.photoUrl,
        shortBio:
          application.shortBio,

        publicProfile:
          application.publicProfile,
        publicPhoto:
          application.publicPhoto,

        role: MemberRole.MEMBER,
        isActive: true,
        approvedAt,

        membershipApplicationId:
          application.id,
      },
    });

    await tx.membershipApplication.update({
      where: {
        id: application.id,
      },
      data: {
        status:
          MembershipApplicationStatus.APPROVED,

        reviewedById:
          reviewer.id,

        reviewedAt:
          approvedAt,

        approvedAt,

        rejectedAt: null,
        rejectionReason: null,

        reviewNotes,
      },
    });

    await tx.auditLog.create({
      data: {
        action:
          "MEMBERSHIP_APPLICATION_APPROVED",
        entityType:
          "MembershipApplication",
        entityId:
          application.id,
        performedByMemberId:
          reviewer.id,

        description:
          `${reviewer.fullName} approved ${application.fullName}'s membership application.`,

        metadata: {
          previousStatus:
            application.status,
          newStatus:
            MembershipApplicationStatus.APPROVED,
          createdMemberId:
            member.id,
          reviewNotes,
        },
      },
    });
  });

  refreshApplicationPages(applicationId);
}

export async function rejectApplication(
  formData: FormData,
) {
  const reviewer = await requireReviewer();

  const applicationId =
    getRequiredFormValue(
      formData,
      "applicationId",
    );

  const rejectionReason =
    getRequiredFormValue(
      formData,
      "rejectionReason",
    );

  const reviewNotes =
    getOptionalFormValue(
      formData,
      "reviewNotes",
    );

  if (rejectionReason.length < 5) {
    throw new Error(
      "Please provide a meaningful rejection reason.",
    );
  }

  const application =
    await prisma.membershipApplication.findUnique(
      {
        where: {
          id: applicationId,
        },
        select: {
          id: true,
          fullName: true,
          status: true,
          member: {
            select: {
              id: true,
            },
          },
        },
      },
    );

  if (!application) {
    throw new Error(
      "Membership application not found.",
    );
  }

  if (
    application.status ===
    MembershipApplicationStatus.APPROVED ||
    application.member
  ) {
    throw new Error(
      "An approved membership application cannot be rejected.",
    );
  }

  const rejectedAt = new Date();

  await prisma.$transaction(async (tx) => {
    await tx.membershipApplication.update({
      where: {
        id: applicationId,
      },
      data: {
        status:
          MembershipApplicationStatus.REJECTED,

        reviewedById:
          reviewer.id,

        reviewedAt:
          rejectedAt,

        rejectedAt,

        approvedAt: null,

        rejectionReason,
        reviewNotes,
      },
    });

    await tx.auditLog.create({
      data: {
        action:
          "MEMBERSHIP_APPLICATION_REJECTED",
        entityType:
          "MembershipApplication",
        entityId:
          applicationId,
        performedByMemberId:
          reviewer.id,

        description:
          `${reviewer.fullName} rejected ${application.fullName}'s membership application.`,

        metadata: {
          previousStatus:
            application.status,
          newStatus:
            MembershipApplicationStatus.REJECTED,
          rejectionReason,
          reviewNotes,
        },
      },
    });
  });

  refreshApplicationPages(applicationId);
}