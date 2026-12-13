import { useEffect, useMemo, useRef, useState, type FormEvent } from "react";
import type { Session } from "@supabase/supabase-js";
import {
  Archive,
  ArrowLeft,
  BookOpen,
  Check,
  CircleAlert,
  Clock3,
  FilePlus2,
  LayoutDashboard,
  LogOut,
  Pencil,
  Plus,
  RefreshCw,
  Search,
  Settings,
  ShieldCheck,
  Trash2,
  X,
} from "lucide-react";
import { studyLevels } from "@/data/scholarships";
import {
  cycleStatusLabel,
  getCycleStatus,
  opportunityKinds,
  validateOpportunity,
  type CycleOverride,
  type OpportunityFormData,
  type OpportunityRecord,
  type PublicationStatus,
} from "@/lib/opportunities";
import {
  checkAdminAuthorization,
  fetchAdminOpportunities,
  removeOpportunity,
  saveOpportunity,
  updateOpportunityStatus,
} from "@/lib/opportunityApi";
import { supabase, supabaseConfigured } from "@/lib/supabase";
import "./admin.css";

type AdminSection = "overview" | "scholarships" | "other" | "verification" | "archived" | "settings";

const sectionItems: { id: AdminSection; label: string; icon: typeof LayoutDashboard }[] = [
  { id: "overview", label: "Overview", icon: LayoutDashboard },
  { id: "scholarships", label: "Scholarships", icon: BookOpen },
  { id: "other", label: "Other opportunities", icon: FilePlus2 },
  { id: "verification", label: "Drafts & verification", icon: ShieldCheck },
  { id: "archived", label: "Archived", icon: Archive },
  { id: "settings", label: "Settings", icon: Settings },
];

function blankForm(): OpportunityFormData {
  return {
    name: "",
    provider: "",
    opportunity_type: "scholarship",
    description: "",
    category: "Scholarship",
    eligibility: "",
    eligibility_source_url: "",
    education_levels: [],
    funding_type: "Funding varies",
    location: "Nigeria",
    opening_date: null,
    deadline_date: null,
    deadline_notes: "",
    application_url: "",
    verification_source_url: "",
    last_verified_on: null,
    publication_status: "draft",
    cycle_status_override: null,
    image_url: "",
    no_application_fee: false,
    fee_source_url: "",
    english_test_note: "",
    english_test_source_url: "",
    sort_order: 1000,
  };
}

function formFromRecord(record: OpportunityRecord): OpportunityFormData {
  const { id: _id, created_at: _created, updated_at: _updated, ...form } = record;
  return form;
}

function StatusPill({ status }: { status: string }) {
  const label = status.replaceAll("_", " ");
  return <span className={`admin-status admin-status-${status}`}>{label}</span>;
}

function isUnauthorizedApiError(error: unknown): boolean {
  if (!error || typeof error !== "object") return false;
  const candidate = error as { status?: number; code?: string; message?: string };
  return candidate.status === 401
    || candidate.code === "PGRST301"
    || /jwt.{0,20}(expired|invalid)|session.{0,20}(missing|expired)/i.test(candidate.message ?? "");
}

function MetricCard({ label, value, note, icon: Icon, onClick }: { label: string; value: number; note: string; icon: typeof LayoutDashboard; onClick?: () => void }) {
  return (
    <button className="admin-metric" onClick={onClick} type="button">
      <span className="admin-metric-icon"><Icon size={19} /></span>
      <span className="admin-metric-copy"><span>{label}</span><strong>{value}</strong><small>{note}</small></span>
    </button>
  );
}

