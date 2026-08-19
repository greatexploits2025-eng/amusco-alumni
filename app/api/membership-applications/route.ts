import {
  DeleteObjectCommand,
  PutObjectCommand,
} from "@aws-sdk/client-s3";
import { NextResponse } from "next/server";

import {
  Gender,
  MembershipApplicationStatus,
} from "@/app/generated/prisma/client";
import { prisma } from "@/lib/prisma";
import {
  r2,
  R2_BUCKET_NAME,
} from "@/lib/r2";

const MAX_PHOTO_SIZE = 5 * 1024 * 1024;

const ALLOWED_PHOTO_TYPES = new Set([
  "image/jpeg",
  "image/png",
  "image/webp",
]);

function cleanOptionalString(value: FormDataEntryValue | null) {
  if (typeof value !== "string") {
    return null;
  }

  const cleaned = value.trim();

  return cleaned || null;
}

function getRequiredString(
  formData: FormData,
  field: string,
) {
  const value = formData.get(field);

  if (typeof value !== "string") {
    return "";
  }

  return value.trim();
}

function getBoolean(
  formData: FormData,
  field: string,
) {
  return formData.get(field) === "true";
}

function normalizeEmail(value: string) {
  return value.trim().toLowerCase();
}

function normalizePhone(value: string) {
  return value.replace(/[\s()-]/g, "").trim();
}

function mapGender(
  value: string | null,
): Gender | null {
  if (value === "Male") {
    return Gender.MALE;
  }

  if (value === "Female") {
    return Gender.FEMALE;
  }

  if (value === "Prefer not to say") {
    return Gender.PREFER_NOT_TO_SAY;
  }

  return null;
}

function getPhotoExtension(
  mimeType: string,
) {
  if (mimeType === "image/jpeg") {
    return "jpg";
  }

  if (mimeType === "image/png") {
    return "png";
  }

  if (mimeType === "image/webp") {
    return "webp";
  }

  return null;
}

