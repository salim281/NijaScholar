import { useMemo, useState } from "react";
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
  Printer,
  Search,
  ShieldCheck,
  Sparkles,
} from "lucide-react";
import { countries, fundingTypes, scholarships, studyLevels, type Scholarship } from "@/data/scholarships";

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
};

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
};

function OpportunityCard({ item }: { item: Scholarship }) {
  return (
    <article className="opportunity-card">
      <div className="card-topline">
        <span className="category-pill">{item.category}</span>
        <span className="cycle-note"><span className="status-dot" />Check current cycle</span>
      </div>
      <h3>{item.name}</h3>
      <p className="provider-name">{item.provider}</p>
      <p className="opportunity-summary">{item.summary}</p>
      <div className="opportunity-meta">
        <span><MapPin size={15} />{item.country}</span>
        <span><GraduationCap size={16} />{item.levels.join(" · ")}</span>
      </div>
      <div className="card-bottomline">
        <span className="funding-label">{item.funding}</span>
        <a href={item.url} target="_blank" rel="noreferrer" aria-label={`Open ${item.provider} official website`}>
          Provider site <ArrowUpRight size={15} />
        </a>
      </div>
    </article>
  );
}

function CvPreview({ data }: { data: CvData }) {
  const skills = data.skills.split(/[,\n]/).map((skill) => skill.trim()).filter(Boolean);
  const hasContact = data.email || data.phone || data.location;
  const hasEducation = data.education || data.course || data.institution || data.level;

  return (
    <article className="cv-paper" id="cv-paper" aria-label="Live CV preview">
      <div className="cv-paper-top">
        <span className="cv-monogram"><FileText size={18} /></span>
        <span className="cv-paper-label">CURRICULUM VITAE</span>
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
      <p className="cv-footnote">Prepared by you · Review every detail before sending</p>
    </article>
  );
}

function ScholarshipFinder() {
  const [query, setQuery] = useState("");
  const [level, setLevel] = useState("Any study level");
  const [country, setCountry] = useState("Any destination");
  const [funding, setFunding] = useState("Any funding type");

  const filtered = useMemo(() => {
    const search = query.trim().toLowerCase();
    return scholarships.filter((item) => {
      const matchesSearch = !search || [item.name, item.provider, item.country, item.summary, item.category].join(" ").toLowerCase().includes(search);
      const matchesLevel = level === "Any study level" || item.levels.includes(level as (typeof studyLevels)[number]);
      const matchesCountry = country === "Any destination" || item.country === country;
      const matchesFunding = funding === "Any funding type" || item.funding === funding;
      return matchesSearch && matchesLevel && matchesCountry && matchesFunding;
    });
  }, [query, level, country, funding]);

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
              {studyLevels.map((item) => <option key={item}>{item}</option>)}
            </select>
          </label>
          <label className="select-wrap">
            <span className="sr-only">Destination</span>
            <select value={country} onChange={(event) => setCountry(event.target.value)}>
              <option>Any destination</option>
              {countries.map((item) => <option key={item}>{item}</option>)}
            </select>
          </label>
          <label className="select-wrap">
            <span className="sr-only">Funding type</span>
            <select value={funding} onChange={(event) => setFunding(event.target.value)}>
              <option>Any funding type</option>
              {fundingTypes.map((item) => <option key={item}>{item}</option>)}
            </select>
          </label>
        </div>
        <div className="results-row">
          <p><strong>{filtered.length}</strong> {filtered.length === 1 ? "starting point" : "starting points"} <span>· Not a live vacancy feed</span></p>
          {(query || level !== "Any study level" || country !== "Any destination" || funding !== "Any funding type") && <button className="text-button" onClick={resetFilters}>Clear filters</button>}
        </div>
      </div>

      {filtered.length > 0 ? (
        <div className="opportunity-grid">{filtered.map((item) => <OpportunityCard key={item.id} item={item} />)}</div>
      ) : (
        <div className="empty-results"><Search size={21} /><h3>No matches yet</h3><p>Try a broader search or clear one of the filters.</p><button className="button button-secondary" onClick={resetFilters}>Reset search</button></div>
      )}

      <aside className="verification-note">
        <span className="verification-icon"><ShieldCheck size={20} /></span>
        <div><strong>Always verify before you apply.</strong><p>Deadlines, eligibility, funding and application routes change. Confirm all details on the provider’s official page. No one can guarantee you a scholarship—never pay for a promise.</p></div>
      </aside>
    </section>
  );
}

function CvBuilder() {
  const [data, setData] = useState<CvData>(emptyCv);
  const [copyStatus, setCopyStatus] = useState<"idle" | "copied" | "unavailable">("idle");
  const update = (field: keyof CvData, value: string) => setData((previous) => ({ ...previous, [field]: value }));
  const fields: { key: keyof CvData; label: string; placeholder: string; type?: "textarea" }[] = [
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

  const copyCv = async () => {
    const lines = [
      data.name.toUpperCase(),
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
          <div className="form-panel-title"><div className="form-icon"><FileText size={19} /></div><div><h3>Your details</h3><p>Fill in what you have; you can come back to the rest.</p></div></div>
          <div className="cv-fields">
            {fields.map((field) => (
              <label className={`cv-field ${field.type === "textarea" ? "cv-field-wide" : ""}`} key={field.key}>
                <span>{field.label}</span>
                {field.type === "textarea" ? (
                  <textarea rows={field.key === "summary" ? 3 : 4} value={data[field.key]} onChange={(event) => update(field.key, event.target.value)} placeholder={field.placeholder} />
                ) : (
                  <input value={data[field.key]} onChange={(event) => update(field.key, event.target.value)} placeholder={field.placeholder} />
                )}
              </label>
            ))}
          </div>
          <div className="form-actions">
            <button className="button button-primary" onClick={copyCv}>{copyStatus === "copied" ? <Check size={17} /> : <Clipboard size={17} />}{copyStatus === "copied" ? "Copied to clipboard" : "Copy CV text"}</button>
            <button className="button button-secondary" onClick={() => window.print()}><Printer size={17} />Print / save PDF</button>
          </div>
          {copyStatus === "unavailable" && <p className="copy-feedback" role="status">Clipboard access is unavailable. Select the preview text and copy it manually.</p>}
          <p className="privacy-note"><ShieldCheck size={15} />Your information is not uploaded or saved by this tool.</p>
        </div>
        <div className="cv-preview-panel"><div className="preview-toolbar"><span><span className="preview-dot" />LIVE PREVIEW</span><span>US Letter · A4 friendly</span></div><CvPreview data={data} /></div>
      </div>
      <p className="cv-disclaimer">Tip: tailor your profile to each application, check your contact details, and only include skills and achievements you can discuss.</p>
    </section>
  );
}

export default function Home() {
  const [menuOpen, setMenuOpen] = useState(false);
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

      <ScholarshipFinder />
      <CvBuilder />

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