function LoginPanel({ onSignedIn, notice }: { onSignedIn: () => void; notice?: string }) {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [busy, setBusy] = useState(false);
  const [error, setError] = useState("");

  const submit = async (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    if (!supabase) return;
    setBusy(true);
    setError("");
    const { error: authError } = await supabase.auth.signInWithPassword({ email: email.trim(), password });
    setBusy(false);
    if (authError) setError("Sign-in failed. Check your administrator credentials and try again.");
    else onSignedIn();
  };

  return (
    <main className="admin-auth-page">
      <a className="admin-back-link" href="/"><ArrowLeft size={16} />Back to NijaScholar</a>
      <section className="admin-auth-card">
        <div className="admin-auth-mark"><ShieldCheck size={23} /></div>
        <p className="admin-eyebrow">PRIVATE WORKSPACE</p>
        <h1>Administrator sign-in</h1>
        <p className="admin-auth-intro">Use the account invited by the NijaScholar project owner. This dashboard has no public account registration.</p>
        <form onSubmit={submit} className="admin-form-stack">
          <label className="admin-field"><span>Email address</span><input autoComplete="username" type="email" value={email} onChange={(event) => setEmail(event.target.value)} required /></label>
          <label className="admin-field"><span>Password</span><input autoComplete="current-password" type="password" value={password} onChange={(event) => setPassword(event.target.value)} required /></label>
          {notice && <p className="admin-inline-notice" role="status">{notice}</p>}
          {error && <p className="admin-inline-error" role="alert"><CircleAlert size={15} />{error}</p>}
          <button className="admin-button admin-button-primary admin-button-wide" type="submit" disabled={busy}>{busy ? "Signing in…" : "Sign in securely"}</button>
        </form>
        <p className="admin-auth-foot"><ShieldCheck size={14} />Access is checked again by Supabase Row Level Security.</p>
      </section>
    </main>
  );
}

