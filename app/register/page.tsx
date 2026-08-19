"use client";

import {
  ChangeEvent,
  FormEvent,
  useEffect,
  useState,
} from "react";
import Image from "next/image";
import Link from "next/link";

import SiteHeader from "@/components/site-header";
import SiteFooter from "@/components/site-footer";

type FormState = {
  fullName: string;
  schoolName: string;
  gender: string;
  phone: string;
  email: string;
  dateOfBirth: string;
  city: string;
  state: string;
  country: string;
  profession: string;
  organisation: string;
  schoolMemory: string;
  classmates: string;
  shortBio: string;
  publicProfile: boolean;
  publicPhoto: boolean;
  consent: boolean;
};

type SubmissionResult = {
  ok: boolean;
  message: string;
  application?: {
    id: string;
    fullName: string;
    status: string;
    submittedAt: string;
  };
};

const initialState: FormState = {
  fullName: "",
  schoolName: "",
  gender: "",
  phone: "",
  email: "",
  dateOfBirth: "",
  city: "",
  state: "",
  country: "Nigeria",
  profession: "",
  organisation: "",
  schoolMemory: "",
  classmates: "",
  shortBio: "",
  publicProfile: false,
  publicPhoto: false,
  consent: false,
};

export default function RegisterPage() {
  const [form, setForm] =
    useState<FormState>(initialState);

  const [profilePhoto, setProfilePhoto] =
    useState<File | null>(null);

  const [photoPreview, setPhotoPreview] =
    useState<string | null>(null);

  const [photoError, setPhotoError] =
    useState("");

  const [
    submissionError,
    setSubmissionError,
  ] = useState("");

  const [
    submittedApplication,
    setSubmittedApplication,
  ] = useState<
    SubmissionResult["application"] | null
  >(null);

  const [
    isSubmitting,
    setIsSubmitting,
  ] = useState(false);

  const updateField = <
    K extends keyof FormState,
  >(
    field: K,
    value: FormState[K],
  ) => {
    setForm((current) => ({
      ...current,
      [field]: value,
    }));
  };

  useEffect(() => {
    return () => {
      if (photoPreview) {
        URL.revokeObjectURL(
          photoPreview,
        );
      }
    };
  }, [photoPreview]);

  const handlePhotoChange = (
    event: ChangeEvent<HTMLInputElement>,
  ) => {
    const file =
      event.target.files?.[0];

    setPhotoError("");

    if (!file) {
      setProfilePhoto(null);
      setPhotoPreview(null);
      return;
    }

    const allowedTypes = [
      "image/jpeg",
      "image/png",
      "image/webp",
    ];

    if (
      !allowedTypes.includes(
        file.type,
      )
    ) {
      setPhotoError(
        "Please upload a JPG, JPEG, PNG or WEBP image.",
      );

      event.target.value = "";
      return;
    }

    const maxSize =
      5 * 1024 * 1024;

    if (file.size > maxSize) {
      setPhotoError(
        "The image must not be larger than 5 MB.",
      );

      event.target.value = "";
      return;
    }

    if (photoPreview) {
      URL.revokeObjectURL(
        photoPreview,
      );
    }

    setProfilePhoto(file);

    setPhotoPreview(
      URL.createObjectURL(file),
    );
  };

  const removePhoto = () => {
    if (photoPreview) {
      URL.revokeObjectURL(
        photoPreview,
      );
    }

    setProfilePhoto(null);
    setPhotoPreview(null);
    setPhotoError("");
  };

  const handleSubmit = async (
    event: FormEvent<HTMLFormElement>,
  ) => {
    event.preventDefault();

    setSubmissionError("");
    setPhotoError("");

    if (!profilePhoto) {
      setPhotoError(
        "Please upload a clear photograph of yourself.",
      );

      document
        .getElementById(
          "profile-photo-section",
        )
        ?.scrollIntoView({
          behavior: "smooth",
          block: "center",
        });

      return;
    }

    if (!form.consent) {
      setSubmissionError(
        "Please confirm that the information provided is accurate.",
      );

      return;
    }

    setIsSubmitting(true);

    try {
      const payload =
        new FormData();

      payload.append(
        "fullName",
        form.fullName,
      );

      payload.append(
        "schoolName",
        form.schoolName,
      );

      payload.append(
        "gender",
        form.gender,
      );

      payload.append(
        "phone",
        form.phone,
      );

      payload.append(
        "email",
        form.email,
      );

      payload.append(
        "dateOfBirth",
        form.dateOfBirth,
      );

      payload.append(
        "city",
        form.city,
      );

      payload.append(
        "state",
        form.state,
      );

      payload.append(
        "country",
        form.country,
      );

      payload.append(
        "profession",
        form.profession,
      );

      payload.append(
        "organisation",
        form.organisation,
      );

      payload.append(
        "schoolMemory",
        form.schoolMemory,
      );

      payload.append(
        "classmates",
        form.classmates,
      );

      payload.append(
        "shortBio",
        form.shortBio,
      );

      payload.append(
        "publicProfile",
        String(
          form.publicProfile,
        ),
      );

      payload.append(
        "publicPhoto",
        String(form.publicPhoto),
      );

      payload.append(
        "consent",
        String(form.consent),
      );

      payload.append(
        "photo",
        profilePhoto,
      );

      const response = await fetch(
        "/api/membership-applications",
        {
          method: "POST",
          body: payload,
        },
      );

      const result =
        (await response.json()) as SubmissionResult;

      if (
        !response.ok ||
        !result.ok
      ) {
        setSubmissionError(
          result.message ||
            "We could not submit your application.",
        );

        return;
      }

      if (!result.application) {
        setSubmissionError(
          "The application was submitted, but confirmation details could not be loaded.",
        );

        return;
      }

      setSubmittedApplication(
        result.application,
      );

      window.scrollTo({
        top: 0,
        behavior: "smooth",
      });
    } catch (error) {
      console.error(
        "Registration request failed:",
        error,
      );

      setSubmissionError(
        "We could not connect to the registration service. Please try again.",
      );
    } finally {
      setIsSubmitting(false);
    }
  };

  if (submittedApplication) {
    return (
      <main className="min-h-screen bg-[#f8f6f1]">
        <SiteHeader />

        <section className="relative overflow-hidden bg-[#071a3d] text-white">
          <div className="absolute inset-0">
            <div className="absolute -left-24 top-10 h-72 w-72 rounded-full bg-[#6f42c1]/20 blur-3xl" />
            <div className="absolute right-0 top-0 h-80 w-80 rounded-full bg-[#16a6a1]/15 blur-3xl" />
            <div className="absolute bottom-0 left-1/2 h-64 w-64 rounded-full bg-[#d9a441]/10 blur-3xl" />
          </div>

          <div className="relative mx-auto max-w-5xl px-6 py-24 text-center">
            <div className="mx-auto flex h-20 w-20 items-center justify-center rounded-full bg-[#d9a441] text-4xl font-black text-[#071a3d]">
              ✓
            </div>

            <p className="mt-8 text-sm font-bold uppercase tracking-[0.3em] text-[#f4d27a]">
              Application Received
            </p>

            <h1 className="mt-5 text-4xl font-black sm:text-5xl lg:text-6xl">
              Thank You,
              <span className="block text-[#f4d27a]">
                {
                  submittedApplication.fullName
                }
              </span>
            </h1>

            <p className="mx-auto mt-6 max-w-3xl text-lg leading-8 text-white/70">
              Your application to join the
              AMUSCO Set of 2004 Alumni
              Association has been received
              successfully.
            </p>
          </div>
        </section>

        <section className="bg-[#f8f6f1]">
          <div className="mx-auto max-w-3xl px-6 py-16">
            <div className="rounded-[2rem] border border-[#071a3d]/10 bg-white p-8 shadow-sm sm:p-10">
              <p className="text-sm font-bold uppercase tracking-[0.2em] text-[#d9a441]">
                Application Status
              </p>

              <div className="mt-5 flex flex-col gap-4 rounded-[1.5rem] bg-[#f8f6f1] p-6 sm:flex-row sm:items-center sm:justify-between">
                <div>
                  <p className="text-sm text-slate-500">
                    Current status
                  </p>

                  <p className="mt-1 text-2xl font-black text-[#071a3d]">
                    Pending Verification
                  </p>
                </div>

                <span className="w-fit rounded-full bg-[#d9a441]/20 px-4 py-2 text-sm font-black text-[#8a6216]">
                  PENDING
                </span>
              </div>

              <div className="mt-8">
                <h2 className="text-2xl font-black text-[#071a3d]">
                  What happens next?
                </h2>

                <p className="mt-4 leading-8 text-slate-600">
                  An authorised association
                  officer will review the
                  information you provided and
                  confirm your membership of
                  the AMUSCO Set of 2004.
                </p>

                <p className="mt-4 leading-8 text-slate-600">
                  Submission of an application
                  does not automatically
                  activate membership. Member
                  access will only become
                  available after the
                  application has been verified
                  and approved.
                </p>
              </div>

              <div className="mt-8 rounded-[1.5rem] bg-[#071a3d] p-6 text-white">
                <p className="font-black text-[#f4d27a]">
                  Application Reference
                </p>

                <p className="mt-2 break-all font-mono text-sm text-white/70">
                  {
                    submittedApplication.id
                  }
                </p>

                <p className="mt-4 text-sm leading-6 text-white/55">
                  Keep this reference for
                  future enquiries about your
                  application.
                </p>
              </div>

              <div className="mt-8 flex flex-wrap gap-4">
                <Link
                  href="/"
                  className="rounded-full bg-[#071a3d] px-7 py-3.5 font-bold text-white hover:bg-[#0f2b5b]"
                >
                  Return Home
                </Link>

                <Link
                  href="/contact"
                  className="rounded-full border border-[#071a3d]/20 px-7 py-3.5 font-bold text-[#071a3d] hover:border-[#071a3d]"
                >
                  Contact Association
                </Link>
              </div>
            </div>
          </div>
        </section>

        <SiteFooter />
      </main>
    );
  }

  return (
    <main className="min-h-screen bg-[#f8f6f1]">
      <SiteHeader />

      <section className="relative overflow-hidden bg-[#071a3d] text-white">
        <div className="absolute inset-0">
          <div className="absolute -left-24 top-10 h-72 w-72 rounded-full bg-[#6f42c1]/20 blur-3xl" />
          <div className="absolute right-0 top-0 h-80 w-80 rounded-full bg-[#16a6a1]/15 blur-3xl" />
          <div className="absolute bottom-0 left-1/2 h-64 w-64 rounded-full bg-[#d9a441]/10 blur-3xl" />
        </div>

        <div className="relative mx-auto max-w-5xl px-6 py-20 text-center lg:py-24">
          <p className="text-sm font-bold uppercase tracking-[0.3em] text-[#f4d27a]">
            Membership Registration
          </p>

          <h1 className="mt-5 text-5xl font-black leading-tight sm:text-6xl">
            Reconnect With the
            <span className="block text-[#f4d27a]">
              AMUSCO Set of 2004 Family
            </span>
          </h1>

          <p className="mx-auto mt-6 max-w-3xl text-lg leading-8 text-white/70">
            This registration is for genuine
            members of the 2004 Set of Ayedun
            Muslim Community College.
            Submitted applications will be
            reviewed before membership is
            activated.
          </p>
        </div>
      </section>

      <section className="bg-white">
        <div className="mx-auto max-w-6xl px-6 py-10">
          <div className="grid gap-4 md:grid-cols-4">
            {[
              ["01", "Apply"],
              ["02", "Verification"],
              ["03", "Approval"],
              ["04", "Member Access"],
            ].map(
              ([number, title]) => (
                <div
                  key={number}
                  className="rounded-[1.5rem] border border-[#071a3d]/10 bg-[#f8f6f1] p-5"
                >
                  <p className="text-3xl font-black text-[#d9a441]">
                    {number}
                  </p>

                  <p className="mt-2 font-black text-[#071a3d]">
                    {title}
                  </p>
                </div>
              ),
            )}
          </div>
        </div>
      </section>

      <section className="bg-[#f8f6f1]">
        <div className="mx-auto max-w-5xl px-6 py-20">
          <form
            onSubmit={handleSubmit}
            className="space-y-10 rounded-[2rem] border border-[#071a3d]/10 bg-white p-6 shadow-sm sm:p-10"
          >
            {submissionError && (
              <div className="rounded-[1.25rem] border border-red-200 bg-red-50 p-5 text-sm font-semibold leading-6 text-red-700">
                {submissionError}
              </div>
            )}

            <section>
              <p className="text-sm font-bold uppercase tracking-[0.2em] text-[#d9a441]">
                Section 1
              </p>

              <h2 className="mt-2 text-3xl font-black text-[#071a3d]">
                Personal Information
              </h2>

              <div className="mt-8 grid gap-6 md:grid-cols-2">
                <div>
                  <label className="text-sm font-bold text-[#071a3d]">
                    Full Name
                  </label>

                  <input
                    type="text"
                    required
                    value={form.fullName}
                    onChange={(event) =>
                      updateField(
                        "fullName",
                        event.target.value,
                      )
                    }
                    placeholder="Enter your current full name"
                    className="mt-2 w-full rounded-xl border border-[#071a3d]/15 px-4 py-3.5 outline-none focus:border-[#d9a441]"
                  />
                </div>

                <div>
                  <label className="text-sm font-bold text-[#071a3d]">
                    Name While at AMUSCO
                  </label>

                  <input
                    type="text"
                    value={form.schoolName}
                    onChange={(event) =>
                      updateField(
                        "schoolName",
                        event.target.value,
                      )
                    }
                    placeholder="If different from your current name"
                    className="mt-2 w-full rounded-xl border border-[#071a3d]/15 px-4 py-3.5 outline-none focus:border-[#d9a441]"
                  />
                </div>

                <div>
                  <label className="text-sm font-bold text-[#071a3d]">
                    Gender
                  </label>

                  <select
                    value={form.gender}
                    onChange={(event) =>
                      updateField(
                        "gender",
                        event.target.value,
                      )
                    }
                    className="mt-2 w-full rounded-xl border border-[#071a3d]/15 bg-white px-4 py-3.5 outline-none focus:border-[#d9a441]"
                  >
                    <option value="">
                      Select gender
                    </option>

                    <option value="Male">
                      Male
                    </option>

                    <option value="Female">
                      Female
                    </option>

                    <option value="Prefer not to say">
                      Prefer not to say
                    </option>
                  </select>
                </div>

                <div>
                  <label className="text-sm font-bold text-[#071a3d]">
                    Date of Birth
                  </label>

                  <input
                    type="date"
                    value={form.dateOfBirth}
                    onChange={(event) =>
                      updateField(
                        "dateOfBirth",
                        event.target.value,
                      )
                    }
                    className="mt-2 w-full rounded-xl border border-[#071a3d]/15 px-4 py-3.5 outline-none focus:border-[#d9a441]"
                  />
                </div>
              </div>
            </section>

            <section
              id="profile-photo-section"
              className="border-t border-[#071a3d]/10 pt-10"
            >
              <p className="text-sm font-bold uppercase tracking-[0.2em] text-[#d9a441]">
                Section 2
              </p>

              <h2 className="mt-2 text-3xl font-black text-[#071a3d]">
                Profile Photograph
              </h2>

              <p className="mt-3 max-w-3xl text-sm leading-7 text-slate-500">
                Upload a clear photograph of
                yourself. Passport-style is
                preferred, but another clear
                personal photograph is also
                acceptable.
              </p>

              <div className="mt-8 grid items-center gap-8 lg:grid-cols-[0.7fr_1.3fr]">
                <div className="flex justify-center lg:justify-start">
                  <div className="relative flex h-56 w-56 items-center justify-center overflow-hidden rounded-[2rem] border-4 border-[#d9a441]/30 bg-[#071a3d]">
                    {photoPreview ? (
                      <Image
                        src={photoPreview}
                        alt="Profile photograph preview"
                        fill
                        unoptimized
                        className="object-cover"
                      />
                    ) : (
                      <div className="text-center">
                        <span className="text-5xl font-black text-white/20">
                          +
                        </span>

                        <p className="mt-4 text-sm font-bold text-[#f4d27a]">
                          Photo Preview
                        </p>
                      </div>
                    )}
                  </div>
                </div>

                <div>
                  <label
                    htmlFor="profile-photo"
                    className="inline-flex cursor-pointer rounded-full bg-[#071a3d] px-6 py-3.5 font-bold text-white hover:bg-[#0f2b5b]"
                  >
                    Choose Photograph
                  </label>

                  <input
                    id="profile-photo"
                    type="file"
                    accept=".jpg,.jpeg,.png,.webp,image/jpeg,image/png,image/webp"
                    onChange={
                      handlePhotoChange
                    }
                    className="hidden"
                  />

                  {profilePhoto && (
                    <div className="mt-5 rounded-[1.25rem] bg-[#f8f6f1] p-5">
                      <p className="font-bold text-[#071a3d]">
                        {
                          profilePhoto.name
                        }
                      </p>

                      <p className="mt-1 text-sm text-slate-500">
                        {(
                          profilePhoto.size /
                          (1024 * 1024)
                        ).toFixed(2)}{" "}
                        MB
                      </p>

                      <button
                        type="button"
                        onClick={
                          removePhoto
                        }
                        className="mt-4 text-sm font-bold text-red-700 hover:underline"
                      >
                        Remove photograph
                      </button>
                    </div>
                  )}

                  {photoError && (
                    <p className="mt-4 text-sm font-bold text-red-700">
                      {photoError}
                    </p>
                  )}

                  <p className="mt-5 text-sm leading-7 text-slate-500">
                    JPG, JPEG, PNG or WEBP.
                    Maximum size: 5 MB.
                  </p>

                  <p className="mt-2 text-xs leading-6 text-slate-500">
                    Your photograph will be
                    stored securely and used
                    for membership verification.
                    Public display depends on
                    the permission you select
                    below.
                  </p>
                </div>
              </div>
            </section>

            <section className="border-t border-[#071a3d]/10 pt-10">
              <p className="text-sm font-bold uppercase tracking-[0.2em] text-[#d9a441]">
                Section 3
              </p>

              <h2 className="mt-2 text-3xl font-black text-[#071a3d]">
                Contact Information
              </h2>

              <div className="mt-8 grid gap-6 md:grid-cols-2">
                <div>
                  <label className="text-sm font-bold text-[#071a3d]">
                    Phone Number
                  </label>

                  <input
                    type="tel"
                    required
                    value={form.phone}
                    onChange={(event) =>
                      updateField(
                        "phone",
                        event.target.value,
                      )
                    }
                    placeholder="+234..."
                    className="mt-2 w-full rounded-xl border border-[#071a3d]/15 px-4 py-3.5 outline-none focus:border-[#d9a441]"
                  />
                </div>

                <div>
                  <label className="text-sm font-bold text-[#071a3d]">
                    Email Address
                  </label>

                  <input
                    type="email"
                    required
                    value={form.email}
                    onChange={(event) =>
                      updateField(
                        "email",
                        event.target.value,
                      )
                    }
                    placeholder="you@example.com"
                    className="mt-2 w-full rounded-xl border border-[#071a3d]/15 px-4 py-3.5 outline-none focus:border-[#d9a441]"
                  />
                </div>

                <div>
                  <label className="text-sm font-bold text-[#071a3d]">
                    City
                  </label>

                  <input
                    type="text"
                    value={form.city}
                    onChange={(event) =>
                      updateField(
                        "city",
                        event.target.value,
                      )
                    }
                    placeholder="Current city"
                    className="mt-2 w-full rounded-xl border border-[#071a3d]/15 px-4 py-3.5 outline-none focus:border-[#d9a441]"
                  />
                </div>

                <div>
                  <label className="text-sm font-bold text-[#071a3d]">
                    State
                  </label>

                  <input
                    type="text"
                    value={form.state}
                    onChange={(event) =>
                      updateField(
                        "state",
                        event.target.value,
                      )
                    }
                    placeholder="Current state"
                    className="mt-2 w-full rounded-xl border border-[#071a3d]/15 px-4 py-3.5 outline-none focus:border-[#d9a441]"
                  />
                </div>

                <div className="md:col-span-2">
                  <label className="text-sm font-bold text-[#071a3d]">
                    Country
                  </label>

                  <input
                    type="text"
                    value={form.country}
                    onChange={(event) =>
                      updateField(
                        "country",
                        event.target.value,
                      )
                    }
                    className="mt-2 w-full rounded-xl border border-[#071a3d]/15 px-4 py-3.5 outline-none focus:border-[#d9a441]"
                  />
                </div>
              </div>
            </section>

            <section className="border-t border-[#071a3d]/10 pt-10">
              <p className="text-sm font-bold uppercase tracking-[0.2em] text-[#d9a441]">
                Section 4
              </p>

              <h2 className="mt-2 text-3xl font-black text-[#071a3d]">
                Professional Information
              </h2>

              <div className="mt-8 grid gap-6 md:grid-cols-2">
                <div>
                  <label className="text-sm font-bold text-[#071a3d]">
                    Profession / Occupation
                  </label>

                  <input
                    type="text"
                    value={form.profession}
                    onChange={(event) =>
                      updateField(
                        "profession",
                        event.target.value,
                      )
                    }
                    placeholder="e.g. Teacher, Engineer, Entrepreneur"
                    className="mt-2 w-full rounded-xl border border-[#071a3d]/15 px-4 py-3.5 outline-none focus:border-[#d9a441]"
                  />
                </div>

                <div>
                  <label className="text-sm font-bold text-[#071a3d]">
                    Organisation / Business
                  </label>

                  <input
                    type="text"
                    value={
                      form.organisation
                    }
                    onChange={(event) =>
                      updateField(
                        "organisation",
                        event.target.value,
                      )
                    }
                    placeholder="Optional"
                    className="mt-2 w-full rounded-xl border border-[#071a3d]/15 px-4 py-3.5 outline-none focus:border-[#d9a441]"
                  />
                </div>
              </div>
            </section>

            <section className="border-t border-[#071a3d]/10 pt-10">
              <p className="text-sm font-bold uppercase tracking-[0.2em] text-[#d9a441]">
                Section 5
              </p>

              <h2 className="mt-2 text-3xl font-black text-[#071a3d]">
                Help Us Verify You
              </h2>

              <p className="mt-3 text-sm leading-7 text-slate-500">
                These details can help
                authorised association officers
                recognise genuine members of
                the Set of 2004.
              </p>

              <div className="mt-8 space-y-6">
                <div>
                  <label className="text-sm font-bold text-[#071a3d]">
                    Share a school-era memory
                  </label>

                  <textarea
                    value={
                      form.schoolMemory
                    }
                    onChange={(event) =>
                      updateField(
                        "schoolMemory",
                        event.target.value,
                      )
                    }
                    placeholder="A teacher, event, nickname, house, activity or other detail you remember..."
                    rows={4}
                    className="mt-2 w-full resize-none rounded-xl border border-[#071a3d]/15 px-4 py-3.5 outline-none focus:border-[#d9a441]"
                  />
                </div>

                <div>
                  <label className="text-sm font-bold text-[#071a3d]">
                    Name one or more
                    classmates who may
                    recognise you
                  </label>

                  <textarea
                    value={
                      form.classmates
                    }
                    onChange={(event) =>
                      updateField(
                        "classmates",
                        event.target.value,
                      )
                    }
                    placeholder="Enter names where possible"
                    rows={3}
                    className="mt-2 w-full resize-none rounded-xl border border-[#071a3d]/15 px-4 py-3.5 outline-none focus:border-[#d9a441]"
                  />
                </div>
              </div>
            </section>

            <section className="border-t border-[#071a3d]/10 pt-10">
              <p className="text-sm font-bold uppercase tracking-[0.2em] text-[#d9a441]">
                Section 6
              </p>

              <h2 className="mt-2 text-3xl font-black text-[#071a3d]">
                Tell Us About Yourself
              </h2>

              <div className="mt-8">
                <label className="text-sm font-bold text-[#071a3d]">
                  Short Introduction
                </label>

                <textarea
                  value={form.shortBio}
                  onChange={(event) =>
                    updateField(
                      "shortBio",
                      event.target.value,
                    )
                  }
                  placeholder="A short introduction about your journey since AMUSCO..."
                  rows={5}
                  className="mt-2 w-full resize-none rounded-xl border border-[#071a3d]/15 px-4 py-3.5 outline-none focus:border-[#d9a441]"
                />
              </div>
            </section>

            <section className="border-t border-[#071a3d]/10 pt-10">
              <p className="text-sm font-bold uppercase tracking-[0.2em] text-[#d9a441]">
                Section 7
              </p>

              <h2 className="mt-2 text-3xl font-black text-[#071a3d]">
                Privacy & Public Visibility
              </h2>

              <div className="mt-8 space-y-5">
                <label className="flex cursor-pointer items-start gap-4 rounded-[1.25rem] bg-[#f8f6f1] p-5">
                  <input
                    type="checkbox"
                    checked={
                      form.publicProfile
                    }
                    onChange={(event) =>
                      updateField(
                        "publicProfile",
                        event.target.checked,
                      )
                    }
                    className="mt-1 h-5 w-5 accent-[#d9a441]"
                  />

                  <span>
                    <span className="block font-black text-[#071a3d]">
                      Allow selected profile
                      information to appear
                      publicly
                    </span>

                    <span className="mt-1 block text-sm leading-6 text-slate-500">
                      This may include your
                      name, profession, general
                      location and short
                      introduction.
                    </span>
                  </span>
                </label>

                <label className="flex cursor-pointer items-start gap-4 rounded-[1.25rem] bg-[#f8f6f1] p-5">
                  <input
                    type="checkbox"
                    checked={
                      form.publicPhoto
                    }
                    onChange={(event) =>
                      updateField(
                        "publicPhoto",
                        event.target.checked,
                      )
                    }
                    className="mt-1 h-5 w-5 accent-[#d9a441]"
                  />

                  <span>
                    <span className="block font-black text-[#071a3d]">
                      Allow my photograph to
                      appear publicly
                    </span>

                    <span className="mt-1 block text-sm leading-6 text-slate-500">
                      This permission is
                      separate from the
                      association&apos;s
                      internal use of the photo
                      for membership
                      verification.
                    </span>
                  </span>
                </label>

                <label className="flex cursor-pointer items-start gap-4 rounded-[1.25rem] bg-[#f8f6f1] p-5">
                  <input
                    type="checkbox"
                    required
                    checked={form.consent}
                    onChange={(event) =>
                      updateField(
                        "consent",
                        event.target.checked,
                      )
                    }
                    className="mt-1 h-5 w-5 accent-[#d9a441]"
                  />

                  <span>
                    <span className="block font-black text-[#071a3d]">
                      I confirm that the
                      information provided is
                      accurate
                    </span>

                    <span className="mt-1 block text-sm leading-6 text-slate-500">
                      I understand that the
                      application is subject
                      to verification and
                      approval by the
                      association.
                    </span>
                  </span>
                </label>
              </div>
            </section>

            <section className="border-t border-[#071a3d]/10 pt-10">
              <div className="rounded-[1.5rem] bg-[#071a3d] p-6 text-white sm:p-8">
                <p className="text-sm font-bold uppercase tracking-[0.2em] text-[#f4d27a]">
                  Before You Submit
                </p>

                <h3 className="mt-3 text-2xl font-black">
                  Your account will not
                  become active immediately.
                </h3>

                <p className="mt-3 max-w-3xl leading-7 text-white/65">
                  Your application will enter
                  pending verification. An
                  authorised association
                  officer must review and
                  approve it before member
                  access can be activated.
                </p>
              </div>

              {submissionError && (
                <div className="mt-6 rounded-[1.25rem] border border-red-200 bg-red-50 p-5 text-sm font-semibold leading-6 text-red-700">
                  {submissionError}
                </div>
              )}

              <div className="mt-8 flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
                <Link
                  href="/members"
                  className="font-bold text-[#071a3d] hover:text-[#d9a441]"
                >
                  ← Back to Members
                </Link>

                <button
                  type="submit"
                  disabled={
                    isSubmitting
                  }
                  className="rounded-full bg-[#d9a441] px-8 py-4 font-black text-[#071a3d] transition hover:bg-[#f4d27a] disabled:cursor-not-allowed disabled:opacity-60"
                >
                  {isSubmitting
                    ? "Uploading & Submitting..."
                    : "Submit Membership Application"}
                </button>
              </div>
            </section>
          </form>
        </div>
      </section>

      <SiteFooter />
    </main>
  );
}