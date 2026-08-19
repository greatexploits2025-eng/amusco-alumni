import Image from "next/image";
import Link from "next/link";

export default function SiteFooter() {
  return (
    <footer className="bg-[#041127] text-white">
      <div className="mx-auto grid max-w-7xl gap-12 px-6 py-16 lg:grid-cols-[1.4fr_1fr_1fr_1fr]">
        <div>
          <div className="flex items-center gap-4">
            <Image
              src="/logos/amusco-logo.png"
              alt="AMUSCO Set of 2004 Alumni Association"
              width={74}
              height={74}
              className="rounded-full"
            />

            <div>
              <p className="font-black text-[#f4d27a]">SET OF 2004</p>
              <p className="font-bold">AMUSCO ALUMNI ASSOCIATION</p>
              <p className="mt-1 text-sm text-white/50">
                Ayedun Muslim Community College
              </p>
            </div>
          </div>

          <p className="mt-6 max-w-sm text-sm leading-7 text-white/55">
            Reconnecting classmates, strengthening relationships, supporting
            one another and preserving the shared legacy of the AMUSCO Set of
            2004.
          </p>

          <p className="mt-6 text-sm font-bold tracking-[0.25em] text-[#f4d27a]">
            UNITY • GROWTH • LOVE
          </p>
        </div>

        <div>
          <h3 className="font-black text-[#f4d27a]">Quick Links</h3>

          <div className="mt-5 space-y-3 text-sm text-white/60">
            <Link href="/about" className="block hover:text-white">
              About Us
            </Link>

            <Link href="/executives" className="block hover:text-white">
              Executives
            </Link>

            <Link href="/members" className="block hover:text-white">
              Members
            </Link>

            <Link href="/events" className="block hover:text-white">
              Events
            </Link>

            <Link href="/projects" className="block hover:text-white">
              Projects
            </Link>

            <Link href="/gallery" className="block hover:text-white">
              Gallery
            </Link>
          </div>
        </div>

        <div>
          <h3 className="font-black text-[#f4d27a]">Members</h3>

          <div className="mt-5 space-y-3 text-sm text-white/60">
            <Link href="/login" className="block hover:text-white">
              Member Login
            </Link>

            <Link href="/register" className="block hover:text-white">
              Register
            </Link>

            <Link href="/members" className="block hover:text-white">
              Member Directory
            </Link>

            <span className="block">My Profile</span>
            <span className="block">Dues & Contributions</span>
          </div>
        </div>

        <div>
          <h3 className="font-black text-[#f4d27a]">Resources</h3>

          <div className="mt-5 space-y-3 text-sm text-white/60">
            <span className="block">Constitution</span>

            <Link href="/news" className="block hover:text-white">
              News
            </Link>

            <Link href="/contact" className="block hover:text-white">
              Contact Us
            </Link>

            <span className="block">Privacy Policy</span>
          </div>
        </div>
      </div>

      <div className="border-t border-white/10">
        <div className="mx-auto flex max-w-7xl flex-col gap-3 px-6 py-6 text-sm text-white/45 sm:flex-row sm:items-center sm:justify-between">
          <p>
            © 2026 AMUSCO Set of 2004 Alumni Association. All rights reserved.
          </p>

          <p>Ayedun Muslim Community College</p>
        </div>
      </div>
    </footer>
  );
}