"use client";

import Image from "next/image";
import { useRef, useState } from "react";
import { site } from "@/content/site";

const navigation = [
  { label: "Who are us?", href: "#equipe" },
  { label: "How work we?", href: "#processo" },
  { label: "APIs", href: "#produtos" },
];

export function SiteHeader() {
  const [menuOpen, setMenuOpen] = useState(false);
  const menuButton = useRef<HTMLButtonElement>(null);

  return (
    <header
      className="sticky top-0 z-40 h-20 px-3 py-2.5 text-[#f0faff] sm:px-5 [&_a:focus-visible]:outline-[#37dacb] [&_button:focus-visible]:outline-[#37dacb]"
      onKeyDown={(event) => {
        if (event.key === "Escape" && menuOpen && menuButton.current?.checkVisibility()) {
          setMenuOpen(false);
          menuButton.current.focus();
        }
      }}
    >
      <div className="relative isolate mx-auto grid h-full max-w-6xl grid-cols-[1fr_auto] items-center gap-x-3 rounded-full border border-[#315063]/80 bg-[#102638]/98 bg-[radial-gradient(ellipse_at_12%_0%,#1b405c_0%,transparent_48%)] px-3 shadow-[0_4px_16px] shadow-[#0b1d2b]/15 backdrop-blur-lg before:pointer-events-none before:absolute before:top-0 before:left-[14%] before:h-px before:w-[38%] before:bg-linear-to-r before:from-transparent before:via-[#65e6df]/55 before:to-transparent sm:px-4 md:grid-cols-[1fr_auto_1fr]">
        <a
          href="#inicio"
          aria-label={`${site.name} — início`}
          className="inline-flex min-h-11 w-fit items-center gap-2 rounded-full pr-1 text-lg font-bold tracking-tight hover:text-[#aaf8ed] motion-safe:transition-colors"
          onClick={() => setMenuOpen(false)}
        >
          {/* Frame only the symbol from the original logo. */}
          <span className="relative size-8 shrink-0 overflow-hidden rounded-full mix-blend-lighten">
            <Image
              src="/images/focotech-logo.jpeg"
              alt=""
              width={112}
              height={63}
              loading="eager"
              className="absolute -top-2.5 -left-10 w-28 max-w-none"
            />
          </span>
          {site.name}
        </a>

        <button
          ref={menuButton}
          type="button"
          aria-expanded={menuOpen}
          aria-controls="principal-nav"
          className="inline-flex min-h-11 cursor-pointer items-center gap-2 rounded-full px-3 text-sm font-medium text-[#d9e9f1] hover:bg-[#65e6df]/8 hover:text-[#aaf8ed] motion-safe:transition-colors md:hidden"
          onClick={() => setMenuOpen((open) => !open)}
        >
          {menuOpen ? "Fechar" : "Menu"}
          <span aria-hidden="true" className="relative size-4">
            <span className={`absolute top-[4px] left-0 h-0.5 w-4 rounded-full bg-current motion-safe:transition-transform ${menuOpen ? "translate-y-[3px] rotate-45" : ""}`} />
            <span className={`absolute top-[10px] left-0 h-0.5 w-4 rounded-full bg-current motion-safe:transition-transform ${menuOpen ? "-translate-y-[3px] -rotate-45" : ""}`} />
          </span>
        </button>

        <nav
          id="principal-nav"
          aria-label="Navegação principal"
          className={`${menuOpen ? "grid" : "hidden"} absolute inset-x-0 top-full mt-2 max-h-[calc(100dvh-6rem)] gap-2 overflow-y-auto rounded-3xl border border-[#315063]/70 bg-[#102638] p-2.5 shadow-[0_8px_24px] shadow-[#0b1d2b]/20 md:static md:col-span-2 md:mt-0 md:grid md:max-h-none md:grid-cols-subgrid md:items-center md:overflow-visible md:rounded-none md:border-0 md:bg-transparent md:p-0 md:shadow-none`}
        >
          <ul className="grid gap-0.5 md:flex md:items-center">
            {navigation.map(({ label, href }) => (
              <li key={href}>
                <a
                  href={href}
                  className="relative flex min-h-11 items-center rounded-xl px-3.5 text-sm font-medium whitespace-nowrap text-[#cde3ef] hover:bg-[#65e6df]/8 hover:text-[#aaf8ed] focus-visible:bg-[#65e6df]/8 focus-visible:text-[#aaf8ed] motion-safe:transition-colors md:rounded-full md:after:absolute md:after:inset-x-4 md:after:bottom-1.5 md:after:h-px md:after:bg-linear-to-r md:after:from-transparent md:after:via-[#65e6df]/65 md:after:to-transparent md:after:opacity-0 md:hover:after:opacity-100 md:focus-visible:after:opacity-100 md:motion-safe:after:transition-opacity"
                  onClick={() => setMenuOpen(false)}
                >
                  {label}
                </a>
              </li>
            ))}
          </ul>

          <a
            href="#interesse"
            className="group inline-flex min-h-11 items-center justify-between gap-2 rounded-full border border-[#65e6df]/35 bg-linear-to-br from-[#58aaf4]/15 to-[#37dacb]/10 px-3.5 text-sm font-semibold whitespace-nowrap text-[#aaf8ed] hover:border-[#65e6df]/65 hover:bg-[#37dacb]/10 motion-safe:transition-colors md:justify-self-end"
            onClick={() => setMenuOpen(false)}
          >
            Support
            <span aria-hidden="true" className="text-base leading-none motion-safe:transition-transform motion-safe:group-hover:translate-x-0.5 motion-safe:group-hover:-translate-y-0.5">
              ↗
            </span>
          </a>
        </nav>
      </div>
    </header>
  );
}
