import Image from "next/image";
import Link from "next/link";
import SiteHeader from "@/components/site-header";
import SiteFooter from "@/components/site-footer";

const events = [
  {
    title: "Annual Reunion",
    date: "Date to be announced",
    time: "Time to be announced",
    venue: "Venue to be announced",
    description:
      "A special gathering to reconnect, celebrate our journey and strengthen the bond that began at AMUSCO.",
  },
  {
    title: "General Meeting",
    date: "Date to be announced",
    time: "Time to be announced",
    venue: "Online / Physical",
    description:
      "An opportunity for members to review association matters, discuss progress and make collective decisions.",
  },
  {
    title: "Member Celebration",
    date: "Ongoing",
    time: "As announced",
    venue: "Association Community",
    description:
      "Celebrating birthdays, weddings, achievements and important milestones within our alumni family.",
  },
];

const projects = [
  {
    title: "Member Welfare",
    status: "ONGOING",
    description:
      "Supporting members through important moments, challenges and welfare-related needs.",
  },
  {
    title: "Alma Mater Support",
    status: "PROPOSED",
    description:
      "Creating meaningful projects that contribute to the growth and development of Ayedun Muslim Community College.",
  },
  {
    title: "Community Impact",
    status: "PROPOSED",
    description:
      "Extending the strength of our association through initiatives that positively affect the wider community.",
  },
];

const newsItems = [
  {
    category: "Association News",
    title: "General Meeting Notice",
    description:
      "Important updates, decisions and announcements concerning the progress of the association will appear here.",
  },
  {
    category: "Member Celebrations",
    title: "Celebrating Our Own",
    description:
      "Birthdays, weddings, professional achievements and other important milestones within our alumni family.",
  },
  {
    category: "Announcements",
    title: "Stay Informed",
    description:
      "Official notices, reminders, welfare information and other association-wide updates will be published here.",
  },
];

const memories = [
  {
    title: "Our School Days",
    description:
      "Stories, photographs and recollections from the years that shaped our shared AMUSCO experience.",
  },
  {
    title: "Reunions",
    description:
      "Moments of reconnection, laughter, reflection and friendship captured during our gatherings.",
  },
  {
    title: "Celebrations",
    description:
      "Member milestones, achievements and memorable moments worth preserving as part of our collective story.",
  },
  {
    title: "Then & Now",
    description:
      "A special look at how far we have come since leaving Ayedun Muslim Community College.",
  },
];

const welfareItems = [
  {
    title: "Celebrations",
    description:
      "Standing with members during weddings, birthdays, anniversaries and other joyful milestones.",
  },
  {
    title: "Bereavement Support",
    description:
      "Offering care, presence and collective support during moments of loss and grief.",
  },
  {
    title: "Member Assistance",
    description:
      "Providing structured support where members face serious and approved welfare needs.",
  },
  {
    title: "Welfare Programmes",
    description:
      "Creating initiatives that promote care, connection and the wellbeing of the association family.",
  },
];

