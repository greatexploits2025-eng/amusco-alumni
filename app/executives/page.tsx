import Image from "next/image";
import Link from "next/link";
import SiteHeader from "@/components/site-header";
import SiteFooter from "@/components/site-footer";

const executiveOffices = [
  {
    title: "President",
    description:
      "Provides overall leadership, represents the association and helps guide major decisions in line with the constitution and collective interest of members.",
  },
  {
    title: "Vice President",
    description:
      "Supports the President, assists with coordination and assumes leadership responsibilities when required.",
  },
  {
    title: "General Secretary",
    description:
      "Coordinates official correspondence, records meetings, keeps association documentation and supports administrative continuity.",
  },
  {
    title: "Assistant Secretary",
    description:
      "Supports the General Secretary with records, correspondence, meeting preparation and other administrative responsibilities.",
  },
  {
    title: "Treasurer",
    description:
      "Keeps custody of association funds and works with relevant officers to ensure responsible financial administration.",
  },
  {
    title: "Financial Secretary",
    description:
      "Keeps records of dues, contributions and approved financial transactions while supporting transparent reporting.",
  },
  {
    title: "Public Relations Officer",
    description:
      "Coordinates official communication, public information, announcements and the association's external image.",
  },
  {
    title: "Welfare Officer",
    description:
      "Coordinates member welfare matters, celebrations, support needs and approved welfare programmes.",
  },
  {
    title: "Social Secretary",
    description:
      "Supports planning and coordination of reunions, social gatherings, celebrations and other member-engagement activities.",
  },
];

const leadershipPrinciples = [
  {
    number: "01",
    title: "Service Before Status",
    description:
      "Leadership should be viewed as responsibility and service to the association, not as a title for personal prestige.",
  },
  {
    number: "02",
    title: "Transparency",
    description:
      "Members should receive clear, honest and timely information about decisions, activities and approved financial matters.",
  },
  {
    number: "03",
    title: "Accountability",
    description:
      "Executives should remain answerable to members and operate within the association's constitution, policies and approved decisions.",
  },
  {
    number: "04",
    title: "Unity",
    description:
      "Leadership should strengthen relationships, reduce unnecessary division and protect the collective interest of the Set of 2004.",
  },
];

