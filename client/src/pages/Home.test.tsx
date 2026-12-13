// @vitest-environment jsdom
import React from "react";
import { cleanup, render, screen } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import { afterEach, beforeEach, describe, expect, it, vi } from "vitest";
import { scholarships } from "@/data/scholarships";
import { mapLegacyScholarship } from "@/lib/opportunities";
import type { PublicOpportunity } from "@/lib/opportunities";

const feedMocks = vi.hoisted(() => ({
  configured: true,
  fetch: vi.fn(),
}));

vi.mock("@/lib/supabase", () => ({
  get supabaseConfigured() { return feedMocks.configured; },
  supabase: null,
}));

vi.mock("@/lib/opportunityApi", () => ({
  fetchPublicOpportunities: feedMocks.fetch,
}));

async function loadHome() {
  const module = await import("./Home");
  return module.default;
}

function deferred<T>() {
  let resolve!: (value: T) => void;
  let reject!: (reason?: unknown) => void;
  const promise = new Promise<T>((resolvePromise, rejectPromise) => {
    resolve = resolvePromise;
    reject = rejectPromise;
  });
  return { promise, resolve, reject };
}

afterEach(() => {
  cleanup();
  vi.unstubAllEnvs();
});

beforeEach(() => {
  vi.resetModules();
  feedMocks.configured = true;
  feedMocks.fetch.mockReset();
  vi.stubEnv("DEV", true);
  vi.stubEnv("PROD", false);
});

describe("public opportunity feed", () => {
  it("starts empty while Supabase loads and renders only its successfully returned rows", async () => {
    const request = deferred<PublicOpportunity[]>();
    feedMocks.fetch.mockReturnValueOnce(request.promise);
    const Home = await loadHome();
    render(<Home />);

    expect(screen.getByRole("status").textContent).toContain("Loading opportunities from NijaScholar’s verified directory");
    expect(screen.queryByText(scholarships[0].name)).toBeNull();
    expect(screen.getByPlaceholderText("Search a scholarship, provider or country")).toBeTruthy();

    const returnedRecord = mapLegacyScholarship(scholarships[0]);
    request.resolve([returnedRecord]);
    expect(await screen.findByText(returnedRecord.name)).toBeTruthy();
    expect(screen.queryByText(scholarships[1].name)).toBeNull();
  });

  it("shows a clear error without static rows and retries the Supabase query", async () => {
    const user = userEvent.setup();
    const returnedRecord = mapLegacyScholarship(scholarships[0]);
    feedMocks.fetch.mockRejectedValueOnce(new Error("offline"));
    feedMocks.fetch.mockResolvedValueOnce([returnedRecord]);
    const Home = await loadHome();
    render(<Home />);

    const error = await screen.findByRole("alert");
    expect(error.textContent).toContain("We couldn’t load the opportunity directory");
    expect(error.textContent).toContain("Existing records are not displayed unless the database returns them");
    expect(screen.queryByText(returnedRecord.name)).toBeNull();

    await user.click(screen.getByRole("button", { name: "Retry" }));
    expect(await screen.findByText(returnedRecord.name)).toBeTruthy();
    expect(feedMocks.fetch).toHaveBeenCalledTimes(2);
  });

  it("uses static sample rows only in unconfigured local development", async () => {
    feedMocks.configured = false;
    vi.stubEnv("DEV", true);
    vi.stubEnv("PROD", false);
    const Home = await loadHome();
    render(<Home />);

    expect(screen.getByRole("status").textContent).toContain("Local development preview");
    expect(screen.getByText(scholarships[0].name)).toBeTruthy();
    expect(feedMocks.fetch).not.toHaveBeenCalled();
  });

  it("fails closed in a production build when Supabase configuration is missing", async () => {
    feedMocks.configured = false;
    vi.stubEnv("DEV", false);
    vi.stubEnv("PROD", true);
    const Home = await loadHome();
    render(<Home />);

    expect(screen.getByRole("alert").textContent).toContain("Supabase is not configured for this production build");
    expect(screen.queryByText(scholarships[0].name)).toBeNull();
    expect(feedMocks.fetch).not.toHaveBeenCalled();
  });
});
