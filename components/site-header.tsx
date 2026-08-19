"use client";

import Image from "next/image";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { useState } from "react";

const navigation = [
  { label: "Home", href: "/" },
  { label: "About Us", href: "/about" },
  { label: "Members", href: "/members" },
  { label: "Executives", href: "/executives" },
  { label: "Events", href: "/events" },
  { label: "Projects", href: "/projects" },
  { label: "Gallery", href: "/gallery" },
  { label: "News", href: "/news" },
  { label: "Contact", href: "/contact" },
];

export default function SiteHeader() {
  const pathname = usePathname();
  const [menuOpen, setMenuOpen] = useState(false);

  const isActive = (href: string) => {
    if (href === "/") {
      return pathname === "/";
    }

    return pathname.startsWith(href);
  };

  const closeMenu = () => {
    setMenuOpen(false);
  };

  return (
    <header className="sticky top-0 z-50 border-b border-white/10 bg-[#071a3d]/95 backdrop-blur">
      <div className="mx-auto flex max-w-[1500px] items-center justify-between gap-4 px-4 py-3 lg:px-6">
        <Link
          href="/"
          className="flex min-w-0 items-center gap-3"
          onClick={closeMenu}
        >
          <Image
            src="/logos/amusco-logo.png"
            alt="AMUSCO Set of 2004 Alumni Association logo"
            width={54}
            height={54}
            className="shrink-0 rounded-full"
            priority
          />

          <div className="min-w-0 leading-tight text-white">
            <p className="text-sm font-bold tracking-wide text-[#f4d27a]">
              SET OF 2004
            </p>

            <p className="hidden truncate text-sm font-semibold sm:block">
              AMUSCO ALUMNI ASSOCIATION
            </p>

            <p className="hidden text-[11px] text-white/65 lg:block">
              Ayedun Muslim Community College
            </p>
          </div>
        </Link>

        <nav className="hidden flex-1 items-center justify-center gap-3 lg:flex xl:gap-4">
          {navigation.map((item) => (
            <Link
              key={item.label}
              href={item.href}
              className={
                isActive(item.href)
                  ? "whitespace-nowrap text-xs font-bold text-[#f4d27a] xl:text-sm"
                  : "whitespace-nowrap text-xs font-medium text-white/80 hover:text-[#f4d27a] xl:text-sm"
              }
            >
              {item.label}
            </Link>
          ))}
        </nav>

        <div className="flex shrink-0 items-center gap-2">
          <Link
            href="/login"
            className="hidden rounded-full bg-[#d9a441] px-4 py-2.5 text-xs font-bold text-[#071a3d] hover:bg-[#f4d27a] sm:inline-flex xl:px-5 xl:text-sm"
          >
            Member Login
          </Link>

          <button
            type="button"
            onClick={() => setMenuOpen((current) => !current)}
            aria-label="Toggle navigation menu"
            aria-expanded={menuOpen}
            className="flex h-11 w-11 items-center justify-center rounded-full border border-white/20 text-white hover:border-[#d9a441] hover:text-[#f4d27a] lg:hidden"
          >
            <span className="relative block h-5 w-5">
              <span
                className={`absolute left-0 top-0.5 h-0.5 w-5 bg-current transition ${
                  menuOpen ? "translate-y-2 rotate-45" : ""
                }`}
              />

              <span
                className={`absolute left-0 top-2.5 h-0.5 w-5 bg-current transition ${
                  menuOpen ? "opacity-0" : ""
                }`}
              />

              <span
                className={`absolute left-0 top-[18px] h-0.5 w-5 bg-current transition ${
                  menuOpen ? "-translate-y-2 -rotate-45" : ""
                }`}
              />
            </span>
          </button>
        </div>
      </div>

      {menuOpen && (
        <div className="border-t border-white/10 bg-[#071a3d] lg:hidden">
          <div className="mx-auto max-w-[1500px] px-4 py-5">
            <nav className="grid gap-2">
              {navigation.map((item) => (
                <Link
                  key={item.label}
                  href={item.href}
                  onClick={closeMenu}
                  className={
                    isActive(item.href)
                      ? "rounded-xl bg-[#d9a441]/15 px-4 py-3 font-bold text-[#f4d27a]"
                      : "rounded-xl px-4 py-3 font-medium text-white/80 hover:bg-white/[0.05] hover:text-[#f4d27a]"
                  }
                >
                  {item.label}
                </Link>
              ))}
            </nav>

            <Link
              href="/login"
              onClick={closeMenu}
              className="mt-4 flex w-full items-center justify-center rounded-xl bg-[#d9a441] px-5 py-3.5 font-bold text-[#071a3d] hover:bg-[#f4d27a] sm:hidden"
            >
              Member Login
            </Link>
          </div>
        </div>
      )}
    </header>
  );
}