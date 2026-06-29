import { render, screen } from "@testing-library/react";
import { describe, expect, it, vi } from "vitest";
import ImStuckHero, { getHeroFallbackVisible } from "./ImStuckHero";

describe("ImStuckHero", () => {
  it("shows fallback behavior when the asset path is missing", () => {
    expect(getHeroFallbackVisible("")).toBe(true);

    render(
      <ImStuckHero
        imageSrc=""
        title="Andy's gets you unstuck."
        subtitle="Share location."
        primaryActionLabel="Share My Location"
        onPrimaryAction={vi.fn()}
      />
    );

    expect(screen.getByRole("img", { name: /broken-down fleet van placeholder/i })).toBeInTheDocument();
    expect(screen.getByRole("button", { name: /share my location/i })).toBeInTheDocument();
  });
});
