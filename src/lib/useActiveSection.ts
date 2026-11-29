"use client";

import { useCallback, useEffect, useMemo, useRef, useState } from "react";
import type { SectionId } from "./sections";
import { sections } from "./sections";

export function useActiveSection() {
  const ids = useMemo(() => sections.map((s) => s.id), []);
  const [active, setActiveState] = useState<SectionId>("home");
  const lockRef = useRef<{ target: SectionId; until: number } | null>(null);
  const unlockTimerRef = useRef<number | null>(null);

  const setActive = useCallback((id: SectionId, lockMs = 0) => {
    setActiveState(id);
    if (unlockTimerRef.current) {
      window.clearTimeout(unlockTimerRef.current);
      unlockTimerRef.current = null;
    }
    if (lockMs > 0) {
      lockRef.current = { target: id, until: Date.now() + lockMs };
      unlockTimerRef.current = window.setTimeout(() => {
        lockRef.current = null;
        unlockTimerRef.current = null;
      }, lockMs);
    } else {
      lockRef.current = null;
    }
  }, []);

  useEffect(() => {
    const updateActive = () => {
      const lock = lockRef.current;
      if (lock && Date.now() < lock.until) {
        return;
      }
      lockRef.current = null;

      const elements = ids
        .map((id) => document.getElementById(id))
        .filter(Boolean) as HTMLElement[];

      if (elements.length === 0) return;

      const atBottom =
        window.innerHeight + window.scrollY >= document.documentElement.scrollHeight - 4;
      if (atBottom) {
        const lastId = elements[elements.length - 1].id as SectionId;
        setActiveState((current) => (current !== lastId ? lastId : current));
        return;
      }

      // Slightly below scroll-mt-24 (96px) so subpixel scroll offsets still match the landed section.
      const headerOffset = 120;
      let currentId = elements[0].id as SectionId;

      for (const el of elements) {
        if (el.getBoundingClientRect().top <= headerOffset) {
          currentId = el.id as SectionId;
        } else {
          break;
        }
      }

      setActiveState((current) => (current !== currentId ? currentId : current));
    };

    const handleScrollEnd = () => {
      if (lockRef.current) {
        lockRef.current = null;
        if (unlockTimerRef.current) {
          window.clearTimeout(unlockTimerRef.current);
          unlockTimerRef.current = null;
        }
      }
    };

    updateActive();
    window.addEventListener("scroll", updateActive, { passive: true });
    window.addEventListener("resize", updateActive);
    window.addEventListener("scrollend", handleScrollEnd);

    return () => {
      window.removeEventListener("scroll", updateActive);
      window.removeEventListener("resize", updateActive);
      window.removeEventListener("scrollend", handleScrollEnd);
      if (unlockTimerRef.current) {
        window.clearTimeout(unlockTimerRef.current);
      }
    };
  }, [ids]);

  return { active, setActive };
}

