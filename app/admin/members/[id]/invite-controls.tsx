"use client";

import { useState } from "react";

import {
  createLoginInvitation,
  revokeLoginInvitation,
} from "./invite-actions";

type InvitationSummary = {
  id: string;
  expiresAt: string;
  acceptedAt: string | null;
  revokedAt: string | null;
  createdAt: string;
};

type InviteControlsProps = {
  memberId: string;
  memberName: string;
  memberEmail: string;
  hasLoginAccount: boolean;
  invitations: InvitationSummary[];
};

function formatDate(value: string) {
  return new Intl.DateTimeFormat("en-GB", {
    day: "2-digit",
    month: "short",
    year: "numeric",
    hour: "2-digit",
    minute: "2-digit",
  }).format(new Date(value));
}

function getInvitationStatus(invitation: InvitationSummary) {
  if (invitation.acceptedAt) {
    return {
      label: "Accepted",
      classes: "bg-emerald-100 text-emerald-800",
    };
  }

  if (invitation.revokedAt) {
    return {
      label: "Revoked",
      classes: "bg-red-100 text-red-800",
    };
  }

  if (new Date(invitation.expiresAt).getTime() < Date.now()) {
    return {
      label: "Expired",
      classes: "bg-slate-100 text-slate-700",
    };
  }

  return {
    label: "Active",
    classes: "bg-blue-100 text-blue-800",
  };
}

