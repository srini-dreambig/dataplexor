"use client";

import Image from "next/image";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useRef, useState } from "react";
import { Logo } from "@/components/Logo";
import { Arrow, ArrowBox, Container, Label, buttonClasses } from "@/components/ui";
import type { Menu, MenuFocus } from "@/lib/menu";
import { ProductMark } from "@/components/ProductLogo";

function Chevron({ open = false }: { open?: boolean }) {
  return (
    <svg
      viewBox="0 0 12 12"
      className={`h-3 w-3 transition-transform duration-150 ${open ? "rotate-180" : ""}`}
      fill="none"
      aria-hidden
    >
      <path d="M2 4.25 6 8l4-3.75" stroke="currentColor" strokeWidth="1.7" strokeLinecap="square" />
    </svg>
  );
}

function CalendarIcon() {
  return (
    <svg viewBox="0 0 20 20" className="h-5 w-5 flex-none" fill="none" aria-hidden>
      <path d="M3.5 5h13v11.5h-13zM3.5 8.5h13M7 3v3M13 3v3" stroke="currentColor" strokeWidth="1.5" />
      <path d="M11 11.5h3v3h-3z" fill="currentColor" />
    </svg>
  );
}

/** The "In focus" plate: an abstract render with the item's name set over it. */
function FocusPlate({ focus }: { focus: MenuFocus }) {
  return (
    <div className="relative isolate flex aspect-[16/9] flex-col justify-between overflow-hidden bg-ink text-white">
      {focus.image ? (
        <>
          <Image src={focus.image} alt="" fill sizes="420px" className="-z-20 object-cover" />
          <div
            className="absolute inset-0 -z-10 bg-[linear-gradient(180deg,rgba(12,14,20,0.55)_0%,rgba(12,14,20,0.2)_55%,rgba(12,14,20,0.75)_100%)]"
            aria-hidden
          />
        </>
      ) : null}
      <div className="px-5 pt-4">
        {focus.plate.small ? (
          <p className="text-[12px] uppercase tracking-[0.09em] text-white/75">
            {focus.plate.small}
          </p>
        ) : null}
        <div className="mt-3 flex items-center gap-4">
          {focus.mark ? (
            <ProductMark slug={focus.mark} name={focus.plate.big} size="md" dark />
          ) : null}
          <p
            className={`display figures leading-[1.05] ${
              focus.mark || focus.plate.big.length > 12
                ? "text-[clamp(1.5rem,2.3vw,2.1rem)]"
                : focus.plate.big.length > 6
                  ? "text-[clamp(1.9rem,3vw,2.75rem)]"
                  : "text-[clamp(2.75rem,4.4vw,4.25rem)]"
            }`}
          >
            {focus.plate.big}
          </p>
        </div>
      </div>
      <p className="px-5 pb-4 text-[14px] font-medium">{focus.kicker}</p>
    </div>
  );
}