function OpportunityForm({
  initial,
  onCancel,
  onSave,
  saving,
}: {
  initial?: OpportunityRecord;
  onCancel: () => void;
  onSave: (data: OpportunityFormData, id?: string) => Promise<void>;
  saving: boolean;
}) {
  const [form, setForm] = useState<OpportunityFormData>(() => initial ? formFromRecord(initial) : blankForm());
  const [errors, setErrors] = useState<string[]>([]);
  const [saveError, setSaveError] = useState("");
  const update = <K extends keyof OpportunityFormData>(key: K, value: OpportunityFormData[K]) => setForm((previous) => ({ ...previous, [key]: value }));
  const cycleStatus = getCycleStatus(form);

  const submit = async (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    const nextErrors = validateOpportunity(form);
    setErrors(nextErrors);
    setSaveError("");
    if (nextErrors.length) return;
    try {
      await onSave(form, initial?.id);
    } catch (error) {
      setSaveError(error instanceof Error ? error.message : "The opportunity could not be saved.");
    }
  };

  return (
    <section className="admin-editor" aria-labelledby="opportunity-editor-title">
      <div className="admin-editor-heading">
        <div><p className="admin-eyebrow">OPPORTUNITY RECORD</p><h2 id="opportunity-editor-title">{initial ? "Edit opportunity" : "Add opportunity"}</h2><p>Only verified records can be published to the public directory.</p></div>
        <button type="button" className="admin-icon-button" onClick={onCancel} aria-label="Close editor"><X size={19} /></button>
      </div>
      <form onSubmit={submit} className="admin-editor-form">
        <div className="admin-form-grid">
          <label className="admin-field"><span>Opportunity name *</span><input value={form.name} onChange={(event) => update("name", event.target.value)} required /></label>
          <label className="admin-field"><span>Provider *</span><input value={form.provider} onChange={(event) => update("provider", event.target.value)} required /></label>
          <label className="admin-field"><span>Opportunity type *</span><select value={form.opportunity_type} onChange={(event) => update("opportunity_type", event.target.value as OpportunityFormData["opportunity_type"])}>{opportunityKinds.map((kind) => <option key={kind.value} value={kind.value}>{kind.label}</option>)}</select></label>
          <label className="admin-field"><span>Category label</span><input value={form.category} onChange={(event) => update("category", event.target.value)} placeholder="e.g. Nigerian undergraduate" /></label>
          <label className="admin-field"><span>Location *</span><input value={form.location} onChange={(event) => update("location", event.target.value)} placeholder="Nigeria, Africa, or destination" required /></label>
          <label className="admin-field"><span>Funding type *</span><input value={form.funding_type} onChange={(event) => update("funding_type", event.target.value)} placeholder="Fully funded, stipend, varies…" required /></label>
          <label className="admin-field admin-field-full"><span>Description *</span><textarea rows={4} value={form.description} onChange={(event) => update("description", event.target.value)} required /></label>
          <label className="admin-field admin-field-full"><span>Eligibility *</span><textarea rows={3} value={form.eligibility} onChange={(event) => update("eligibility", event.target.value)} required /></label>
          <fieldset className="admin-field admin-field-full admin-levels"><legend>Education level *</legend><div className="admin-check-grid">{studyLevels.map((level) => <label key={level}><input type="checkbox" checked={form.education_levels.includes(level)} onChange={(event) => update("education_levels", event.target.checked ? [...form.education_levels, level] : form.education_levels.filter((value) => value !== level))} /><span>{level}</span></label>)}</div></fieldset>
          <label className="admin-field"><span>Opening date</span><input type="date" value={form.opening_date ?? ""} onChange={(event) => update("opening_date", event.target.value || null)} /></label>
          <label className="admin-field"><span>Application deadline</span><input type="date" value={form.deadline_date ?? ""} onChange={(event) => update("deadline_date", event.target.value || null)} /></label>
          <label className="admin-field admin-field-full"><span>Deadline notes</span><textarea rows={3} value={form.deadline_notes} onChange={(event) => update("deadline_notes", event.target.value)} placeholder="Keep official deadline wording and cycle caveats here. Do not infer dates." /></label>
          <label className="admin-field admin-field-full"><span>Official application URL *</span><input type="url" inputMode="url" placeholder="https://…" value={form.application_url} onChange={(event) => update("application_url", event.target.value)} required /></label>
          <label className="admin-field admin-field-full"><span>Verification source URL(s) {form.publication_status === "published" ? "*" : ""}</span><textarea rows={2} placeholder="https://… (separate multiple links with spaces)" value={form.verification_source_url} onChange={(event) => update("verification_source_url", event.target.value)} /></label>
          <label className="admin-field"><span>Last verified on {form.publication_status === "published" ? "*" : ""}</span><input type="date" value={form.last_verified_on ?? ""} onChange={(event) => update("last_verified_on", event.target.value || null)} /></label>
          <label className="admin-field"><span>Editorial status *</span><select value={form.publication_status} onChange={(event) => update("publication_status", event.target.value as PublicationStatus)}><option value="draft">Draft</option><option value="pending_verification">Pending verification</option><option value="published">Published</option><option value="archived">Archived</option></select></label>
          <label className="admin-field"><span>Cycle status</span><select value={form.cycle_status_override ?? ""} onChange={(event) => update("cycle_status_override", (event.target.value || null) as CycleOverride)}><option value="">Automatic from dates / legacy notes</option><option value="upcoming">Override: upcoming</option><option value="open">Override: open (official extension)</option><option value="closed">Override: closed</option><option value="withdrawn">Override: withdrawn</option><option value="unknown">Override: status unconfirmed</option></select><small>Current calculated status: <strong>{cycleStatusLabel(cycleStatus)}</strong></small></label>
          <label className="admin-field"><span>Optional HTTPS image URL</span><input type="url" inputMode="url" placeholder="https://…" value={form.image_url} onChange={(event) => update("image_url", event.target.value)} /></label>
          <label className="admin-field"><span>Eligibility source URL(s)</span><input value={form.eligibility_source_url} onChange={(event) => update("eligibility_source_url", event.target.value)} placeholder="https://…" /></label>
          <label className="admin-field admin-field-full"><span>Fee source URL(s)</span><input value={form.fee_source_url} onChange={(event) => update("fee_source_url", event.target.value)} placeholder="Use this only to support the no-fee badge" /></label>
          <label className="admin-check-single admin-field-full"><input type="checkbox" checked={form.no_application_fee} onChange={(event) => update("no_application_fee", event.target.checked)} /><span>Official source confirms there is no application fee</span></label>
          <label className="admin-field admin-field-full"><span>English-test note (optional)</span><textarea rows={2} value={form.english_test_note} onChange={(event) => update("english_test_note", event.target.value)} /></label>
          <label className="admin-field admin-field-full"><span>English-test source URL(s)</span><input value={form.english_test_source_url} onChange={(event) => update("english_test_source_url", event.target.value)} placeholder="https://…" /></label>
        </div>
        {(errors.length > 0 || saveError) && <div className="admin-error-box" role="alert"><strong>Check this record before saving:</strong>{saveError && <p>{saveError}</p>}{errors.length > 0 && <ul>{errors.map((error) => <li key={error}>{error}</li>)}</ul>}</div>}
        <div className="admin-editor-actions"><button type="button" className="admin-button admin-button-quiet" onClick={onCancel}>Cancel</button><button type="submit" className="admin-button admin-button-primary" disabled={saving}>{saving ? "Saving…" : initial ? "Save changes" : "Create opportunity"}</button></div>
      </form>
    </section>
  );
}

