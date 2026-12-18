import type { Role } from "@/src/engine";
import { isEnabled } from "@/src/flags/flags";
import { AREAS, ROLES } from "./roles";

/** Placeholder workspace for a role: its P1 areas as flag-gated cards. */
export function RoleWorkspace({ role }: { role: Role }) {
  const def = ROLES.find((r) => r.role === role)!;
  const areas = AREAS[role];

  return (
    <section aria-labelledby="role-heading">
      <h1 id="role-heading" style={{ fontSize: "1.5rem", fontWeight: 800, color: "var(--ink)", margin: 0 }}>
        {def.label}
      </h1>
      <p style={{ color: "var(--muted)", marginTop: "0.4rem", maxWidth: "46rem" }}>{def.blurb}</p>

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
        {areas.map((area) => {
          const available = area.flag ? isEnabled(area.flag) : false;
          return (
            <li
              key={area.title}
              style={{
                background: "var(--surface)",
                border: "1px solid var(--border)",
                borderRadius: "26px",
                boxShadow: "var(--shadow-card)",
                padding: "1.25rem",
              }}
            >
              <div style={{ display: "flex", alignItems: "center", justifyContent: "space-between", gap: "0.5rem" }}>
                <h2 style={{ fontSize: "1.02rem", fontWeight: 700, color: "var(--ink)", margin: 0 }}>
                  {area.title}
                </h2>
                <span
                  style={{
                    fontSize: "0.68rem",
                    fontWeight: 700,
                    textTransform: "uppercase",
                    letterSpacing: "0.04em",
                    padding: "0.22rem 0.55rem",
                    borderRadius: "999px",
                    color: available ? "var(--good-ink)" : "var(--muted-strong)",
                    background: available ? "var(--good-soft)" : "var(--surface-5)",
                    border: "1px solid var(--border)",
                    whiteSpace: "nowrap",
                  }}
                >
                  {available ? "Available" : "Coming soon"}
                </span>
              </div>
              <p style={{ color: "var(--muted)", marginTop: "0.6rem", marginBottom: 0, fontSize: "0.9rem" }}>
                {area.description}
              </p>
            </li>
          );
        })}
      </ul>
    </section>
  );
}
