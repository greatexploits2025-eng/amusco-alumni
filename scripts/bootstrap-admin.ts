import "dotenv/config";

import { auth } from "../lib/auth";
import { prisma } from "../lib/prisma";
import { MemberRole } from "../app/generated/prisma/client";

function requireEnv(name: string): string {
  const value = process.env[name]?.trim();

  if (!value) {
    throw new Error(
      `${name} is not defined.`,
    );
  }

  return value;
}

const name = requireEnv(
  "BOOTSTRAP_ADMIN_NAME",
);

const email = requireEnv(
  "BOOTSTRAP_ADMIN_EMAIL",
).toLowerCase();

const password = requireEnv(
  "BOOTSTRAP_ADMIN_PASSWORD",
);

const phone = requireEnv(
  "BOOTSTRAP_ADMIN_PHONE",
);

if (password.length < 8) {
  throw new Error(
    "BOOTSTRAP_ADMIN_PASSWORD must contain at least 8 characters.",
  );
}

async function main() {
  console.log(
    "Starting AMUSCO General Secretary bootstrap...",
  );

  let user =
    await prisma.user.findUnique({
      where: {
        email,
      },
    });

  if (!user) {
    console.log(
      "No Better Auth user found. Creating authentication account...",
    );

    const result =
      await auth.api.signUpEmail({
        body: {
          name,
          email,
          password,
        },
      });

    if (!result?.user) {
      throw new Error(
        "Better Auth did not return a user after sign-up.",
      );
    }

    user =
      await prisma.user.findUnique({
        where: {
          email,
        },
      });

    if (!user) {
      throw new Error(
        "Authentication account was created but could not be found in the database.",
      );
    }

    console.log(
      "Authentication account created successfully.",
    );
  } else {
    console.log(
      "Authentication account already exists. Reusing it.",
    );
  }

  const existingMemberByUser =
    await prisma.member.findUnique({
      where: {
        userId: user.id,
      },
    });

  if (existingMemberByUser) {
    await prisma.member.update({
      where: {
        id: existingMemberByUser.id,
      },

      data: {
        fullName: name,
        email,
        phone,
        role:
          MemberRole.GENERAL_SECRETARY,
        isActive: true,
      },
    });

    console.log(
      "Existing member record updated.",
    );
  } else {
    const existingMemberByEmail =
      await prisma.member.findUnique({
        where: {
          email,
        },
      });

    if (existingMemberByEmail) {
      await prisma.member.update({
        where: {
          id:
            existingMemberByEmail.id,
        },

        data: {
          userId: user.id,
          fullName: name,
          phone,
          role:
            MemberRole.GENERAL_SECRETARY,
          isActive: true,
        },
      });

      console.log(
        "Existing AMUSCO member linked to authentication account.",
      );
    } else {
      const existingMemberByPhone =
        await prisma.member.findUnique({
          where: {
            phone,
          },
        });

      if (existingMemberByPhone) {
        await prisma.member.update({
          where: {
            id:
              existingMemberByPhone.id,
          },

          data: {
            userId: user.id,
            fullName: name,
            email,
            role:
              MemberRole.GENERAL_SECRETARY,
            isActive: true,
          },
        });

        console.log(
          "Existing AMUSCO member linked using phone number.",
        );
      } else {
        await prisma.member.create({
          data: {
            fullName: name,
            phone,
            email,

            role:
              MemberRole.GENERAL_SECRETARY,

            isActive: true,
            approvedAt: new Date(),

            userId: user.id,
          },
        });

        console.log(
          "AMUSCO General Secretary member record created.",
        );
      }
    }
  }

  const verifiedMember =
    await prisma.member.findUnique({
      where: {
        userId: user.id,
      },

      select: {
        id: true,
        fullName: true,
        email: true,
        phone: true,
        role: true,
        isActive: true,
        userId: true,
      },
    });

  if (!verifiedMember) {
    throw new Error(
      "Bootstrap completed incompletely: member record could not be verified.",
    );
  }

  console.log("");
  console.log(
    "AMUSCO bootstrap completed successfully.",
  );

  console.log(
    `Name: ${verifiedMember.fullName}`,
  );

  console.log(
    `Email: ${verifiedMember.email}`,
  );

  console.log(
    `Role: ${verifiedMember.role}`,
  );

  console.log(
    `Active: ${verifiedMember.isActive}`,
  );
}

main()
  .catch((error) => {
    console.error("");
    console.error(
      "Bootstrap failed:",
      error,
    );

    process.exit(1);
  })
  .finally(async () => {
    await prisma.$disconnect();
  });