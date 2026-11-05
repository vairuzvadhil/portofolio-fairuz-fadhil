"use client";

import Image from "next/image";
import Link from "next/link";
import { useEffect, useRef, useState } from "react";
import { site } from "./site-config";
import { SiteMenu } from "./site-menu";

export function SiteHeader() {
  const [open, setOpen] = useState(false);
  const headerRef = useRef<HTMLElement>(null);
  const triggerRef = useRef<HTMLButtonElement>(null);

  useEffect(() => {
    let timer: number | undefined;

    function onScroll() {
      const header = headerRef.current;
      if (!header) {
        return;
      }

      header.setAttribute("data-scrolling", "true");
      if (timer) {
        window.clearTimeout(timer);
      }
      timer = window.setTimeout(() => {
        headerRef.current?.removeAttribute("data-scrolling");
      }, 260);
    }

    window.addEventListener("scroll", onScroll, { passive: true });

    return () => {
      window.removeEventListener("scroll", onScroll);
      if (timer) {
        window.clearTimeout(timer);
      }
    };
  }, []);

  function openMenu() {
    headerRef.current?.removeAttribute("data-scrolling");
    setOpen(true);
  }

  return (
    <>
      <header ref={headerRef} className="site-header">
        <Link
          className="logo-badge"
          href="/"
          aria-label={`${site.name} — home`}
        >
          <Image
            src="/asset/logo.png"
            alt={site.name}
            width={285}
            height={120}
            priority
          />
        </Link>
        <button
          ref={triggerRef}
          type="button"
          className="menu-btn"
          aria-expanded={open}
          aria-haspopup="dialog"
          aria-label="Open menu"
          onClick={openMenu}
        >
          Menu
        </button>
      </header>
      <SiteMenu
        open={open}
        onClose={() => setOpen(false)}
        triggerRef={triggerRef}
      />
    </>
  );
}
