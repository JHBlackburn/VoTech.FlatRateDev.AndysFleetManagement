import { describe, expect, it } from "vitest";
import { buildTrackerBranches, summarizeBranch } from "./tracker";

describe("tracker branches", () => {
  it("generates professional branch summaries", () => {
    const branches = buildTrackerBranches("Lyft", "Enterprise");

    expect(branches).toHaveLength(4);
    expect(branches.find((branch) => branch.id === "ride")?.summary).toBe("Driver assigned");
    expect(branches.find((branch) => branch.id === "ride")?.milestones[0].label).toBe("Lyft selected");
  });

  it("summarizes complete-only branches with a count", () => {
    expect(
      summarizeBranch([
        { code: "one", label: "One", status: "complete", timestamp: null },
        { code: "two", label: "Two", status: "complete", timestamp: null }
      ])
    ).toBe("2 of 2 complete");
  });
});
