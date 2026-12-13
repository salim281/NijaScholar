import type { FundingType, Scholarship, StudyLevel } from "@/data/scholarships";

export const opportunityKinds = [
  { value: "scholarship", label: "Scholarship" },
  { value: "internship", label: "Internship" },
  { value: "fellowship", label: "Fellowship" },
  { value: "grant", label: "Grant" },
  { value: "competition", label: "Competition" },
  { value: "training_programme", label: "Training programme" },
  { value: "student_exchange", label: "Student exchange programme" },
] as const;

export type OpportunityKind = (typeof opportunityKinds)[number]["value"];
export type PublicationStatus = "draft" | "pending_verification" | "published" | "archived";
export type CycleStatus = "upcoming" | "open" | "closed" | "withdrawn" | "unknown";
export type CycleOverride = CycleStatus | null;

export type OpportunityRecord = {
  id: string;
  name: string;
  provider: string;
  opportunity_type: OpportunityKind;
  description: string;
  category: string;
  eligibility: string;
  eligibility_source_url: string;
  education_levels: string[];
  funding_type: string;
  location: string;
  opening_date: string | null;
  deadline_date: string | null;
  deadline_notes: string;
  application_url: string;
  verification_source_url: string;
  last_verified_on: string | null;
  publication_status: PublicationStatus;
  cycle_status_override: CycleOverride;
  image_url: string;
  no_application_fee: boolean;
  fee_source_url: string;
  english_test_note: string;
  english_test_source_url: string;
  sort_order: number;
  created_at?: string;
  updated_at?: string;
};

export type OpportunityFormData = Omit<OpportunityRecord, "id" | "created_at" | "updated_at">;

export type PublicOpportunity = Scholarship & {
  opportunityType: OpportunityKind;
  cycleStatus: CycleStatus;
  openingDate: string | null;
  applicationDeadline: string | null;
  imageUrl: string;
};

export function legacyCycleStatus(deadlineNotes: string): CycleStatus {
  const text = deadlineNotes.toLowerCase();
  const ambiguousStatus = /\b(unconfirmed|not confirmed|status is mixed|mixed status)\b/.test(text)
    || /no (?:single|common|programme-wide|program-wide).{0,100}\bstatus\b/.test(text)
    || /cannot be verified as (?:open|closed)|check each (?:chosen )?(?:master|course)|confirm on the course page/.test(text)
    || (/course-specific deadlines?/.test(text) && /confirm|usually|or\s+\d/.test(text))
    || (/no exact closing date/.test(text) && /\bopen\b/.test(text));
  if (ambiguousStatus) return "unknown";
  if (/\bopen as of\b|\bcycle is open\b|\bapplications? (?:are )?open\b/.test(text)) return "open";
  if (/\bforthcoming\b|\bupcoming\b|\breopen(?:s|ing)? in 20\d{2}\b/.test(text)) return "upcoming";
  if (/\bclosed\b|\bcycle has ended\b|\bsubmission is closed\b/.test(text)) return "closed";
  return "unknown";
}

function validDate(value?: string | null): string | null {
  if (!value || !/^\d{4}-\d{2}-\d{2}$/.test(value)) return null;
  const parsed = new Date(`${value}T00:00:00.000Z`);
  return Number.isNaN(parsed.getTime()) || parsed.toISOString().slice(0, 10) !== value ? null : value;
}

export function getCycleStatus(
  opportunity: Pick<OpportunityRecord, "opening_date" | "deadline_date" | "cycle_status_override" | "deadline_notes">,
  today = new Date().toISOString().slice(0, 10),
): CycleStatus {
  if (opportunity.cycle_status_override) return opportunity.cycle_status_override;

  const opening = validDate(opportunity.opening_date);
  const deadline = validDate(opportunity.deadline_date);
  const currentDay = validDate(today) ?? new Date().toISOString().slice(0, 10);

  if (opening && currentDay < opening) return "upcoming";
  if (deadline && currentDay > deadline) return "closed";
  if (opening || deadline) return "open";
  return legacyCycleStatus(opportunity.deadline_notes ?? "");
}

export function cycleStatusLabel(status: CycleStatus): string {
  switch (status) {
    case "open": return "Open";
    case "upcoming": return "Upcoming";
    case "closed": return "Closed";
    case "withdrawn": return "Withdrawn";
    default: return "Status unconfirmed";
  }
}

function formatDate(date: string): string {
  const parsed = validDate(date);
  if (!parsed) return date;
  return new Date(`${parsed}T00:00:00.000Z`).toLocaleDateString("en-GB", {
    day: "numeric",
    month: "long",
    year: "numeric",
    timeZone: "UTC",
  });
}

