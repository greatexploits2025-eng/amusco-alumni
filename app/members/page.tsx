import Link from "next/link";
import SiteHeader from "@/components/site-header";
import SiteFooter from "@/components/site-footer";

const benefits = [
  {
    number: "01",
    title: "Reconnect",
    description:
      "Find old classmates, rebuild friendships and remain connected to the people who shared an important part of your journey.",
  },
  {
    number: "02",
    title: "Stay Informed",
    description:
      "Receive verified association updates, meeting notices, event information and official announcements.",
  },
  {
    number: "03",
    title: "Access Support",
    description:
      "Participate in approved welfare programmes and remain connected to support structures created for members.",
  },
  {
    number: "04",
    title: "Grow Together",
    description:
      "Discover opportunities for networking, collaboration, mentorship, business visibility and professional connection.",
  },
];

const membershipSteps = [
  {
    step: "01",
    title: "Create Your Profile",
    description:
      "Provide your basic membership information and enough details to help the association identify you as a genuine member of the Set of 2004.",
  },
  {
    step: "02",
    title: "Membership Verification",
    description:
      "An authorised association officer reviews the registration to confirm that the applicant belongs to the AMUSCO Set of 2004.",
  },
  {
    step: "03",
    title: "Choose Public Visibility",
    description:
      "You decide whether selected profile details may appear in the public member directory. Public visibility will not be automatic.",
  },
  {
    step: "04",
    title: "Access the Member Area",
    description:
      "Once approved, the member can sign in to access private association features as they are introduced.",
  },
];

const publicFields = [
  "Full name",
  "Profile photograph",
  "Profession or business area",
  "General location such as city or country",
  "Short member introduction",
];

const privateFields = [
  "Phone number",
  "Email address",
  "Residential address",
  "Payment and dues records",
  "Welfare records",
  "Private documents",
  "Sensitive personal information",
];