function MenuPanel({ menu, onNavigate }: { menu: Menu; onNavigate: () => void }) {
  const items = menu.items ?? [];
  const wide = true;
  const primary = buttonClasses("primary");

  return (
    <div
      id={`menu-${menu.label}`}
      className="menu-in absolute inset-x-0 top-full max-h-[calc(100vh-72px)] overflow-y-auto border-t border-rule bg-paper shadow-[0_28px_56px_-28px_rgba(12,14,20,0.35)]"
    >
      <Container>
        <div
          className={`grid ${
            wide
              ? "grid-cols-[minmax(0,2fr)_minmax(0,0.9fr)]"
              : "grid-cols-[minmax(0,1fr)_minmax(0,1fr)_minmax(0,0.9fr)]"
          }`}
        >
          {/* Discover */}
          <div className="py-11 pr-10">
            <Label>Discover</Label>
            <ul className={`mt-7 ${items.length > 4 ? "grid grid-cols-2 gap-x-12" : ""}`}>
              {items.map((item) => (
                <li key={item.href}>
                  <Link
                    href={item.href}
                    onClick={onNavigate}
                    className="group flex items-center justify-between gap-6 py-[13px]"
                  >
                    <span className="flex min-w-0 items-center gap-4">
                      {item.mark ? (
                        <ProductMark slug={item.mark} name={item.label} size="sm" />
                      ) : null}
                      <span className="min-w-0">
                        <span className="block text-[19px] leading-snug tracking-[-0.01em] text-ink group-hover:text-brand">
                          {item.label}
                        </span>
                        {item.description ? (
                          <span className="mt-1 block text-[15px] leading-snug text-muted">
                            {item.description}
                          </span>
                        ) : null}
                      </span>
                    </span>
                    <ArrowBox />
                  </Link>
                </li>
              ))}
            </ul>
            {wide && menu.connect ? (
              <div className="mt-8 flex flex-wrap items-center justify-between gap-6 border-t border-rule pt-7">
                <p className="max-w-xl text-[17px] leading-relaxed text-ink">
                  {menu.connect.text}
                </p>
                <Link href={menu.connect.cta.href} onClick={onNavigate} className={primary.base}>
                  <span>{menu.connect.cta.label}</span>
                  <span className={primary.box} aria-hidden>
                    <Arrow />
                  </span>
                </Link>
              </div>
            ) : null}
          </div>

          {/* Connect */}
          {!wide ? (
            <div className="py-11 pr-10">
              <Label>Connect</Label>
              {menu.connect ? (
                <>
                  <p className="mt-16 text-[19px] leading-[1.55] tracking-[-0.01em] text-ink">
                    {menu.connect.text}
                  </p>
                  <Link
                    href={menu.connect.cta.href}
                    onClick={onNavigate}
                    className={`mt-7 ${primary.base}`}
                  >
                    <span>{menu.connect.cta.label}</span>
                    <span className={primary.box} aria-hidden>
                      <Arrow />
                    </span>
                  </Link>
                </>
              ) : null}
            </div>
          ) : null}

          {/* In focus */}
          <div className="border-l border-rule py-11 pl-10">
            <Label>In focus</Label>
            {menu.focus ? (
              <div className="mt-8">
                <FocusPlate focus={menu.focus} />
                <p className="display mt-6 text-[25px] leading-[1.2] text-ink">
                  {menu.focus.title}
                </p>
                {menu.focus.meta ? (
                  <p className="mt-5 flex items-center gap-2.5 text-[17px] text-ink">
                    <CalendarIcon />
                    {menu.focus.meta}
                  </p>
                ) : null}
                <Link
                  href={menu.focus.href}
                  onClick={onNavigate}
                  className={`mt-8 ${primary.base}`}
                >
                  <span>{menu.focus.cta}</span>
                  <span className={primary.box} aria-hidden>
                    <Arrow />
                  </span>
                </Link>
              </div>
            ) : null}
          </div>
        </div>
      </Container>
    </div>
  );
}

