import { readFileSync } from "node:fs";
import { fileURLToPath } from "node:url";
import { describe, expect, it } from "vitest";
import { scholarships } from "../../client/src/data/scholarships";

const migrationUrl = new URL("../migrations/20261212000100_opportunities_admin.sql", import.meta.url);
const migration = readFileSync(fileURLToPath(migrationUrl), "utf8");
const legacySeedText = migration.match(/\$legacy\$([\s\S]*?)\$legacy\$/)?.[1];
if (!legacySeedText) throw new Error("The migration is missing its legacy scholarship seed payload.");
const legacySeed = JSON.parse(legacySeedText) as Array<Record<string, unknown>>;

describe("Supabase migration and RLS contract", () => {
  it("preserves the 37 existing stable IDs, application links, verification links, and deadline prose", () => {
    expect(legacySeed).toHaveLength(37);
    expect(legacySeed.map((record) => record.id)).toEqual(scholarships.map((record) => record.id));
    expect(new Set(legacySeed.map((record) => record.id)).size).toBe(37);
    for (const [index, original] of scholarships.entries()) {
      const seeded = legacySeed[index];
      expect(seeded.name).toBe(original.name);
      expect(seeded.provider).toBe(original.provider);
      expect(seeded.location).toBe(original.country);
      expect(seeded.education_levels).toEqual(original.levels);
      expect(seeded.funding_type).toBe(original.funding);
      expect(seeded.description).toBe(original.summary);
      expect(seeded.category).toBe(original.category);
      expect(seeded.application_url).toBe(original.url);
      expect(seeded.verification_source_url).toBe(original.deadlineUrl);
      expect(seeded.deadline_notes).toBe(original.deadline);
      expect(seeded.eligibility).toBe(original.eligibility);
      expect(seeded.eligibility_source_url).toBe(original.eligibilityUrl);
      expect(seeded.no_application_fee).toBe(original.noApplicationFee);
      expect(seeded.fee_source_url).toBe(original.feeSourceUrl);
      expect(seeded.last_verified_on).toBe(original.verifiedOn);
      expect(seeded.english_test_note).toBe(original.englishTestNote ?? "");
      expect(seeded.english_test_source_url).toBe(original.englishTestSourceUrl ?? "");
      expect(seeded.sort_order).toBe(index);
    }
    expect(migration).toContain("ON CONFLICT (id) DO NOTHING");
    expect(migration).toContain("NULL::date, NULL::date");
  });

  it("seeds cycle status separately from public publication status", () => {
    const byId = new Map(legacySeed.map((record) => [record.id, record]));
    expect(migration).toContain("legacy.cycle_status_override");
    expect(migration).toContain("'unknown'");
    expect(migration).toContain("'published'");
    expect(byId.get("nnpc-totalenergies")?.cycle_status_override).toBe("closed");
    expect(byId.get("stipendium-hungaricum")?.cycle_status_override).toBe("upcoming");
    expect(byId.get("kano-scholarship")?.cycle_status_override).toBe("unknown");
    expect(byId.get("gates-cambridge")?.cycle_status_override).toBe("unknown");
    const counts = legacySeed.reduce<Record<string, number>>((total, record) => {
      const status = String(record.cycle_status_override);
      total[status] = (total[status] ?? 0) + 1;
      return total;
    }, {});
    expect(counts).toEqual({ open: 4, closed: 21, unknown: 7, upcoming: 5 });
  });

  it("enables RLS and gives anonymous visitors only the verified, published read policy", () => {
    expect(migration).toMatch(/ALTER TABLE public\.opportunities ENABLE ROW LEVEL SECURITY/i);
    expect(migration).toMatch(/CREATE POLICY "Public read verified published opportunities"[\s\S]*?FOR SELECT TO anon, authenticated[\s\S]*?publication_status = 'published'[\s\S]*?last_verified_on IS NOT NULL[\s\S]*?verification_source_url ~[\s\S]*?application_url ~/i);
    expect(migration).toMatch(/REVOKE ALL ON TABLE public\.opportunities FROM PUBLIC, anon, authenticated/i);
    expect(migration).toMatch(/GRANT SELECT ON TABLE public\.opportunities TO anon, authenticated/i);
    expect(migration).not.toMatch(/GRANT\s+(?:INSERT|UPDATE|DELETE)[\s,]*(?:INSERT|UPDATE|DELETE)?[\s,]*ON TABLE public\.opportunities TO anon/i);
  });

  it("requires the UUID allowlist for authenticated CRUD, including deletion", () => {
    expect(migration).toMatch(/SECURITY DEFINER[\s\S]*?public\.admin_users[\s\S]*?auth\.uid\(\)[\s\S]*?is_active/i);
    expect(migration).toMatch(/CREATE POLICY "Admins read all opportunities"[\s\S]*?FOR SELECT TO authenticated[\s\S]*?public\.is_nijascholar_admin\(\)/i);
    expect(migration).toMatch(/CREATE POLICY "Admins insert opportunities"[\s\S]*?FOR INSERT TO authenticated[\s\S]*?public\.is_nijascholar_admin\(\)/i);
    expect(migration).toMatch(/CREATE POLICY "Admins update opportunities"[\s\S]*?FOR UPDATE TO authenticated[\s\S]*?USING \(public\.is_nijascholar_admin\(\)\)/i);
    expect(migration).toMatch(/CREATE POLICY "Admins delete incorrect or duplicate opportunities"[\s\S]*?FOR DELETE TO authenticated[\s\S]*?public\.is_nijascholar_admin\(\)/i);
    expect(migration).toMatch(/opportunities_published_verified CHECK[\s\S]*?last_verified_on IS NOT NULL[\s\S]*?verification_source_url[\s\S]*?application_url/i);
    expect(migration).toMatch(/opportunities_fee_claim_has_source CHECK[\s\S]*?NOT no_application_fee[\s\S]*?fee_source_url ~/i);
  });
});
