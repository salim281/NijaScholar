export type StudyLevel = "Undergraduate" | "Master’s" | "PhD" | "Entrepreneurship" | "Professional fellowship" | "Research grant";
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
  deadline: string;
  deadlineUrl: string;
  eligibility: string;
  eligibilityUrl: string;
  noApplicationFee: boolean;
  feeSourceUrl: string;
  verifiedOn: string;
  englishTestNote?: string;
  englishTestSourceUrl?: string;
};

/**
 * Official-source check completed 2026-12-07. Dates and cycle status are not a live feed;
 * every listing links to an official program page and an official deadline source. If a date
 * is not published, the card says so rather than inferring the next cycle.
 */
export const scholarships: Scholarship[] = [
  {
    "id": "nlng-undergrad",
    "name": "NLNG Undergraduate Scholarship Scheme (UGSS)",
    "provider": "NLNG",
    "country": "Nigeria",
    "levels": [
      "Undergraduate"
    ],
    "funding": "Funding varies",
    "summary": "Nigerian undergraduate",
    "url": "https://nlngscholarships.smapply.io/prog/ugss/",
    "category": "Nigerian undergraduate",
    "deadline": "The 2026/2027 application cycle opened 30 November 2026 at 12:00 AM WAT and closes 31 December 2026 at 11:59 PM WAT. It is open as of 2026-12-08.",
    "deadlineUrl": "https://nlngscholarships.smapply.io/prog/ugss/",
    "eligibility": "Nigerian citizens residing in Nigeria; full-time first-year undergraduates at a federal or state university in the 2026/27 session; other academic and age rules apply.",
    "eligibilityUrl": "https://nlngscholarships.smapply.io/prog/ugss/",
    "noApplicationFee": true,
    "feeSourceUrl": "https://nlngscholarships.smapply.io/prog/ugss/",
    "verifiedOn": "2026-12-07"
  },
  {
    "id": "nnpc-totalenergies",
    "name": "NNPC Limited / TotalEnergies National Merit Scholarship Scheme (NMSS)",
    "provider": "NNPC Limited / TotalEnergies",
    "country": "Nigeria",
    "levels": [
      "Undergraduate"
    ],
    "funding": "Funding varies",
    "summary": "Nigerian undergraduate",
    "url": "https://csr-ngscholarship.totalenergies.com/scholarships/nmss",
    "category": "Nigerian undergraduate",
    "deadline": "The 2026/2027 cycle closed on 7 December 2026. No next-cycle deadline is published on the official page.",
    "deadlineUrl": "https://csr-ngscholarship.totalenergies.com/scholarships/nmss",
    "eligibility": "Full-time Nigerian university students at 100 or 200 level; UTME ≥200, plus CGPA ≥2.5/5.0 for 200-level applicants.",
    "eligibilityUrl": "https://csr-ngscholarship.totalenergies.com/scholarships/nmss",
    "noApplicationFee": true,
    "feeSourceUrl": "https://csr-ngscholarship.totalenergies.com/frequently-asked-questions",
    "verifiedOn": "2026-12-07"
  },
  {
    "id": "waaw",
    "name": "WAAW Foundation Scholarship",
    "provider": "WAAW Foundation",
    "country": "Africa",
    "levels": [
      "Undergraduate"
    ],
    "funding": "Funding varies",
    "summary": "Women in STEM",
    "url": "https://waawfoundation.org/scholarship/",
    "category": "Women in STEM",
    "deadline": "The official 2026/2027 scholarship article says applications are open and gives the deadline as December 18, 2026, at 12:00 PM WAT. As of 2026-12-07, the cycle is open.",
    "deadlineUrl": "https://waawfoundation.org/applying-for-the-2026-2027-waaw-foundation-scholarship-who-were-looking-for-and-how-to-answer-the-questions/",
    "eligibility": "Women of African origin who live and study in Africa and meet WAAW’s STEM, study-year, academic and need criteria.",
    "eligibilityUrl": "https://waawfoundation.org/scholarship/",
    "noApplicationFee": false,
    "feeSourceUrl": "",
    "verifiedOn": "2026-12-07"
  },
  {
    "id": "mtn-stem",
    "name": "MTN Foundation Science and Technology Scholarship (MTNF STS)",
    "provider": "MTN Foundation",
    "country": "Nigeria",
    "levels": [
      "Undergraduate"
    ],
    "funding": "Funding varies",
    "summary": "Nigerian undergraduate",
    "url": "https://www.mtn.ng/scholarships/",
    "category": "Nigerian undergraduate",
    "deadline": "As of 2026-12-07, the official application portal says ‘Submission is closed.’ The official provider pages reviewed do not publish an exact 2026 closing date or a next-cycle deadline/date; no future date is stated.",
    "deadlineUrl": "https://apps.mtn.ng/scholarships/form",
    "eligibility": "Nigerian students in public tertiary institutions enrolled in eligible Science & Technology courses; level-specific rules apply.",
    "eligibilityUrl": "https://www.mtn.ng/scholarships/",
    "noApplicationFee": false,
    "feeSourceUrl": "",
    "verifiedOn": "2026-12-07"
  },
  {
    "id": "mtn-blind",
    "name": "MTN Foundation Scholarship for Blind Students (MTNF SBS)",
    "provider": "MTN Foundation",
    "country": "Nigeria",
    "levels": [
      "Undergraduate"
    ],
    "funding": "Funding varies",
    "summary": "Nigerian undergraduate",
    "url": "https://www.mtn.ng/scholarships/",
    "category": "Nigerian undergraduate",
    "deadline": "The official page identifies a 2026 edition, but publishes no exact application deadline or next-cycle date. The official application portal currently states “Submission is closed”; therefore the linked application cycle is closed as of 2026-12-07. No forthcoming deadline is officially published.",
    "deadlineUrl": "https://www.mtn.ng/scholarships/",
    "eligibility": "Blind Nigerian students in 200 or 300 level at public tertiary institutions; Law applicants must be 300 level.",
    "eligibilityUrl": "https://www.mtn.ng/scholarships/",
    "noApplicationFee": false,
    "feeSourceUrl": "",
    "verifiedOn": "2026-12-07"
  },
  {
    "id": "seplat-undergrad",
    "name": "NNPC/SEPLAT JV National Undergraduate Scholarship 2026",
    "provider": "NNPC / Seplat Energy",
    "country": "Nigeria",
    "levels": [
      "Undergraduate"
    ],
    "funding": "Funding varies",
    "summary": "Nigerian undergraduate",
    "url": "https://www.seplatenergy.com/news-insights/news/nnpcseplat-jv-national-undergraduate-scholarship-2026/",
    "category": "Nigerian undergraduate",
    "deadline": "The latest official cycle located ran February 23–March 13, 2026; it was closed as of 2026-12-07. No deadline or dates for a subsequent cycle are published in the official materials reviewed. The exact 2026 dates are stated in Seplat’s official application PDF.",
    "deadlineUrl": "https://www.seplatenergy.com/media/s0lngtpc/undergraduate-scholarship2026-5.pdf",
    "eligibility": "Year-two-or-above students at Nigerian Federal or State universities; CGPA ≥3.5, five O’Level credits in one sitting and an eligible course.",
    "eligibilityUrl": "https://www.seplatenergy.com/news-insights/news/nnpcseplat-jv-national-undergraduate-scholarship-2026/",
    "noApplicationFee": false,
    "feeSourceUrl": "",
    "verifiedOn": "2026-12-07"
  },
  {
    "id": "ptdf",
    "name": "Petroleum Technology Development Fund (PTDF) Overseas and In-Country Scholarship Schemes",
    "provider": "Petroleum Technology Development Fund",
    "country": "Nigeria & selected destinations",
    "levels": [
      "Undergraduate",
      "Master’s",
      "PhD"
    ],
    "funding": "Fully funded options",
    "summary": "Nigerian postgraduate",
    "url": "https://scholarship.ptdf.gov.ng/",
    "category": "Nigerian postgraduate",
    "deadline": "No next application deadline/cycle is published on the official sources reviewed as of 2026-12-07. The latest official Overseas cycle located is the 2026 call, closing 27 February 2026 (closed). The official 2026/27 In-Country call ran 27 April–5 June 2026 (closed).",
    "deadlineUrl": "https://scholarship.ptdf.gov.ng/news/13/2026-overseas-postgraduate-scholarship-scheme-for-universities-in-the-united-kingdom--germany--france--and-malaysia",
    "eligibility": "Qualified Nigerian applicants for oil-and-gas-related in-country or overseas awards; discipline and degree-level rules vary by scheme.",
    "eligibilityUrl": "https://scholarship.ptdf.gov.ng/guidelines",
    "noApplicationFee": false,
    "feeSourceUrl": "",
    "verifiedOn": "2026-12-07"
  },
  {
    "id": "nhef-scholars",
    "name": "NHEF Scholars Program",
    "provider": "NHEF",
    "country": "Nigeria",
    "levels": [
      "Undergraduate"
    ],
    "funding": "Funding varies",
    "summary": "Leadership programme",
    "url": "https://thenhef.org/career-development-program/",
    "category": "Leadership programme",
    "deadline": "The latest official 2026 window closed Friday, March 20, 2026, at 11:59 p.m. WAT. No next application deadline or cycle date is published in the reviewed official sources as of 2026-12-07.",
    "deadlineUrl": "https://thenhef.org/expanded-access-2026-nhef-scholars-program-now-open-to-non-partner-universities-48-hour-window/",
    "eligibility": "Pre-penultimate or penultimate-year students at eligible Nigerian federal universities for the 2026 expanded window; partner-university rules differ.",
    "eligibilityUrl": "https://thenhef.org/expanded-access-2026-nhef-scholars-program-now-open-to-non-partner-universities-48-hour-window/",
    "noApplicationFee": false,
    "feeSourceUrl": "",
    "verifiedOn": "2026-12-07"
  },
  {
    "id": "lagos-bursary",
    "name": "Lagos State Scholarship and Bursary Awards (the Board's portal is titled Lagos State Scholarship and Bursary Application Portal)",
    "provider": "Lagos State Scholarship Board",
    "country": "Nigeria · Lagos State",
    "levels": [
      "Undergraduate",
      "Master’s",
      "PhD"
    ],
    "funding": "Funding varies",
    "summary": "State scholarship",
    "url": "https://portal.lagosscholarship.org/",
    "category": "State scholarship",
    "deadline": "Closed as of 2026-12-07: the Board reported that the 2025/2026 Bursary and Scholarship Awards application cycle had concluded, with its CBT held on 2026-09-12; that notice does not state the application deadline. No next-cycle deadline was found in the official sources checked. The most recent exact application closing date directly verified in an opened Board post is 2025-06-13, for the earlier 2023/2024 and 2024/2025 award cycles only—not the current cycle.",
    "deadlineUrl": "https://www.facebook.com/lssboard/posts/the-executive-secretary-of-the-lagos-state-scholarship-board-mrs-rasheedat-a-dar/1094699376442382/",
    "eligibility": "Lagos State indigenes enrolled in tertiary institutions in Nigeria; non-indigene eligibility is not documented.",
    "eligibilityUrl": "https://www.facebook.com/lssboard/posts/725247440054246/",
    "noApplicationFee": false,
    "feeSourceUrl": "",
    "verifiedOn": "2026-12-07"
  },
  {
    "id": "kano-scholarship",
    "name": "Kano State Scholarships Board scholarship programmes (official categories include Foreign Scholarship, Regular Internal Scholarship Programme, Private Universities Scholarship Programme, Nigerian Law Schools Scholarship, and other professional institutions)",
    "provider": "Kano State Scholarships Board",
    "country": "Nigeria · Kano State",
    "levels": [
      "Undergraduate",
      "Master’s",
      "PhD"
    ],
    "funding": "Funding varies",
    "summary": "Northern Nigeria · state award",
    "url": "https://kssbonline.org/about",
    "category": "Northern Nigeria · state award",
    "deadline": "No next-cycle dates or application deadline are published on the official Board pages reviewed, and no most recent exact official deadline was found. As of 2026-12-07, current-cycle status is unconfirmed; it cannot be verified as open, closed, or forthcoming.",
    "deadlineUrl": "https://kssbonline.org/application/scholarship",
    "eligibility": "Students of Kano State origin in tertiary institutions; the Board lists internal and foreign scholarship categories.",
    "eligibilityUrl": "https://kssbonline.org/about",
    "noApplicationFee": false,
    "feeSourceUrl": "",
    "verifiedOn": "2026-12-07"
  },
  {
    "id": "kaduna-scholarship",
    "name": "Kaduna State Scholarship and Loans Board — Local Scholarship",
    "provider": "Kaduna State Scholarship and Loans Board",
    "country": "Nigeria · Kaduna State",
    "levels": [
      "Undergraduate"
    ],
    "funding": "Funding varies",
    "summary": "Northern Nigeria · state award",
    "url": "https://kdsg-scholarship.com/scholarships",
    "category": "Northern Nigeria · state award",
    "deadline": "As of 2026-12-07, no next application deadline or forthcoming cycle date is published on the official sources reviewed. The latest official local-cycle reference is the 2025/2026 academic session; the Board reported physical verification/enrollment on 16–18 February 2026 (reported 25 February 2026), which is not stated as an application deadline. That cycle is past/closed; no newer exact deadline is confirmed.",
    "deadlineUrl": "https://x.com/kadss_lb/status/2026580376031373735",
    "eligibility": "Tertiary students of Kaduna State origin; indigene status is verified by the Board.",
    "eligibilityUrl": "https://x.com/kadss_lb/status/2026581714831638990",
    "noApplicationFee": false,
    "feeSourceUrl": "",
    "verifiedOn": "2026-12-07"
  },
  {
    "id": "federal-local",
    "name": "Nigeria Scholarship Award (NSA)",
    "provider": "Federal Ministry of Education",
    "country": "Nigeria",
    "levels": [
      "Undergraduate",
      "Master’s",
      "PhD"
    ],
    "funding": "Funding varies",
    "summary": "Nigerian government award",
    "url": "https://education.gov.ng/scholarship-award-department/",
    "category": "Nigerian government award",
    "deadline": "As of 2026-12-07, the official portal lists no current opportunity and says to check back later; no next-cycle date is announced, so no specific cycle can be classified as closed or forthcoming. No exact latest official application deadline was found/published in the official sources reviewed.",
    "deadlineUrl": "https://scholarship.education.gov.ng/scholarships",
    "eligibility": "Nigerian students in public tertiary institutions; official programme information covers undergraduate, HND and postgraduate awards.",
    "eligibilityUrl": "https://education.gov.ng/scholarship-award-department/",
    "noApplicationFee": false,
    "feeSourceUrl": "",
    "verifiedOn": "2026-12-07"
  },
  {
    "id": "tetfund-nrf",
    "name": "TETFund National Research Fund (NRF); the current opportunity is the NRF 2026 Grant Cycle Call for Concept Notes",
    "provider": "TETFund",
    "country": "Nigeria",
    "levels": [
      "Research grant"
    ],
    "funding": "Grant / award",
    "summary": "Research grant",
    "url": "https://nrf.tetfund.gov.ng/",
    "category": "Research grant",
    "deadline": "2026 concept-note portal opened 31 August 2026; exact deadline was 15 October 2026 (Nigerian time), with no extension; closed as of 2026-12-07. No later cycle deadline/date was found in the official sources reviewed.",
    "deadlineUrl": "https://oauife.edu.ng/wp-content/uploads/2026/08/TETFund-2026-National-Research-Fund-Grant-Cycle-Call-for-Concept-Note.pdf",
    "eligibility": "Lecturers at Nigerian public tertiary institutions applying as institution-based Principal Investigators; not a student scholarship.",
    "eligibilityUrl": "https://oauife.edu.ng/wp-content/uploads/2026/08/TETFund-2026-National-Research-Fund-Grant-Cycle-Call-for-Concept-Note.pdf",
    "noApplicationFee": false,
    "feeSourceUrl": "",
    "verifiedOn": "2026-12-07"
  },
  {
    "id": "aig-scholarship",
    "name": "AIG Scholarship (also styled by Oxford as the Aig-Imoukhuede MPP Scholarship)",
    "provider": "Aig-Imoukhuede Foundation",
    "country": "Nigeria & United Kingdom",
    "levels": [
      "Master’s"
    ],
    "funding": "Funding varies",
    "summary": "Public service · master’s",
    "url": "https://www.aigimoukhuedefoundation.org/developing-leaders-in-government/the-aig-scholarship",
    "category": "Public service · master’s",
    "deadline": "The official Foundation page says applications for the 2024/2025 AIG Scholarships are closed, but gives no exact closing date. No next-cycle date is published on that page as of 2026-12-07. The latest exact official deadline located is Friday, 9 September 2022, for the 2023–24 admissions cycle; that cycle is closed.",
    "deadlineUrl": "https://www.bsg.ox.ac.uk/news/introducing-new-aig-scholars-and-how-apply-next-year",
    "eligibility": "Nigeria-based federal or state public servants aged 25–45 with ≥7 years’ experience and a bachelor’s degree (minimum second-class upper).",
    "eligibilityUrl": "https://www.aigimoukhuedefoundation.org/developing-leaders-in-government/the-aig-scholarship",
    "noApplicationFee": false,
    "feeSourceUrl": "",
    "verifiedOn": "2026-12-07"
  },
  {
    "id": "tef-entrepreneurship",
    "name": "Tony Elumelu Foundation Entrepreneurship Programme (also styled TEF Entrepreneurship Programme)",
    "provider": "Tony Elumelu Foundation",
    "country": "Africa",
    "levels": [
      "Entrepreneurship"
    ],
    "funding": "Grant / award",
    "summary": "Entrepreneurship grant",
    "url": "https://www.tonyelumelufoundation.org/tef-entrepreneurship-programme",
    "category": "Entrepreneurship grant",
    "deadline": "The latest cycle-specific official notice gives an application window of 1 January–1 March 2026; it is closed as of 2026-12-07. No 2027 cycle-specific deadline is officially published on the sources checked.",
    "deadlineUrl": "https://www.tonyelumelufoundation.org/press-releases/apply-tef-entrepreneurship-programme-2026",
    "eligibility": "African founders aged 18+ who reside in Africa and plan to establish their business on the continent.",
    "eligibilityUrl": "https://www.tonyelumelufoundation.org/tef-entrepreneurship-programme",
    "noApplicationFee": true,
    "feeSourceUrl": "https://www.tonyelumelufoundation.org/terms-conditions",
    "verifiedOn": "2026-12-07"
  },
  {
    "id": "snepco",
    "name": "2026 NNPC - SNEPCo National University Scholarship Award",
    "provider": "NNPC / SNEPCo",
    "country": "Nigeria",
    "levels": [
      "Undergraduate"
    ],
    "funding": "Funding varies",
    "summary": "Nigerian undergraduate",
    "url": "https://www.shell.com.ng/sustainability/communities/education-programmes/scholarships.html",
    "category": "Nigerian undergraduate",
    "deadline": "The latest published cycle is 2026, with an exact deadline of November 30, 2026; the application page says the period has ended, so it was closed as of 2026-12-07. No next cycle deadline is published on the official programme page.",
    "deadlineUrl": "https://candidate.scholastica.ng/schemes/NNPCLTDSNEPCo26",
    "eligibility": "Nigerian citizens in full-time second year at an NUC-accredited public university, with CGPA ≥3.5/5.0 and no other oil-industry scholarship.",
    "eligibilityUrl": "https://candidate.scholastica.ng/schemes/NNPCLTDSNEPCo26",
    "noApplicationFee": true,
    "feeSourceUrl": "https://candidate.scholastica.ng/schemes/NNPCLTDSNEPCo26",
    "verifiedOn": "2026-12-07"
  },
  {
    "id": "chevron-nigeria",
    "name": "2026 NNPC Limited / Chevron JV National University Scholarship Awards",
    "provider": "NNPC / Chevron JV",
    "country": "Nigeria",
    "levels": [
      "Undergraduate"
    ],
    "funding": "Funding varies",
    "summary": "Nigerian undergraduate",
    "url": "https://candidate.scholastica.ng/schemes/2026cnlawards",
    "category": "Nigerian undergraduate",
    "deadline": "The latest officially published cycle on the programme page is the 2026 cycle, with applications due by midnight 30 June 2026; it is closed as of 2026-12-07. The official programme page does not publish a next-cycle deadline/date.",
    "deadlineUrl": "https://candidate.scholastica.ng/schemes/2026cnlawards",
    "eligibility": "Full-time second-year students at accredited Nigerian universities in eligible disciplines; CGPA and O’Level requirements apply.",
    "eligibilityUrl": "https://candidate.scholastica.ng/schemes/2026cnlawards",
    "noApplicationFee": true,
    "feeSourceUrl": "https://candidate.scholastica.ng/schemes/2026cnlawards",
    "verifiedOn": "2026-12-07"
  },
  {
    "id": "chevening",
    "name": "Chevening Scholarships",
    "provider": "Chevening",
    "country": "United Kingdom",
    "levels": [
      "Master’s"
    ],
    "funding": "Fully funded options",
    "summary": "UK · postgraduate",
    "url": "https://www.chevening.org/scholarship/nigeria/",
    "category": "UK · postgraduate",
    "deadline": "The 2027–28 cycle is closed as of 2026-12-07. Official sources reviewed state applications opened in August 2026 and closed in October 2026, but the Nigeria page and central timeline do not give an exact application closing date. No official deadline for the next cycle was published on these pages; no exact Nigerian deadline is asserted.",
    "deadlineUrl": "https://www.chevening.org/scholarship/nigeria/",
    "eligibility": "Nigerian applicants for an eligible one-year taught master’s in the UK who meet Chevening’s standard criteria.",
    "eligibilityUrl": "https://www.chevening.org/scholarship/nigeria/",
    "noApplicationFee": true,
    "feeSourceUrl": "https://www.chevening.org/resource-hub/guidance/application-criteria/",
    "englishTestNote": "Chevening itself does not require an English test score; your chosen UK university may still require IELTS or another score.",
    "englishTestSourceUrl": "https://www.chevening.org/resource-hub/guidance/strengthen-your-english/",
    "verifiedOn": "2026-12-07"
  },
  {
    "id": "commonwealth-masters",
    "name": "Commonwealth Master’s Scholarships",
    "provider": "Commonwealth Scholarship Commission",
    "country": "United Kingdom",
    "levels": [
      "Master’s"
    ],
    "funding": "Fully funded options",
    "summary": "UK · postgraduate",
    "url": "https://cscuk.fcdo.gov.uk/scholarships/commonwealth-masters-scholarships/",
    "category": "UK · postgraduate",
    "deadline": "2027/28 cycle: applications opened 8 September 2026 and closed at 16:00 BST on 20 October 2026; closed as of 2026-12-07. Nominators may set earlier deadlines. No next-cycle deadline is published on the official programme page.",
    "deadlineUrl": "https://cscuk.fcdo.gov.uk/commonwealth-scholars-from-small-island-developing-states-selected-for-2026-27-masters-scholarships/",
    "eligibility": "Nigerian applicants who meet CSC academic, financial-need and residency criteria and obtain nomination through Nigeria’s agency.",
    "eligibilityUrl": "https://cscuk.fcdo.gov.uk/scholarships/commonwealth-masters-scholarships/",
    "noApplicationFee": true,
    "feeSourceUrl": "https://cscuk.fcdo.gov.uk/scholarships/commonwealth-masters-scholarships/",
    "verifiedOn": "2026-12-07"
  },
  {
    "id": "commonwealth-shared",
    "name": "Commonwealth Shared Scholarships",
    "provider": "Commonwealth Scholarship Commission",
    "country": "United Kingdom",
    "levels": [
      "Master’s"
    ],
    "funding": "Fully funded options",
    "summary": "UK · postgraduate",
    "url": "https://cscuk.fcdo.gov.uk/scholarships/commonwealth-shared-scholarships-applications/",
    "category": "UK · postgraduate",
    "deadline": "The 2027/2028 cycle closed at 16:00 GMT on 8 December 2026. No next-cycle deadline is published.",
    "deadlineUrl": "https://cscuk.fcdo.gov.uk/scholarships/commonwealth-shared-scholarships-applications/",
    "eligibility": "Eligible Nigerian citizens resident in an eligible Commonwealth country applying to an approved UK master’s course; Nigeria is explicitly eligible.",
    "eligibilityUrl": "https://cscuk.fcdo.gov.uk/scholarships/commonwealth-shared-scholarships-applications/",
    "noApplicationFee": true,
    "feeSourceUrl": "https://cscuk.fcdo.gov.uk/scholarships/commonwealth-shared-scholarships-applications/",
    "verifiedOn": "2026-12-07"
  },
  {
    "id": "daad-epos",
    "name": "Development-Related Postgraduate Courses (EPOS)",
    "provider": "DAAD",
    "country": "Germany",
    "levels": [
      "Master’s",
      "PhD"
    ],
    "funding": "Funding varies",
    "summary": "Germany · postgraduate",
    "url": "https://www.daad.de/en/information-services-for-higher-education-institutions/further-information-on-daad-programmes/epos/",
    "category": "Germany · postgraduate",
    "deadline": "The latest DAAD-published deadline list is for intake 2027/2028 (list marked stand 06/2026). It gives no exact deadline dates, stating “see website of the course” for each course. As of 2026-12-07, no single programme-wide open/closed/forthcoming status or most recent exact deadline is published in this DAAD source; course-specific status and dates are not confirmed here.",
    "deadlineUrl": "https://static.daad.de/media/daad_de/pdfs_nicht_barrierefrei/in-deutschland-studieren-forschen-lehren/daad_epos_deadlines.pdf",
    "eligibility": "Applicants from DAAD-listed developing countries, including Nigeria, who meet the chosen postgraduate course’s criteria.",
    "eligibilityUrl": "https://static.daad.de/media/daad_de/pdfs_nicht_barrierefrei/in-deutschland-studieren-forschen-lehren/dac_laenderliste_epos.pdf",
    "noApplicationFee": false,
    "feeSourceUrl": "",
    "verifiedOn": "2026-12-07"
  },
  {
    "id": "erasmus-mundus",
    "name": "Erasmus Mundus Joint Masters (EMJM)",
    "provider": "European Commission",
    "country": "Europe",
    "levels": [
      "Master’s"
    ],
    "funding": "Funding varies",
    "summary": "Europe · master’s",
    "url": "https://erasmus-plus.ec.europa.eu/opportunities/individuals/students/erasmus-mundus-joint-masters",
    "category": "Europe · master’s",
    "deadline": "Programme-specific/mixed, not one umbrella deadline. For the 2027-start cohort, the Commission announced that newly selected masters would open student applications in autumn 2026. As of 2026-12-07, this announced window is underway and the general guidance says most applications are submitted October–January, but no exact common student deadline or single open/closed status is published; check each master’s official site.",
    "deadlineUrl": "https://erasmus-plus.ec.europa.eu/whats-new/news/87-projects-selected-under-erasmus-mundus-in-latest-call-for-proposals",
    "eligibility": "Students worldwide may apply; course admission criteria and scholarship availability depend on the chosen joint master’s.",
    "eligibilityUrl": "https://education.ec.europa.eu/study-in-europe/programmes-and-fields/programmes-by-theme",
    "noApplicationFee": false,
    "feeSourceUrl": "",
    "verifiedOn": "2026-12-07"
  },
  {
    "id": "mext-embassy",
    "name": "Japanese Government (MEXT) Scholarship for 2027 — Embassy Recommendation (Research, Undergraduate, College of Technology and Specialised Training College Students)",
    "provider": "Government of Japan / MEXT",
    "country": "Japan",
    "levels": [
      "Undergraduate",
      "Master’s",
      "PhD"
    ],
    "funding": "Fully funded options",
    "summary": "Japan · government award",
    "url": "https://www.ng.emb-japan.go.jp/itpr_ja/11_000001_00770.html",
    "category": "Japan · government award",
    "deadline": "Latest published Nigeria cycle: 2027 scholarship; deadline Monday, 8 June 2026. Closed as of 2026-12-07. The official Embassy sources reviewed do not publish a later application cycle or next deadline.",
    "deadlineUrl": "https://www.ng.emb-japan.go.jp/itpr_ja/11_000001_00770.html",
    "eligibility": "Nigerian applicants applying through Japan’s Embassy for the relevant MEXT category and meeting its category-specific criteria.",
    "eligibilityUrl": "https://www.ng.emb-japan.go.jp/itpr_ja/11_000001_00770.html https://www.mext.go.jp/content/20260420-mxt-kotokoku01-000049232_02.pdf",
    "noApplicationFee": false,
    "feeSourceUrl": "",
    "verifiedOn": "2026-12-07"
  },
  {
    "id": "turkiye-burslari",
    "name": "Türkiye Scholarships",
    "provider": "Türkiye Scholarships",
    "country": "Türkiye",
    "levels": [
      "Undergraduate",
      "Master’s",
      "PhD"
    ],
    "funding": "Fully funded options",
    "summary": "Türkiye · government award",
    "url": "https://www.turkiyeburslari.gov.tr/",
    "category": "Türkiye · government award",
    "deadline": "The latest specifically announced general application cycle was 10 January–20 February 2026; it closed on 20 February 2026 and was closed as of 2026-12-07. No specific 2027 cycle dates are published on the official announcement page. The official calendar lists a general annual window of January 10–February 20, but this does not confirm dates for the next cycle.",
    "deadlineUrl": "https://www.turkiyeburslari.gov.tr/announcements/turkiye-scholarships-2026-applications-121",
    "eligibility": "Citizens of all countries except Turkish citizens/former citizens may apply; academic, age and enrollment rules apply.",
    "eligibilityUrl": "https://www.turkiyeburslari.gov.tr/scholarshipsprograms",
    "noApplicationFee": true,
    "feeSourceUrl": "https://www.turkiyeburslari.gov.tr/",
    "verifiedOn": "2026-12-07"
  },
  {
    "id": "stipendium-hungaricum",
    "name": "Stipendium Hungaricum Scholarship Programme",
    "provider": "Tempus Public Foundation",
    "country": "Hungary",
    "levels": [
      "Master’s",
      "PhD"
    ],
    "funding": "Fully funded options",
    "summary": "Hungary · government award",
    "url": "https://stipendiumhungaricum.hu/",
    "category": "Hungary · government award",
    "deadline": "As of 2026-12-07, the official programme says the 2027/28 application will open soon, but publishes no exact opening or deadline date; that cycle is forthcoming. Most recent exact official deadline: 15 January 2026 at 14:00 CET for 2026/27, now closed.",
    "deadlineUrl": "https://stipendiumhungaricum.hu/news/stipendium-hungaricum-scholarship-applications-opening-soon/",
    "eligibility": "Nigeria is a Sending Partner; Nigerian eligibility and available study levels depend on the published bilateral call and nomination rules.",
    "eligibilityUrl": "https://stipendiumhungaricum.hu/wp-content/uploads/2025/10/BA_MA_OTM_Call_for_Applications_2026_27.pdf",
    "noApplicationFee": true,
    "feeSourceUrl": "https://stipendiumhungaricum.hu/apply/",
    "verifiedOn": "2026-12-07"
  },
  {
    "id": "isdb-scholarships",
    "name": "IsDB Scholarship Programs (current cycle: Academic Year 2027–2028)",
    "provider": "Islamic Development Bank",
    "country": "Multiple countries",
    "levels": [
      "PhD"
    ],
    "funding": "Funding varies",
    "summary": "International · postgraduate",
    "url": "https://www.isdb.org/scholarships",
    "category": "International · postgraduate",
    "deadline": "The 2027–2028 cycle is announced as open as of 2026-12-07, but the official cycle page, call page and application portal publish no exact closing date. No exact prior official deadline was verified; do not infer one.",
    "deadlineUrl": "https://www.isdb.org/scholarships",
    "eligibility": "Nigerians are eligible for the IsDB Merit Scholarship for High Technology; scheme-specific academic and nomination rules apply.",
    "eligibilityUrl": "https://www.isdb.org/sites/default/files/media/documents/2026-11/Booklet-%20MSP-PhD.pdf",
    "noApplicationFee": true,
    "feeSourceUrl": "https://isdbscholarships.smartsimple.com/",
    "verifiedOn": "2026-12-07"
  },
  {
    "id": "fulbright-nigeria",
    "name": "Fulbright Foreign Student Program",
    "provider": "U.S. Embassy in Nigeria / Fulbright",
    "country": "United States",
    "levels": [
      "PhD"
    ],
    "funding": "Funding varies",
    "summary": "U.S. · doctoral research",
    "url": "https://ng.usembassy.gov/the-fulbright-foreign-student-program/",
    "category": "U.S. · doctoral research",
    "deadline": "The latest Nigeria-specific call located is for academic year 2026/2027 (application portal ffsp2026). It gives a strict deadline of Monday, June 1, 2026; that cycle was closed as of 2026-12-07. The page also separately says applications open February 1 and close June 30, creating an internal date conflict. No next-cycle deadline is published on the official Nigeria pages reviewed.",
    "deadlineUrl": "https://ng.usembassy.gov/the-fulbright-foreign-student-program/",
    "eligibility": "Nigerian citizens/passport holders who are doctoral students at a Nigerian institution, ≥2 years into the PhD and institution-endorsed.",
    "eligibilityUrl": "https://ng.usembassy.gov/the-fulbright-foreign-student-program/",
    "noApplicationFee": false,
    "feeSourceUrl": "",
    "verifiedOn": "2026-12-07"
  },
  {
    "id": "mandela-rhodes",
    "name": "The Mandela Rhodes Scholarship",
    "provider": "Mandela Rhodes Foundation",
    "country": "South Africa",
    "levels": [
      "Master’s"
    ],
    "funding": "Fully funded options",
    "summary": "African postgraduate",
    "url": "https://www.mandelarhodes.org/scholarship/",
    "category": "African postgraduate",
    "deadline": "As of 2026-12-07, applications for the 2027 cohort are closed. The latest published upcoming cycle is the Class of 2028, which is forthcoming: applications open 9 March 2027 and close 14 April 2027 at 23:59 GMT+2. The official page does not state an exact deadline for the already-closed 2027 cycle.",
    "deadlineUrl": "https://www.mandelarhodes.org/scholarship/apply/",
    "eligibility": "Citizens of African countries, including Nigeria, who meet the Foundation’s age, academic and leadership criteria for South African postgraduate study.",
    "eligibilityUrl": "https://www.mandelarhodes.org/scholarship/apply/",
    "noApplicationFee": false,
    "feeSourceUrl": "",
    "verifiedOn": "2026-12-07"
  },
  {
    "id": "mandela-washington",
    "name": "Mandela Washington Fellowship for Young African Leaders",
    "provider": "U.S. Department of State",
    "country": "United States",
    "levels": [
      "Professional fellowship"
    ],
    "funding": "Funding varies",
    "summary": "Leadership fellowship",
    "url": "https://www.mandelawashingtonfellowship.org/about/",
    "category": "Leadership fellowship",
    "deadline": "2027 application cycle: closed as of 2026-12-07. Official deadline: Tuesday, October 13, 2026 at 16:00 GMT. No official next-cycle deadline/date was published in the sources reviewed; none inferred.",
    "deadlineUrl": "https://www.mandelawashingtonfellowship.org/wp-content/uploads/2026/09/2027-Mandela-Washington-Fellowship-Application-Instructions_Final_9.17.2026-1.pdf https://apply.mandelawashingtonfellowship.org/",
    "eligibility": "Nigerian citizens may apply if they meet the Fellowship’s age, residence and other technical criteria.",
    "eligibilityUrl": "https://www.mandelawashingtonfellowship.org/wp-content/uploads/2026/09/2027-Mandela-Washington-Fellowship-Application-Instructions_Final_9.17.2026-1.pdf",
    "noApplicationFee": true,
    "feeSourceUrl": "https://www.mandelawashingtonfellowship.org/wp-content/uploads/2026/09/2027-Mandela-Washington-Fellowship-Application-Instructions_Final_9.17.2026-1.pdf",
    "verifiedOn": "2026-12-07"
  },
  {
    "id": "qecs",
    "name": "Queen Elizabeth Commonwealth Scholarships (QECS)",
    "provider": "Association of Commonwealth Universities",
    "country": "Commonwealth countries",
    "levels": [
      "Master’s"
    ],
    "funding": "Fully funded options",
    "summary": "Commonwealth · master’s",
    "url": "https://www.acu.ac.uk/funding-opportunities/for-students/scholarships/queen-elizabeth-commonwealth-scholarships/",
    "category": "Commonwealth · master’s",
    "deadline": "Current cycle: applications opened 26 November 2026 and close 13 January 2027 at 15:00 UTC; OPEN as of 2026-12-07. ACU also lists the next scholarship window as 3 March–27 April 2027; FORTHCOMING as of 2026-12-07. Official cycle guidance says cycle 1 opens in November/December and cycle 2 in March/April.",
    "deadlineUrl": "https://www.acu.ac.uk/funding-opportunities/for-students/scholarships/queen-elizabeth-commonwealth-scholarships/",
    "eligibility": "Nigerian Commonwealth citizens with at least a 2:1 (or equivalent) applying to an approved master’s outside their home country.",
    "eligibilityUrl": "https://www.acu.ac.uk/funding-opportunities/for-students/scholarships/queen-elizabeth-commonwealth-scholarships/queen-elizabeth-commonwealth-scholarships-application-faqs/",
    "noApplicationFee": false,
    "feeSourceUrl": "",
    "verifiedOn": "2026-12-07"
  },
  {
    "id": "gates-cambridge",
    "name": "Gates Cambridge Scholarship",
    "provider": "Gates Cambridge Trust",
    "country": "United Kingdom",
    "levels": [
      "Master’s",
      "PhD"
    ],
    "funding": "Fully funded options",
    "summary": "Cambridge · postgraduate",
    "url": "https://www.gatescambridge.org/programme/the-scholarship/",
    "category": "Cambridge · postgraduate",
    "deadline": "For 2027/2028 entry, the cycle is open as of 8 December 2026. Nigerian applicants use course-specific deadlines: usually 8 December 2026 (11:59 p.m. UK time) or 6 January 2027; confirm on the course page.",
    "deadlineUrl": "https://www.gatescambridge.org/apply/timeline/",
    "eligibility": "Citizens of any country outside the UK applying to an eligible postgraduate course at Cambridge; course rules apply.",
    "eligibilityUrl": "https://www.gatescambridge.org/apply/eligibility/",
    "noApplicationFee": false,
    "feeSourceUrl": "",
    "verifiedOn": "2026-12-07"
  },
  {
    "id": "rhodes-west-africa",
    "name": "The Rhodes Scholarships for West Africa (in conjunction with the Oxford-Morland-West Africa Graduate Scholarship)",
    "provider": "Rhodes Trust",
    "country": "United Kingdom",
    "levels": [
      "Master’s",
      "PhD"
    ],
    "funding": "Fully funded options",
    "summary": "Oxford · postgraduate",
    "url": "https://www.rhodeshouse.ox.ac.uk/scholarships/applications/west-africa/",
    "category": "Oxford · postgraduate",
    "deadline": "The latest published cycle is the 2027 Rhodes Scholarship for entry to Oxford in October 2027: applications opened 1 June 2026 and closed at 23:59 GMT on 27 August 2026; closed as of 2026-12-07. Rhodes Trust says applications reopen in 2027 for entry in 2028, but has not published the next cycle's exact deadline date.",
    "deadlineUrl": "https://www.rhodeshouse.ox.ac.uk/scholarships/applications/west-africa/",
    "eligibility": "Nigerian citizens meeting the West Africa constituency residency requirement (≥5 of the last 10 years) and other criteria.",
    "eligibilityUrl": "https://www.rhodeshouse.ox.ac.uk/media/sjypp0gf/west-africa-information-for-candidates-document-2027-final.pdf",
    "noApplicationFee": true,
    "feeSourceUrl": "https://www.rhodeshouse.ox.ac.uk/media/sjypp0gf/west-africa-information-for-candidates-document-2027-final.pdf",
    "verifiedOn": "2026-12-07"
  },
  {
    "id": "oxford-clarendon",
    "name": "Clarendon Fund (Clarendon scholarships)",
    "provider": "University of Oxford",
    "country": "United Kingdom",
    "levels": [
      "Master’s",
      "PhD"
    ],
    "funding": "Fully funded options",
    "summary": "Oxford · postgraduate",
    "url": "https://www.ox.ac.uk/admissions/graduate/fees-and-funding/funding/clarendon",
    "category": "Oxford · postgraduate",
    "deadline": "For 2027–28 entry, Oxford publishes no single Clarendon-wide deadline: the applicable deadline is course-specific (December or January). As of 2026-12-07, status is mixed: MPP's exact scholarship deadline, 12:00 midday UK time 2 December 2026, has passed; the MPhil in International Relations is open with a forthcoming deadline of 12:00 midday UK time 7 January 2027. Verify the specific course page; these examples do not establish a universal latest deadline.",
    "deadlineUrl": "https://www.ox.ac.uk/admissions/graduate/fees-and-funding/funding/clarendon/applicants",
    "eligibility": "Applicants of any nationality for an eligible Oxford master’s or DPhil who meet the course deadline and selection criteria.",
    "eligibilityUrl": "https://www.ox.ac.uk/admissions/graduate/fees-and-funding/funding/clarendon/applicants",
    "noApplicationFee": false,
    "feeSourceUrl": "",
    "verifiedOn": "2026-12-07"
  },
  {
    "id": "edinburgh-mastercard",
    "name": "Mastercard Foundation Scholars Program at the University of Edinburgh",
    "provider": "University of Edinburgh / Mastercard Foundation",
    "country": "United Kingdom · Scotland",
    "levels": [
      "Master’s"
    ],
    "funding": "Fully funded options",
    "summary": "Edinburgh · postgraduate",
    "url": "https://edinburgh-global.ed.ac.uk/mastercard-foundation",
    "category": "Edinburgh · postgraduate",
    "deadline": "The latest published cycle is 2027/28. Main scholarship application deadline: 19 November 2026 at 5pm UK time; closed as of 2026-12-07. The official page does not publish a deadline for the subsequent cycle.",
    "deadlineUrl": "https://edinburgh-global.ed.ac.uk/mastercard-foundation-scholars-program/apply-for-a-scholarship/application-timelines",
    "eligibility": "African-country citizens/residents, including Nigerians residing in Nigeria, who meet the program’s academic and course criteria.",
    "eligibilityUrl": "https://edinburgh-global.ed.ac.uk/mastercard-foundation-scholars-program/apply-for-a-scholarship/eligibility",
    "noApplicationFee": false,
    "feeSourceUrl": "",
    "verifiedOn": "2026-12-07"
  },
  {
    "id": "csc-china",
    "name": "Chinese Government Scholarship - University Program (Type B)",
    "provider": "China Scholarship Council / participating university",
    "country": "China",
    "levels": [
      "Master’s",
      "PhD"
    ],
    "funding": "Funding varies",
    "summary": "China · government award",
    "url": "https://intlstu.sufe.edu.cn/2d/f8/c12474a208376/page.htm",
    "category": "China · government award",
    "deadline": "SUFE 2027 Type B application cycle: December 1, 2026–February 28, 2027; open as of 2026-12-07. This is a host-university deadline, not a single CSC-wide deadline; no Nigeria-specific deadline is established by this source.",
    "deadlineUrl": "https://intlstu.sufe.edu.cn/2d/f8/c12474a208376/page.htm",
    "eligibility": "Nigerians can apply to eligible university-specific CSC routes; degree, age, language and host-university criteria apply.",
    "eligibilityUrl": "https://intlstu.sufe.edu.cn/2d/f8/c12474a208376/page.htm",
    "noApplicationFee": false,
    "feeSourceUrl": "",
    "verifiedOn": "2026-12-07"
  },
  {
    "id": "swedish-institute",
    "name": "SI Scholarship for Global Professionals",
    "provider": "Swedish Institute",
    "country": "Sweden",
    "levels": [
      "Master’s"
    ],
    "funding": "Fully funded options",
    "summary": "Sweden · postgraduate",
    "url": "https://si.se/en/apply/scholarships/swedish-institute-scholarships-for-global-professionals/",
    "category": "Sweden · postgraduate",
    "deadline": "For the 2027/2028 academic-year cycle, the SI scholarship application portal is scheduled for 8–24 February 2027 (closes 14:59 CET on 24 February) and is forthcoming as of 2026-12-07. Master’s programme applications through University Admissions run 16 October 2026–15 January 2027 and are open as of that date. No later SI scholarship deadline is published on the official programme page.",
    "deadlineUrl": "https://si.se/en/apply/scholarships/swedish-institute-scholarships-for-global-professionals/",
    "eligibility": "Nigerian citizens applying to an eligible Swedish master’s and meeting tuition, work-experience and leadership criteria.",
    "eligibilityUrl": "https://si.se/en/apply/scholarships/swedish-institute-scholarships-for-global-professionals/",
    "noApplicationFee": false,
    "feeSourceUrl": "",
    "verifiedOn": "2026-12-07"
  },
  {
    "id": "jjwbgsp",
    "name": "Joint Japan/World Bank Graduate Scholarship Program (JJ/WBGSP)",
    "provider": "World Bank / Government of Japan",
    "country": "Multiple countries",
    "levels": [
      "Master’s"
    ],
    "funding": "Fully funded options",
    "summary": "International · master’s",
    "url": "https://www.worldbank.org/en/programs/scholarships/jj-wbgsp",
    "category": "International · master’s",
    "deadline": "2027 Window 1: January 18–February 26, 2027; forthcoming as of 2026-12-07 (deadline February 26, 2027). Window 2: March 29–May 21, 2027; forthcoming (deadline May 21, 2027). Both dates are officially published; the next deadline is February 26, 2027.",
    "deadlineUrl": "https://www.worldbank.org/en/programs/scholarships/jj-wbgsp",
    "eligibility": "Nigerians on the World Bank eligible-country list who have relevant development work experience and admission to a participating master’s.",
    "eligibilityUrl": "https://www.worldbank.org/en/programs/scholarships/brief/countries-eligible-for-jjwbgsp-scholarship",
    "noApplicationFee": false,
    "feeSourceUrl": "",
    "verifiedOn": "2026-12-07"
  }
];

export const studyLevels: StudyLevel[] = ["Undergraduate", "Master’s", "PhD", "Entrepreneurship", "Professional fellowship", "Research grant"];
export const fundingTypes: FundingType[] = ["Fully funded options", "Funding varies", "Grant / award"];
export const countries = Array.from(new Set(scholarships.map((item) => item.country))).sort();
