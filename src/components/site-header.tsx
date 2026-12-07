"use client";

import { useRef, useState } from "react";
import { site } from "@/content/site";

const navigation = [
  { label: "Quem somos", href: "#equipe" },
  { label: "Como trabalhamos", href: "#processo" },
  { label: "Produtos", href: "#produtos" },
];

export function SiteHeader() {
  const [menuOpen, setMenuOpen] = useState(false);
  const menuButton = useRef<HTMLButtonElement>(null);

  return (
    <header
      className="sticky top-0 z-40 border-b border-[#d6dfd8] bg-[#f5f7f3]"
      onKeyDown={(event) => {
        if (event.key === "Escape" && menuOpen && menuButton.current?.checkVisibility()) {
          setMenuOpen(false);
          menuButton.current.focus();
        }
      }}
    >
      <div className="mx-auto grid h-[4.5rem] max-w-6xl grid-cols-[1fr_auto] items-center gap-x-4 px-6 md:h-20 md:grid-cols-[1fr_auto_1fr]">
        <a
          href="#inicio"
          aria-label={`${site.name} — início`}
          className="inline-flex w-fit items-center gap-2.5 rounded-lg text-[1.375rem] font-bold tracking-[-0.055em]"
          onClick={() => setMenuOpen(false)}
        >
          <span aria-hidden="true" className="grid size-9 place-items-center rounded-[0.625rem] bg-[#142e24]">
            <span className="relative h-4 w-3.5 border-l-[3px] border-[#c8ef9a] before:absolute before:inset-x-0 before:top-0 before:h-[3px] before:rounded-r-sm before:bg-[#c8ef9a] after:absolute after:top-[6px] after:left-0 after:h-[3px] after:w-2 after:rounded-r-sm after:bg-[#c8ef9a]" />
          </span>
          {site.name}
        </a>

        <button
          ref={menuButton}
          type="button"
          aria-expanded={menuOpen}
          aria-controls="principal-nav"
          className="inline-flex min-h-11 cursor-pointer items-center gap-2.5 rounded-full border border-[#d6dfd8] px-3.5 text-sm font-semibold hover:bg-[#eaf0ea] md:hidden"
          onClick={() => setMenuOpen(!menuOpen)}
        >
          {menuOpen ? "Fechar" : "Menu"}
          <span aria-hidden="true" className="relative size-4">
            <span className={`absolute top-[4px] left-0 h-0.5 w-4 rounded-full bg-current ${menuOpen ? "translate-y-[3px] rotate-45" : ""}`} />
            <span className={`absolute top-[10px] left-0 h-0.5 w-4 rounded-full bg-current ${menuOpen ? "-translate-y-[3px] -rotate-45" : ""}`} />
          </span>
        </button>

        <nav
          id="principal-nav"
          aria-label="Navegação principal"
          className={`${menuOpen ? "block" : "hidden"} absolute inset-x-0 top-full max-h-[calc(100dvh-4.5rem)] overflow-y-auto border-y border-[#d6dfd8] bg-[#f5f7f3] px-6 py-4 shadow-lg md:static md:col-span-2 md:grid md:max-h-none md:grid-cols-subgrid md:items-center md:overflow-visible md:border-0 md:bg-transparent md:p-0 md:shadow-none`}
        >
          <ul className="grid gap-1 md:flex md:items-center md:gap-1.5">
            {navigation.map(({ label, href }) => (
              <li key={href}>
                <a
                  href={href}
                  className="flex min-h-11 items-center rounded-full px-4 text-sm font-semibold text-[#45594d] transition-colors hover:bg-[#e6eee4] hover:text-[#142e24]"
                  onClick={() => setMenuOpen(false)}
                >
                  {label}
                </a>
              </li>
            ))}
          </ul>

          <a
            href="#interesse"
            className="mt-3 inline-flex min-h-11 items-center gap-2.5 whitespace-nowrap rounded-full bg-[#142e24] px-4 text-sm font-bold text-[#f5f7f3] transition-colors hover:bg-[#234837] md:mt-0 md:justify-self-end"
            onClick={() => setMenuOpen(false)}
          >
            Fale com a equipe
            <span aria-hidden="true" className="text-base leading-none text-[#c8ef9a]">→</span>
          </a>
        </nav>
      </div>
    </header>
  );
}