export default function Home() {
  return (
    <main className="min-h-screen bg-[#f8f6f1]">
      <SiteHeader />

      <section className="relative overflow-hidden bg-[#071a3d] text-white">
        <div className="absolute inset-0">
          <div className="absolute -left-28 top-16 h-72 w-72 rounded-full bg-[#6f42c1]/20 blur-3xl" />
          <div className="absolute right-0 top-0 h-96 w-96 rounded-full bg-[#16a6a1]/15 blur-3xl" />
          <div className="absolute bottom-0 left-1/2 h-80 w-80 rounded-full bg-[#d9a441]/10 blur-3xl" />
        </div>

        <div className="relative mx-auto grid min-h-[78vh] max-w-7xl items-center gap-12 px-6 py-20 lg:grid-cols-[1.15fr_0.85fr]">
          <div>
            <p className="mb-5 text-sm font-bold uppercase tracking-[0.3em] text-[#f4d27a]">
              Welcome to our official home
            </p>

            <h1 className="max-w-4xl text-5xl font-black leading-[0.95] sm:text-6xl lg:text-7xl">
              SET OF 2004
              <span className="mt-3 block text-[#f4d27a]">
                AMUSCO ALUMNI ASSOCIATION
              </span>
            </h1>

            <p className="mt-6 text-2xl font-semibold text-white">
              Together Then. Connected Forever.
            </p>

            <p className="mt-5 max-w-2xl text-base leading-8 text-white/75 sm:text-lg">
              From the classrooms of Ayedun Muslim Community College to
              different walks of life, the bond remains. We are reconnecting
              old friends, strengthening relationships, supporting one another
              and building a legacy that extends beyond our school years.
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

            <p className="mt-8 text-sm font-semibold tracking-[0.3em] text-white/60">
              UNITY • GROWTH • LOVE
            </p>
          </div>

          <div className="relative flex justify-center lg:justify-end">
            <div className="absolute text-[8rem] font-black text-white/[0.03] sm:text-[12rem] lg:text-[14rem]">
              2004
            </div>

            <div className="relative rounded-[2rem] border border-white/10 bg-white/[0.05] p-8 shadow-2xl backdrop-blur">
              <Image
                src="/logos/amusco-logo.png"
                alt="AMUSCO Set of 2004"
                width={360}
                height={360}
                className="h-auto w-full max-w-[340px]"
              />
            </div>
          </div>
        </div>
      </section>

      <section className="bg-white">
        <div className="mx-auto grid max-w-7xl gap-0 px-6 py-10 text-center md:grid-cols-3">
          <div className="border-b border-[#071a3d]/10 px-6 py-6 md:border-b-0 md:border-r">
            <p className="text-4xl font-black text-[#071a3d]">2004</p>
            <p className="mt-2 font-bold text-[#d9a441]">
              Our Graduation Year
            </p>
            <p className="mt-1 text-sm text-slate-500">
              Where this lifelong connection began.
            </p>
          </div>

          <div className="border-b border-[#071a3d]/10 px-6 py-6 md:border-b-0 md:border-r">
            <p className="text-4xl font-black text-[#071a3d]">20+ Years</p>
            <p className="mt-2 font-bold text-[#d9a441]">
              Of Friendship & Memories
            </p>
            <p className="mt-1 text-sm text-slate-500">
              Different journeys. One shared beginning.
            </p>
          </div>

          <div className="px-6 py-6">
            <p className="text-4xl font-black text-[#071a3d]">One Family</p>
            <p className="mt-2 font-bold text-[#d9a441]">
              One Shared Legacy
            </p>
            <p className="mt-1 text-sm text-slate-500">
              United by friendship, love and AMUSCO.
            </p>
          </div>
        </div>
      </section>

      <section className="bg-[#f8f6f1]">
        <div className="mx-auto grid max-w-7xl items-center gap-12 px-6 py-20 lg:grid-cols-2">
          <div>
            <p className="text-sm font-bold uppercase tracking-[0.25em] text-[#d9a441]">
              Who We Are
            </p>

            <h2 className="mt-4 text-4xl font-black leading-tight text-[#071a3d] sm:text-5xl">
              More Than Former Classmates
            </h2>

            <p className="mt-4 text-xl font-semibold text-[#0f2b5b]">
              One Set. One Family. One Continuing Story.
            </p>

            <p className="mt-6 text-base leading-8 text-slate-600">
              We are the Set of 2004 Alumni Association of Ayedun Muslim
              Community College, AMUSCO, brought together by a shared history
              and sustained by friendship, unity and a commitment to one
              another.
            </p>

            <p className="mt-4 text-base leading-8 text-slate-600">
              Years after leaving the classroom, our paths may have taken us
              into different professions, communities and parts of the world,
              but the relationships formed at AMUSCO continue to connect us.
            </p>

            <Link
              href="/about"
              className="mt-8 inline-flex rounded-full bg-[#071a3d] px-6 py-3 font-bold text-white hover:bg-[#0f2b5b]"
            >
              Discover Our Story →
            </Link>
          </div>

          <div className="relative">
            <div className="absolute -left-8 -top-8 h-28 w-28 rounded-full bg-[#d9a441]/20 blur-2xl" />
            <div className="absolute -bottom-8 -right-8 h-32 w-32 rounded-full bg-[#16a6a1]/20 blur-2xl" />

            <div className="relative overflow-hidden rounded-[2rem] border border-[#071a3d]/10 bg-white p-10 shadow-xl">
              <div className="flex min-h-[360px] flex-col items-center justify-center text-center">
                <Image
                  src="/logos/amusco-logo.png"
                  alt="AMUSCO Alumni Association"
                  width={190}
                  height={190}
                  className="h-auto w-[170px] sm:w-[190px]"
                />

                <p className="mt-7 text-5xl font-black text-[#071a3d]/10">
                  2004
                </p>

                <p className="mt-2 max-w-sm text-sm leading-7 text-slate-500">
                  Our shared journey began at Ayedun Muslim Community College
                  and continues through friendship, support and a common
                  commitment to our association.
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>

      <section className="bg-white">
        <div className="mx-auto max-w-7xl px-6 py-20">
          <div className="mx-auto max-w-3xl text-center">
            <p className="text-sm font-bold uppercase tracking-[0.25em] text-[#d9a441]">
              Our Purpose
            </p>

            <h2 className="mt-4 text-4xl font-black text-[#071a3d] sm:text-5xl">
              Why We Stay Connected
            </h2>

            <p className="mt-5 text-base leading-8 text-slate-600">
              Our association exists to strengthen relationships, support one
              another, create opportunities for growth and leave a meaningful
              legacy for those coming after us.
            </p>
          </div>

          <div className="mt-12 grid gap-6 md:grid-cols-2 xl:grid-cols-4">
            {[
              {
                letter: "R",
                title: "Reunite",
                bg: "bg-[#d9a441]/20",
                description:
                  "Reconnect classmates and preserve the friendships and memories that began at AMUSCO.",
              },
              {
                letter: "S",
                title: "Support",
                bg: "bg-[#16a6a1]/20",
                description:
                  "Stand with members through celebrations, challenges, welfare needs and important moments of life.",
              },
              {
                letter: "G",
                title: "Grow",
                bg: "bg-[#6f42c1]/20",
                description:
                  "Create opportunities for networking, collaboration, mentorship and personal development.",
              },
              {
                letter: "G",
                title: "Give Back",
                bg: "bg-[#c23b8f]/20",
                description:
                  "Contribute meaningfully to our alma mater and make a positive impact on the wider community.",
              },
            ].map((item) => (
              <article
                key={item.title}
                className="rounded-[1.5rem] border border-[#071a3d]/10 bg-[#f8f6f1] p-7 transition hover:-translate-y-1 hover:shadow-xl"
              >
                <div
                  className={`flex h-12 w-12 items-center justify-center rounded-full ${item.bg} text-xl font-black text-[#071a3d]`}
                >
                  {item.letter}
                </div>

                <h3 className="mt-6 text-2xl font-black text-[#071a3d]">
                  {item.title}
                </h3>

                <p className="mt-3 leading-7 text-slate-600">
                  {item.description}
                </p>
              </article>
            ))}
          </div>
        </div>
      </section>

      <section className="bg-[#071a3d] text-white">
        <div className="mx-auto max-w-7xl px-6 py-20">
          <div className="flex flex-col justify-between gap-6 lg:flex-row lg:items-end">
            <div className="max-w-3xl">
              <p className="text-sm font-bold uppercase tracking-[0.25em] text-[#f4d27a]">
                Events & Reunions
              </p>

              <h2 className="mt-4 text-4xl font-black sm:text-5xl">
                Coming Together Again
              </h2>

              <p className="mt-5 text-base leading-8 text-white/70">
                Every gathering is another opportunity to reconnect, celebrate,
                make decisions together and strengthen the bond we share.
              </p>
            </div>

            <Link
              href="/events"
              className="inline-flex w-fit rounded-full border border-white/30 px-6 py-3 font-bold text-white hover:border-[#d9a441] hover:text-[#f4d27a]"
            >
              View All Events →
            </Link>
          </div>

          <div className="mt-12 grid gap-6 lg:grid-cols-3">
            {events.map((event) => (
              <article
                key={event.title}
                className="rounded-[1.75rem] border border-white/10 bg-white/[0.06] p-7 backdrop-blur transition hover:-translate-y-1 hover:bg-white/[0.09]"
              >
                <div className="flex h-12 w-12 items-center justify-center rounded-full bg-[#d9a441] font-black text-[#071a3d]">
                  E
                </div>

                <h3 className="mt-6 text-2xl font-black">{event.title}</h3>

                <p className="mt-4 leading-7 text-white/65">
                  {event.description}
                </p>

                <div className="mt-6 space-y-3 border-t border-white/10 pt-5 text-sm">
                  <div className="flex justify-between gap-5">
                    <span className="font-semibold text-[#f4d27a]">Date</span>
                    <span className="text-right text-white/70">{event.date}</span>
                  </div>

                  <div className="flex justify-between gap-5">
                    <span className="font-semibold text-[#f4d27a]">Time</span>
                    <span className="text-right text-white/70">{event.time}</span>
                  </div>

                  <div className="flex justify-between gap-5">
                    <span className="font-semibold text-[#f4d27a]">Venue</span>
                    <span className="text-right text-white/70">
                      {event.venue}
                    </span>
                  </div>
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>

      <section className="bg-[#f8f6f1]">
        <div className="mx-auto max-w-7xl px-6 py-20">
          <div className="mx-auto max-w-3xl text-center">
            <p className="text-sm font-bold uppercase tracking-[0.25em] text-[#d9a441]">
              Projects & Impact
            </p>

            <h2 className="mt-4 text-4xl font-black text-[#071a3d] sm:text-5xl">
              Building a Legacy Together
            </h2>

            <p className="mt-5 text-base leading-8 text-slate-600">
              Our friendship should leave something meaningful behind. Through
              collective effort, we can support our members, contribute to our
              alma mater and positively influence our community.
            </p>
          </div>

          <div className="mt-12 grid gap-6 lg:grid-cols-3">
            {projects.map((project, index) => (
              <article
                key={project.title}
                className="group overflow-hidden rounded-[1.75rem] border border-[#071a3d]/10 bg-white shadow-sm transition hover:-translate-y-1 hover:shadow-xl"
              >
                <div className="relative flex min-h-[220px] items-center justify-center overflow-hidden bg-[#071a3d]">
                  <div className="absolute -left-14 top-4 h-40 w-40 rounded-full bg-[#6f42c1]/25 blur-3xl" />
                  <div className="absolute -right-12 bottom-0 h-40 w-40 rounded-full bg-[#16a6a1]/20 blur-3xl" />

                  <div className="relative text-center">
                    <p className="text-7xl font-black text-white/[0.07]">
                      0{index + 1}
                    </p>

                    <div className="mx-auto -mt-5 flex h-14 w-14 items-center justify-center rounded-full bg-[#d9a441] text-xl font-black text-[#071a3d]">
                      {project.title.charAt(0)}
                    </div>
                  </div>
                </div>

                <div className="p-7">
                  <span className="inline-flex rounded-full bg-[#071a3d]/5 px-3 py-1 text-xs font-black tracking-wide text-[#071a3d]">
                    {project.status}
                  </span>

                  <h3 className="mt-5 text-2xl font-black text-[#071a3d]">
                    {project.title}
                  </h3>

                  <p className="mt-3 leading-7 text-slate-600">
                    {project.description}
                  </p>
                </div>
              </article>
            ))}
          </div>

          <div className="mt-10 text-center">
            <Link
              href="/projects"
              className="inline-flex rounded-full bg-[#071a3d] px-7 py-3.5 font-bold text-white hover:bg-[#0f2b5b]"
            >
              Explore Our Projects →
            </Link>
          </div>
        </div>
      </section>

      <section className="bg-white">
        <div className="mx-auto grid max-w-7xl items-center gap-12 px-6 py-20 lg:grid-cols-[0.9fr_1.1fr]">
          <div className="relative overflow-hidden rounded-[2rem] bg-[#071a3d] p-10 text-center shadow-xl">
            <div className="mx-auto flex h-48 w-48 items-center justify-center rounded-full border-4 border-[#d9a441]/50 bg-white/[0.08]">
              <span className="text-7xl font-black text-white/20">?</span>
            </div>

            <p className="mt-6 text-sm font-bold uppercase tracking-[0.25em] text-[#f4d27a]">
              Member Photo
            </p>

            <p className="mt-2 text-sm leading-7 text-white/60">
              A genuine member photograph will appear here when the first
              spotlight profile is selected.
            </p>
          </div>

          <div>
            <p className="text-sm font-bold uppercase tracking-[0.25em] text-[#d9a441]">
              Member Spotlight
            </p>

            <h2 className="mt-4 text-4xl font-black text-[#071a3d] sm:text-5xl">
              Celebrating Our Own
            </h2>

            <p className="mt-5 text-xl font-semibold text-[#0f2b5b]">
              Every member has a story worth recognising.
            </p>

            <p className="mt-6 text-base leading-8 text-slate-600">
              Our Member Spotlight will celebrate members of the Set of 2004
              for their journeys, achievements, service, resilience,
              entrepreneurship, professional growth and contributions to
              society.
            </p>

            <Link
              href="/members"
              className="mt-8 inline-flex rounded-full bg-[#071a3d] px-6 py-3 font-bold text-white hover:bg-[#0f2b5b]"
            >
              Explore Member Stories →
            </Link>
          </div>
        </div>
      </section>

      <section className="bg-[#f8f6f1]">
        <div className="mx-auto max-w-7xl px-6 py-20">
          <div className="flex flex-col justify-between gap-6 lg:flex-row lg:items-end">
            <div className="max-w-3xl">
              <p className="text-sm font-bold uppercase tracking-[0.25em] text-[#d9a441]">
                Latest News
              </p>

              <h2 className="mt-4 text-4xl font-black text-[#071a3d] sm:text-5xl">
                What&apos;s Happening in Our Family?
              </h2>

              <p className="mt-5 text-base leading-8 text-slate-600">
                Stay connected with important association updates, member
                milestones, meetings, celebrations and official announcements.
              </p>
            </div>

            <Link
              href="/news"
              className="inline-flex w-fit rounded-full border border-[#071a3d]/20 px-6 py-3 font-bold text-[#071a3d] hover:bg-[#071a3d] hover:text-white"
            >
              View All News →
            </Link>
          </div>

          <div className="mt-12 grid gap-6 lg:grid-cols-3">
            {newsItems.map((item, index) => (
              <article
                key={item.title}
                className="rounded-[1.75rem] border border-[#071a3d]/10 bg-white p-7 shadow-sm transition hover:-translate-y-1 hover:shadow-xl"
              >
                <div className="flex items-center justify-between">
                  <span className="rounded-full bg-[#d9a441]/15 px-3 py-1 text-xs font-black uppercase tracking-wide text-[#9a6c10]">
                    {item.category}
                  </span>

                  <span className="text-4xl font-black text-[#071a3d]/5">
                    0{index + 1}
                  </span>
                </div>

                <h3 className="mt-6 text-2xl font-black text-[#071a3d]">
                  {item.title}
                </h3>

                <p className="mt-3 leading-7 text-slate-600">
                  {item.description}
                </p>
              </article>
            ))}
          </div>
        </div>
      </section>

      <section className="overflow-hidden bg-[#071a3d] text-white">
        <div className="mx-auto max-w-7xl px-6 py-20">
          <div className="mx-auto max-w-3xl text-center">
            <p className="text-sm font-bold uppercase tracking-[0.25em] text-[#f4d27a]">
              Memories & Gallery
            </p>

            <h2 className="mt-4 text-4xl font-black sm:text-5xl">
              The Memories That Made Us
            </h2>

            <p className="mt-5 text-base leading-8 text-white/70">
              Our story is not only in photographs. It is also in the jokes,
              experiences, places, expressions and little moments that only
              members of our set can truly understand.
            </p>
          </div>

          <div className="mt-12 grid gap-6 md:grid-cols-2 xl:grid-cols-4">
            {memories.map((memory, index) => (
              <article
                key={memory.title}
                className="rounded-[1.75rem] border border-white/10 bg-white/[0.06] p-7 transition hover:-translate-y-1 hover:bg-white/[0.09]"
              >
                <p className="text-5xl font-black text-[#f4d27a]/20">
                  0{index + 1}
                </p>

                <h3 className="mt-5 text-2xl font-black">{memory.title}</h3>

                <p className="mt-3 leading-7 text-white/65">
                  {memory.description}
                </p>
              </article>
            ))}
          </div>

          <div className="mt-14 rounded-[2rem] border border-[#d9a441]/20 bg-[#d9a441]/10 p-8 sm:p-10">
            <p className="text-sm font-bold uppercase tracking-[0.25em] text-[#f4d27a]">
              Remember When?
            </p>

            <h3 className="mt-4 text-3xl font-black sm:text-4xl">
              Before smartphones took over the world...
            </h3>

            <p className="mt-5 max-w-4xl text-lg leading-8 text-white/75">
              There was a time when owning a mobile phone itself was something
              special. The Nokia 3310 era carried its own stories, jokes and
              unforgettable expressions.
            </p>

            <div className="mt-7 rounded-[1.5rem] border border-white/10 bg-[#071a3d]/50 p-6">
              <p className="text-2xl font-black text-[#f4d27a]">
                “Tan na s&apos;obe?”
              </p>

              <p className="mt-2 text-lg text-white/70">
                Lighten the soup with torchlight.
              </p>
            </div>
          </div>

          <div className="mt-10 text-center">
            <Link
              href="/gallery"
              className="inline-flex rounded-full bg-[#d9a441] px-7 py-3.5 font-bold text-[#071a3d] hover:bg-[#f4d27a]"
            >
              Explore Gallery →
            </Link>
          </div>
        </div>
      </section>

      <section className="bg-white">
        <div className="mx-auto max-w-7xl px-6 py-20">
          <div className="mx-auto max-w-3xl text-center">
            <p className="text-sm font-bold uppercase tracking-[0.25em] text-[#d9a441]">
              Welfare & Support
            </p>

            <h2 className="mt-4 text-4xl font-black text-[#071a3d] sm:text-5xl">
              We Stand With One Another
            </h2>

            <p className="mt-5 text-base leading-8 text-slate-600">
              Beyond reunions and memories, our association exists to support
              members through life&apos;s important moments.
            </p>
          </div>

          <div className="mt-12 grid gap-6 md:grid-cols-2 xl:grid-cols-4">
            {welfareItems.map((item, index) => (
              <article
                key={item.title}
                className="rounded-[1.5rem] border border-[#071a3d]/10 bg-[#f8f6f1] p-7 transition hover:-translate-y-1 hover:shadow-xl"
              >
                <div className="flex h-12 w-12 items-center justify-center rounded-full bg-[#d9a441]/15 text-sm font-black text-[#071a3d]">
                  0{index + 1}
                </div>

                <h3 className="mt-6 text-2xl font-black text-[#071a3d]">
                  {item.title}
                </h3>

                <p className="mt-3 leading-7 text-slate-600">
                  {item.description}
                </p>
              </article>
            ))}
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
            Join the Association
          </p>

          <h2 className="mt-5 text-4xl font-black leading-tight sm:text-5xl lg:text-6xl">
            You Were Part of the Story.
            <span className="block text-[#f4d27a]">
              Remain Part of the Family.
            </span>
          </h2>

          <p className="mx-auto mt-6 max-w-3xl text-lg leading-8 text-white/70">
            If you belonged to the 2004 Set of Ayedun Muslim Community College,
            your place in this family remains yours.
          </p>

          <div className="mt-9 flex flex-wrap justify-center gap-4">
            <Link
              href="/register"
              className="rounded-full bg-[#d9a441] px-8 py-4 font-black text-[#071a3d] hover:bg-[#f4d27a]"
            >
              Join the Association
            </Link>

            <Link
              href="/login"
              className="rounded-full border border-white/30 px-8 py-4 font-black text-white hover:border-[#d9a441] hover:text-[#f4d27a]"
            >
              Already a Member? Sign In
            </Link>
          </div>
        </div>
      </section>

      <SiteFooter />
    </main>
  );
}