"use client";

import { useState } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";

const navItems = [
  { href: "/", label: "Control Desk", icon: "◉" },
  { href: "/repositories", label: "Repositories", icon: "▤" },
  { href: "/import", label: "Import Center", icon: "⇲" },
  { href: "/categories", label: "Categories", icon: "▦" },
  { href: "/settings", label: "Settings / Safety", icon: "⛨" },
];

function isActive(pathname: string, href: string): boolean {
  if (href === "/") return pathname === "/";
  return pathname === href || pathname.startsWith(href + "/");
}

export function Sidebar() {
  const pathname = usePathname();
  const [open, setOpen] = useState(false);

  const links = (
    <nav className="flex flex-col gap-1">
      {navItems.map((item) => {
        const active = isActive(pathname, item.href);
        return (
          <Link
            key={item.href}
            href={item.href}
            onClick={() => setOpen(false)}
            className={`flex items-center gap-3 rounded-md px-3 py-2 text-sm transition-colors ${
              active
                ? "bg-panel-2 font-semibold text-neon"
                : "text-zinc-400 hover:bg-panel-2 hover:text-zinc-200"
            }`}
          >
            <span aria-hidden className="w-4 text-center">
              {item.icon}
            </span>
            {item.label}
          </Link>
        );
      })}
    </nav>
  );

  return (
    <>
      {/* Mobile top bar */}
      <header className="sticky top-0 z-20 flex items-center justify-between border-b border-edge bg-panel px-4 py-3 md:hidden">
        <Link href="/" className="text-sm font-bold tracking-widest">
          REPO<span className="text-neon">HUB</span>
          <span className="ml-2 text-[10px] font-normal text-zinc-500">
            v0.1
          </span>
        </Link>
        <button
          type="button"
          aria-label="Toggle navigation"
          aria-expanded={open}
          onClick={() => setOpen((value) => !value)}
          className="rounded-md border border-edge px-3 py-1.5 text-sm text-zinc-300"
        >
          {open ? "✕" : "☰"}
        </button>
      </header>
      {open && (
        <div className="border-b border-edge bg-panel px-4 py-3 md:hidden">
          {links}
        </div>
      )}

      {/* Desktop sidebar */}
      <aside className="hidden w-60 shrink-0 border-r border-edge bg-panel md:flex md:flex-col">
        <div className="px-5 py-6">
          <Link href="/" className="text-lg font-bold tracking-widest">
            REPO<span className="text-neon">HUB</span>
          </Link>
          <p className="mt-1 text-[11px] uppercase tracking-wide text-zinc-500">
            Evidence Command Center
          </p>
        </div>
        <div className="px-3">{links}</div>
        <div className="mt-auto px-5 py-6 text-[11px] text-zinc-600">
          v0.1 · local-first · read-only
        </div>
      </aside>
    </>
  );
}