function Overview({ records, setSection }: { records: OpportunityRecord[]; setSection: (section: AdminSection) => void }) {
  const today = new Date().toISOString().slice(0, 10);
  const published = records.filter((record) => record.publication_status === "published").length;
  const toVerify = records.filter((record) => record.publication_status === "draft" || record.publication_status === "pending_verification").length;
  const archived = records.filter((record) => record.publication_status === "archived").length;
  const open = records.filter((record) => record.publication_status === "published" && ["open", "upcoming"].includes(getCycleStatus(record, today))).length;
  return (
    <div className="admin-overview">
      <div className="admin-page-heading"><div><p className="admin-eyebrow">THE OPPORTUNITY DESK</p><h1>Dashboard overview</h1><p>Keep every opportunity current, sourced and useful to students.</p></div><button className="admin-button admin-button-primary" onClick={() => setSection("scholarships")}><Plus size={17} />Add opportunity</button></div>
      <div className="admin-metric-grid">
        <MetricCard label="Total records" value={records.length} note="Across all programme types" icon={BookOpen} onClick={() => setSection("scholarships")} />
        <MetricCard label="Published" value={published} note="Verified and visible publicly" icon={Check} onClick={() => setSection("scholarships")} />
        <MetricCard label="Needs attention" value={toVerify} note="Draft or pending verification" icon={Clock3} onClick={() => setSection("verification")} />
        <MetricCard label="Open / upcoming" value={open} note="Calculated from dates or notes" icon={ShieldCheck} onClick={() => setSection("scholarships")} />
        <MetricCard label="Archived" value={archived} note="Retained for reference" icon={Archive} onClick={() => setSection("archived")} />
      </div>
      <section className="admin-panel admin-overview-note"><span className="admin-note-icon"><ShieldCheck size={19} /></span><div><strong>Verification comes before publication.</strong><p>Public visitors see only published records that include a manual verification date and a source URL. Drafts, pending checks and archived records remain private under database policies.</p></div></section>
      <section className="admin-panel admin-recent-panel"><div className="admin-panel-heading"><div><p className="admin-eyebrow">RECENTLY UPDATED</p><h2>Latest changes</h2></div><button className="admin-text-button" onClick={() => setSection("scholarships")}>Manage opportunities <span>→</span></button></div>
        {records.length === 0 ? <p className="admin-empty">No opportunity records yet.</p> : <div className="admin-recent-list">{records.slice(0, 5).map((record) => <div className="admin-recent-row" key={record.id}><div><strong>{record.name}</strong><span>{record.provider} · {record.opportunity_type.replaceAll("_", " ")}</span></div><StatusPill status={record.publication_status} /></div>)}</div>}
      </section>
    </div>
  );
}

