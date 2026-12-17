import Link from "next/link";
import { ROLES } from "./roles";

export default function ShellLanding() {
  return (
    <section>
      <h1 style={{ fontSize: "1.6rem", fontWeight: 800, color: "var(--ink)", margin: 0 }}>
        Feedback Pulse
      </h1>
      <p style={{ color: "var(--muted)", marginTop: "0.5rem", maxWidth: "46rem" }}>
        Foundation shell. Pick a role to preview its workspace. P1 areas are
        placeholders behind feature flags until each slice ships.
      </p>

      <ul
        style={{
          listStyle: "none",
          padding: 0,
          margin: "1.5rem 0 0",
          display: "grid",
          gap: "1rem",
          gridTemplateColumns: "repeat(auto-fill, minmax(min(100%, 20rem), 1fr))",
        }}
      >
        {ROLES.map((r) => (
          <li key={r.role}>
            <Link
              href={r.href}
              style={{
                display: "block",
                background: "var(--surface)",
                border: "1px solid var(--border)",
                borderRadius: "26px",
                boxShadow: "var(--shadow-card)",
                padding: "1.25rem",
                textDecoration: "none",
              }}
            >
              <h2 style={{ fontSize: "1.05rem", fontWeight: 700, color: "var(--ink)", margin: 0 }}>
                {r.label}
              </h2>
              <p style={{ color: "var(--muted)", marginTop: "0.5rem", marginBottom: 0, fontSize: "0.9rem" }}>
                {r.blurb}
              </p>
            </Link>
          </li>
        ))}
      </ul>
    </section>
  );
}
