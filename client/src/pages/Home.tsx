import { useEffect, useMemo, useState } from "react";
import {
  ArrowDown,
  ArrowRight,
  ArrowUpRight,
  BookOpen,
  Check,
  Clipboard,
  ExternalLink,
  FileText,
  GraduationCap,
  Mail,
  MapPin,
  MessageCircle,
  Printer,
  Search,
  ShieldCheck,
  Sparkles,
} from "lucide-react";
import { fundingTypes, scholarships, studyLevels } from "@/data/scholarships";
import { cycleStatusLabel, mapLegacyScholarship, type PublicOpportunity } from "@/lib/opportunities";
import { fetchPublicOpportunities } from "@/lib/opportunityApi";
import { supabaseConfigured } from "@/lib/supabase";
import "./opportunity-directory.css";

type CvData = {
  name: string;
  email: string;
  phone: string;
  location: string;
  course: string;
  institution: string;
  level: string;
  summary: string;
  skills: string;
  experience: string;
  education: string;
  opportunity: string;
};

type CvTemplateId = "classic" | "modern" | "sidebar" | "academic" | "minimal" | "bold" | "elegant" | "compact" | "creative" | "technical";

const emptyCv: CvData = {
  name: "",
  email: "",
  phone: "",
  location: "",
  course: "",
  institution: "",
  level: "",
  summary: "",
  skills: "",
  experience: "",
  education: "",
  opportunity: "",
};

const exampleCv: CvData = {
  name: "Amira Yusuf",
  email: "amira.yusuf@example.com",
  phone: "+234 800 000 0000",
  location: "Kano, Nigeria",
  course: "B.Sc. Computer Science",
  institution: "Bayero University Kano",
  level: "300 Level · Expected 2027",
  summary: "Computer science undergraduate interested in accessible digital tools and education technology. Enjoys learning collaboratively and turning coursework into practical projects. Seeking opportunities to grow through research, volunteering and student programmes.",
  skills: "Python, Research, Microsoft Excel, Technical writing, Teamwork",
  experience: "Student Volunteer · Faculty Study Group (sample)\nHelped organise peer study sessions and shared course resources with classmates.\n\nCourse Project Contributor (sample)\nWorked with a small class team on a student study-planner prototype; contributed research and documentation.",
  education: "Relevant coursework: Programming Fundamentals, Data Structures, Database Systems\nClass project: Student study-planner prototype\nAdd your actual awards, results or GPA here if relevant.",
  opportunity: "",
};

const cvTemplates: { id: CvTemplateId; name: string; description: string }[] = [
  { id: "classic", name: "Classic", description: "Balanced green headings" },
  { id: "modern", name: "Modern", description: "Clean accent rail" },
  { id: "sidebar", name: "Sidebar", description: "Strong left rule" },
  { id: "academic", name: "Academic", description: "Traditional serif" },
  { id: "minimal", name: "Minimal", description: "Quiet, open spacing" },
  { id: "bold", name: "Bold", description: "High-contrast header" },
  { id: "elegant", name: "Elegant", description: "Centered, refined type" },
  { id: "compact", name: "Compact", description: "Tight, space-saving" },
  { id: "creative", name: "Creative", description: "Expressive color details" },
  { id: "technical", name: "Technical", description: "Structured blue accents" },
];

function sourceUrls(value?: string) {
  return value?.split(/\s+/).filter((url) => url.startsWith("https://")) ?? [];
}

function OfficialSourceLinks({ value, label, showLabel = true }: { value?: string; label: string; showLabel?: boolean }) {
  const urls = sourceUrls(value);
  return <>{urls.map((url, index) => <a key={url} href={url} target="_blank" rel="noreferrer" aria-label={`${label}${urls.length > 1 ? ` ${index + 1}` : ""}`}>{showLabel ? `${label}${urls.length > 1 ? ` ${index + 1}` : ""} ` : ""}<ArrowUpRight size={12} /></a>)}</>;
}