function RecordsTable({
  records,
  archived,
  pendingActionIds,
  onEdit,
  onArchive,
  onRestore,
  onDelete,
  onPublish,
}: {
  records: OpportunityRecord[];
  archived: boolean;
  pendingActionIds: ReadonlySet<string>;
  onEdit: (record: OpportunityRecord) => void;
  onArchive: (record: OpportunityRecord) => void;
  onRestore: (record: OpportunityRecord) => void;
  onDelete: (record: OpportunityRecord) => void;
  onPublish: (record: OpportunityRecord) => void;
}) {
  if (!records.length) return <div className="admin-empty-state"><Search size={24} /><strong>No records in this view</strong><span>Try another section or add a new opportunity.</span></div>;
  return (
    <div className="admin-table-wrap"><table className="admin-table"><thead><tr><th>Opportunity</th><th>Type</th><th>Cycle status</th><th>Last verified</th><th>Editorial status</th><th><span className="sr-only">Actions</span></th></tr></thead><tbody>
      {records.map((record) => <tr key={record.id}>
        <td data-label="Opportunity"><div className="admin-record-name"><strong>{record.name}</strong><span>{record.provider} · {record.location}</span></div></td>
        <td data-label="Type"><span className="admin-type-label">{record.opportunity_type.replaceAll("_", " ")}</span></td>
        <td data-label="Cycle status"><span className={`admin-cycle-dot admin-cycle-${getCycleStatus(record)}`} />{cycleStatusLabel(getCycleStatus(record))}</td>
        <td data-label="Last verified">{record.last_verified_on || <span className="admin-muted">Not verified</span>}</td>
        <td data-label="Editorial status"><StatusPill status={record.publication_status} /></td>
        <td data-label="Actions"><div className="admin-row-actions">
          <button className="admin-icon-button" title="Edit opportunity" aria-label={`Edit ${record.name}`} disabled={pendingActionIds.has(record.id)} onClick={() => onEdit(record)}><Pencil size={15} /></button>
          {!archived && record.publication_status !== "published" && <button className="admin-small-action" disabled={pendingActionIds.has(record.id)} onClick={() => onPublish(record)}>{pendingActionIds.has(record.id) ? "Saving…" : "Publish"}</button>}
          {!archived && record.publication_status === "published" && <button className="admin-small-action" disabled={pendingActionIds.has(record.id)} onClick={() => onPublish(record)}>{pendingActionIds.has(record.id) ? "Saving…" : "Unpublish"}</button>}
          {!archived && <button className="admin-icon-button" title="Archive opportunity" aria-label={`Archive ${record.name}`} disabled={pendingActionIds.has(record.id)} onClick={() => onArchive(record)}><Archive size={15} /></button>}
          {archived && <button className="admin-small-action" disabled={pendingActionIds.has(record.id)} onClick={() => onRestore(record)}>{pendingActionIds.has(record.id) ? "Saving…" : "Restore"}</button>}
          <button className="admin-icon-button admin-danger-icon" title="Delete only if incorrect or duplicate" aria-label={`Delete incorrect or duplicate record ${record.name}`} disabled={pendingActionIds.has(record.id)} onClick={() => onDelete(record)}><Trash2 size={15} /></button>
        </div></td>
      </tr>)}
    </tbody></table></div>
  );
}

function RecordsView({
  section,
  records,
  pendingActionIds,
  onAdd,
  onEdit,
  onArchive,
  onRestore,
  onDelete,
  onPublish,
}: {
  section: Exclude<AdminSection, "overview" | "settings">;
  records: OpportunityRecord[];
  pendingActionIds: ReadonlySet<string>;
  onAdd: () => void;
  onEdit: (record: OpportunityRecord) => void;
  onArchive: (record: OpportunityRecord) => void;
  onRestore: (record: OpportunityRecord) => void;
  onDelete: (record: OpportunityRecord) => void;
  onPublish: (record: OpportunityRecord) => void;
}) {
  const [query, setQuery] = useState("");
  const sectionInfo = {
    scholarships: { title: "Manage scholarships", description: "Edit scholarship details and control what students can see.", archived: false },
    other: { title: "Manage other opportunities", description: "Manage internships, fellowships, grants, competitions, training and exchange programmes.", archived: false },
    verification: { title: "Drafts & pending verification", description: "Review source details before publishing an opportunity.", archived: false },
    archived: { title: "Archived opportunities", description: "Closed or retired records stay available here; archive never deletes them.", archived: true },
  }[section];
  const visible = useMemo(() => {
    const needle = query.trim().toLowerCase();
    return records.filter((record) => {
      const isArchived = record.publication_status === "archived";
      if (section === "archived" && !isArchived) return false;
      if (section !== "archived" && isArchived) return false;
      if (section === "scholarships" && record.opportunity_type !== "scholarship") return false;
      if (section === "other" && record.opportunity_type === "scholarship") return false;
      if (section === "verification" && !["draft", "pending_verification"].includes(record.publication_status)) return false;
      return !needle || [record.name, record.provider, record.location, record.opportunity_type].join(" ").toLowerCase().includes(needle);
    });
  }, [records, query, section]);

  return (
    <div className="admin-records-page">
      <div className="admin-page-heading"><div><p className="admin-eyebrow">CONTENT MANAGEMENT</p><h1>{sectionInfo.title}</h1><p>{sectionInfo.description}</p></div>{section !== "archived" && section !== "verification" && <button className="admin-button admin-button-primary" onClick={onAdd}><Plus size={17} />{section === "scholarships" ? "Add scholarship" : "Add opportunity"}</button>}</div>
      <div className="admin-list-toolbar"><label className="admin-search"><Search size={17} /><span className="sr-only">Search records</span><input value={query} onChange={(event) => setQuery(event.target.value)} placeholder="Search name, provider or location" /></label><span>{visible.length} {visible.length === 1 ? "record" : "records"}</span></div>
      <RecordsTable records={visible} archived={sectionInfo.archived} pendingActionIds={pendingActionIds} onEdit={onEdit} onArchive={onArchive} onRestore={onRestore} onDelete={onDelete} onPublish={onPublish} />
    </div>
  );
}

