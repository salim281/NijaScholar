import {
  mapOpportunityToPublic,
  validateOpportunity,
  type OpportunityFormData,
  type OpportunityRecord,
  type PublicOpportunity,
} from "@/lib/opportunities";
import { supabase } from "@/lib/supabase";

function requireSupabase() {
  if (!supabase) throw new Error("Supabase is not configured. Add the project URL and publishable key to the build environment.");
  return supabase;
}

export async function fetchPublicOpportunities(): Promise<PublicOpportunity[]> {
  const client = requireSupabase();
  const { data, error } = await client
    .from("opportunities")
    .select("*")
    .order("sort_order", { ascending: true })
    .order("name", { ascending: true });
  if (error) throw error;
  return ((data ?? []) as OpportunityRecord[]).map(mapOpportunityToPublic);
}

export async function fetchAdminOpportunities(): Promise<OpportunityRecord[]> {
  const client = requireSupabase();
  const { data, error } = await client
    .from("opportunities")
    .select("*")
    .order("updated_at", { ascending: false });
  if (error) throw error;
  return (data ?? []) as OpportunityRecord[];
}

export async function checkAdminAuthorization(): Promise<boolean> {
  const client = requireSupabase();
  const { data, error } = await client.rpc("is_nijascholar_admin");
  if (error) throw error;
  return data === true;
}

export async function saveOpportunity(input: OpportunityFormData, id?: string): Promise<OpportunityRecord> {
  const client = requireSupabase();
  const errors = validateOpportunity(input);
  if (errors.length) throw new Error(errors.join(" "));
  const payload = { ...input, id: id ?? crypto.randomUUID() };
  const response = id
    ? await client.from("opportunities").update(payload).eq("id", id).select("*").single()
    : await client.from("opportunities").insert(payload).select("*").single();
  if (response.error) throw response.error;
  return response.data as OpportunityRecord;
}

export async function updateOpportunityStatus(id: string, publication_status: OpportunityRecord["publication_status"]): Promise<OpportunityRecord> {
  const client = requireSupabase();
  const { data, error } = await client
    .from("opportunities")
    .update({ publication_status })
    .eq("id", id)
    .select("*")
    .single();
  if (error) throw error;
  return data as OpportunityRecord;
}

export async function removeOpportunity(id: string): Promise<void> {
  const client = requireSupabase();
  const { error } = await client.from("opportunities").delete().eq("id", id);
  if (error) throw error;
}