export default function ExecutivesPage() {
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
              Leadership
            </p>

            <h1 className="mt-5 max-w-4xl text-5xl font-black leading-tight sm:text-6xl">
              Serving the Association.
              <span className="block text-[#f4d27a]">
                Strengthening the Family.
              </span>
            </h1>

            <p className="mt-6 max-w-3xl text-lg leading-8 text-white/70">
              The executive council provides leadership, coordination,
              accountability and service to the AMUSCO Set of 2004 Alumni
              Association while remaining responsible to the wider membership.
            </p>

            <div className="mt-8 flex flex-wrap gap-4">
              <a
                href="#current-executives"
                className="rounded-full bg-[#d9a441] px-7 py-3.5 font-bold text-[#071a3d] hover:bg-[#f4d27a]"
              >
                View Executive Council
              </a>

              <Link
                href="/about"
                className="rounded-full border border-white/30 px-7 py-3.5 font-bold text-white hover:border-[#d9a441] hover:text-[#f4d27a]"
              >
                About the Association
              </Link>
            </div>
          </div>

          <div className="relative flex justify-center lg:justify-end">
            <div className="absolute text-[8rem] font-black text-white/[0.03] sm:text-[12rem]">
              2004
            </div>

            <div className="relative rounded-[2rem] border border-white/10 bg-white/[0.05] p-8 shadow-2xl backdrop-blur">
              <Image
                src="/logos/amusco-logo.png"
                alt="AMUSCO Set of 2004"
                width={310}
                height={310}
                className="h-auto w-full max-w-[290px]"
              />
            </div>
          </div>
        </div>
      </section>

      <section id="current-executives" className="bg-white">
        <div className="mx-auto max-w-7xl px-6 py-20">
          <div className="mx-auto max-w-3xl text-center">
            <p className="text-sm font-bold uppercase tracking-[0.25em] text-[#d9a441]">
              Current Executive Council
            </p>

            <h2 className="mt-4 text-4xl font-black text-[#071a3d] sm:text-5xl">
              Our Leadership Team
            </h2>

            <p className="mt-5 text-base leading-8 text-slate-600">
              The names and photographs of current office holders will be added
              once the approved executive list is provided.
            </p>
          </div>

          <div className="mt-14 grid gap-7 md:grid-cols-2 xl:grid-cols-3">
            {executiveOffices.map((office) => (
              <article
                key={office.title}
                className="overflow-hidden rounded-[1.75rem] border border-[#071a3d]/10 bg-[#f8f6f1] shadow-sm transition hover:-translate-y-1 hover:shadow-xl"
              >
                <div className="relative flex min-h-[240px] items-center justify-center overflow-hidden bg-[#071a3d]">
                  <div className="absolute -left-10 -top-10 h-40 w-40 rounded-full bg-[#6f42c1]/20 blur-3xl" />
                  <div className="absolute -bottom-10 -right-10 h-40 w-40 rounded-full bg-[#16a6a1]/20 blur-3xl" />

                  <div className="relative text-center">
                    <div className="mx-auto flex h-28 w-28 items-center justify-center rounded-full border-4 border-[#d9a441]/40 bg-white/[0.07]">
                      <span className="text-4xl font-black text-white/20">?</span>
                    </div>

                    <p className="mt-5 text-sm font-bold uppercase tracking-[0.2em] text-[#f4d27a]">
                      Photo Coming Soon
                    </p>
                  </div>
                </div>

                <div className="p-7">
                  <h3 className="text-2xl font-black text-[#071a3d]">
                    {office.title}
                  </h3>

                  <p className="mt-2 font-semibold text-[#d9a441]">
                    Name to be provided
                  </p>

                  <p className="mt-4 leading-7 text-slate-600">
                    {office.description}
                  </p>
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>

      <section className="bg-[#f8f6f1]">
        <div className="mx-auto max-w-7xl px-6 py-20">
          <div className="max-w-3xl">
            <p className="text-sm font-bold uppercase tracking-[0.25em] text-[#d9a441]">
              Leadership Responsibilities
            </p>

            <h2 className="mt-4 text-4xl font-black text-[#071a3d] sm:text-5xl">
              Every Office Has a Purpose
            </h2>

            <p className="mt-5 text-base leading-8 text-slate-600">
              The executive council works best when every office has clear
              responsibilities and no individual operates outside the
              association's approved structure.
            </p>
          </div>

          <div className="mt-12 grid gap-5 lg:grid-cols-2">
            {executiveOffices.map((office, index) => (
              <article
                key={office.title}
                className="flex gap-5 rounded-[1.5rem] border border-[#071a3d]/10 bg-white p-6 shadow-sm"
              >
                <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-full bg-[#d9a441] text-sm font-black text-[#071a3d]">
                  {String(index + 1).padStart(2, "0")}
                </div>

                <div>
                  <h3 className="text-xl font-black text-[#071a3d]">
                    {office.title}
                  </h3>

                  <p className="mt-2 leading-7 text-slate-600">
                    {office.description}
                  </p>
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>

      <section className="bg-[#071a3d] text-white">
        <div className="mx-auto max-w-7xl px-6 py-20">
          <div className="mx-auto max-w-3xl text-center">
            <p className="text-sm font-bold uppercase tracking-[0.25em] text-[#f4d27a]">
              Leadership Principles
            </p>

            <h2 className="mt-4 text-4xl font-black sm:text-5xl">
              Leadership Built on Trust
            </h2>

            <p className="mt-5 text-base leading-8 text-white/65">
              The strength of the association depends not only on who occupies
              an office, but on how that responsibility is carried.
            </p>
          </div>

          <div className="mt-12 grid gap-6 md:grid-cols-2 xl:grid-cols-4">
            {leadershipPrinciples.map((principle) => (
              <article
                key={principle.title}
                className="rounded-[1.75rem] border border-white/10 bg-white/[0.05] p-7"
              >
                <p className="text-5xl font-black text-[#f4d27a]/20">
                  {principle.number}
                </p>

                <h3 className="mt-5 text-2xl font-black">
                  {principle.title}
                </h3>

                <p className="mt-3 leading-7 text-white/65">
                  {principle.description}
                </p>
              </article>
            ))}
          </div>
        </div>
      </section>

      <section className="bg-white">
        <div className="mx-auto grid max-w-7xl items-center gap-12 px-6 py-20 lg:grid-cols-2">
          <div>
            <p className="text-sm font-bold uppercase tracking-[0.25em] text-[#d9a441]">
              Leadership History
            </p>

            <h2 className="mt-4 text-4xl font-black text-[#071a3d] sm:text-5xl">
              Honouring Those Who Served
            </h2>

            <p className="mt-6 text-base leading-8 text-slate-600">
              As the association grows, this section can preserve the names,
              photographs, tenure periods and contributions of former
              executives so that leadership history is not lost.
            </p>

            <p className="mt-4 text-base leading-8 text-slate-600">
              We will only publish historical leadership records after the
              association provides or verifies the information.
            </p>
          </div>

          <div className="rounded-[2rem] border border-[#071a3d]/10 bg-[#f8f6f1] p-8 sm:p-10">
            <p className="text-sm font-bold uppercase tracking-[0.25em] text-[#d9a441]">
              Coming Later
            </p>

            <h3 className="mt-4 text-3xl font-black text-[#071a3d]">
              Past Executive Archive
            </h3>

            <p className="mt-4 leading-8 text-slate-600">
              This archive can eventually display leadership by tenure, such as
              executive year, President, Secretary, Treasurer and other office
              holders.
            </p>

            <div className="mt-8 rounded-[1.5rem] bg-[#071a3d] p-6 text-white">
              <p className="font-semibold leading-7">
                Historical records will be added only when they are confirmed
                by the association.
              </p>
            </div>
          </div>
        </div>
      </section>

      <section className="relative overflow-hidden bg-[#071a3d] text-white">
        <div className="absolute inset-0">
          <div className="absolute -left-20 top-0 h-72 w-72 rounded-full bg-[#6f42c1]/20 blur-3xl" />
          <div className="absolute bottom-0 right-0 h-80 w-80 rounded-full bg-[#d9a441]/15 blur-3xl" />
        </div>

        <div className="relative mx-auto max-w-5xl px-6 py-24 text-center">
          <p className="text-sm font-bold uppercase tracking-[0.25em] text-[#f4d27a]">
            Leadership Is Service
          </p>

          <h2 className="mt-5 text-4xl font-black leading-tight sm:text-5xl">
            Strong Leadership.
            <span className="block text-[#f4d27a]">
              Stronger Association.
            </span>
          </h2>

          <p className="mx-auto mt-6 max-w-3xl text-lg leading-8 text-white/70">
            Every executive role exists to protect the association&apos;s unity,
            support members and help turn our shared vision into meaningful
            action.
          </p>

          <div className="mt-9 flex flex-wrap justify-center gap-4">
            <Link
              href="/register"
              className="rounded-full bg-[#d9a441] px-8 py-4 font-black text-[#071a3d] hover:bg-[#f4d27a]"
            >
              Join the Association
            </Link>

            <Link
              href="/contact"
              className="rounded-full border border-white/30 px-8 py-4 font-black text-white hover:border-[#d9a441] hover:text-[#f4d27a]"
            >
              Contact the Association
            </Link>
          </div>
        </div>
      </section>

      <SiteFooter />
    </main>
  );
}