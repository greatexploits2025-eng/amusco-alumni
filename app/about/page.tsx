import Image from "next/image";
import Link from "next/link";
import SiteHeader from "@/components/site-header";
import SiteFooter from "@/components/site-footer";

const values = [
  {
    number: "01",
    title: "Unity",
    description:
      "To preserve the bond that connects us as members of the Set of 2004 and encourage cooperation, mutual respect and collective responsibility.",
  },
  {
    number: "02",
    title: "Growth",
    description:
      "To encourage personal, professional and collective development through networking, knowledge sharing, mentorship and meaningful opportunities.",
  },
  {
    number: "03",
    title: "Love",
    description:
      "To maintain genuine concern for one another through friendship, welfare support, celebration, encouragement and compassionate service.",
  },
  {
    number: "04",
    title: "Service",
    description:
      "To use our collective strength to support members, contribute to our alma mater and create positive impact within the wider community.",
  },
];

const objectives = [
  "Reconnect and maintain lasting relationships among members of the Set of 2004.",
  "Promote unity, friendship, cooperation and mutual understanding among members.",
  "Provide organised welfare support for members during important moments of life.",
  "Encourage networking, mentorship, collaboration and professional development.",
  "Celebrate the achievements, milestones and contributions of members.",
  "Preserve memories and stories connected to our years at Ayedun Muslim Community College.",
  "Support meaningful projects that contribute to the development of our alma mater.",
  "Create opportunities for members to contribute positively to the wider community.",
  "Maintain transparency, accountability and responsible leadership within the association.",
];

const journey = [
  {
    year: "2004",
    title: "A Shared Beginning",
    description:
      "Our secondary school journey at Ayedun Muslim Community College gave us friendships, experiences and memories that would continue long after graduation.",
  },
  {
    year: "After School",
    title: "Different Roads",
    description:
      "Members moved into different professions, businesses, families, communities and parts of the world, each building a unique life story.",
  },
  {
    year: "Reconnection",
    title: "Finding One Another Again",
    description:
      "The desire to restore old friendships and remain connected created a renewed sense of community among members of the Set of 2004.",
  },
  {
    year: "Today",
    title: "One Continuing Story",
    description:
      "The association now provides a platform to reconnect, support one another, grow together, preserve our memories and build a meaningful legacy.",
  },
];