function OpportunityCard({ item }: { item: PublicOpportunity }) {
  const status = cycleStatusLabel(item.cycleStatus);
  return (
    <article className="opportunity-card">
      <div className="card-topline">
          <span className="category-pill">{item.category}</span>
          <div className="card-badges">
          {item.imageUrl && <img className="opportunity-logo" src={item.imageUrl} alt="" loading="lazy" referrerPolicy="no-referrer" />}
          {item.noApplicationFee && <a className="fee-pill" href={sourceUrls(item.feeSourceUrl)[0]} target="_blank" rel="noreferrer" aria-label={`Official source confirms no application fee for ${item.name}`}>No application fee <Check size={12} /></a>}
          <span className={`cycle-note cycle-${item.cycleStatus}`}><span className="status-dot" />{status}</span>
        </div>
      </div>
      <h3>{item.name}</h3>
      <p className="provider-name">{item.provider}</p>
      <div className="deadline-block"><strong>Deadline / cycle</strong><p>{item.deadline}</p><div className="card-source-links"><OfficialSourceLinks value={item.deadlineUrl} label="Official deadline source" /></div></div>
      <p className="eligibility-line"><strong>Eligibility:</strong> {item.eligibility} <OfficialSourceLinks value={item.eligibilityUrl} label={`Official eligibility source for ${item.name}`} showLabel={false} /></p>
      {item.englishTestNote && <p className="eligibility-line"><strong>English test:</strong> {item.englishTestNote} <OfficialSourceLinks value={item.englishTestSourceUrl} label={`Official English test guidance for ${item.name}`} showLabel={false} /></p>}
      <div className="opportunity-meta">
        <span><MapPin size={15} />{item.country}</span>
        {item.levels.length > 0 && <span><GraduationCap size={16} />{item.levels.join(" · ")}</span>}
      </div>
      <div className="card-bottomline">
        <span className="funding-label">{item.funding}</span>
        <div className="card-actions">
          <a href={`/?opportunity=${encodeURIComponent(item.id)}&opportunityName=${encodeURIComponent(item.name)}#cv`} aria-label={`Build a CV for ${item.name}`}>
            Build CV <FileText size={14} />
          </a>
          <a href={item.url} target="_blank" rel="noreferrer" aria-label={`Open ${item.provider} official programme page`}>
            Official page <ArrowUpRight size={15} />
          </a>
        </div>
      </div>
    </article>
  );
}

function CvPreview({ data, template, isExample }: { data: CvData; template: CvTemplateId; isExample: boolean }) {
  const skills = data.skills.split(/[,\n]/).map((skill) => skill.trim()).filter(Boolean);
  const hasContact = data.email || data.phone || data.location;
  const hasEducation = data.education || data.course || data.institution || data.level;

  return (
    <article className={`cv-paper cv-template-${template}`} id="cv-paper" aria-label={`${cvTemplates.find((item) => item.id === template)?.name} CV live preview`}>
      <div className="cv-paper-top">
        <span className="cv-monogram"><FileText size={18} /></span>
        <span className="cv-paper-label">{isExample ? "ILLUSTRATIVE EXAMPLE · EDIT BEFORE USE" : "CURRICULUM VITAE"}</span>
      </div>
      <h2 className="cv-name">{data.name || <span className="cv-muted cv-placeholder">Your Name</span>}</h2>
      <p className="cv-headline">{[data.course, data.level].filter(Boolean).join(" · ") || <span className="cv-placeholder">Student · Add your course and level</span>}</p>
      {hasContact && (
        <div className="cv-contact">
          {data.email && <span><Mail size={13} />{data.email}</span>}
          {data.phone && <span>{data.phone}</span>}
          {data.location && <span>{data.location}</span>}
        </div>
      )}
      <section className={`cv-section ${data.summary ? "" : "cv-empty-section"}`}>
        <h3>PROFILE</h3>
        <p className={data.summary ? "" : "cv-muted cv-placeholder"}>{data.summary || "Add a short, honest summary of your interests, strengths and the opportunity you are pursuing."}</p>
      </section>
      {data.opportunity && <section className="cv-section cv-application-focus"><h3>APPLICATION FOCUS</h3><p>{data.opportunity}</p></section>}
      <section className={`cv-section ${hasEducation ? "" : "cv-empty-section"}`}>
        <h3>EDUCATION</h3>
        {hasEducation ? (
          <div className="cv-entry">
            <strong>{data.course || <span className="cv-muted cv-placeholder">Course / qualification</span>}</strong>
            <span>{[data.institution, data.level].filter(Boolean).join(" · ")}</span>
            {data.education && <p>{data.education}</p>}
          </div>
        ) : <p className="cv-muted cv-placeholder">Your school and programme will appear here.</p>}
      </section>
      <section className={`cv-section ${data.experience ? "" : "cv-empty-section"}`}>
        <h3>EXPERIENCE & LEADERSHIP</h3>
        <p className={data.experience ? "cv-preline" : "cv-muted cv-placeholder"}>{data.experience || "Add SIWES, volunteering, projects, campus roles or other relevant experience."}</p>
      </section>
      <section className={`cv-section ${skills.length > 0 ? "" : "cv-empty-section"}`}>
        <h3>SKILLS</h3>
        {skills.length > 0 ? <div className="cv-skill-list">{skills.map((skill) => <span key={skill}>{skill}</span>)}</div> : <p className="cv-muted cv-placeholder">Add skills you can demonstrate.</p>}
      </section>
      <p className="cv-footnote">{isExample ? "Illustrative sample only · Replace with your true details before applying" : "Prepared by you · Review every detail before sending"}</p>
    </article>
  );
}