function SettingsView({ session, onSignOut }: { session: Session; onSignOut: () => void }) {
  return (
    <div className="admin-settings-page">
      <div className="admin-page-heading"><div><p className="admin-eyebrow">WORKSPACE PREFERENCES</p><h1>Settings</h1><p>Authentication and database access for this administrator workspace.</p></div></div>
      <section className="admin-panel admin-settings-card"><div className="admin-panel-heading"><div><p className="admin-eyebrow">SIGNED-IN ACCOUNT</p><h2>Administrator access</h2></div><StatusPill status="authorized" /></div><dl className="admin-settings-list"><div><dt>Email</dt><dd>{session.user.email ?? "Signed-in Supabase user"}</dd></div><div><dt>Access control</dt><dd>Supabase Auth + administrator UUID allowlist + Postgres RLS</dd></div><div><dt>Public registration</dt><dd>Not available in this website; new-user signups must remain disabled in Supabase Auth settings.</dd></div><div><dt>Image handling</dt><dd>HTTPS image URLs only. File uploads are not enabled.</dd></div></dl><button className="admin-button admin-button-quiet" onClick={onSignOut}><LogOut size={16} />Sign out</button></section>
      <section className="admin-panel admin-setup-reminder"><div className="admin-note-icon"><CircleAlert size={19} /></div><div><strong>Account changes are managed in Supabase.</strong><p>Add or remove an administrator through the project's Auth users and `admin_users` allowlist. This UI intentionally cannot grant its own administrator access.</p></div></section>
    </div>
  );
}