export default function AboutPage() {
  return (
    <main className="min-h-screen bg-[#f8f6f1]">
      <SiteHeader />

      <section className="relative overflow-hidden bg-[#071a3d] text-white">
        <div className="absolute inset-0">
          <div className="absolute -left-20 top-10 h-72 w-72 rounded-full bg-[#6f42c1]/20 blur-3xl" />
          <div className="absolute right-0 top-0 h-80 w-80 rounded-full bg-[#16a6a1]/15 blur-3xl" />
          <div className="absolute bottom-0 left-1/2 h-64 w-64 rounded-full bg-[#d9a441]/10 blur-3xl" />
        </div>

        <div className="relative mx-auto grid max-w-7xl items-center gap-12 px-6 py-20 lg:grid-cols-[1.2fr_0.8fr] lg:py-24">
          <div>
            <p className="text-sm font-bold uppercase tracking-[0.3em] text-[#f4d27a]">
              About Our Association
            </p>

            <h1 className="mt-5 max-w-4xl text-5xl font-black leading-tight sm:text-6xl">
              One Set.
              <span className="block text-[#f4d27a]">One Family.</span>
              One Continuing Story.
            </h1>

            <p className="mt-6 max-w-3xl text-lg leading-8 text-white/70">
              The Set of 2004 AMUSCO Alumni Association brings together former
              students of Ayedun Muslim Community College who share a common
              history, enduring friendships and a desire to continue supporting
              one another long after leaving the classroom.
            </p>

            <div className="mt-8 flex flex-wrap gap-4">
              <Link
                href="/"
                className="rounded-full border border-white/30 px-7 py-3.5 font-bold text-white hover:border-[#d9a441] hover:text-[#f4d27a]"
              >
                ← Back Home
              </Link>

              <a
                href="#our-story"
                className="rounded-full bg-[#d9a441] px-7 py-3.5 font-bold text-[#071a3d] hover:bg-[#f4d27a]"
              >
                Explore Our Story
              </a>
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

      <section id="our-story" className="bg-white">
        <div className="mx-auto grid max-w-7xl items-start gap-14 px-6 py-20 lg:grid-cols-2">
          <div>
            <p className="text-sm font-bold uppercase tracking-[0.25em] text-[#d9a441]">
              Our Story
            </p>

            <h2 className="mt-4 text-4xl font-black leading-tight text-[#071a3d] sm:text-5xl">
              The Classroom Was Only the Beginning
            </h2>

            <p className="mt-6 text-base leading-8 text-slate-600">
              Our story began at Ayedun Muslim Community College, where we
              shared classrooms, teachers, friendships, challenges, laughter
              and experiences that became part of our individual journeys.
            </p>

            <p className="mt-4 text-base leading-8 text-slate-600">
              After school, life naturally took us in different directions.
              Some members continued their education, others entered business,
              professional careers, public service, entrepreneurship, family
              life and many other paths.
            </p>

            <p className="mt-4 text-base leading-8 text-slate-600">
              Yet the passage of time did not erase the connection created
              during those formative years. The Set of 2004 Alumni Association
              exists to preserve that connection and transform it into
              something meaningful for today and tomorrow.
            </p>

            <p className="mt-4 text-base leading-8 text-slate-600">
              We are no longer simply students who once attended the same
              school. We are adults carrying different responsibilities,
              experiences and strengths, united by a shared beginning and the
              opportunity to support one another.
            </p>
          </div>

          <div className="rounded-[2rem] border border-[#071a3d]/10 bg-[#f8f6f1] p-8 sm:p-10">
            <div className="flex items-center gap-4">
              <div className="flex h-14 w-14 items-center justify-center rounded-full bg-[#d9a441] text-xl font-black text-[#071a3d]">
                04
              </div>

              <div>
                <p className="text-sm font-bold uppercase tracking-[0.2em] text-[#d9a441]">
                  Our Identity
                </p>

                <h3 className="text-2xl font-black text-[#071a3d]">
                  AMUSCO Set of 2004
                </h3>
              </div>
            </div>

            <div className="mt-8 border-t border-[#071a3d]/10 pt-8">
              <p className="text-sm font-bold uppercase tracking-[0.2em] text-slate-400">
                School
              </p>
              <p className="mt-2 text-xl font-bold text-[#071a3d]">
                Ayedun Muslim Community College
              </p>
            </div>

            <div className="mt-6 border-t border-[#071a3d]/10 pt-6">
              <p className="text-sm font-bold uppercase tracking-[0.2em] text-slate-400">
                Graduation Set
              </p>
              <p className="mt-2 text-xl font-bold text-[#071a3d]">
                Class of 2004
              </p>
            </div>

            <div className="mt-6 border-t border-[#071a3d]/10 pt-6">
              <p className="text-sm font-bold uppercase tracking-[0.2em] text-slate-400">
                Association Motto
              </p>
              <p className="mt-2 text-xl font-bold text-[#071a3d]">
                Unity • Growth • Love
              </p>
            </div>

            <div className="mt-8 rounded-[1.5rem] bg-[#071a3d] p-6 text-white">
              <p className="text-lg font-semibold leading-8">
                “Together Then. Connected Forever.”
              </p>
            </div>
          </div>
        </div>
      </section>

      <section className="bg-[#f8f6f1]">
        <div className="mx-auto max-w-7xl px-6 py-20">
          <div className="mx-auto max-w-3xl text-center">
            <p className="text-sm font-bold uppercase tracking-[0.25em] text-[#d9a441]">
              Direction & Purpose
            </p>

            <h2 className="mt-4 text-4xl font-black text-[#071a3d] sm:text-5xl">
              What Guides Us
            </h2>
          </div>

          <div className="mt-12 grid gap-8 lg:grid-cols-2">
            <article className="relative overflow-hidden rounded-[2rem] bg-[#071a3d] p-8 text-white shadow-xl sm:p-10">
              <div className="absolute -right-16 -top-16 h-56 w-56 rounded-full bg-[#6f42c1]/20 blur-3xl" />

              <div className="relative">
                <p className="text-sm font-bold uppercase tracking-[0.25em] text-[#f4d27a]">
                  Our Mission
                </p>

                <h3 className="mt-4 text-3xl font-black">
                  Strengthening the Bond
                </h3>

                <p className="mt-5 text-base leading-8 text-white/70">
                  To reconnect members of the AMUSCO Set of 2004, strengthen
                  lasting friendships, promote mutual support, encourage
                  personal and collective growth, preserve our shared memories
                  and contribute meaningfully to our alma mater and society.
                </p>
              </div>
            </article>

            <article className="relative overflow-hidden rounded-[2rem] border border-[#071a3d]/10 bg-white p-8 shadow-sm sm:p-10">
              <div className="absolute -bottom-20 -right-10 h-56 w-56 rounded-full bg-[#d9a441]/15 blur-3xl" />

              <div className="relative">
                <p className="text-sm font-bold uppercase tracking-[0.25em] text-[#d9a441]">
                  Our Vision
                </p>

                <h3 className="mt-4 text-3xl font-black text-[#071a3d]">
                  A Connected Alumni Family
                </h3>

                <p className="mt-5 text-base leading-8 text-slate-600">
                  To build a united, supportive and forward-looking alumni
                  family in which members remain meaningfully connected,
                  opportunities are shared, welfare is valued and our
                  collective legacy continues to create positive impact for
                  generations to come.
                </p>
              </div>
            </article>
          </div>
        </div>
      </section>

      <section className="bg-white">
        <div className="mx-auto max-w-7xl px-6 py-20">
          <div className="max-w-3xl">
            <p className="text-sm font-bold uppercase tracking-[0.25em] text-[#d9a441]">
              Our Values
            </p>

            <h2 className="mt-4 text-4xl font-black text-[#071a3d] sm:text-5xl">
              The Principles Behind Our Community
            </h2>

            <p className="mt-5 text-base leading-8 text-slate-600">
              These values describe the kind of association we want to build
              and the spirit with which members should relate to one another.
            </p>
          </div>

          <div className="mt-12 grid gap-6 md:grid-cols-2 xl:grid-cols-4">
            {values.map((value) => (
              <article
                key={value.title}
                className="rounded-[1.75rem] border border-[#071a3d]/10 bg-[#f8f6f1] p-7 transition hover:-translate-y-1 hover:shadow-xl"
              >
                <p className="text-5xl font-black text-[#071a3d]/10">
                  {value.number}
                </p>

                <h3 className="mt-5 text-2xl font-black text-[#071a3d]">
                  {value.title}
                </h3>

                <p className="mt-3 leading-7 text-slate-600">
                  {value.description}
                </p>
              </article>
            ))}
          </div>
        </div>
      </section>

      <section className="bg-[#071a3d] text-white">
        <div className="mx-auto grid max-w-7xl gap-14 px-6 py-20 lg:grid-cols-[0.8fr_1.2fr]">
          <div>
            <p className="text-sm font-bold uppercase tracking-[0.25em] text-[#f4d27a]">
              Our Objectives
            </p>

            <h2 className="mt-4 text-4xl font-black leading-tight sm:text-5xl">
              Turning Friendship Into Meaningful Action
            </h2>

            <p className="mt-6 text-base leading-8 text-white/65">
              Our association should not exist only for social interaction. It
              should provide real value to members while creating a responsible
              and lasting institution for the Set of 2004.
            </p>
          </div>

          <div className="grid gap-4">
            {objectives.map((objective, index) => (
              <div
                key={objective}
                className="flex gap-5 rounded-[1.25rem] border border-white/10 bg-white/[0.05] p-5"
              >
                <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full bg-[#d9a441] text-sm font-black text-[#071a3d]">
                  {String(index + 1).padStart(2, "0")}
                </div>

                <p className="leading-7 text-white/75">{objective}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="bg-[#f8f6f1]">
        <div className="mx-auto max-w-7xl px-6 py-20">
          <div className="mx-auto max-w-3xl text-center">
            <p className="text-sm font-bold uppercase tracking-[0.25em] text-[#d9a441]">
              Our Journey
            </p>

            <h2 className="mt-4 text-4xl font-black text-[#071a3d] sm:text-5xl">
              From Classmates to Alumni Family
            </h2>

            <p className="mt-5 text-base leading-8 text-slate-600">
              The years have changed many things, but our shared beginning
              remains an important part of who we are.
            </p>
          </div>

          <div className="mx-auto mt-14 max-w-4xl">
            {journey.map((item, index) => (
              <div
                key={item.title}
                className="relative grid gap-6 pb-12 sm:grid-cols-[150px_1fr]"
              >
                {index !== journey.length - 1 && (
                  <div className="absolute left-[21px] top-12 hidden h-full w-px bg-[#d9a441]/30 sm:block" />
                )}

                <div>
                  <div className="flex items-center gap-4">
                    <div className="relative z-10 hidden h-11 w-11 shrink-0 rounded-full border-4 border-[#f8f6f1] bg-[#d9a441] sm:block" />
                    <p className="font-black text-[#d9a441]">{item.year}</p>
                  </div>
                </div>

                <article className="rounded-[1.5rem] border border-[#071a3d]/10 bg-white p-7 shadow-sm">
                  <h3 className="text-2xl font-black text-[#071a3d]">
                    {item.title}
                  </h3>

                  <p className="mt-3 leading-7 text-slate-600">
                    {item.description}
                  </p>
                </article>
              </div>
            ))}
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
            Still Part of the Story
          </p>

          <h2 className="mt-5 text-4xl font-black leading-tight sm:text-5xl">
            Twenty Years May Pass.
            <span className="block text-[#f4d27a]">
              The Connection Does Not Have To.
            </span>
          </h2>

          <p className="mx-auto mt-6 max-w-3xl text-lg leading-8 text-white/70">
            Every member carries a piece of our shared history. Together, those
            individual stories form the continuing story of the AMUSCO Set of
            2004.
          </p>

          <div className="mt-9 flex flex-wrap justify-center gap-4">
            <Link
              href="/register"
              className="rounded-full bg-[#d9a441] px-8 py-4 font-black text-[#071a3d] hover:bg-[#f4d27a]"
            >
              Join the Association
            </Link>

            <Link
              href="/"
              className="rounded-full border border-white/30 px-8 py-4 font-black text-white hover:border-[#d9a441] hover:text-[#f4d27a]"
            >
              Return Home
            </Link>
          </div>
        </div>
      </section>

      <SiteFooter />
    </main>
  );
}