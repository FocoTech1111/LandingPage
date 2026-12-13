"use client";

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
      className="sticky top-0 z-40 h-22 px-3 py-3 text-[#132b40] sm:px-5 [&_a:focus-visible]:outline-[#327291] [&_button:focus-visible]:outline-[#327291]"
      onKeyDown={(event) => {
        if (event.key === "Escape" && menuOpen && menuButton.current?.checkVisibility()) {
          setMenuOpen(false);
          menuButton.current.focus();
        }
      }}
    >
      <div className="relative mx-auto grid h-full max-w-6xl grid-cols-[1fr_auto] items-center gap-x-3 rounded-full border border-[#a6def3]/70 bg-white/95 px-2.5 shadow-[0_8px_30px] shadow-[#132b40]/15 backdrop-blur-lg sm:px-3 md:grid-cols-[1fr_auto_1fr]">
        <a
          href="#inicio"
          aria-label={`${site.name} — início`}
          className="inline-flex min-h-11 w-fit items-center gap-2.5 rounded-full pr-1 text-[1.375rem] font-bold tracking-[-0.055em]"
          onClick={() => setMenuOpen(false)}
        >
          <span aria-hidden="true" className="grid size-10 shrink-0 place-items-center rounded-full border border-[#a6def3]/70 bg-linear-to-br from-[#c5eafa] to-[#a6def3]">
            <span className="relative h-4 w-3.5 border-l-[3px] border-current before:absolute before:inset-x-0 before:top-0 before:h-[3px] before:rounded-r-sm before:bg-current after:absolute after:top-[6px] after:left-0 after:h-[3px] after:w-2 after:rounded-r-sm after:bg-current" />
          </span>
          {site.name}
        </a>

        <button
          ref={menuButton}
          type="button"
          aria-expanded={menuOpen}
          aria-controls="principal-nav"
          className="inline-flex min-h-11 cursor-pointer items-center gap-2.5 rounded-full border border-[#cfdee7] bg-[#e8f5fb] px-3.5 text-sm font-semibold hover:bg-[#a6def3] motion-safe:transition-colors md:hidden"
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
          className={`${menuOpen ? "grid" : "hidden"} absolute inset-x-0 top-full mt-2 max-h-[calc(100dvh-6rem)] gap-2 overflow-y-auto rounded-3xl border border-[#cfdee7] bg-white p-2.5 shadow-[0_12px_32px] shadow-[#132b40]/15 md:static md:col-span-2 md:mt-0 md:grid md:max-h-none md:grid-cols-subgrid md:items-center md:overflow-visible md:rounded-none md:border-0 md:bg-transparent md:p-0 md:shadow-none`}
        >
          <ul className="grid gap-0.5 rounded-2xl bg-[#e8f5fb] p-1 md:flex md:items-center md:rounded-full">
            {navigation.map(({ label, href }) => (
              <li key={href}>
                <a
                  href={href}
                  className="flex min-h-11 items-center rounded-xl px-3.5 text-sm font-semibold whitespace-nowrap text-[#425b6f] hover:bg-white hover:text-[#132b40] focus-visible:bg-white motion-safe:transition-colors md:rounded-full"
                  onClick={() => setMenuOpen(false)}
                >
                  {label}
                </a>
              </li>
            ))}
          </ul>

          <a
            href="#interesse"
            className="group inline-flex min-h-11 items-center justify-between gap-2.5 rounded-full bg-[#ff8099] py-1 pr-1.5 pl-3.5 text-sm font-bold whitespace-nowrap hover:bg-[#ffa3b5] motion-safe:transition-colors md:justify-self-end"
            onClick={() => setMenuOpen(false)}
          >
            Support 
            <span aria-hidden="true" className="grid size-8 shrink-0 place-items-center rounded-full bg-[#132b40] text-base leading-none text-white">
              <span className="motion-safe:transition-transform motion-safe:group-hover:translate-x-0.5 motion-safe:group-hover:-translate-y-0.5">↗</span>
            </span>
          </a>
        </nav>
      </div>
    </header>
  );
}