export default function Admin() {
  const [session, setSession] = useState<Session | null>(null);
  const [authLoading, setAuthLoading] = useState(true);
  const [authProblem, setAuthProblem] = useState("");
  const [authorizationLoading, setAuthorizationLoading] = useState(false);
  const [isAuthorized, setIsAuthorized] = useState<boolean | null>(null);
  const [records, setRecords] = useState<OpportunityRecord[]>([]);
  const [recordsLoading, setRecordsLoading] = useState(false);
  const [recordsError, setRecordsError] = useState("");
  const [recordRefreshKey, setRecordRefreshKey] = useState(0);
  const [section, setSection] = useState<AdminSection>("overview");
  const [editing, setEditing] = useState<OpportunityRecord | null | undefined>(undefined);
  const [saving, setSaving] = useState(false);
  const [notice, setNotice] = useState("");
  const activeRecordActions = useRef<Set<string>>(new Set());
  const [pendingRecordActions, setPendingRecordActions] = useState<Set<string>>(() => new Set());

  useEffect(() => {
    if (!supabase) {
      setAuthLoading(false);
      return;
    }
    let active = true;
    supabase.auth.getSession().then(({ data, error }) => {
      if (!active) return;
      setSession(data.session);
      if (error) setAuthProblem("Could not read the sign-in session. Please reload and try again.");
      setAuthLoading(false);
    }).catch(() => {
      if (!active) return;
      setAuthProblem("Could not read the sign-in session. Please reload and try again.");
      setAuthLoading(false);
    });
    const { data: { subscription } } = supabase.auth.onAuthStateChange((event, nextSession) => {
      setSession(nextSession);
      setIsAuthorized(nextSession ? null : false);
      if (event !== "SIGNED_OUT") setAuthProblem("");
    });
    return () => {
      active = false;
      subscription.unsubscribe();
    };
  }, []);

  useEffect(() => {
    if (!session || !supabase) {
      setIsAuthorized(false);
      setAuthorizationLoading(false);
      setRecords([]);
      return;
    }
    let active = true;
    setAuthorizationLoading(true);
    setIsAuthorized(null);
    checkAdminAuthorization().then((authorized) => {
      if (!active) return;
      setIsAuthorized(authorized);
      setAuthProblem("");
    }).catch(() => {
      if (!active) return;
      setIsAuthorized(false);
      setAuthProblem("Administrator authorization could not be confirmed. Access is denied until the database check succeeds.");
    }).finally(() => {
      if (active) setAuthorizationLoading(false);
    });
    return () => { active = false; };
  }, [session]);

  useEffect(() => {
    if (!isAuthorized) return;
    let active = true;
    setRecordsLoading(true);
    setRecordsError("");
    fetchAdminOpportunities().then((nextRecords) => {
      if (active) {
        setRecords(nextRecords);
        setRecordsError("");
      }
    }).catch((error) => {
      if (!active) return;
      setRecords([]);
      if (isUnauthorizedApiError(error)) {
        setAuthProblem("Your administrator session expired or was rejected. Please sign in again.");
        setSession(null);
        setIsAuthorized(false);
        void supabase?.auth.signOut({ scope: "local" }).catch(() => undefined);
        return;
      }
      setRecordsError("The opportunities could not be loaded. Check the Supabase connection and RLS policies, then retry.");
    }).finally(() => {
      if (active) setRecordsLoading(false);
    });
    return () => { active = false; };
  }, [isAuthorized, recordRefreshKey]);

  const beginRecordAction = (id: string) => {
    if (activeRecordActions.current.has(id)) return false;
    activeRecordActions.current.add(id);
    setPendingRecordActions(new Set(activeRecordActions.current));
    return true;
  };

  const endRecordAction = (id: string) => {
    activeRecordActions.current.delete(id);
    setPendingRecordActions(new Set(activeRecordActions.current));
  };

  const handleSave = async (data: OpportunityFormData, id?: string) => {
    setSaving(true);
    setRecordsError("");
    try {
      const saved = await saveOpportunity(data, id);
      setRecords((current) => [saved, ...current.filter((record) => record.id !== saved.id)]);
      setEditing(undefined);
      setNotice(id ? "Opportunity changes saved." : "Opportunity created.");
    } catch (error) {
      throw error;
    } finally {
      setSaving(false);
    }
  };

  const changeStatus = async (record: OpportunityRecord, status: PublicationStatus) => {
    setRecordsError("");
    setNotice("");
    if (status === "published") {
      const publishErrors = validateOpportunity(formFromRecord({ ...record, publication_status: status }));
      if (publishErrors.length) {
        setRecordsError(publishErrors.join(" "));
        return;
      }
    }
    if (!beginRecordAction(record.id)) return;
    try {
      const updated = await updateOpportunityStatus(record.id, status);
      setRecords((current) => current.map((item) => item.id === record.id ? updated : item));
      setNotice(status === "archived" ? "Opportunity archived. The record has not been deleted." : status === "pending_verification" ? "Opportunity unpublished and returned to pending verification." : status === "published" ? "Opportunity published." : "Opportunity status updated.");
    } catch (error) {
      setRecordsError(error instanceof Error ? error.message : "The status could not be updated.");
    } finally {
      endRecordAction(record.id);
    }
  };

  const deleteRecord = async (record: OpportunityRecord) => {
    const confirmed = window.confirm(`Permanently delete “${record.name}”? Use this only for an incorrect or duplicate record. To retire an opportunity, choose Archive instead.`);
    if (!confirmed || !beginRecordAction(record.id)) return;
    setRecordsError("");
    try {
      await removeOpportunity(record.id);
      setRecords((current) => current.filter((item) => item.id !== record.id));
      setNotice("The confirmed incorrect/duplicate record was deleted.");
    } catch (error) {
      setRecordsError(error instanceof Error ? error.message : "The record could not be deleted.");
    } finally {
      endRecordAction(record.id);
    }
  };

  const signOut = async () => {
    if (!supabase) return;
    setAuthProblem("");
    try {
      const { error } = await supabase.auth.signOut();
      if (error) setAuthProblem("This device was signed out, but Supabase could not confirm server-side sign-out.");
    } catch {
      setAuthProblem("This device was signed out, but Supabase could not confirm server-side sign-out.");
    } finally {
      setSession(null);
      setIsAuthorized(false);
      setRecords([]);
      setSection("overview");
    }
  };

  if (!supabaseConfigured || !supabase) {
    return <main className="admin-auth-page"><a className="admin-back-link" href="/"><ArrowLeft size={16} />Back to NijaScholar</a><section className="admin-auth-card admin-config-card"><div className="admin-auth-mark"><ShieldCheck size={23} /></div><p className="admin-eyebrow">PRIVATE WORKSPACE</p><h1>Supabase configuration needed</h1><p>Set `VITE_SUPABASE_URL` and `VITE_SUPABASE_PUBLISHABLE_KEY` in this build environment. The admin workspace stays closed until both public client settings are available.</p></section></main>;
  }
  if (authLoading || (session && authorizationLoading)) return <main className="admin-auth-page"><p className="admin-loading"><RefreshCw size={17} className="admin-spin" />Checking secure administrator access…</p></main>;
  if (!session) return <LoginPanel onSignedIn={() => { setNotice(""); setAuthProblem(""); }} notice={authProblem} />;
  if (!isAuthorized) return <main className="admin-auth-page"><section className="admin-auth-card admin-denied-card"><div className="admin-auth-mark admin-auth-mark-warn"><CircleAlert size={23} /></div><p className="admin-eyebrow">ACCESS NOT GRANTED</p><h1>Administrator access required</h1><p>{authProblem || "This signed-in account is not on the NijaScholar administrator allowlist. No dashboard data has been loaded."}</p><div className="admin-denied-actions"><button className="admin-button admin-button-quiet" onClick={signOut}><LogOut size={16} />Sign out</button><a className="admin-button admin-button-quiet" href="/">Return to directory</a></div></section></main>;

  const currentSection = sectionItems.find((item) => item.id === section)!;
  const pageTitle = currentSection.label;
  const recordSection = ["scholarships", "other", "verification", "archived"].includes(section) ? section as Exclude<AdminSection, "overview" | "settings"> : null;

  return (
    <main className="admin-shell">
      <aside className="admin-sidebar">
        <a className="admin-brand" href="/" aria-label="NijaScholar public directory"><span className="admin-brand-mark"><BookOpen size={18} /></span><span>naija<strong>scholar</strong><small>ADMIN WORKSPACE</small></span></a>
        <nav className="admin-nav" aria-label="Administrator sections">{sectionItems.map(({ id, label, icon: Icon }) => <button key={id} className={`admin-nav-item ${section === id ? "is-active" : ""}`} onClick={() => { setSection(id); setEditing(undefined); setNotice(""); }}><Icon size={17} /><span>{label}</span>{id === "verification" && records.filter((record) => ["draft", "pending_verification"].includes(record.publication_status)).length > 0 && <small>{records.filter((record) => ["draft", "pending_verification"].includes(record.publication_status)).length}</small>}</button>)}</nav>
        <div className="admin-sidebar-bottom"><span className="admin-avatar">{(session.user.email ?? "A").slice(0, 1).toUpperCase()}</span><span className="admin-user-label"><strong>Administrator</strong><small>{session.user.email}</small></span><button className="admin-icon-button" onClick={signOut} title="Sign out" aria-label="Sign out"><LogOut size={16} /></button></div>
      </aside>
      <section className="admin-main">
        <header className="admin-topbar"><span className="admin-topbar-title">{pageTitle}</span><span className="admin-secure-badge"><span />Secure workspace</span></header>
        <div className="admin-content">
          {recordsError && <p className="admin-banner-error" role="alert"><CircleAlert size={16} />{recordsError}<button className="admin-banner-retry" type="button" onClick={() => { setRecordsError(""); setRecordRefreshKey((current) => current + 1); }}>Retry</button><button type="button" onClick={() => setRecordsError("")} aria-label="Dismiss error"><X size={15} /></button></p>}
          {notice && <p className="admin-banner-success" role="status"><Check size={16} />{notice}<button onClick={() => setNotice("")} aria-label="Dismiss notice"><X size={15} /></button></p>}
          {recordsLoading ? <div className="admin-loading"><RefreshCw size={17} className="admin-spin" />Loading opportunity records…</div> : editing !== undefined ? <OpportunityForm initial={editing ?? undefined} onCancel={() => setEditing(undefined)} onSave={handleSave} saving={saving} /> : section === "overview" ? <Overview records={records} setSection={setSection} /> : section === "settings" ? <SettingsView session={session} onSignOut={signOut} /> : recordSection ? <RecordsView section={recordSection} records={records} pendingActionIds={pendingRecordActions} onAdd={() => setEditing(null)} onEdit={(record) => setEditing(record)} onArchive={(record) => void changeStatus(record, "archived")} onRestore={(record) => void changeStatus(record, "pending_verification")} onDelete={(record) => void deleteRecord(record)} onPublish={(record) => void changeStatus(record, record.publication_status === "published" ? "pending_verification" : "published")} /> : null}
        </div>
      </section>
    </main>
  );
}
