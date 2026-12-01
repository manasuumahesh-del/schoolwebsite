"use client";
import Image from "next/image";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { ChevronDown, Menu, X } from "lucide-react";
import clsx from "clsx";
import { NAV, SCHOOL } from "@/lib/site";

export function Navbar() {
  const pathname = usePathname();
  const [scrolled, setScrolled] = useState(false);
  const [open, setOpen] = useState(false);
  const [openSub, setOpenSub] = useState<string | null>(null);
  const overHero = pathname === "/" && !scrolled;

  useEffect(() => {
    const on = () => setScrolled(window.scrollY > 40);
    on();
    window.addEventListener("scroll", on, { passive: true });
    return () => window.removeEventListener("scroll", on);
  }, []);
  useEffect(() => setOpen(false), [pathname]);
  useEffect(() => {
    document.body.style.overflow = open ? "hidden" : "";
  }, [open]);

  const isActive = (href: string) => (href === "/" ? pathname === "/" : pathname.startsWith(href));

  return (
    <header
      className={clsx(
        "sticky top-0 z-40 transition-all duration-500",
        overHero ? "bg-transparent" : "bg-white/90 shadow-[0_1px_0_rgba(11,26,66,.08)] backdrop-blur-xl",
        pathname === "/" && "-mb-[76px] md:-mb-[84px]",
      )}
    >
      <nav className="container flex h-[76px] items-center justify-between md:h-[84px]" aria-label="Main">
        <Link href="/" className="group flex items-center gap-3" aria-label={`${SCHOOL.name} home`}>
          <Image src="/images/logo.png" alt="" width={52} height={52} priority
            className="h-11 w-11 rounded-full ring-2 ring-gold-400/70 transition-transform duration-500 group-hover:rotate-[8deg] md:h-[52px] md:w-[52px]" />
          <span className="leading-tight">
            <span className={clsx("block font-display text-[17px] font-semibold tracking-tight md:text-[19px]", overHero ? "text-white" : "text-navy-900")}>
              Shanthinikethana
            </span>
            <span className={clsx("block text-[12px] font-medium", overHero ? "text-gold-300" : "text-gold-600")}>
              Vidya Mandir · Bengaluru
            </span>
          </span>
        </Link>

        <ul className="hidden items-center gap-1 lg:flex">
          {NAV.map((item) => (
            <li key={item.href} className="group relative">
              <Link
                href={item.href}
                className={clsx(
                  "relative flex items-center gap-1 rounded-full px-3.5 py-2 text-[14.5px] font-medium transition-colors",
                  overHero ? "text-white/90 hover:text-white" : "text-navy-800 hover:text-navy-950",
                )}
              >
                {item.label}
                {item.children && <ChevronDown className="h-3.5 w-3.5 opacity-60 transition-transform group-hover:rotate-180" aria-hidden />}
                {isActive(item.href) && (
                  <motion.span layoutId="nav-pill" className="absolute inset-x-3 -bottom-0.5 h-[2px] rounded-full bg-gold-400" />
                )}
              </Link>
              {item.children && (
                <div className="invisible absolute left-1/2 top-full w-60 -translate-x-1/2 translate-y-2 pt-3 opacity-0 transition-all duration-300 group-hover:visible group-hover:translate-y-0 group-hover:opacity-100 group-focus-within:visible group-focus-within:opacity-100">
                  <ul className="overflow-hidden rounded-2xl bg-white p-2 shadow-soft ring-1 ring-navy-100">
                    {item.children.map((c) => (
                      <li key={c.href}>
                        <Link href={c.href} className="block rounded-xl px-4 py-2.5 text-sm text-navy-700 transition hover:bg-navy-50 hover:text-navy-950 hover:pl-5">
                          {c.label}
                        </Link>
                      </li>
                    ))}
                  </ul>
                </div>
              )}
            </li>
          ))}
        </ul>

        <div className="flex items-center gap-2">
          <Link href="/admissions#enquiry" className="btn-gold hidden !px-5 !py-2.5 sm:inline-flex">Apply now</Link>
          <button
            onClick={() => setOpen((v) => !v)}
            className={clsx("grid h-11 w-11 place-items-center rounded-full lg:hidden", overHero ? "text-white bg-white/10" : "text-navy-900 bg-navy-50")}
            aria-label={open ? "Close menu" : "Open menu"}
            aria-expanded={open}
          >
            {open ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
          </button>
        </div>
      </nav>

      <AnimatePresence>
        {open && (
          <motion.div
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: "calc(100dvh - 76px)" }}
            exit={{ opacity: 0, height: 0 }}
            transition={{ duration: 0.35, ease: [0.22, 1, 0.36, 1] }}
            className="overflow-y-auto bg-navy-950 lg:hidden"
          >
            <ul className="container space-y-1 py-6">
              {NAV.map((item, i) => (
                <motion.li key={item.href} initial={{ opacity: 0, x: -16 }} animate={{ opacity: 1, x: 0 }} transition={{ delay: 0.04 * i }}>
                  <div className="flex items-center justify-between">
                    <Link href={item.href} className={clsx("block py-3 font-display text-2xl", isActive(item.href) ? "text-gold-300" : "text-white")}>
                      {item.label}
                    </Link>
                    {item.children && (
                      <button onClick={() => setOpenSub(openSub === item.href ? null : item.href)} className="p-3 text-white/70" aria-label={`Show ${item.label} sections`}>
                        <ChevronDown className={clsx("h-5 w-5 transition", openSub === item.href && "rotate-180")} />
                      </button>
                    )}
                  </div>
                  {item.children && openSub === item.href && (
                    <ul className="mb-2 border-l border-white/15 pl-4">
                      {item.children.map((c) => (
                        <li key={c.href}><Link href={c.href} onClick={() => setOpen(false)} className="block py-2 text-navy-100/80">{c.label}</Link></li>
                      ))}
                    </ul>
                  )}
                </motion.li>
              ))}
              <li className="pt-6">
                <Link href="/admissions#enquiry" className="btn-gold w-full">Apply now</Link>
              </li>
            </ul>
          </motion.div>
        )}
      </AnimatePresence>
    </header>
  );
}