export default function InviteControls({
  memberId,
  memberName,
  memberEmail,
  hasLoginAccount,
  invitations,
}: InviteControlsProps) {
  const [invitationUrl, setInvitationUrl] =
    useState<string | null>(null);

  const [invitationExpiry, setInvitationExpiry] =
    useState<string | null>(null);

  const [message, setMessage] = useState("");
  const [error, setError] = useState("");

  const [isCreating, setIsCreating] =
    useState(false);

  const [revokingId, setRevokingId] =
    useState<string | null>(null);

  const handleCreateInvitation = async () => {
    setError("");
    setMessage("");
    setInvitationUrl(null);
    setInvitationExpiry(null);
    setIsCreating(true);

    try {
      const formData = new FormData();
      formData.append("memberId", memberId);

      const result =
        await createLoginInvitation(formData);

      if (!result?.ok) {
        setError(
          "The invitation could not be created.",
        );
        return;
      }

      setInvitationUrl(result.invitationUrl);
      setInvitationExpiry(result.expiresAt);

      setMessage(
        `A login invitation has been created for ${memberName}.`,
      );
    } catch (createError) {
      console.error(
        "Invitation creation failed:",
        createError,
      );

      setError(
        createError instanceof Error
          ? createError.message
          : "The invitation could not be created.",
      );
    } finally {
      setIsCreating(false);
    }
  };

  const handleCopy = async () => {
    if (!invitationUrl) {
      return;
    }

    try {
      await navigator.clipboard.writeText(
        invitationUrl,
      );

      setMessage(
        "Invitation link copied to clipboard.",
      );
    } catch (copyError) {
      console.error(
        "Could not copy invitation link:",
        copyError,
      );

      setError(
        "The invitation link could not be copied automatically.",
      );
    }
  };

  const handleRevoke = async (
    invitationId: string,
  ) => {
    const confirmed = window.confirm(
      "Are you sure you want to revoke this login invitation?",
    );

    if (!confirmed) {
      return;
    }

    setError("");
    setMessage("");
    setRevokingId(invitationId);

    try {
      const formData = new FormData();

      formData.append(
        "invitationId",
        invitationId,
      );

      const result =
        await revokeLoginInvitation(
          formData,
        );

      if (!result?.ok) {
        setError(
          "The invitation could not be revoked.",
        );
        return;
      }

      setMessage(
        "The invitation has been revoked.",
      );

      window.location.reload();
    } catch (revokeError) {
      console.error(
        "Invitation revocation failed:",
        revokeError,
      );

      setError(
        revokeError instanceof Error
          ? revokeError.message
          : "The invitation could not be revoked.",
      );
    } finally {
      setRevokingId(null);
    }
  };

  return (
    <section className="rounded-[2rem] border border-[#071a3d]/10 bg-white p-7 shadow-sm">
      <p className="text-sm font-bold uppercase tracking-[0.2em] text-[#d9a441]">
        Login Access
      </p>

      <h2 className="mt-3 text-3xl font-black text-[#071a3d]">
        Member Login Invitation
      </h2>

      <p className="mt-4 max-w-3xl leading-7 text-slate-600">
        Approved members can receive a secure
        one-time setup link so they can choose
        their own password and activate their
        login account.
      </p>

      <div className="mt-6 rounded-[1.5rem] bg-[#f8f6f1] p-5">
        <div className="grid gap-4 sm:grid-cols-2">
          <div>
            <p className="text-sm font-bold text-[#071a3d]">
              Member
            </p>

            <p className="mt-1 text-slate-600">
              {memberName}
            </p>
          </div>

          <div>
            <p className="text-sm font-bold text-[#071a3d]">
              Email
            </p>

            <p className="mt-1 break-all text-slate-600">
              {memberEmail}
            </p>
          </div>
        </div>
      </div>

      {message && (
        <div className="mt-6 rounded-[1.25rem] border border-emerald-200 bg-emerald-50 p-4 text-sm font-semibold text-emerald-800">
          {message}
        </div>
      )}

      {error && (
        <div className="mt-6 rounded-[1.25rem] border border-red-200 bg-red-50 p-4 text-sm font-semibold text-red-700">
          {error}
        </div>
      )}

      {hasLoginAccount ? (
        <div className="mt-6 rounded-[1.5rem] border border-blue-200 bg-blue-50 p-5">
          <p className="font-black text-blue-900">
            Login account already linked
          </p>

          <p className="mt-2 text-sm leading-6 text-blue-700">
            This member already has an
            authentication account, so a new
            invitation is not required.
          </p>
        </div>
      ) : (
        <div className="mt-6">
          <button
            type="button"
            onClick={handleCreateInvitation}
            disabled={isCreating}
            className="rounded-full bg-[#071a3d] px-6 py-3.5 font-black text-white transition hover:bg-[#0f2b5b] disabled:cursor-not-allowed disabled:opacity-60"
          >
            {isCreating
              ? "Creating Invitation..."
              : "Create Login Invitation"}
          </button>
        </div>
      )}

      {invitationUrl && (
        <div className="mt-7 rounded-[1.5rem] border border-[#d9a441]/30 bg-[#d9a441]/10 p-6">
          <p className="font-black text-[#071a3d]">
            Invitation Created
          </p>

          <p className="mt-2 text-sm leading-6 text-slate-600">
            This link is shown only after
            generation. Copy it and send it to
            the member through a trusted
            channel.
          </p>

          <div className="mt-5 rounded-xl border border-[#071a3d]/10 bg-white p-4">
            <p className="break-all font-mono text-sm text-slate-600">
              {invitationUrl}
            </p>
          </div>

          {invitationExpiry && (
            <p className="mt-4 text-sm text-slate-500">
              Expires:{" "}
              <span className="font-bold text-[#071a3d]">
                {formatDate(
                  invitationExpiry,
                )}
              </span>
            </p>
          )}

          <button
            type="button"
            onClick={handleCopy}
            className="mt-5 rounded-full bg-[#d9a441] px-5 py-3 font-black text-[#071a3d] hover:bg-[#f4d27a]"
          >
            Copy Invitation Link
          </button>
        </div>
      )}

      <div className="mt-8 border-t border-[#071a3d]/10 pt-7">
        <h3 className="text-xl font-black text-[#071a3d]">
          Invitation History
        </h3>

        {invitations.length === 0 ? (
          <p className="mt-4 text-sm text-slate-500">
            No login invitations have been
            created for this member yet.
          </p>
        ) : (
          <div className="mt-5 space-y-4">
            {invitations.map((invitation) => {
              const status =
                getInvitationStatus(invitation);

              const canRevoke =
                !invitation.acceptedAt &&
                !invitation.revokedAt &&
                new Date(
                  invitation.expiresAt,
                ).getTime() >= Date.now();

              return (
                <div
                  key={invitation.id}
                  className="rounded-[1.25rem] border border-[#071a3d]/10 bg-[#f8f6f1] p-5"
                >
                  <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-center">
                    <div>
                      <div className="flex flex-wrap items-center gap-3">
                        <span
                          className={`rounded-full px-3 py-1 text-xs font-black ${status.classes}`}
                        >
                          {status.label}
                        </span>

                        <span className="text-xs text-slate-400">
                          Created{" "}
                          {formatDate(
                            invitation.createdAt,
                          )}
                        </span>
                      </div>

                      <p className="mt-3 text-sm text-slate-600">
                        Expires:{" "}
                        {formatDate(
                          invitation.expiresAt,
                        )}
                      </p>

                      {invitation.acceptedAt && (
                        <p className="mt-1 text-sm text-slate-600">
                          Accepted:{" "}
                          {formatDate(
                            invitation.acceptedAt,
                          )}
                        </p>
                      )}

                      {invitation.revokedAt && (
                        <p className="mt-1 text-sm text-slate-600">
                          Revoked:{" "}
                          {formatDate(
                            invitation.revokedAt,
                          )}
                        </p>
                      )}
                    </div>

                    {canRevoke && (
                      <button
                        type="button"
                        onClick={() =>
                          handleRevoke(
                            invitation.id,
                          )
                        }
                        disabled={
                          revokingId ===
                          invitation.id
                        }
                        className="w-fit rounded-full border border-red-200 bg-white px-4 py-2 text-sm font-black text-red-700 hover:bg-red-50 disabled:opacity-50"
                      >
                        {revokingId ===
                        invitation.id
                          ? "Revoking..."
                          : "Revoke"}
                      </button>
                    )}
                  </div>
                </div>
              );
            })}
          </div>
        )}
      </div>
    </section>
  );
}