-- CreateTable
CREATE TABLE "MemberLoginInvitation" (
    "id" TEXT NOT NULL,
    "memberId" TEXT NOT NULL,
    "tokenHash" TEXT NOT NULL,
    "expiresAt" TIMESTAMP(3) NOT NULL,
    "acceptedAt" TIMESTAMP(3),
    "revokedAt" TIMESTAMP(3),
    "createdByMemberId" TEXT NOT NULL,
    "createdAt" TIMESTAMP(3) NOT NULL DEFAULT CURRENT_TIMESTAMP,
    "updatedAt" TIMESTAMP(3) NOT NULL,

    CONSTRAINT "MemberLoginInvitation_pkey" PRIMARY KEY ("id")
);

-- CreateIndex
CREATE UNIQUE INDEX "MemberLoginInvitation_tokenHash_key" ON "MemberLoginInvitation"("tokenHash");

-- CreateIndex
CREATE INDEX "MemberLoginInvitation_memberId_idx" ON "MemberLoginInvitation"("memberId");

-- CreateIndex
CREATE INDEX "MemberLoginInvitation_createdByMemberId_idx" ON "MemberLoginInvitation"("createdByMemberId");

-- CreateIndex
CREATE INDEX "MemberLoginInvitation_expiresAt_idx" ON "MemberLoginInvitation"("expiresAt");

-- CreateIndex
CREATE INDEX "MemberLoginInvitation_acceptedAt_idx" ON "MemberLoginInvitation"("acceptedAt");

-- CreateIndex
CREATE INDEX "MemberLoginInvitation_revokedAt_idx" ON "MemberLoginInvitation"("revokedAt");

-- AddForeignKey
ALTER TABLE "MemberLoginInvitation" ADD CONSTRAINT "MemberLoginInvitation_memberId_fkey" FOREIGN KEY ("memberId") REFERENCES "Member"("id") ON DELETE CASCADE ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "MemberLoginInvitation" ADD CONSTRAINT "MemberLoginInvitation_createdByMemberId_fkey" FOREIGN KEY ("createdByMemberId") REFERENCES "Member"("id") ON DELETE RESTRICT ON UPDATE CASCADE;