export function Header({ menus }: { menus: Menu[] }) {
  const pathname = usePathname();
  const [open, setOpen] = useState<string | null>(null);
  const [pinned, setPinned] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);
  const [mobileSection, setMobileSection] = useState<string | null>(null);
  const leaveTimer = useRef<ReturnType<typeof setTimeout> | null>(null);

  const closeAll = () => {
    setOpen(null);
    setPinned(false);
    setMobileOpen(false);
    setMobileSection(null);
  };

  // close on navigation
  useEffect(() => {
    setOpen(null);
    setPinned(false);
    setMobileOpen(false);
    setMobileSection(null);
  }, [pathname]);

  // close on Escape
  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") {
        setOpen(null);
        setPinned(false);
        setMobileOpen(false);
      }
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, []);

  // the mobile sheet covers the page, so the page behind it must not scroll
  useEffect(() => {
    document.body.style.overflow = mobileOpen ? "hidden" : "";
    return () => {
      document.body.style.overflow = "";
    };
  }, [mobileOpen]);

  const cancelLeave = () => {
    if (leaveTimer.current) clearTimeout(leaveTimer.current);
    leaveTimer.current = null;
  };
  const scheduleLeave = () => {
    cancelLeave();
    if (pinned) return;
    leaveTimer.current = setTimeout(() => setOpen(null), 180);
  };

  const active = menus.find((m) => m.label === open && m.items);
  const isCurrent = (m: Menu) =>
    m.match ? m.match.some((p) => pathname === p || pathname.startsWith(p + "/")) : false;

  return (
    <>
      {active ? (
        <button
          type="button"
          aria-label="Close menu"
          tabIndex={-1}
          onClick={closeAll}
          className="fixed inset-0 z-40 hidden cursor-default bg-ink/45 lg:block"
        />
      ) : null}

      <header
        className="sticky top-0 z-50 border-b border-rule bg-white"
        onMouseLeave={scheduleLeave}
        onMouseEnter={cancelLeave}
      >
        <Container className="flex h-[64px] items-center gap-6 lg:h-[72px] lg:gap-10">
          <Link href="/" className="flex-none text-brand" aria-label="Dataplexor home" onClick={closeAll}>
            <Logo textClassName="text-[22px] text-brand" markClassName="h-8 w-8 text-brand" />
          </Link>

          {/* desktop nav */}
          <nav className="hidden flex-1 items-center gap-0.5 lg:flex" aria-label="Main">
            {menus.map((menu) => {
              const isOpen = open === menu.label;
              const cls = `flex h-[44px] items-center gap-2 rounded-[5px] px-3.5 text-[16.5px] tracking-[-0.012em] text-ink transition-colors ${
                isOpen
                  ? "bg-sand-deep shadow-[inset_0_0_0_2px_var(--color-brand)]"
                  : "hover:bg-sand-deep/70"
              }`;
              return menu.items ? (
                <button
                  key={menu.label}
                  type="button"
                  aria-expanded={isOpen}
                  aria-controls={`menu-${menu.label}`}
                  onMouseEnter={() => {
                    cancelLeave();
                    if (window.matchMedia("(hover: hover)").matches) setOpen(menu.label);
                  }}
                  onClick={() => {
                    if (isOpen && pinned) {
                      setOpen(null);
                      setPinned(false);
                    } else {
                      setOpen(menu.label);
                      setPinned(true);
                    }
                  }}
                  className={cls}
                >
                  <span className={isCurrent(menu) && !isOpen ? "underline decoration-brand decoration-2 underline-offset-[10px]" : ""}>
                    {menu.label}
                  </span>
                  <Chevron open={isOpen} />
                </button>
              ) : (
                <Link
                  key={menu.label}
                  href={menu.href!}
                  onClick={closeAll}
                  onMouseEnter={() => {
                    if (!pinned) setOpen(null);
                  }}
                  className={cls}
                >
                  <span className={isCurrent(menu) ? "underline decoration-brand decoration-2 underline-offset-[10px]" : ""}>
                    {menu.label}
                  </span>
                </Link>
              );
            })}
          </nav>

          <div className="ml-auto flex items-center gap-5">
            <span className="hidden h-[32px] w-px bg-rule lg:block" aria-hidden />
            <Link
              href="/company/contact"
              onClick={closeAll}
              className="hidden h-[40px] items-center bg-brand px-4 text-[15px] font-semibold tracking-[-0.01em] text-white transition-colors hover:bg-brand-dark sm:inline-flex"
            >
              Contact us
            </Link>
            <button
              type="button"
              onClick={() => setMobileOpen((v) => !v)}
              className="inline-flex h-11 w-11 items-center justify-center border border-ink text-ink lg:hidden"
              aria-expanded={mobileOpen}
              aria-label={mobileOpen ? "Close menu" : "Open menu"}
            >
              <svg viewBox="0 0 24 24" className="h-5 w-5" fill="none" aria-hidden>
                {mobileOpen ? (
                  <path d="M5 5l14 14M19 5 5 19" stroke="currentColor" strokeWidth="1.8" />
                ) : (
                  <path d="M3 7h18M3 12h18M3 17h18" stroke="currentColor" strokeWidth="1.8" />
                )}
              </svg>
            </button>
          </div>
        </Container>

        {/* desktop mega menu */}
        {active ? (
          <div className="hidden lg:block">
            <MenuPanel key={active.label} menu={active} onNavigate={closeAll} />
          </div>
        ) : null}

        {/* mobile sheet */}
        {mobileOpen ? (
          <div className="fixed inset-x-0 bottom-0 top-[64px] overflow-y-auto border-t border-rule bg-paper lg:hidden">
            <Container className="pb-10 pt-2">
              {menus.map((menu) =>
                menu.items ? (
                  <div key={menu.label} className="border-b border-rule">
                    <button
                      type="button"
                      onClick={() =>
                        setMobileSection((s) => (s === menu.label ? null : menu.label))
                      }
                      className="flex w-full items-center justify-between py-5 text-left text-[20px] tracking-[-0.012em] text-ink"
                      aria-expanded={mobileSection === menu.label}
                    >
                      {menu.label}
                      <Chevron open={mobileSection === menu.label} />
                    </button>
                    {mobileSection === menu.label ? (
                      <ul className="pb-4">
                        {menu.items.map((item) => (
                          <li key={item.href}>
                            <Link
                              href={item.href}
                              onClick={closeAll}
                              className="group flex items-center justify-between gap-5 py-3"
                            >
                              <span className="min-w-0">
                                <span className="block text-[17px] text-ink">{item.label}</span>
                                {item.description ? (
                                  <span className="mt-0.5 block text-[14px] leading-snug text-muted">
                                    {item.description}
                                  </span>
                                ) : null}
                              </span>
                              <ArrowBox size="sm" />
                            </Link>
                          </li>
                        ))}
                      </ul>
                    ) : null}
                  </div>
                ) : (
                  <Link
                    key={menu.label}
                    href={menu.href!}
                    onClick={closeAll}
                    className="flex items-center justify-between border-b border-rule py-5 text-[20px] tracking-[-0.012em] text-ink"
                  >
                    {menu.label}
                    <Arrow className="h-4 w-4" />
                  </Link>
                )
              )}
              <Link
                href="/company/contact"
                onClick={closeAll}
                className={`mt-8 w-full ${buttonClasses("primary").base}`}
              >
                <span>Contact us</span>
                <span className={buttonClasses("primary").box} aria-hidden>
                  <Arrow />
                </span>
              </Link>
            </Container>
          </div>
        ) : null}
      </header>
    </>
  );
}