type DirectoryFeedState = "loading" | "ready" | "error" | "development-fallback";

function ScholarshipFinder({ opportunities, feedState, feedError, onRetry }: {
  opportunities: PublicOpportunity[];
  feedState: DirectoryFeedState;
  feedError: string;
  onRetry: () => void;
}) {
  const [query, setQuery] = useState("");
  const [level, setLevel] = useState("Any study level");
  const [country, setCountry] = useState("Any destination");
  const [funding, setFunding] = useState("Any funding type");
  const directoryAvailable = feedState === "ready" || feedState === "development-fallback";
  const availableLevels = useMemo(() => Array.from(new Set([...studyLevels, ...opportunities.flatMap((item) => item.levels)])).sort(), [opportunities]);
  const availableCountries = useMemo(() => Array.from(new Set(opportunities.map((item) => item.country))).sort(), [opportunities]);
  const availableFundingTypes = useMemo(() => Array.from(new Set([...fundingTypes, ...opportunities.map((item) => item.funding)])).sort(), [opportunities]);

  const filtered = useMemo(() => {
    const search = query.trim().toLowerCase();
    return opportunities.filter((item) => {
      const matchesSearch = !search || [item.name, item.provider, item.country, item.summary, item.category].join(" ").toLowerCase().includes(search);
      const matchesLevel = level === "Any study level" || item.levels.includes(level as (typeof studyLevels)[number]);
      const matchesCountry = country === "Any destination" || item.country === country;
      const matchesFunding = funding === "Any funding type" || item.funding === funding;
      return matchesSearch && matchesLevel && matchesCountry && matchesFunding;
    });
  }, [opportunities, query, level, country, funding]);

  const resetFilters = () => {
    setQuery("");
    setLevel("Any study level");
    setCountry("Any destination");
    setFunding("Any funding type");
  };

  return (
    <section className="section explore-section" id="explore">
      <div className="section-heading">
        <div>
          <p className="eyebrow"><span className="eyebrow-line" />THE OPPORTUNITY DESK</p>
          <h2>Find a door worth<br className="desktop-break" /> knocking on.</h2>
        </div>
        <p className="section-intro">A considered starting list of programmes and providers. Every link takes you to the source for the latest requirements.</p>
      </div>

      <aside className="whatsapp-invite" aria-label="Join the NijaScholar WhatsApp group">
        <span className="whatsapp-invite-icon"><MessageCircle size={19} /></span>
        <div className="whatsapp-invite-copy"><strong>Get verified updates faster</strong><p>Join the NijaScholar WhatsApp group for timely scholarship and opportunity updates.</p></div>
        <a className="whatsapp-join" href="https://chat.whatsapp.com/CLVQecmncs9Gykcxxh05mR?s=cl&p=a&iam=2" target="_blank" rel="noopener noreferrer">Join WhatsApp group <ArrowUpRight size={15} /></a>
      </aside>

      <div className="finder-panel">
        <div className="finder-controls">
          <label className="search-wrap">
            <Search size={18} aria-hidden="true" />
            <span className="sr-only">Search opportunities</span>
            <input value={query} onChange={(event) => setQuery(event.target.value)} placeholder="Search a scholarship, provider or country" />
          </label>
          <label className="select-wrap">
            <span className="sr-only">Study level</span>
            <select value={level} onChange={(event) => setLevel(event.target.value)}>
              <option>Any study level</option>
              {availableLevels.map((item) => <option key={item}>{item}</option>)}
            </select>
          </label>
          <label className="select-wrap">
            <span className="sr-only">Destination</span>
            <select value={country} onChange={(event) => setCountry(event.target.value)}>
              <option>Any destination</option>
              {availableCountries.map((item) => <option key={item}>{item}</option>)}
            </select>
          </label>
          <label className="select-wrap">
            <span className="sr-only">Funding type</span>
            <select value={funding} onChange={(event) => setFunding(event.target.value)}>
              <option>Any funding type</option>
              {availableFundingTypes.map((item) => <option key={item}>{item}</option>)}
            </select>
          </label>
        </div>
        <div className="results-row">
          <p><strong>{feedState === "loading" ? "…" : filtered.length}</strong> {feedState === "loading" ? "Loading opportunities" : filtered.length === 1 ? "starting point" : "starting points"} <span>· Not a live vacancy feed</span></p>
          {(query || level !== "Any study level" || country !== "Any destination" || funding !== "Any funding type") && <button className="text-button" onClick={resetFilters}>Clear filters</button>}
        </div>
      </div>

      {feedState === "loading" && <div className="directory-feed-status" role="status" aria-live="polite"><span className="directory-feed-spinner" aria-hidden="true" /><div><strong>Loading opportunities from NijaScholar’s verified directory…</strong><p>Only records returned by the database will appear here.</p></div></div>}
      {feedState === "error" && <div className="directory-feed-status directory-feed-error" role="alert"><div><strong>We couldn’t load the opportunity directory.</strong><p>{feedError}</p></div><button className="button button-secondary" type="button" onClick={onRetry}>Retry</button></div>}
      {feedState === "development-fallback" && <p className="directory-fallback-note" role="status">Local development preview: showing curated sample records because Supabase is not configured. This fallback is disabled in production.</p>}

      {directoryAvailable && (filtered.length > 0 ? (
        <div className="opportunity-grid">{filtered.map((item) => <OpportunityCard key={item.id} item={item} />)}</div>
      ) : (
        <div className="empty-results"><Search size={21} /><h3>No matches yet</h3><p>Try a broader search or clear one of the filters.</p><button className="button button-secondary" onClick={resetFilters}>Reset search</button></div>
      ))}

      <aside className="verification-note">
        <span className="verification-icon"><ShieldCheck size={20} /></span>
        <div><strong>Always verify before you apply.</strong><p>Deadlines, eligibility, funding and application routes change. Confirm all details on the provider’s official page. No one can guarantee you a scholarship—never pay for a promise.</p></div>
      </aside>
    </section>
  );
}

