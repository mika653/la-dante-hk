"use server";
// Admin actions for the Chinese translation override editor. The office sees each
// English string with its auto-translation and can enter a corrected 繁中 override,
// which always wins over the machine translation.

import { revalidatePath } from "next/cache";
import { requireAdminFresh } from "@/lib/auth-guards";
import { getTranslationMaps, saveOverrides } from "@/lib/translate";

export type TransEntry = { en: string; auto: string; override: string };

export async function getTranslationEntries(): Promise<{ ok: boolean; entries?: TransEntry[]; error?: string }> {
  try { await requireAdminFresh(); } catch { return { ok: false, error: "Not authorised" }; }
  const { cache, overrides } = await getTranslationMaps();
  const keys = new Set<string>([...Object.keys(cache), ...Object.keys(overrides)]);
  const entries = [...keys]
    .map((en) => ({ en, auto: cache[en] ?? "", override: overrides[en] ?? "" }))
    .sort((a, b) => a.en.localeCompare(b.en));
  return { ok: true, entries };
}

export async function saveTranslationOverrides(overrides: Record<string, string>): Promise<{ ok: boolean; error?: string }> {
  try { await requireAdminFresh(); } catch { return { ok: false, error: "Not authorised" }; }
  try {
    await saveOverrides(overrides);
  } catch {
    return { ok: false, error: "Couldn't save — please try again." };
  }
  // zh pages read overrides fresh on render (they're force-dynamic), but revalidate
  // the known translated path too so a static copy never lingers.
  revalidatePath("/zh/plida");
  return { ok: true };
}
