"use client";

import Image from "next/image";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useState } from "react";
import { navLinks, siteConfig } from "@/lib/data";

export function Navbar() {
  const pathname = usePathname();
  const [isOpen, setIsOpen] = useState(false);
  const [isScrolled, setIsScrolled] = useState(false);
  const [previousPathname, setPreviousPathname] = useState(pathname);
  const onApplication = pathname === "/become-a-driver";
  // Native fragment navigation also moves keyboard focus to the form.
  const DriverLink = onApplication ? "a" : Link;
  const driverHref = onApplication ? "#application" : "/become-a-driver";
  const driverLabel = onApplication ? "Apply Now" : "Owner Operators";

  if (pathname !== previousPathname) {
    setPreviousPathname(pathname);
    setIsOpen(false);
  }

  useEffect(() => {
    const onScroll = () => setIsScrolled(window.scrollY > 8);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    function close(event: KeyboardEvent) {
      if (event.key === "Escape" && isOpen) {
        setIsOpen(false);
        document.querySelector<HTMLButtonElement>('[aria-controls="mobile-menu"]')?.focus();
      }
    }
    window.addEventListener("keydown", close);
    document.body.style.overflow = isOpen ? "hidden" : "";
    return () => {
      window.removeEventListener("keydown", close);
      document.body.style.overflow = "";
    };
  }, [isOpen]);

  // Pages without a dark hero start on a light background, so the
  // transparent navbar (white text) would be unreadable there.
  const hasNoHero =
    pathname.startsWith("/become-a-driver") || pathname.startsWith("/blog/") || pathname.startsWith("/careers/") || pathname.endsWith("/thank-you") || pathname === "/privacy-policy" || pathname.startsWith("/apply-for-dispatch");

  return (
    <header
      className={`fixed inset-x-0 top-0 z-50 transition-colors duration-300 ${
        isScrolled || isOpen || hasNoHero
          ? "bg-navy-950/95 shadow-lg shadow-navy-950/20 backdrop-blur"
          : "bg-gradient-to-b from-navy-950/80 to-transparent"
      }`}
    >
      <nav
        aria-label="Primary"
        className="container-page flex h-20 items-center justify-between"
      >
        <Link href="/" className="flex items-center gap-2.5">
          <Image
            src="/images/yopo-logo.png"
            alt="Yopo Expedite"
            width={140}
            height={140}
            loading="eager"
            className="h-16 w-16 rounded-lg"
          />
        </Link>

        <div className="hidden items-center gap-5 lg:flex xl:gap-10">
          <ul className="flex items-center gap-4 xl:gap-8">
            {navLinks.map((link) => {
              const isActive =
                link.href === "/"
                  ? pathname === "/"
                  : pathname.startsWith(link.href);
              return (
                <li key={link.href}>
                  <Link
                    href={link.href}
                    aria-current={isActive ? "page" : undefined}
                    className={`text-sm font-medium tracking-wide transition-colors duration-200 ${
                      isActive
                        ? "text-purple-400"
                        : "text-navy-100 hover:text-white"
                    }`}
                  >
                    {link.label}
                  </Link>
                </li>
              );
            })}
          </ul>
          <div className="flex items-center gap-3">
            <DriverLink
              href={driverHref}
              className="inline-flex items-center justify-center rounded-full bg-purple-500 px-6 py-2.5 text-sm font-semibold tracking-wide text-white transition-all duration-300 hover:bg-purple-600 hover:shadow-lg hover:shadow-purple-500/25"
            >
              {driverLabel}
            </DriverLink>
            <Link
              href="/apply-for-dispatch"
              className="inline-flex items-center justify-center rounded-full bg-white px-5 py-2.5 text-sm font-semibold tracking-wide text-navy-950 transition-all duration-300 hover:bg-purple-100 hover:shadow-lg hover:shadow-white/20"
            >
              Apply for Dispatch
            </Link>
          </div>
        </div>

        <DriverLink
          href={driverHref}
          onClick={() => setIsOpen(false)}
          className="inline-flex min-h-11 items-center rounded-full bg-purple-500 px-4 text-sm font-semibold text-white hover:bg-purple-600 lg:hidden"
        >
          {driverLabel}
        </DriverLink>
        <button
          type="button"
          onClick={() => setIsOpen((prev) => !prev)}
          aria-expanded={isOpen}
          aria-controls="mobile-menu"
          aria-label={isOpen ? "Close menu" : "Open menu"}
          className="relative z-50 flex h-10 w-10 items-center justify-center rounded-full text-white lg:hidden"
        >
          <span className="sr-only">{isOpen ? "Close menu" : "Open menu"}</span>
          <div className="flex h-4 w-6 flex-col justify-between">
            <span
              className={`h-0.5 w-full origin-left bg-current transition-transform duration-300 ${
                isOpen ? "translate-y-[7px] rotate-45" : ""
              }`}
            />
            <span
              className={`h-0.5 w-full bg-current transition-opacity duration-300 ${
                isOpen ? "opacity-0" : "opacity-100"
              }`}
            />
            <span
              className={`h-0.5 w-full origin-left bg-current transition-transform duration-300 ${
                isOpen ? "-translate-y-[7px] -rotate-45" : ""
              }`}
            />
          </div>
        </button>
      </nav>

      <div
        id="mobile-menu"
        inert={!isOpen}
        className={`grid overflow-hidden transition-[grid-template-rows] duration-300 ease-out lg:hidden ${
          isOpen ? "grid-rows-[1fr]" : "grid-rows-[0fr]"
        }`}
      >
        <div className="max-h-[80dvh] overflow-y-auto">
          <div className="container-page flex flex-col gap-1 border-t border-white/10 pb-8 pt-4">
            {navLinks.map((link) => {
              const isActive =
                link.href === "/"
                  ? pathname === "/"
                  : pathname.startsWith(link.href);
              return (
                <Link
                  key={link.href}
                  href={link.href}
                  aria-current={isActive ? "page" : undefined}
                  className={`rounded-lg px-3 py-3 text-base font-medium transition-colors ${
                    isActive
                      ? "bg-white/5 text-purple-400"
                      : "text-navy-100 hover:bg-white/5 hover:text-white"
                  }`}
                >
                  {link.label}
                </Link>
              );
            })}
            <Link
              href="/apply-for-dispatch"
              className="mt-2 inline-flex items-center justify-center rounded-full bg-white px-6 py-3 text-sm font-semibold text-navy-950 transition-colors hover:bg-purple-100"
            >
              Apply for Dispatch
            </Link>
            <p className="mt-4 text-xs text-navy-300">
              {siteConfig.phone} &middot; {siteConfig.hoursShort}
            </p>
          </div>
        </div>
      </div>
    </header>
  );
}
