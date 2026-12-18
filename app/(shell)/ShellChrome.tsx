"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useState } from "react";
import { ROLES } from "./roles";

type Theme = "light" | "dark";

function readStoredTheme(): Theme | null {
  try {
    const t = localStorage.getItem("fp-theme");
    return t === "dark" || t === "light" ? t : null;
  } catch {
    return null;
  }
}

/** Top bar: brand, dev-only role switch, and the light/dark toggle. */
export function ShellChrome() {
  const pathname = usePathname();
  const [theme, setTheme] = useState<Theme | null>(null);

  useEffect(() => {
    const current =
      readStoredTheme() ??
      (document.documentElement.getAttribute("data-theme") as Theme | null) ??
      (window.matchMedia("(prefers-color-scheme: dark)").matches ? "dark" : "light");
    setTheme(current);
  }, []);

  function toggleTheme() {
    const next: Theme = theme === "dark" ? "light" : "dark";
    setTheme(next);
    document.documentElement.setAttribute("data-theme", next);
    try {
      localStorage.setItem("fp-theme", next);
    } catch {
      /* ignore storage failures */
    }
  }

  return (
    <header
      style={{
        display: "flex",
        alignItems: "center",
        gap: "1rem",
        padding: "0.85rem 1.25rem",
        background: "var(--surface)",
        borderBottom: "1px solid var(--border)",
        position: "sticky",
        top: 0,
        zIndex: 10,
        flexWrap: "wrap",
      }}
    >
      <Link
        href="/"
        style={{ fontWeight: 800, color: "var(--ink)", textDecoration: "none", fontSize: "1.05rem" }}
      >
        Feedback&nbsp;Pulse
      </Link>

      <nav aria-label="Role" style={{ display: "flex", gap: "0.4rem", marginLeft: "0.5rem" }}>
        {ROLES.map((r) => {
          const active = pathname === r.href;
          return (
            <Link
              key={r.role}
              href={r.href}
              aria-current={active ? "page" : undefined}
              style={{
                padding: "0.4rem 0.8rem",
                borderRadius: "999px",
                fontSize: "0.85rem",
                fontWeight: 600,
                textDecoration: "none",
                color: active ? "var(--on-accent)" : "var(--ink-soft)",
                background: active ? "var(--accent)" : "var(--surface-4)",
                border: `1px solid ${active ? "var(--accent)" : "var(--border)"}`,
              }}
            >
              {r.label}
            </Link>
          );
        })}
      </nav>

      <span
        style={{ marginLeft: "auto", fontSize: "0.72rem", color: "var(--muted-4)", fontWeight: 600 }}
        title="Role switching is a development aid; production uses staff auth."
      >
        dev role switch
      </span>

      <button
        type="button"
        onClick={toggleTheme}
        aria-label="Toggle light and dark theme"
        style={{
          padding: "0.4rem 0.8rem",
          borderRadius: "999px",
          fontSize: "0.82rem",
          fontWeight: 600,
          cursor: "pointer",
          color: "var(--ink)",
          background: "var(--surface-4)",
          border: "1px solid var(--border)",
        }}
      >
        {theme === "dark" ? "Light" : "Dark"} mode
      </button>
    </header>
  );
}
