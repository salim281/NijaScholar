import { describe, expect, it } from "vitest";
import { scholarships } from "../data/scholarships";
import {
  cycleStatusLabel,
  getCycleStatus,
  mapLegacyScholarship,
  mapOpportunityToPublic,
  validateOpportunity,
  type OpportunityFormData,
  type OpportunityRecord,
} from "./opportunities";

const baseRecord: OpportunityRecord = {
  id: "new-grant",
  name: "Research support grant",
  provider: "Example Foundation",
  opportunity_type: "grant",
  description: "A grant for eligible student researchers.",
  category: "Grant",
  eligibility: "Nigerian students in an eligible research programme.",
  eligibility_source_url: "https://example.org/eligibility",
  education_levels: ["Undergraduate"],
  funding_type: "Grant / award",
  location: "Nigeria",
  opening_date: "2026-12-10",
  deadline_date: "2026-12-31",
  deadline_notes: "",
  application_url: "https://example.org/apply",
  verification_source_url: "https://example.org/call",
  last_verified_on: "2026-12-09",
  publication_status: "published",
  cycle_status_override: null,
  image_url: "",
  no_application_fee: false,
  fee_source_url: "",
  english_test_note: "",
  english_test_source_url: "",
  sort_order: 1000,
};

function formData(overrides: Partial<OpportunityFormData> = {}): OpportunityFormData {
  const { id: _id, created_at: _createdAt, updated_at: _updatedAt, ...rest } = baseRecord;
  return { ...rest, ...overrides };
}

describe("opportunity cycle status", () => {
  it("uses an explicit extension or withdrawal override before date calculation", () => {
    expect(getCycleStatus({ ...baseRecord, deadline_date: "2026-12-01", cycle_status_override: "open" }, "2026-12-12")).toBe("open");
    expect(getCycleStatus({ ...baseRecord, cycle_status_override: "withdrawn" }, "2026-12-12")).toBe("withdrawn");
  });

  it("marks a cycle upcoming before its verified opening date", () => {
    expect(getCycleStatus(baseRecord, "2026-12-09")).toBe("upcoming");
  });

  it("marks a cycle open during its inclusive date window", () => {
    expect(getCycleStatus(baseRecord, "2026-12-10")).toBe("open");
    expect(getCycleStatus(baseRecord, "2026-12-31")).toBe("open");
  });

  it("marks a cycle closed after the verified deadline without deleting it", () => {
    expect(getCycleStatus(baseRecord, "2027-01-01")).toBe("closed");
  });

  it("keeps legacy deadline prose as the fallback when structured dates are absent", () => {
    expect(getCycleStatus({ ...baseRecord, opening_date: null, deadline_date: null, deadline_notes: "The next application window is forthcoming." }, "2026-12-12")).toBe("upcoming");
    expect(getCycleStatus({ ...baseRecord, opening_date: null, deadline_date: null, deadline_notes: "Provider says applications are closed." }, "2026-12-12")).toBe("closed");
    expect(getCycleStatus({ ...baseRecord, opening_date: null, deadline_date: null, deadline_notes: "Applications are open and close 18 December." }, "2026-12-12")).toBe("open");
    expect(getCycleStatus({ ...baseRecord, opening_date: null, deadline_date: null, deadline_notes: "Cycle is open as of 7 December; no exact closing date is published." }, "2026-12-12")).toBe("unknown");
    expect(getCycleStatus({ ...baseRecord, opening_date: null, deadline_date: null, deadline_notes: "Status is mixed and applicants must confirm the course-specific deadline on the course page." }, "2026-12-12")).toBe("unknown");
  });

  it("allows an explicit unconfirmed override to suppress stale or mixed prose", () => {
    expect(getCycleStatus({ ...baseRecord, cycle_status_override: "unknown", deadline_notes: "Applications are open as of last week." }, "2026-12-12")).toBe("unknown");
    expect(cycleStatusLabel("closed")).toBe("Closed");
    expect(cycleStatusLabel("unknown")).toBe("Status unconfirmed");
  });
});

describe("opportunity data preservation and publishing", () => {
  it("maps all static records without changing IDs, sources, or deadline prose", () => {
    expect(scholarships).toHaveLength(37);
    for (const legacy of scholarships) {
      const mapped = mapLegacyScholarship(legacy);
      expect(mapped.id).toBe(legacy.id);
      expect(mapped.url).toBe(legacy.url);
      expect(mapped.deadline).toBe(legacy.deadline);
      expect(mapped.deadlineUrl).toBe(legacy.deadlineUrl);
      expect(mapped.verifiedOn).toBe(legacy.verifiedOn);
    }
    const fallbackById = new Map(scholarships.map((legacy) => [legacy.id, mapLegacyScholarship(legacy)]));
    expect(fallbackById.get("waaw")?.cycleStatus).toBe("open");
    expect(fallbackById.get("nnpc-totalenergies")?.cycleStatus).toBe("closed");
    expect(fallbackById.get("stipendium-hungaricum")?.cycleStatus).toBe("upcoming");
    expect(fallbackById.get("kano-scholarship")?.cycleStatus).toBe("unknown");
    expect(fallbackById.get("isdb-scholarships")?.cycleStatus).toBe("unknown");
  });

  it("maps a database record to the public card contract while preserving stable fields", () => {
    const mapped = mapOpportunityToPublic(baseRecord);
    expect(mapped.id).toBe("new-grant");
    expect(mapped.opportunityType).toBe("grant");
    expect(mapped.deadlineUrl).toBe(baseRecord.verification_source_url);
    expect(mapped.applicationDeadline).toBe(baseRecord.deadline_date);
    expect(mapped.cycleStatus).toBe("open");
  });

  it("rejects publication without a manual verification date and source URL", () => {
    const errors = validateOpportunity(formData({ publication_status: "published", last_verified_on: null, verification_source_url: "" }));
    expect(errors).toContain("A published opportunity needs a valid HTTPS verification source URL.");
    expect(errors).toContain("A published opportunity needs a valid manual last-verified date.");
  });

  it("accepts a properly verified opportunity for publication", () => {
    expect(validateOpportunity(formData())).toEqual([]);
  });
});