function CvBuilder({ opportunities }: { opportunities: PublicOpportunity[] }) {
  const searchParams = new URLSearchParams(window.location.search);
  const initialOpportunity = opportunities.find((item) => item.id === searchParams.get("opportunity"));
  const initialOpportunityName = initialOpportunity?.name ?? searchParams.get("opportunityName") ?? "";
  const [data, setData] = useState<CvData>(() => ({ ...emptyCv, opportunity: initialOpportunityName }));
  const [step, setStep] = useState(1);
  const [template, setTemplate] = useState<CvTemplateId>("classic");
  const [isExample, setIsExample] = useState(false);
  const [confirmExample, setConfirmExample] = useState(false);
  const [exampleStatus, setExampleStatus] = useState("");
  const [copyStatus, setCopyStatus] = useState<"idle" | "copied" | "unavailable">("idle");
  const update = (field: keyof CvData, value: string) => {
    setData((previous) => ({ ...previous, [field]: value }));
    setExampleStatus("");
  };
  const markExampleAsPersonal = () => {
    setIsExample(false);
    setExampleStatus("Sample label removed. Review every detail before sending your CV.");
  };
  const loadExample = () => {
    setData({ ...exampleCv, opportunity: data.opportunity });
    setIsExample(true);
    setConfirmExample(false);
    setExampleStatus("Illustrative example loaded. Replace sample details with your own true information before applying.");
  };
  const requestExample = () => {
    if (Object.values(data).some((value) => value.trim().length > 0)) {
      setConfirmExample(true);
      setExampleStatus("");
      return;
    }
    loadExample();
  };
  const fields: { key: keyof CvData; label: string; placeholder: string; type?: "textarea" }[] = [
    { key: "opportunity", label: "Target opportunity", placeholder: "Scholarship, fellowship or programme" },
    { key: "name", label: "Full name", placeholder: "e.g. Amina Yusuf" },
    { key: "email", label: "Email address", placeholder: "amina@email.com" },
    { key: "phone", label: "Phone number", placeholder: "+234 800 000 0000" },
    { key: "location", label: "City, country", placeholder: "Kano, Nigeria" },
    { key: "course", label: "Course or qualification", placeholder: "B.Sc. Computer Science" },
    { key: "institution", label: "School or institution", placeholder: "Bayero University Kano" },
    { key: "level", label: "Level / graduation year", placeholder: "400 level · Expected 2027" },
    { key: "summary", label: "Short profile", placeholder: "A few sentences about your interests, strengths and goals. Keep it specific and truthful.", type: "textarea" },
    { key: "education", label: "Education details", placeholder: "Relevant courses, awards, projects or academic achievements", type: "textarea" },
    { key: "experience", label: "Experience & leadership", placeholder: "SIWES, volunteering, campus roles or projects. Include what you did and any results.", type: "textarea" },
    { key: "skills", label: "Skills", placeholder: "Excel, Python, research, public speaking", type: "textarea" },
  ];
  const stepFields = [
    fields.filter((field) => ["opportunity", "name", "email", "phone", "location"].includes(field.key)),
    fields.filter((field) => ["course", "institution", "level", "summary", "education", "experience", "skills"].includes(field.key)),
  ];
  const steps = ["About you", "Education & experience", "Review & export"];

  const copyCv = async () => {
    const lines = [
      ...(isExample ? ["ILLUSTRATIVE SAMPLE — replace with your true information before applying"] : []),
      data.name.toUpperCase(),
      data.opportunity ? `Application focus: ${data.opportunity}` : "",
      [data.course, data.level].filter(Boolean).join(" | "),
      [data.location, data.email, data.phone].filter(Boolean).join(" | "),
      "", "PROFILE", data.summary, "", "EDUCATION",
      [data.course, data.institution, data.level].filter(Boolean).join(" | "), data.education,
      "", "EXPERIENCE & LEADERSHIP", data.experience,
      "", "SKILLS", data.skills,
    ].filter((line, index) => line !== "" || index === 3 || index === 5);
    try {
      await navigator.clipboard.writeText(lines.join("\n"));
      setCopyStatus("copied");
      window.setTimeout(() => setCopyStatus("idle"), 2200);
    } catch {
      setCopyStatus("unavailable");
    }
  };

  return (
    <section className="section cv-section-wrap" id="cv">
      <div className="section-heading cv-heading">
        <div>
          <p className="eyebrow"><span className="eyebrow-line" />YOUR STORY, CLEARLY TOLD</p>
          <h2>A CV that sounds<br className="desktop-break" /> like you.</h2>
        </div>
        <p className="section-intro">Put your own experience into a clean, editable format. Nothing is invented, and your details stay in this browser session.</p>
      </div>

      <div className="cv-workspace">
        <div className="cv-form-panel">
          <div className="form-panel-title"><div className="form-icon"><FileText size={19} /></div><div className="form-panel-heading"><div><h3>Your details</h3><p>Fill in what you have; you can come back to the rest.</p></div><button className="button button-secondary example-button" onClick={requestExample}><Sparkles size={15} />Load CV Example</button></div></div>
          <div className="cv-progress" role="progressbar" aria-valuemin={1} aria-valuemax={3} aria-valuenow={step} aria-label={`Step ${step} of 3: ${steps[step - 1]}`}>
            {steps.map((label, index) => <div key={label} className={`cv-progress-step ${step === index + 1 ? "is-current" : ""} ${step > index + 1 ? "is-complete" : ""}`}><span>{step > index + 1 ? <Check size={13} /> : index + 1}</span><strong>{label}</strong></div>)}
          </div>
          {confirmExample && <div className="example-confirm" role="alert"><p>This will replace the details currently in your form. Your current CV stays untouched unless you choose to continue.</p><div><button className="button button-primary" onClick={loadExample}>Replace with example</button><button className="button button-secondary" onClick={() => setConfirmExample(false)}>Keep my details</button></div></div>}
          {exampleStatus && <p className="example-feedback" role="status">{exampleStatus}</p>}
          {isExample && <div className="example-disclaimer"><p>Sample details are illustrative only. Replace them with accurate information about yourself before using this CV.</p><button type="button" onClick={markExampleAsPersonal}>I’ve replaced the sample details</button></div>}
          {step < 3 ? <div className="cv-fields">
            {stepFields[step - 1].map((field) => (
              <label className={`cv-field ${field.type === "textarea" ? "cv-field-wide" : ""}`} key={field.key}>
                <span>{field.label}</span>
                {field.type === "textarea" ? (
                  <textarea rows={field.key === "summary" ? 3 : 4} value={data[field.key]} onChange={(event) => update(field.key, event.target.value)} placeholder={field.placeholder} />
                ) : (
                  <input value={data[field.key]} onChange={(event) => update(field.key, event.target.value)} placeholder={field.placeholder} />
                )}
              </label>
            ))}
          </div> : <div className="cv-review-summary"><h4>Review your details</h4><p>Your live CV preview is beside this panel. Check names, contact details, study history and claims before exporting.</p><dl>{[["Applicant", data.name], ["Application focus", data.opportunity], ["Course / level", [data.course, data.level].filter(Boolean).join(" · ")], ["Institution", data.institution], ["Profile", data.summary], ["Education", data.education], ["Experience", data.experience], ["Skills", data.skills]].filter(([, value]) => value.trim()).map(([label, value]) => <div key={label}><dt>{label}</dt><dd>{value}</dd></div>)}</dl></div>}
          <div className="form-actions cv-step-actions">
            {step > 1 && <button className="button button-secondary" onClick={() => setStep((current) => current - 1)}><ArrowDown className="cv-back-icon" size={16} />Back</button>}
            {step < 3 ? <button className="button button-primary" onClick={() => setStep((current) => current + 1)}>Continue <ArrowRight size={16} /></button> : <><button className="button button-primary" onClick={copyCv}>{copyStatus === "copied" ? <Check size={17} /> : <Clipboard size={17} />}{copyStatus === "copied" ? "Copied to clipboard" : "Copy CV text"}</button><button className="button button-secondary" onClick={() => window.print()}><Printer size={17} />Print / save PDF</button></>}
          </div>
          {copyStatus === "unavailable" && <p className="copy-feedback" role="status">Clipboard access is unavailable. Select the preview text and copy it manually.</p>}
          <p className="privacy-note"><ShieldCheck size={15} />Your information is not uploaded or saved by this tool.</p>
        </div>
        <div className="cv-preview-panel"><div className="preview-toolbar"><span><span className="preview-dot" />LIVE PREVIEW</span><span>US Letter · A4 friendly</span></div><div className="template-picker" role="group" aria-label="Choose a CV template"><div className="template-picker-heading"><strong>Choose a template</strong><span>{cvTemplates.length} styles</span></div><div className="template-grid">{cvTemplates.map((item) => <button key={item.id} type="button" className={`template-option ${template === item.id ? "is-selected" : ""}`} aria-pressed={template === item.id} aria-label={`${item.name}: ${item.description}`} onClick={() => setTemplate(item.id)}><span className={`template-swatch template-swatch-${item.id}`} aria-hidden="true"><i /><i /><i /></span><strong>{item.name}</strong><small>{item.description}</small></button>)}</div></div><CvPreview data={data} template={template} isExample={isExample} /></div>
      </div>
      <p className="cv-disclaimer">Tip: tailor your profile to each application, check your contact details, and only include skills and achievements you can discuss.</p>
    </section>
  );
}

