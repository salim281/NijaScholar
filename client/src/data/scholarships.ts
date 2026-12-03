export type StudyLevel = "Undergraduate" | "Master’s" | "PhD" | "Entrepreneurship";
export type FundingType = "Fully funded options" | "Funding varies" | "Grant / award";

export type Scholarship = {
  id: string;
  name: string;
  provider: string;
  country: string;
  levels: StudyLevel[];
  funding: FundingType;
  summary: string;
  url: string;
  category: string;
};

/**
 * Starter directory, not a live feed. Program cycles, eligibility, and funding
 * can change; every record links to a provider page for current details.
 */
export const scholarships: Scholarship[] = [
  {
    id: "chevening",
    name: "Chevening Scholarships",
    provider: "Chevening",
    country: "United Kingdom",
    levels: ["Master’s"],
    funding: "Fully funded options",
    summary: "A UK government scholarship programme for eligible one-year master’s study. Confirm this cycle’s rules directly with Chevening.",
    url: "https://www.chevening.org/",
    category: "Government award",
  },
  {
    id: "commonwealth",
    name: "Commonwealth Scholarships",
    provider: "Commonwealth Scholarship Commission",
    country: "United Kingdom",
    levels: ["Master’s", "PhD"],
    funding: "Fully funded options",
    summary: "Scholarship schemes support eligible applicants from Commonwealth countries. Scheme, nomination route, and deadlines vary.",
    url: "https://cscuk.fcdo.gov.uk/",
    category: "Government award",
  },
  {
    id: "daad",
    name: "DAAD Scholarships",
    provider: "DAAD",
    country: "Germany",
    levels: ["Master’s", "PhD"],
    funding: "Funding varies",
    summary: "A range of scholarships and study opportunities for international students. Search the DAAD database for a programme matching your profile.",
    url: "https://www.daad.de/en/studying-in-germany/scholarships/",
    category: "Study abroad",
  },
  {
    id: "turkiye",
    name: "Türkiye Scholarships",
    provider: "Türkiye Scholarships",
    country: "Türkiye",
    levels: ["Undergraduate", "Master’s", "PhD"],
    funding: "Fully funded options",
    summary: "A government scholarship programme with opportunities at multiple study levels. Check current programme conditions and application dates.",
    url: "https://www.turkiyeburslari.gov.tr/",
    category: "Government award",
  },
  {
    id: "erasmus",
    name: "Erasmus Mundus Joint Masters",
    provider: "European Commission",
    country: "Europe",
    levels: ["Master’s"],
    funding: "Fully funded options",
    summary: "Joint master’s programmes delivered by international university partnerships. Each course has its own entry rules and schedule.",
    url: "https://erasmus-plus.ec.europa.eu/opportunities/opportunities-for-individuals/students/erasmus-mundus-joint-masters",
    category: "Study abroad",
  },
  {
    id: "mastercard",
    name: "Mastercard Foundation Scholars Program",
    provider: "Mastercard Foundation",
    country: "Africa & partner universities",
    levels: ["Undergraduate", "Master’s"],
    funding: "Funding varies",
    summary: "Scholar opportunities are offered through participating partner institutions. Check the partner university for eligible courses and application steps.",
    url: "https://mastercardfdn.org/all/scholars/",
    category: "Partner university award",
  },
  {
    id: "isdb",
    name: "IsDB Scholarship Programmes",
    provider: "Islamic Development Bank",
    country: "Multiple countries",
    levels: ["Undergraduate", "Master’s", "PhD"],
    funding: "Funding varies",
    summary: "Several scholarship schemes serve different fields and applicant groups. Review the official programme page to find the scheme that fits.",
    url: "https://www.isdb.org/scholarships",
    category: "International award",
  },
  {
    id: "ptdf",
    name: "PTDF Scholarships",
    provider: "Petroleum Technology Development Fund",
    country: "Nigeria & selected destinations",
    levels: ["Master’s", "PhD"],
    funding: "Fully funded options",
    summary: "Nigerian postgraduate scholarship schemes in areas related to the petroleum and energy sectors. Current calls and eligible disciplines change.",
    url: "https://ptdf.gov.ng/",
    category: "Nigerian award",
  },
  {
    id: "stipendium",
    name: "Stipendium Hungaricum",
    provider: "Tempus Public Foundation",
    country: "Hungary",
    levels: ["Undergraduate", "Master’s", "PhD"],
    funding: "Fully funded options",
    summary: "Hungarian government scholarship programme with participating study options. Confirm Nigeria’s current application route and available courses.",
    url: "https://stipendiumhungaricum.hu/",
    category: "Government award",
  },
  {
    id: "mandela-rhodes",
    name: "Mandela Rhodes Scholarship",
    provider: "Mandela Rhodes Foundation",
    country: "South Africa",
    levels: ["Master’s"],
    funding: "Fully funded options",
    summary: "A postgraduate scholarship and leadership programme for eligible African students studying in South Africa. Verify current criteria with the Foundation.",
    url: "https://www.mandelarhodes.org/",
    category: "Leadership award",
  },
  {
    id: "fulbright",
    name: "Fulbright Opportunities",
    provider: "Fulbright Foreign Student Program",
    country: "United States",
    levels: ["Master’s", "PhD"],
    funding: "Funding varies",
    summary: "Graduate study and exchange opportunities are administered through country-specific programmes. Check the official listing for Nigeria-specific details.",
    url: "https://foreign.fulbrightonline.org/",
    category: "Exchange programme",
  },
  {
    id: "tony-elumelu",
    name: "TEF Entrepreneurship Programme",
    provider: "Tony Elumelu Foundation",
    country: "Africa",
    levels: ["Entrepreneurship"],
    funding: "Grant / award",
    summary: "Entrepreneurship training and seed-capital opportunities for African founders, subject to the current programme call and eligibility rules.",
    url: "https://www.tonyelumelufoundation.org/",
    category: "Entrepreneurship",
  },
];

export const studyLevels: StudyLevel[] = ["Undergraduate", "Master’s", "PhD", "Entrepreneurship"];
export const fundingTypes: FundingType[] = ["Fully funded options", "Funding varies", "Grant / award"];
export const countries = Array.from(new Set(scholarships.map((item) => item.country))).sort();