export default function MembersPage() {
  return (
    <main className="min-h-screen bg-[#f8f6f1]">
      <SiteHeader />

      <section className="relative overflow-hidden bg-[#071a3d] text-white">
        <div className="absolute inset-0">
          <div className="absolute -left-24 top-10 h-72 w-72 rounded-full bg-[#6f42c1]/20 blur-3xl" />
          <div className="absolute right-0 top-0 h-80 w-80 rounded-full bg-[#16a6a1]/15 blur-3xl" />
          <div className="absolute bottom-0 left-1/2 h-64 w-64 rounded-full bg-[#d9a441]/10 blur-3xl" />
        </div>

        <div className="relative mx-auto grid max-w-7xl items-center gap-12 px-6 py-20 lg:grid-cols-[1.15fr_0.85fr] lg:py-24">
          <div>
            <p className="text-sm font-bold uppercase tracking-[0.3em] text-[#f4d27a]">
              Our Members
            </p>

            <h1 className="mt-5 max-w-4xl text-5xl font-black leading-tight sm:text-6xl">
              One Set.
              <span className="block text-[#f4d27a]">
                Many Journeys.
              </span>
              One Alumni Family.
            </h1>

            <p className="mt-6 max-w-3xl text-lg leading-8 text-white/70">
              The strength of the AMUSCO Set of 2004 Alumni Association is in
              its people. Our members carry different stories, professions,
              experiences and achievements, but we remain connected by a shared
              beginning.
            </p>

            <div className="mt-8 flex flex-wrap gap-4">
              <Link
                href="/register"
                className="rounded-full bg-[#d9a441] px-7 py-3.5 font-bold text-[#071a3d] hover:bg-[#f4d27a]"
              >
                Join the Association
              </Link>

              <Link
                href="/login"
                className="rounded-full border border-white/30 px-7 py-3.5 font-bold text-white hover:border-[#d9a441] hover:text-[#f4d27a]"
              >
                Member Login
              </Link>
            </div>
          </div>

          <div className="relative">
            <div className="rounded-[2rem] border border-white/10 bg-white/[0.05] p-8 shadow-2xl backdrop-blur">
              <p className="text-sm font-bold uppercase tracking-[0.25em] text-[#f4d27a]">
                Member Directory
              </p>

              <h2 className="mt-4 text-3xl font-black">
                Built Around Consent
              </h2>

              <p className="mt-5 leading-8 text-white/70">
                Members will decide whether selected details may appear
                publicly. Private information will remain protected and will
                not be displayed in the public directory.
              </p>

              <div className="mt-8 grid grid-cols-2 gap-4">
                <div className="rounded-2xl border border-white/10 bg-white/[0.05] p-5">
                  <p className="text-3xl font-black text-[#f4d27a]">Public</p>
                  <p className="mt-2 text-sm leading-6 text-white/60">
                    Basic profile details only, with consent.
                  </p>
                </div>

                <div className="rounded-2xl border border-white/10 bg-white/[0.05] p-5">
                  <p className="text-3xl font-black text-[#f4d27a]">Private</p>
                  <p className="mt-2 text-sm leading-6 text-white/60">
                    Sensitive and account-related details protected.
                  </p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      <section className="bg-white">
        <div className="mx-auto max-w-7xl px-6 py-20">
          <div className="mx-auto max-w-3xl text-center">
            <p className="text-sm font-bold uppercase tracking-[0.25em] text-[#d9a441]">
              Why Join?
            </p>

            <h2 className="mt-4 text-4xl font-black text-[#071a3d] sm:text-5xl">
              Membership Should Mean Something
            </h2>

            <p className="mt-5 text-base leading-8 text-slate-600">
              Joining the association is more than adding your name to a list.
              It is about staying connected, participating, supporting one
              another and contributing to a stronger alumni community.
            </p>
          </div>

          <div className="mt-12 grid gap-6 md:grid-cols-2 xl:grid-cols-4">
            {benefits.map((benefit) => (
              <article
                key={benefit.title}
                className="rounded-[1.75rem] border border-[#071a3d]/10 bg-[#f8f6f1] p-7 transition hover:-translate-y-1 hover:shadow-xl"
              >
                <p className="text-5xl font-black text-[#071a3d]/10">
                  {benefit.number}
                </p>

                <h3 className="mt-5 text-2xl font-black text-[#071a3d]">
                  {benefit.title}
                </h3>

                <p className="mt-3 leading-7 text-slate-600">
                  {benefit.description}
                </p>
              </article>
            ))}
          </div>
        </div>
      </section>

      <section className="bg-[#f8f6f1]">
        <div className="mx-auto max-w-7xl px-6 py-20">
          <div className="flex flex-col justify-between gap-6 lg:flex-row lg:items-end">
            <div className="max-w-3xl">
              <p className="text-sm font-bold uppercase tracking-[0.25em] text-[#d9a441]">
                Member Directory
              </p>

              <h2 className="mt-4 text-4xl font-black text-[#071a3d] sm:text-5xl">
                Find and Reconnect With Classmates
              </h2>

              <p className="mt-5 text-base leading-8 text-slate-600">
                When real member profiles are added, this area will allow
                visitors to browse members who have chosen to appear publicly.
              </p>
            </div>

            <span className="inline-flex w-fit rounded-full bg-[#071a3d]/5 px-4 py-2 text-sm font-bold text-[#071a3d]">
              Directory Coming Soon
            </span>
          </div>

          <div className="mt-12 rounded-[2rem] border border-[#071a3d]/10 bg-white p-8 shadow-sm sm:p-10">
            <div className="grid gap-8 lg:grid-cols-[1fr_0.7fr]">
              <div>
                <p className="text-sm font-bold uppercase tracking-[0.2em] text-[#d9a441]">
                  Future Search
                </p>

                <h3 className="mt-3 text-3xl font-black text-[#071a3d]">
                  Search the Alumni Family
                </h3>

                <p className="mt-4 max-w-2xl leading-8 text-slate-600">
                  Members will eventually be searchable by approved public
                  fields such as name, profession and general location.
                </p>

                <div className="mt-7 grid gap-4 sm:grid-cols-2">
                  <div className="rounded-xl border border-[#071a3d]/10 bg-[#f8f6f1] px-5 py-4 text-slate-400">
                    Search by name
                  </div>

                  <div className="rounded-xl border border-[#071a3d]/10 bg-[#f8f6f1] px-5 py-4 text-slate-400">
                    Profession or location
                  </div>
                </div>
              </div>

              <div className="flex items-center justify-center rounded-[1.5rem] bg-[#071a3d] p-8 text-center text-white">
                <div>
                  <div className="mx-auto flex h-24 w-24 items-center justify-center rounded-full border-4 border-[#d9a441]/40 bg-white/[0.06]">
                    <span className="text-4xl font-black text-white/20">?</span>
                  </div>

                  <p className="mt-5 font-black text-[#f4d27a]">
                    Real Member Profiles
                  </p>

                  <p className="mt-2 text-sm leading-7 text-white/60">
                    Genuine names and photographs will only appear when members
                    register and approve public visibility.
                  </p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      <section className="bg-white">
        <div className="mx-auto grid max-w-7xl items-center gap-12 px-6 py-20 lg:grid-cols-[0.85fr_1.15fr]">
          <div className="rounded-[2rem] bg-[#071a3d] p-10 text-center text-white shadow-xl">
            <div className="mx-auto flex h-44 w-44 items-center justify-center rounded-full border-4 border-[#d9a441]/40 bg-white/[0.07]">
              <span className="text-6xl font-black text-white/20">?</span>
            </div>

            <p className="mt-6 text-sm font-bold uppercase tracking-[0.2em] text-[#f4d27a]">
              Featured Member
            </p>

            <p className="mt-2 text-white/60">
              Genuine member profile coming later.
            </p>
          </div>

          <div>
            <p className="text-sm font-bold uppercase tracking-[0.25em] text-[#d9a441]">
              Member Spotlight
            </p>

            <h2 className="mt-4 text-4xl font-black text-[#071a3d] sm:text-5xl">
              Celebrating Different Kinds of Progress
            </h2>

            <p className="mt-6 text-base leading-8 text-slate-600">
              Member Spotlight will recognise more than titles or wealth. It can
              celebrate professional growth, entrepreneurship, service,
              resilience, family milestones, academic progress, creativity,
              community impact and meaningful contributions to the association.
            </p>

            <p className="mt-4 text-base leading-8 text-slate-600">
              This approach helps ensure that recognition remains inclusive and
              reflects the many different ways members are building meaningful
              lives.
            </p>
          </div>
        </div>
      </section>

      <section className="bg-[#071a3d] text-white">
        <div className="mx-auto max-w-7xl px-6 py-20">
          <div className="mx-auto max-w-3xl text-center">
            <p className="text-sm font-bold uppercase tracking-[0.25em] text-[#f4d27a]">
              Membership Process
            </p>

            <h2 className="mt-4 text-4xl font-black sm:text-5xl">
              How Membership Will Work
            </h2>

            <p className="mt-5 text-base leading-8 text-white/65">
              Registration should be simple for genuine classmates while still
              protecting the association from false or duplicate membership
              claims.
            </p>
          </div>

          <div className="mt-12 grid gap-6 md:grid-cols-2">
            {membershipSteps.map((item) => (
              <article
                key={item.step}
                className="rounded-[1.75rem] border border-white/10 bg-white/[0.05] p-7"
              >
                <div className="flex h-12 w-12 items-center justify-center rounded-full bg-[#d9a441] text-sm font-black text-[#071a3d]">
                  {item.step}
                </div>

                <h3 className="mt-5 text-2xl font-black">{item.title}</h3>

                <p className="mt-3 leading-7 text-white/65">
                  {item.description}
                </p>
              </article>
            ))}
          </div>
        </div>
      </section>

      <section className="bg-[#f8f6f1]">
        <div className="mx-auto max-w-7xl px-6 py-20">
          <div className="mx-auto max-w-3xl text-center">
            <p className="text-sm font-bold uppercase tracking-[0.25em] text-[#d9a441]">
              Privacy & Visibility
            </p>

            <h2 className="mt-4 text-4xl font-black text-[#071a3d] sm:text-5xl">
              Public by Choice. Private by Default.
            </h2>

            <p className="mt-5 text-base leading-8 text-slate-600">
              A member should not have sensitive personal information exposed
              simply because they joined the association.
            </p>
          </div>

          <div className="mt-12 grid gap-8 lg:grid-cols-2">
            <article className="rounded-[2rem] border border-[#071a3d]/10 bg-white p-8 shadow-sm sm:p-10">
              <p className="text-sm font-bold uppercase tracking-[0.2em] text-[#d9a441]">
                May Be Public With Consent
              </p>

              <h3 className="mt-4 text-3xl font-black text-[#071a3d]">
                Basic Profile Information
              </h3>

              <div className="mt-7 space-y-4">
                {publicFields.map((field) => (
                  <div key={field} className="flex items-center gap-3">
                    <div className="flex h-7 w-7 shrink-0 items-center justify-center rounded-full bg-[#16a6a1]/15 text-xs font-black text-[#071a3d]">
                      ✓
                    </div>
                    <p className="text-slate-600">{field}</p>
                  </div>
                ))}
              </div>
            </article>

            <article className="rounded-[2rem] bg-[#071a3d] p-8 text-white shadow-xl sm:p-10">
              <p className="text-sm font-bold uppercase tracking-[0.2em] text-[#f4d27a]">
                Always Protected
              </p>

              <h3 className="mt-4 text-3xl font-black">
                Private Member Information
              </h3>

              <div className="mt-7 space-y-4">
                {privateFields.map((field) => (
                  <div key={field} className="flex items-center gap-3">
                    <div className="flex h-7 w-7 shrink-0 items-center justify-center rounded-full bg-[#d9a441] text-xs font-black text-[#071a3d]">
                      ✓
                    </div>
                    <p className="text-white/70">{field}</p>
                  </div>
                ))}
              </div>
            </article>
          </div>
        </div>
      </section>

      <section className="bg-white">
        <div className="mx-auto max-w-7xl px-6 py-20">
          <div className="grid items-center gap-12 lg:grid-cols-[0.9fr_1.1fr]">
            <div>
              <p className="text-sm font-bold uppercase tracking-[0.25em] text-[#d9a441]">
                Private Member Area
              </p>

              <h2 className="mt-4 text-4xl font-black text-[#071a3d] sm:text-5xl">
                More Than a Public Directory
              </h2>

              <p className="mt-6 text-base leading-8 text-slate-600">
                Approved members will eventually have a private dashboard where
                they can manage their profile and access association services
                that should not be available to the general public.
              </p>
            </div>

            <div className="grid gap-4 sm:grid-cols-2">
              {[
                "My Profile",
                "Dues & Contributions",
                "Announcements",
                "Events",
                "Welfare",
                "Documents",
                "Payment History",
                "Member Directory",
              ].map((item) => (
                <div
                  key={item}
                  className="rounded-[1.25rem] border border-[#071a3d]/10 bg-[#f8f6f1] p-5 font-bold text-[#071a3d]"
                >
                  {item}
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      <section className="relative overflow-hidden bg-[#071a3d] text-white">
        <div className="absolute inset-0">
          <div className="absolute -left-16 top-0 h-72 w-72 rounded-full bg-[#6f42c1]/20 blur-3xl" />
          <div className="absolute bottom-0 right-0 h-80 w-80 rounded-full bg-[#d9a441]/15 blur-3xl" />
        </div>

        <div className="relative mx-auto max-w-5xl px-6 py-24 text-center">
          <p className="text-sm font-bold uppercase tracking-[0.25em] text-[#f4d27a]">
            Join the Alumni Family
          </p>

          <h2 className="mt-5 text-4xl font-black leading-tight sm:text-5xl lg:text-6xl">
            Your Story Is Part of
            <span className="block text-[#f4d27a]">
              Our Shared Story.
            </span>
          </h2>

          <p className="mx-auto mt-6 max-w-3xl text-lg leading-8 text-white/70">
            If you belonged to the 2004 Set of Ayedun Muslim Community College,
            we want the association to be a place where you can reconnect,
            contribute and remain part of the family.
          </p>

          <div className="mt-9 flex flex-wrap justify-center gap-4">
            <Link
              href="/register"
              className="rounded-full bg-[#d9a441] px-8 py-4 font-black text-[#071a3d] hover:bg-[#f4d27a]"
            >
              Register Now
            </Link>

            <Link
              href="/login"
              className="rounded-full border border-white/30 px-8 py-4 font-black text-white hover:border-[#d9a441] hover:text-[#f4d27a]"
            >
              Already Registered? Sign In
            </Link>
          </div>
        </div>
      </section>

      <SiteFooter />
    </main>
  );
}