export default function Home() {
  const [menuOpen, setMenuOpen] = useState(false);
  const localDevelopmentFallback = !supabaseConfigured && import.meta.env.DEV;
  const [opportunities, setOpportunities] = useState<PublicOpportunity[]>(() => localDevelopmentFallback ? scholarships.map(mapLegacyScholarship) : []);
  const [feedState, setFeedState] = useState<DirectoryFeedState>(() => supabaseConfigured ? "loading" : localDevelopmentFallback ? "development-fallback" : "error");
  const [feedError, setFeedError] = useState(() => !supabaseConfigured && !import.meta.env.DEV ? "Supabase is not configured for this production build. No static scholarship listings are shown; configure the public Supabase URL and publishable key, then rebuild." : "");
  const [feedRequest, setFeedRequest] = useState(0);

  useEffect(() => {
    if (!supabaseConfigured) return;
    let active = true;
    setFeedState("loading");
    setFeedError("");
    setOpportunities([]);
    fetchPublicOpportunities().then((records) => {
      if (!active) return;
      setOpportunities(records);
      setFeedState("ready");
    }).catch(() => {
      if (!active) return;
      setOpportunities([]);
      setFeedError("Check your connection and try again. Existing records are not displayed unless the database returns them.");
      setFeedState("error");
    });
    return () => { active = false; };
  }, [feedRequest]);

  return (
    <main className="site-shell">
      <header className="site-header">
        <a className="brand" href="#top" aria-label="Naija Scholar Finder home"><span className="brand-mark"><GraduationCap size={22} strokeWidth={2.1} /></span><span className="brand-wordmark">naija<span>scholar</span></span></a>
        <button className="mobile-menu-button" aria-label="Toggle navigation" aria-expanded={menuOpen} onClick={() => setMenuOpen((open) => !open)}><span /><span /></button>
        <nav className={`main-nav ${menuOpen ? "nav-open" : ""}`}>
          <a href="#explore" onClick={() => setMenuOpen(false)}>Explore scholarships</a>
          <a href="#cv" onClick={() => setMenuOpen(false)}>Build your CV</a>
          <a className="nav-cta" href="#explore" onClick={() => setMenuOpen(false)}>Find your next step <ArrowUpRight size={15} /></a>
        </nav>
      </header>

      <section className="hero" id="top">
        <div className="hero-content">
          <div className="hero-kicker"><span className="kicker-dot" />MADE FOR STUDENTS IN NIGERIA</div>
          <h1>Your next opportunity<br />is closer than <em>you think.</em></h1>
          <p className="hero-copy">Find scholarship starting points worth exploring, then put your story into a CV you can be proud to send.</p>
          <div className="hero-actions"><a className="button button-light" href="#explore">Explore opportunities <ArrowRight size={17} /></a><a className="hero-secondary-link" href="#cv">Build my CV <ArrowDown size={16} /></a></div>
          <div className="hero-trust"><ShieldCheck size={16} /><span>Clear sources. Honest guidance. Your details stay yours.</span></div>
        </div>
        <div className="hero-art" aria-hidden="true">
          <div className="hero-orbit orbit-one" /><div className="hero-orbit orbit-two" />
          <div className="floating-card floating-card-top"><span className="floating-icon"><BookOpen size={18} /></span><span><small>YOUR NEXT CHAPTER</small><strong>Starts with one search</strong></span><span className="floating-spark"><Sparkles size={16} /></span></div>
          <div className="hero-note-card"><div className="note-overline">THE OPPORTUNITY DESK</div><div className="note-rule" /><div className="note-title">Find it.<br />Verify it.<br /><span>Go for it.</span></div><div className="note-foot"><span className="note-stamp">NS</span><span>Built for your next move<br /><strong>Kano · Nigeria</strong></span></div></div>
          <div className="floating-card floating-card-bottom"><span className="mini-avatar">CV</span><span><small>YOUR STORY, YOUR WORDS</small><strong>A CV that feels like you</strong></span><Check size={17} className="floating-check" /></div>
          <div className="hero-star star-a">✳</div><div className="hero-star star-b">✳</div>
        </div>
        <div className="hero-bottom-line"><span>01 / A smarter starting point</span><span>OPPORTUNITY × PREPARATION</span></div>
      </section>

      <div className="trust-strip"><span className="trust-strip-label">THE PROMISE</span><span><ShieldCheck size={16} /> No made-up deadlines</span><span><BookOpen size={16} /> Provider links at the source</span><span><FileText size={16} /> Your CV, your words</span></div>

      <ScholarshipFinder opportunities={opportunities} feedState={feedState} feedError={feedError} onRetry={() => setFeedRequest((current) => current + 1)} />
      <CvBuilder opportunities={opportunities} />

      <section className="closing-banner">
        <div className="closing-mark"><GraduationCap size={25} /></div>
        <div><p className="eyebrow">ONE LAST REMINDER</p><h2>Good applications start<br />with good information.</h2></div>
        <p>Use the directory to discover a lead. Use the official provider page to confirm the details. Then tell your story with confidence.</p>
        <a href="#explore" aria-label="Back to scholarships"><ArrowUpRight size={23} /></a>
      </section>

      <footer className="site-footer"><a className="brand footer-brand" href="#top"><span className="brand-mark"><GraduationCap size={20} /></span><span className="brand-wordmark">naija<span>scholar</span></span></a><p>For the next step, and the one after that.</p><span className="footer-country">Made for Nigeria <span>·</span> Starting point only</span></footer>
    </main>
  );
}