function deadlineText(record: OpportunityRecord): string {
  if (record.deadline_notes?.trim()) return record.deadline_notes;
  if (record.opening_date && record.deadline_date) {
    return `Applications open ${formatDate(record.opening_date)} and close ${formatDate(record.deadline_date)}.`;
  }
  if (record.deadline_date) return `Application deadline: ${formatDate(record.deadline_date)}.`;
  if (record.opening_date) return `Applications open from ${formatDate(record.opening_date)}. Check the provider for the closing date.`;
  return "No application deadline has been published by the provider.";
}

export function mapOpportunityToPublic(record: OpportunityRecord): PublicOpportunity {
  return {
    id: record.id,
    name: record.name,
    provider: record.provider,
    country: record.location || "Location not specified",
    levels: (record.education_levels ?? []) as StudyLevel[],
    funding: (record.funding_type || "Funding varies") as FundingType,
    summary: record.description,
    url: record.application_url,
    category: record.category || opportunityKinds.find((kind) => kind.value === record.opportunity_type)?.label || "Opportunity",
    deadline: deadlineText(record),
    deadlineUrl: record.verification_source_url,
    eligibility: record.eligibility,
    eligibilityUrl: record.eligibility_source_url,
    noApplicationFee: record.no_application_fee,
    feeSourceUrl: record.fee_source_url,
    verifiedOn: record.last_verified_on ?? "",
    englishTestNote: record.english_test_note || undefined,
    englishTestSourceUrl: record.english_test_source_url || undefined,
    opportunityType: record.opportunity_type,
    cycleStatus: getCycleStatus(record),
    openingDate: record.opening_date,
    applicationDeadline: record.deadline_date,
    imageUrl: record.image_url,
  };
}

export function mapLegacyScholarship(scholarship: Scholarship): PublicOpportunity {
  return {
    ...scholarship,
    opportunityType: "scholarship",
    cycleStatus: legacyCycleStatus(scholarship.deadline),
    openingDate: null,
    applicationDeadline: null,
    imageUrl: "",
  };
}

export function isValidHttpsUrl(value: string): boolean {
  try {
    const url = new URL(value.trim());
    return url.protocol === "https:" && Boolean(url.hostname) && !url.username && !url.password;
  } catch {
    return false;
  }
}

function sourceUrlListIsValid(value: string): boolean {
  const urls = value.trim().split(/\s+/).filter(Boolean);
  return urls.length > 0 && urls.every(isValidHttpsUrl);
}

export function validateOpportunity(input: OpportunityFormData): string[] {
  const errors: string[] = [];
  if (!input.name.trim()) errors.push("Add an opportunity name.");
  if (!input.provider.trim()) errors.push("Add the provider.");
  if (!input.description.trim()) errors.push("Add a description.");
  if (!input.eligibility.trim()) errors.push("Add eligibility information.");
  if (!input.location.trim()) errors.push("Add the location.");
  if (!input.funding_type.trim()) errors.push("Add the funding type.");
  if (!input.education_levels.length) errors.push("Select at least one education level.");
  if (!isValidHttpsUrl(input.application_url)) errors.push("The official application URL must be a valid HTTPS link.");
  if (input.image_url.trim() && !isValidHttpsUrl(input.image_url)) errors.push("The optional image URL must be a valid HTTPS link.");
  if (input.eligibility_source_url.trim() && !sourceUrlListIsValid(input.eligibility_source_url)) errors.push("Eligibility source links must be valid HTTPS URLs separated by spaces.");
  if (input.fee_source_url.trim() && !sourceUrlListIsValid(input.fee_source_url)) errors.push("Fee source links must be valid HTTPS URLs separated by spaces.");
  if (input.no_application_fee && !sourceUrlListIsValid(input.fee_source_url)) errors.push("The no-application-fee badge needs an official HTTPS source.");
  if (input.english_test_source_url.trim() && !sourceUrlListIsValid(input.english_test_source_url)) errors.push("English-test source links must be valid HTTPS URLs separated by spaces.");
  if (input.publication_status === "published") {
    if (!sourceUrlListIsValid(input.verification_source_url)) errors.push("A published opportunity needs a valid HTTPS verification source URL.");
    if (!input.last_verified_on || !validDate(input.last_verified_on)) errors.push("A published opportunity needs a valid manual last-verified date.");
  }
  if (input.verification_source_url.trim() && !sourceUrlListIsValid(input.verification_source_url)) errors.push("Verification source links must be valid HTTPS URLs separated by spaces.");
  if (input.opening_date && !validDate(input.opening_date)) errors.push("The opening date is invalid.");
  if (input.deadline_date && !validDate(input.deadline_date)) errors.push("The deadline date is invalid.");
  if (input.opening_date && input.deadline_date && input.opening_date > input.deadline_date) errors.push("The opening date must be on or before the deadline.");
  if (input.last_verified_on && !validDate(input.last_verified_on)) errors.push("The last-verified date is invalid.");
  return errors;
}