export async function POST(request: Request) {
  let uploadedPhotoKey: string | null = null;

  try {
    const formData = await request.formData();

    const fullName = getRequiredString(
      formData,
      "fullName",
    );

    const rawEmail = getRequiredString(
      formData,
      "email",
    );

    const rawPhone = getRequiredString(
      formData,
      "phone",
    );

    const email = normalizeEmail(rawEmail);
    const phone = normalizePhone(rawPhone);

    const consent = getBoolean(
      formData,
      "consent",
    );

    if (!fullName) {
      return NextResponse.json(
        {
          ok: false,
          message:
            "Please enter your full name.",
        },
        {
          status: 400,
        },
      );
    }

    if (!email) {
      return NextResponse.json(
        {
          ok: false,
          message:
            "Please enter your email address.",
        },
        {
          status: 400,
        },
      );
    }

    if (!phone) {
      return NextResponse.json(
        {
          ok: false,
          message:
            "Please enter your phone number.",
        },
        {
          status: 400,
        },
      );
    }

    if (!consent) {
      return NextResponse.json(
        {
          ok: false,
          message:
            "You must confirm that the information provided is accurate.",
        },
        {
          status: 400,
        },
      );
    }

    const photoEntry =
      formData.get("photo");

    if (
      !(photoEntry instanceof File) ||
      photoEntry.size === 0
    ) {
      return NextResponse.json(
        {
          ok: false,
          message:
            "Please upload a clear photograph of yourself.",
        },
        {
          status: 400,
        },
      );
    }

    if (
      !ALLOWED_PHOTO_TYPES.has(
        photoEntry.type,
      )
    ) {
      return NextResponse.json(
        {
          ok: false,
          message:
            "Please upload a JPG, JPEG, PNG or WEBP image.",
        },
        {
          status: 400,
        },
      );
    }

    if (photoEntry.size > MAX_PHOTO_SIZE) {
      return NextResponse.json(
        {
          ok: false,
          message:
            "The photograph must not be larger than 5 MB.",
        },
        {
          status: 400,
        },
      );
    }

    const extension = getPhotoExtension(
      photoEntry.type,
    );

    if (!extension) {
      return NextResponse.json(
        {
          ok: false,
          message:
            "The photograph format is not supported.",
        },
        {
          status: 400,
        },
      );
    }

    let dateOfBirth: Date | null = null;

    const dateOfBirthValue =
      getRequiredString(
        formData,
        "dateOfBirth",
      );

    if (dateOfBirthValue) {
      const parsedDate = new Date(
        `${dateOfBirthValue}T00:00:00.000Z`,
      );

      if (
        Number.isNaN(
          parsedDate.getTime(),
        )
      ) {
        return NextResponse.json(
          {
            ok: false,
            message:
              "Please enter a valid date of birth.",
          },
          {
            status: 400,
          },
        );
      }

      dateOfBirth = parsedDate;
    }

    /*
     * Prevent another active application
     * from using the same email or phone.
     */
    const existingApplication =
      await prisma.membershipApplication.findFirst(
        {
          where: {
            AND: [
              {
                OR: [
                  {
                    email: {
                      equals: email,
                      mode: "insensitive",
                    },
                  },
                  {
                    phone,
                  },
                ],
              },
              {
                status: {
                  in: [
                    MembershipApplicationStatus.PENDING,
                    MembershipApplicationStatus.UNDER_REVIEW,
                    MembershipApplicationStatus.APPROVED,
                  ],
                },
              },
            ],
          },
          select: {
            id: true,
            status: true,
          },
        },
      );

    if (existingApplication) {
      let message =
        "An application using this email address or phone number already exists.";

      if (
        existingApplication.status ===
        MembershipApplicationStatus.PENDING
      ) {
        message =
          "An application using this email address or phone number is already awaiting verification.";
      }

      if (
        existingApplication.status ===
        MembershipApplicationStatus.UNDER_REVIEW
      ) {
        message =
          "An application using this email address or phone number is already under review.";
      }

      if (
        existingApplication.status ===
        MembershipApplicationStatus.APPROVED
      ) {
        message =
          "A membership application using this email address or phone number has already been approved.";
      }

      return NextResponse.json(
        {
          ok: false,
          code:
            "APPLICATION_ALREADY_EXISTS",
          status:
            existingApplication.status,
          message,
        },
        {
          status: 409,
        },
      );
    }

    const existingMember =
      await prisma.member.findFirst({
        where: {
          OR: [
            {
              email: {
                equals: email,
                mode: "insensitive",
              },
            },
            {
              phone,
            },
          ],
        },
        select: {
          id: true,
        },
      });

    if (existingMember) {
      return NextResponse.json(
        {
          ok: false,
          code: "MEMBER_ALREADY_EXISTS",
          message:
            "A member account already exists using this email address or phone number.",
        },
        {
          status: 409,
        },
      );
    }

    /*
     * Generate the application ID before
     * uploading the photograph.
     *
     * This allows the R2 object to live
     * inside an application-specific folder.
     */
    const applicationId =
      crypto.randomUUID();

    const photoKey =
      `member-photos/applications/` +
      `${applicationId}/profile.${extension}`;

    const photoBuffer = Buffer.from(
      await photoEntry.arrayBuffer(),
    );

    /*
     * Upload to the PRIVATE R2 bucket.
     *
     * photoKey is an object key, not a
     * publicly accessible URL.
     */
    await r2.send(
      new PutObjectCommand({
        Bucket: R2_BUCKET_NAME,
        Key: photoKey,
        Body: photoBuffer,
        ContentType: photoEntry.type,

        Metadata: {
          applicationid: applicationId,
          purpose:
            "membership-verification",
        },
      }),
    );

    uploadedPhotoKey = photoKey;

    try {
      const application =
        await prisma.membershipApplication.create(
          {
            data: {
              id: applicationId,

              fullName,

              schoolName:
                cleanOptionalString(
                  formData.get(
                    "schoolName",
                  ),
                ),

              gender: mapGender(
                cleanOptionalString(
                  formData.get("gender"),
                ),
              ),

              dateOfBirth,

              phone,
              email,

              city: cleanOptionalString(
                formData.get("city"),
              ),

              state: cleanOptionalString(
                formData.get("state"),
              ),

              country:
                cleanOptionalString(
                  formData.get(
                    "country",
                  ),
                ) ?? "Nigeria",

              profession:
                cleanOptionalString(
                  formData.get(
                    "profession",
                  ),
                ),

              organisation:
                cleanOptionalString(
                  formData.get(
                    "organisation",
                  ),
                ),

              schoolMemory:
                cleanOptionalString(
                  formData.get(
                    "schoolMemory",
                  ),
                ),

              classmates:
                cleanOptionalString(
                  formData.get(
                    "classmates",
                  ),
                ),

              shortBio:
                cleanOptionalString(
                  formData.get(
                    "shortBio",
                  ),
                ),

              publicProfile:
                getBoolean(
                  formData,
                  "publicProfile",
                ),

              publicPhoto:
                getBoolean(
                  formData,
                  "publicPhoto",
                ),

              consentConfirmed: true,
              consentConfirmedAt:
                new Date(),

              status:
                MembershipApplicationStatus.PENDING,

              /*
               * The bucket is private.
               * This field currently stores
               * the R2 object key.
               */
              photoUrl: photoKey,

              photoFileName:
                photoEntry.name,

              photoMimeType:
                photoEntry.type,

              photoFileSize:
                photoEntry.size,
            },

            select: {
              id: true,
              fullName: true,
              status: true,
              submittedAt: true,
            },
          },
        );

      return NextResponse.json(
        {
          ok: true,
          message:
            "Your membership application has been submitted successfully.",

          application: {
            id: application.id,
            fullName:
              application.fullName,
            status:
              application.status,
            submittedAt:
              application.submittedAt,
          },
        },
        {
          status: 201,
        },
      );
    } catch (databaseError) {
      /*
       * R2 upload succeeded but database
       * creation failed.
       *
       * Remove the uploaded object so we
       * don't leave an orphan photograph.
       */
      if (uploadedPhotoKey) {
        try {
          await r2.send(
            new DeleteObjectCommand({
              Bucket:
                R2_BUCKET_NAME,
              Key: uploadedPhotoKey,
            }),
          );

          uploadedPhotoKey = null;
        } catch (
          cleanupError
        ) {
          console.error(
            "Failed to remove orphaned R2 photograph:",
            cleanupError,
          );
        }
      }

      throw databaseError;
    }
  } catch (error) {
    console.error(
      "Membership application submission failed:",
      error,
    );

    return NextResponse.json(
      {
        ok: false,
        message:
          "We could not submit your application. Please try again.",
      },
      {
        status: 500,
      },
    );
  }
}