"use client";

import { useCallback, useEffect, useLayoutEffect, useMemo, useRef, useState } from "react";
import { sections, type SectionId } from "@/lib/sections";
import { useActiveSection } from "@/lib/useActiveSection";
import { useLocale } from "@/lib/locale-context";
import { LanguageSwitcher } from "@/components/LanguageSwitcher";

function scrollToSection(id: SectionId) {
  const el = document.getElementById(id);
  if (!el) return;
  const prefersReducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  el.scrollIntoView({ behavior: prefersReducedMotion ? "auto" : "smooth", block: "start" });
}

export function Navbar() {
  const { active, setActive } = useActiveSection();
  const { t } = useLocale();
  const [open, setOpen] = useState(false);
  const navRef = useRef<HTMLElement | null>(null);
  const buttonRefs = useRef<Partial<Record<SectionId, HTMLButtonElement | null>>>({});
  const [indicator, setIndicator] = useState<{ left: number; width: number; ready: boolean }>({
    left: 0,
    width: 0,
    ready: false,
  });

  const items = useMemo(
    () => sections.map((s) => ({ id: s.id, label: t.nav[s.id] })),
    [t],
  );
  const mobileCloseMs = 300;
  const scrollLockMs = 900;

  const syncIndicator = useCallback(() => {
    const activeBtn = buttonRefs.current[active];
    if (!activeBtn) return;
    setIndicator({
      left: activeBtn.offsetLeft,
      width: activeBtn.offsetWidth,
      ready: true,
    });
  }, [active]);

  useLayoutEffect(() => {
    syncIndicator();
  }, [syncIndicator, items]);

  useEffect(() => {
    const navEl = navRef.current;
    if (!navEl || typeof ResizeObserver === "undefined") {
      window.addEventListener("resize", syncIndicator);
      return () => window.removeEventListener("resize", syncIndicator);
    }

    const observer = new ResizeObserver(syncIndicator);
    observer.observe(navEl);
    return () => observer.disconnect();
  }, [syncIndicator]);

  useEffect(() => {
    if (!open) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") setOpen(false);
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [open]);

  return (
    <header className="sticky top-0 z-50 border-b border-black/10 bg-background/95 backdrop-blur shadow-sm">
      <div className="mx-auto flex max-w-6xl items-center justify-between gap-4 px-4 py-4 sm:px-6">
        <button
          type="button"
          className="cursor-pointer font-heading text-lg font-semibold tracking-tight"
          onClick={() => {
            setActive("home", scrollLockMs);
            scrollToSection("home");
          }}
          aria-label={t.a11y.goHome}
        >
          Ataya&apos;s Portfolio
        </button>

        <div className="flex items-center gap-3">
          <nav
            ref={navRef}
            className="relative hidden items-center gap-4 lg:gap-7 md:flex"
            aria-label="Primary"
          >
            {items.map((s) => {
              const isActive = s.id === active;
              return (
                <button
                  key={s.id}
                  ref={(el) => {
                    buttonRefs.current[s.id] = el;
                  }}
                  type="button"
                  onClick={() => {
                    setActive(s.id, scrollLockMs);
                    scrollToSection(s.id);
                  }}
                  className={[
                    "cursor-pointer relative py-1 text-[15px] font-medium transition-colors",
                    isActive ? "text-foreground" : "text-foreground/70 hover:text-foreground",
                  ].join(" ")}
                  aria-current={isActive ? "page" : undefined}
                >
                  {s.label}
                </button>
              );
            })}
            <span
              aria-hidden="true"
              style={{
                transform: `translateX(${indicator.left}px)`,
                width: `${indicator.width}px`,
              }}
              className={[
                "pointer-events-none absolute -bottom-1.5 left-0 h-0.5 rounded bg-accent transition-[transform,width,opacity] duration-300 ease-out motion-reduce:transition-none",
                indicator.ready ? "opacity-100" : "opacity-0",
              ].join(" ")}
            />
          </nav>

          <LanguageSwitcher />

          <button
            type="button"
            className="cursor-pointer relative inline-flex h-12 w-12 items-center justify-center rounded-xl border border-black/10 bg-card md:hidden"
            onClick={() => setOpen((v) => !v)}
            aria-expanded={open}
            aria-controls="mobile-nav"
            aria-label={open ? t.a11y.closeMenu : t.a11y.openMenu}
          >
            <span className="sr-only">{open ? t.a11y.closeMenu : t.a11y.openMenu}</span>
            <span
              aria-hidden="true"
              className={[
                "absolute h-0.5 w-6 rounded bg-foreground transition-transform duration-300 ease-out",
                open ? "translate-y-0 rotate-45" : "-translate-y-2 rotate-0",
              ].join(" ")}
            />
            <span
              aria-hidden="true"
              className={[
                "absolute h-0.5 w-6 rounded bg-foreground transition-all duration-300 ease-out",
                open ? "opacity-0" : "opacity-100",
              ].join(" ")}
            />
            <span
              aria-hidden="true"
              className={[
                "absolute h-0.5 w-6 rounded bg-foreground transition-transform duration-300 ease-out",
                open ? "translate-y-0 -rotate-45" : "translate-y-2 rotate-0",
              ].join(" ")}
            />
          </button>
        </div>
      </div>

      <div
        id="mobile-nav"
        className={[
          "md:hidden",
          "overflow-hidden border-t border-black/5 bg-background/95 backdrop-blur transition-[max-height,opacity,transform] duration-300 ease-out",
          open ? "max-h-96 opacity-100 translate-y-0" : "max-h-0 opacity-0 -translate-y-1",
        ].join(" ")}
      >
        <div className="mx-auto max-w-6xl px-4 py-2 sm:px-6">
          <div className="grid gap-1">
            {items.map((s) => {
              const isActive = s.id === active;
              return (
                <button
                  key={s.id}
                  type="button"
                  onClick={() => {
                    setOpen(false);
                    setActive(s.id, mobileCloseMs + scrollLockMs);
                    window.setTimeout(() => scrollToSection(s.id), mobileCloseMs);
                  }}
                  className={[
                    "cursor-pointer flex items-center justify-between rounded-lg px-3 py-2 text-left text-sm font-medium",
                    isActive
                      ? "bg-accent/10 text-foreground"
                      : "text-foreground/80 hover:bg-black/5 hover:text-foreground",
                  ].join(" ")}
                >
                  <span>{s.label}</span>
                  {isActive ? <span className="h-2 w-2 rounded-full bg-accent" /> : null}
                </button>
              );
            })}
          </div>
        </div>
      </div>
    </header>
  );
}
