// @vitest-environment jsdom
import React from "react";
import { cleanup, render, screen, waitFor } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import { afterEach, beforeEach, describe, expect, it, vi } from "vitest";
import Admin from "./Admin";

const mocks = vi.hoisted(() => ({
  listeners: [] as Array<(event: string, session: any) => void>,
  session: { user: { email: "admin@example.test" } },
  auth: {
    getSession: vi.fn(),
    onAuthStateChange: vi.fn(),
    signInWithPassword: vi.fn(),
    signOut: vi.fn(),
  },
  api: {
    checkAdminAuthorization: vi.fn(),
    fetchAdminOpportunities: vi.fn(),
    saveOpportunity: vi.fn(),
    updateOpportunityStatus: vi.fn(),
    removeOpportunity: vi.fn(),
    records: [] as any[],
  },
}));

vi.mock("@/lib/supabase", () => ({
  supabaseConfigured: true,
  supabase: { auth: mocks.auth },
}));

vi.mock("@/lib/opportunityApi", () => ({
  checkAdminAuthorization: mocks.api.checkAdminAuthorization,
  fetchAdminOpportunities: mocks.api.fetchAdminOpportunities,
  saveOpportunity: mocks.api.saveOpportunity,
  updateOpportunityStatus: mocks.api.updateOpportunityStatus,
  removeOpportunity: mocks.api.removeOpportunity,
}));

