import { describe, it, expect } from "vitest";
import { canView } from "./visibility";
import type { Viewer } from "../records";

describe("canView", () => {
  it("hides records from another organisation", () => {
    const viewer: Viewer = { role: "leadership", scope: { organisationId: "org-A" } };
    expect(canView(viewer, { scope: { organisationId: "org-B" } })).toBe(false);
    expect(canView(viewer, { scope: { organisationId: "org-A" } })).toBe(true);
  });

  it("narrows by account when the viewer's scope sets one", () => {
    const viewer: Viewer = {
      role: "survey-owner",
      scope: { organisationId: "org-A", accountId: "acc-1" },
    };
    expect(canView(viewer, { scope: { organisationId: "org-A", accountId: "acc-2" } })).toBe(false);
    expect(canView(viewer, { scope: { organisationId: "org-A", accountId: "acc-1" } })).toBe(true);
  });

  it("narrows by engagement when the viewer's scope sets one", () => {
    const viewer: Viewer = {
      role: "survey-owner",
      scope: { organisationId: "org-A", accountId: "acc-1", engagementId: "eng-1" },
    };
    expect(
      canView(viewer, { scope: { organisationId: "org-A", accountId: "acc-1", engagementId: "eng-2" } }),
    ).toBe(false);
  });
});