function emitAuth(event: string, session: any) {
  for (const listener of mocks.listeners) listener(event, session);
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

async function signInAsAdministrator(user: Awaited<ReturnType<typeof userEvent.setup>>) {
  await user.type(screen.getByLabelText("Email address"), "admin@example.test");
  await user.type(screen.getByLabelText("Password"), "not-a-real-password");
  await user.click(screen.getByRole("button", { name: "Sign in securely" }));
  await screen.findByRole("heading", { name: "Dashboard overview" });
}

async function createTestOpportunity(user: Awaited<ReturnType<typeof userEvent.setup>>, name = "QA scholarship") {
  await user.click(screen.getByRole("button", { name: "Scholarships" }));
  await user.click(screen.getByRole("button", { name: "Add scholarship" }));
  await user.type(screen.getByLabelText(/Opportunity name/), name);
  await user.type(screen.getByLabelText(/Provider/), "NijaScholar UI test");
  await user.type(screen.getByLabelText(/Description/), "Temporary UI-only fixture for automated component testing.");
  await user.type(screen.getAllByLabelText(/Eligibility/)[0], "Test applicants in an eligible programme.");
  await user.click(screen.getByLabelText("Undergraduate"));
  await user.type(screen.getByLabelText(/Official application URL/), "https://example.test/apply");
  await user.type(screen.getByLabelText(/Verification source URL/), "https://example.test/verify");
  await user.type(screen.getByLabelText(/Last verified on/), "2026-12-13");
  await user.click(screen.getByRole("button", { name: "Create opportunity" }));
  await screen.findByText(name);
}

afterEach(() => {
  cleanup();
  vi.restoreAllMocks();
});

beforeEach(() => {
  mocks.listeners.length = 0;
  mocks.api.records.length = 0;
  vi.resetAllMocks();
  mocks.auth.getSession.mockResolvedValue({ data: { session: null }, error: null });
  mocks.auth.onAuthStateChange.mockImplementation((callback: (event: string, session: any) => void) => {
    mocks.listeners.push(callback);
    return { data: { subscription: { unsubscribe: vi.fn() } } };
  });
  mocks.auth.signInWithPassword.mockImplementation(async () => {
    emitAuth("SIGNED_IN", mocks.session);
    return { error: null };
  });
  mocks.auth.signOut.mockImplementation(async () => {
    emitAuth("SIGNED_OUT", null);
    return { error: null };
  });
  mocks.api.checkAdminAuthorization.mockResolvedValue(true);
  mocks.api.fetchAdminOpportunities.mockImplementation(async () => [...mocks.api.records]);
  mocks.api.saveOpportunity.mockImplementation(async (data: any, id?: string) => {
    if (id) {
      const updated = { ...mocks.api.records.find((record) => record.id === id), ...data, id };
      mocks.api.records = mocks.api.records.map((record) => record.id === id ? updated : record);
      return updated;
    }
    const created = { ...data, id: `qa-${mocks.api.records.length + 1}`, created_at: "2026-12-13T00:00:00Z", updated_at: "2026-12-13T00:00:00Z" };
    mocks.api.records = [created, ...mocks.api.records];
    return created;
  });
  mocks.api.updateOpportunityStatus.mockImplementation(async (id: string, publication_status: string) => {
    const updated = { ...mocks.api.records.find((record) => record.id === id), publication_status };
    mocks.api.records = mocks.api.records.map((record) => record.id === id ? updated : record);
    return updated;
  });
  mocks.api.removeOpportunity.mockImplementation(async (id: string) => {
    mocks.api.records = mocks.api.records.filter((record) => record.id !== id);
  });
});

describe("Admin Dashboard UI", () => {
  it("signs in, creates and edits an opportunity, changes workflow states, confirms deletion, and signs out", async () => {
    const user = userEvent.setup();
    const confirm = vi.spyOn(window, "confirm").mockReturnValue(false);
    render(<Admin />);
    expect(await screen.findByRole("heading", { name: "Administrator sign-in" })).toBeTruthy();
    await signInAsAdministrator(user);
    expect(mocks.api.checkAdminAuthorization).toHaveBeenCalledTimes(1);
    expect(mocks.api.fetchAdminOpportunities).toHaveBeenCalledTimes(1);

    await createTestOpportunity(user);
    expect(mocks.api.saveOpportunity).toHaveBeenCalledTimes(1);

    await user.click(screen.getByRole("button", { name: "Edit QA scholarship" }));
    const nameField = screen.getByLabelText(/Opportunity name/);
    await user.clear(nameField);
    await user.type(nameField, "QA scholarship edited");
    await user.click(screen.getByRole("button", { name: "Save changes" }));
    expect(await screen.findByText("QA scholarship edited")).toBeTruthy();
    expect(mocks.api.saveOpportunity).toHaveBeenLastCalledWith(expect.objectContaining({ name: "QA scholarship edited" }), "qa-1");

    await user.click(screen.getByRole("button", { name: "Publish" }));
    expect(await screen.findByRole("button", { name: "Unpublish" })).toBeTruthy();
    await user.click(screen.getByRole("button", { name: "Unpublish" }));
    await waitFor(() => expect(screen.getByText("pending verification")).toBeTruthy());

    await user.click(screen.getByRole("button", { name: "Archive QA scholarship edited" }));
    await user.click(screen.getByRole("button", { name: "Archived" }));
    expect(await screen.findByText("QA scholarship edited")).toBeTruthy();
    await user.click(screen.getByRole("button", { name: "Restore" }));
    await user.click(screen.getByRole("button", { name: /^Drafts & verification/ }));
    expect(await screen.findByText("QA scholarship edited")).toBeTruthy();

    await user.click(screen.getByRole("button", { name: "Delete incorrect or duplicate record QA scholarship edited" }));
    expect(confirm).toHaveBeenCalledTimes(1);
    expect(confirm.mock.calls[0][0]).toContain("Permanently delete");
    expect(mocks.api.removeOpportunity).not.toHaveBeenCalled();
    confirm.mockReturnValue(true);
    await user.click(screen.getByRole("button", { name: "Delete incorrect or duplicate record QA scholarship edited" }));
    await waitFor(() => expect(mocks.api.removeOpportunity).toHaveBeenCalledWith("qa-1"));
    expect(screen.queryByText("QA scholarship edited")).toBeNull();

    await user.click(screen.getByRole("button", { name: "Sign out" }));
    expect(await screen.findByRole("heading", { name: "Administrator sign-in" })).toBeTruthy();
    expect(mocks.api.records).toHaveLength(0);
  });

  it("denies a signed-in non-admin before loading any dashboard records", async () => {
    mocks.auth.getSession.mockResolvedValue({ data: { session: mocks.session }, error: null });
    mocks.api.checkAdminAuthorization.mockResolvedValue(false);
    render(<Admin />);

    expect(await screen.findByRole("heading", { name: "Administrator access required" })).toBeTruthy();
    expect(mocks.api.fetchAdminOpportunities).not.toHaveBeenCalled();
    expect(screen.getByText(/not on the NijaScholar administrator allowlist/i)).toBeTruthy();
  });

  it("returns to sign-in and hides dashboard data when a protected read receives an expired-session response", async () => {
    mocks.auth.getSession.mockResolvedValue({ data: { session: mocks.session }, error: null });
    mocks.api.fetchAdminOpportunities.mockRejectedValue({ status: 401, code: "PGRST301", message: "JWT expired" });
    render(<Admin />);

    expect(await screen.findByText("Your administrator session expired or was rejected. Please sign in again.")).toBeTruthy();
    expect(screen.getByRole("heading", { name: "Administrator sign-in" })).toBeTruthy();
    expect(screen.queryByRole("heading", { name: "Dashboard overview" })).toBeNull();
  });

  it("shows record-loading and error states, and retries a failed dashboard read", async () => {
    const user = userEvent.setup();
    const request = deferred<any[]>();
    mocks.auth.getSession.mockResolvedValue({ data: { session: mocks.session }, error: null });
    mocks.api.fetchAdminOpportunities.mockReturnValueOnce(request.promise).mockResolvedValueOnce([]);
    render(<Admin />);

    expect(await screen.findByText("Loading opportunity records…")).toBeTruthy();
    request.reject(new Error("temporary network failure"));
    const error = await screen.findByRole("alert");
    expect(error.textContent).toContain("The opportunities could not be loaded");
    await user.click(screen.getByRole("button", { name: "Retry" }));
    expect(await screen.findByRole("heading", { name: "Dashboard overview" })).toBeTruthy();
    expect(mocks.api.fetchAdminOpportunities).toHaveBeenCalledTimes(2);
  });
});
